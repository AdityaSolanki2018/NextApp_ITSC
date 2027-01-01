import os
import secrets
import logging
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, StringConstraints
from typing import Annotated

load_dotenv(Path(__file__).with_name(".env"))
from rag import answer, fallback, knowledge, vector_store

@asynccontextmanager
async def lifespan(app):
    if os.getenv("ITSC_ENV") == "production":
        if len(os.getenv("BACKEND_API_KEY", "")) < 32:
            raise RuntimeError("Configure a private BACKEND_API_KEY for production")
        if os.getenv("OPENAI_API_KEY", "") in ("", "test-key"):
            raise RuntimeError("Configure OPENAI_API_KEY for production")
        vector_store()
    yield


app = FastAPI(title="ITSC RAG API", lifespan=lifespan,
              docs_url=None if os.getenv("ITSC_ENV") == "production" else "/docs",
              redoc_url=None if os.getenv("ITSC_ENV") == "production" else "/redoc")
app.add_middleware(CORSMiddleware,
    allow_origins=[origin.strip() for origin in os.getenv("ALLOWED_ORIGINS", "").split(",") if origin.strip()],
    allow_methods=["GET", "POST"], allow_headers=["Content-Type", "X-API-Key"])

MessageText = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=4000)]


class HistoryItem(BaseModel):
    role: Literal["user", "assistant"]
    content: MessageText


class ChatRequest(BaseModel):
    message: MessageText
    history: list[HistoryItem] = Field(default_factory=list, max_length=20)


class ChatResponse(BaseModel):
    answer: str
    sources: list[str]
    query_form_url: str | None = None


@app.get("/health")
def health():
    return {"status": "ok", "llm_configured": os.getenv("OPENAI_API_KEY", "") not in ("", "test-key"), "knowledge_records": len(knowledge())}


@app.post("/chat", response_model=ChatResponse)
def chat(body: ChatRequest, x_api_key: str = Header(default="")):
    expected = os.getenv("BACKEND_API_KEY", "")
    if expected and not secrets.compare_digest(x_api_key.encode(), expected.encode()):
        raise HTTPException(401, "Unauthorized")
    try:
        response, sources, query_form_url = answer(body.message, body.history)
    except Exception as exc:
        logging.getLogger(__name__).error("RAG request failed: %s", type(exc).__name__)
        response, sources, query_form_url = fallback()
    return ChatResponse(answer=response, sources=sources, query_form_url=query_form_url)

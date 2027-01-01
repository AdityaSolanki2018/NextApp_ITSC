"""Build a portable, secret-free index from the approved public knowledge."""
import json
import os
from pathlib import Path

from dotenv import load_dotenv
from langchain_openai import OpenAIEmbeddings
from rag import knowledge_digest

BASE = Path(__file__).resolve().parent
load_dotenv(BASE / ".env")


def main():
    if os.getenv("OPENAI_API_KEY", "") in ("", "test-key"):
        raise SystemExit("Configure OPENAI_API_KEY before generating the index.")
    source = (BASE / "knowledge/company.json").read_bytes()
    records = json.loads(source)
    model = os.getenv("OPENAI_EMBEDDING_MODEL", "text-embedding-3-small")
    documents = [record["answer"] + "\nQuestions: " + "; ".join(record["aliases"]) for record in records]
    index = {
        "model": model,
        "knowledge_sha256": knowledge_digest(records),
        "ids": ["approved-" + record["id"] for record in records],
        "documents": documents,
        "metadatas": [{"kind": "approved_company", "record_id": record["id"], "source": record["source"]} for record in records],
        "embeddings": OpenAIEmbeddings(model=model).embed_documents(documents),
    }
    (BASE / "knowledge/index.json").write_text(json.dumps(index, separators=(",", ":")), encoding="utf-8")
    print(f"Exported {len(records)} approved company records")


if __name__ == "__main__":
    main()

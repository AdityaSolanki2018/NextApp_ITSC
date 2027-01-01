# ITSC RAG backend

Run these commands from the repository root in PowerShell.

```powershell
py -3.12 -m venv rag-backend/.venv
rag-backend/.venv/Scripts/python.exe -m pip install -r rag-backend/requirements.txt
Copy-Item rag-backend/.env.example rag-backend/.env
```

The local `.env` uses `test-key` placeholders. The approved company knowledge in `knowledge/company.json` supports listed question aliases without an API key. Replace `OPENAI_API_KEY` with a valid key and build the semantic index for additional paraphrases. Set `BACKEND_API_KEY` and the Next.js `FASTAPI_API_KEY` to the same private random string for deployment. `FASTAPI_BACKEND_URL` defaults to `http://127.0.0.1:8000` in local configuration.

Index the approved records, which were curated from the existing company catalogue and public website. Review and update `knowledge/company.json` when company information changes.

```powershell
rag-backend/.venv/Scripts/python.exe rag-backend/ingest_company.py
rag-backend/.venv/Scripts/python.exe -m uvicorn main:app --app-dir rag-backend --host 127.0.0.1 --port 8000
```

Chroma persists its collection in `rag-backend/chroma_data`. The generic PDF ingestion script remains available for extraction and experimentation. Chat retrieval uses only approved company records from the curated knowledge file. Changing the embedding model requires rebuilding the index.

- `GET /health` checks liveness and reports whether a non-placeholder LLM key is configured.
- `POST /chat` accepts a message and up to 20 prior user/assistant messages. It returns approved company text with sources, or a fixed fallback and `/contact#query-form`. Suspicious prompts, unsupported questions, and retrieval or model failures fall back to the query form. The model only selects approved IDs and cannot generate user-visible text. Keyword detection and semantic selection are imperfect, so the approved-answer boundary is enforced by the server.
- The Next.js `/api/chat` route forwards the request using the server-side shared key.

Start Next.js with `npm run dev` in a separate terminal.

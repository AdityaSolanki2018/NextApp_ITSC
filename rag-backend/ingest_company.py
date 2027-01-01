import os
from pathlib import Path

from dotenv import load_dotenv
from langchain_core.documents import Document

load_dotenv(Path(__file__).with_name(".env"))
from rag import knowledge, vector_store


def main():
    if os.getenv("OPENAI_API_KEY", "") in ("", "test-key"):
        raise SystemExit("Approved knowledge is ready locally. Configure OPENAI_API_KEY to build the semantic index.")
    store = vector_store()
    records = knowledge()
    ids = ["approved-" + record["id"] for record in records]
    docs = [
        Document(
            page_content=record["answer"] + "\nQuestions: " + "; ".join(record["aliases"]),
            metadata={"kind": "approved_company", "record_id": record["id"], "source": record["source"]},
        )
        for record in records
    ]
    existing = store.get(where={"kind": "approved_company"})["ids"]
    store.add_documents(docs, ids=ids)
    stale = list(set(existing) - set(ids))
    if stale:
        store.delete(ids=stale)
    print(f"Indexed {len(records)} approved company records.")


if __name__ == "__main__":
    main()

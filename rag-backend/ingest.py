import argparse
import hashlib
import os
from pathlib import Path

from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter
from pypdf import PdfReader

load_dotenv(Path(__file__).with_name(".env"))
from rag import vector_store


def main():
    parser = argparse.ArgumentParser(description="Ingest PDFs into the ITSC vector store")
    parser.add_argument("files", nargs="+", type=Path)
    args = parser.parse_args()
    if os.getenv("OPENAI_API_KEY", "") in ("", "test-key"):
        parser.error("Set a valid OPENAI_API_KEY in rag-backend/.env before ingestion.")
    store = vector_store()
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=150)
    for file in args.files:
        docs = [Document(page_content=text, metadata={"source": file.name, "page": i + 1})
                for i, page in enumerate(PdfReader(file).pages) if (text := page.extract_text() or "").strip()]
        chunks = splitter.split_documents(docs)
        if not chunks:
            print(f"No extractable text: {file.name}")
            continue
        ids = [hashlib.sha256(f"{file.name}:{i}:{doc.page_content}".encode()).hexdigest() for i, doc in enumerate(chunks)]
        old = store.get(where={"source": file.name})["ids"]
        store.add_documents(chunks, ids=ids)
        stale = list(set(old) - set(ids))
        if stale:
            store.delete(ids=stale)
        print(f"Indexed {len(chunks)} chunks from {file.name}")


if __name__ == "__main__":
    main()

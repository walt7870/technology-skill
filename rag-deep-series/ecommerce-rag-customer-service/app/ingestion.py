import json
from datetime import date
from pathlib import Path

from .models import Chunk, Document


def load_policy_documents(policy_dir: Path) -> list[Document]:
    documents: list[Document] = []
    for path in sorted(policy_dir.glob("*.md")):
        text = path.read_text(encoding="utf-8")
        header, separator, body = text.partition("\n\n")
        if not separator:
            raise ValueError(f"Missing policy header/body separator: {path.name}")
        metadata = {"source": path.name, "kind": "policy", "source_body_offset": len(header) + 2}
        for line in header.splitlines():
            key, colon, value = line.partition(":")
            if not colon or key not in {"topic", "version", "effective_from", "effective_to"}:
                raise ValueError(f"Invalid policy header: {path.name}")
            metadata[key] = value.strip()
        for key in ("effective_from", "effective_to"):
            if key in metadata:
                metadata[key] = date.fromisoformat(metadata[key]).isoformat()
        if "effective_from" not in metadata or "topic" not in metadata or "version" not in metadata:
            raise ValueError(f"Incomplete policy header: {path.name}")
        if metadata.get("effective_to", "9999-12-31") <= metadata["effective_from"]:
            raise ValueError(f"Invalid policy date interval: {path.name}")
        documents.append(Document(path.stem, body, metadata))
    return documents


def load_product_documents(path: Path) -> list[Document]:
    documents: list[Document] = []
    for row in path.read_text(encoding="utf-8").splitlines():
        if not row.strip():
            continue
        item = json.loads(row)
        product_id = item["product_id"]
        text = "\n".join(f"{key}: {value}" for key, value in item.items())
        documents.append(Document(product_id, text, {"source": product_id, "kind": "product", **item}))
    return documents


def chunk_documents(documents: list[Document], max_chars: int = 240) -> list[Chunk]:
    if max_chars < 1:
        raise ValueError("max_chars must be positive")
    chunks: list[Chunk] = []
    for document in documents:
        paragraphs = [part.strip() for part in document.text.split("\n\n") if part.strip()]
        if not paragraphs:
            paragraphs = [document.text]
        for index, paragraph in enumerate(paragraphs):
            paragraph_start = document.text.find(paragraph, 0 if index == 0 else paragraph_end)
            paragraph_end = paragraph_start + len(paragraph)
            # Keep the example deterministic and easy to inspect in the video.
            for offset in range(0, len(paragraph), max_chars):
                raw_slice = paragraph[offset : offset + max_chars]
                text = raw_slice.strip()
                leading_space = len(raw_slice) - len(raw_slice.lstrip())
                if text:
                    chunks.append(
                        Chunk(
                            chunk_id=f"{document.document_id}#chunk-{index}-{offset}",
                            document_id=document.document_id,
                            text=text,
                            metadata={**document.metadata, "source_span": {
                                "start": document.metadata.get("source_body_offset", 0) + paragraph_start + offset + leading_space,
                                "end": document.metadata.get("source_body_offset", 0) + paragraph_start + offset + leading_space + len(text),
                                "unit": "unicode_character",
                            }},
                        )
                    )
    return chunks

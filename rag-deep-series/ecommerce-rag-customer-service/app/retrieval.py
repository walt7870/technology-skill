import hashlib
import math
import re
from collections import Counter
from datetime import date
from typing import Protocol

from .models import Chunk, SearchResult

TOKEN_RE = re.compile(r"[A-Za-z0-9_]+|[\u4e00-\u9fff]")


def tokenize(text: str) -> list[str]:
    return [token.lower() for token in TOKEN_RE.findall(text)]


class TeachingEmbedder:
    """Deterministic hashed token vectors for a dependency-free teaching baseline."""

    dimensions = 96
    description = {"backend": "hashed-simulation", "dimensions": 96}

    def encode_query(self, text: str) -> list[float]:
        return self.encode(text)

    def encode_documents(self, texts: list[str]) -> list[list[float]]:
        return [self.encode(text) for text in texts]

    def encode(self, text: str) -> list[float]:
        vector = [0.0] * self.dimensions
        for token in tokenize(text):
            digest = hashlib.sha256(token.encode("utf-8")).digest()
            index = int.from_bytes(digest[:4], "big") % self.dimensions
            vector[index] += 1.0
        norm = math.sqrt(sum(value * value for value in vector))
        return [value / norm for value in vector] if norm else vector


def cosine(left: list[float], right: list[float]) -> float:
    if len(left) != len(right):
        raise ValueError("Embedding dimensions do not match; rebuild the index.")
    return sum(a * b for a, b in zip(left, right))


class Embedder(Protocol):
    dimensions: int
    description: dict

    def encode_query(self, text: str) -> list[float]: ...

    def encode_documents(self, texts: list[str]) -> list[list[float]]: ...


class InMemoryIndex:
    def __init__(self, embedder: Embedder | None = None) -> None:
        self.embedder = embedder or TeachingEmbedder()
        self._items: list[tuple[Chunk, list[float]]] = []

    def upsert(self, chunks: list[Chunk]) -> None:
        vectors = self.embedder.encode_documents([chunk.text for chunk in chunks]) if chunks else []
        if len(vectors) != len(chunks) or any(len(vector) != self.embedder.dimensions for vector in vectors):
            raise ValueError("Embedding output shape does not match the configured index.")
        self._items = list(zip(chunks, vectors))

    def search(self, query: str, top_k: int = 3, filters: dict[str, str] | None = None, as_of: str = "2026-10-03") -> list[SearchResult]:
        if not isinstance(query, str) or not query.strip() or len(query) > 2000:
            raise ValueError("question must be a non-empty string of at most 2000 characters")
        if isinstance(top_k, bool) or not isinstance(top_k, int) or not 1 <= top_k <= 20:
            raise ValueError("top_k must be an integer between 1 and 20")
        day = date.fromisoformat(as_of).isoformat()
        query_vector = self.embedder.encode_query(query)
        results: list[SearchResult] = []
        for chunk, vector in self._items:
            start = chunk.metadata.get("effective_from")
            end = chunk.metadata.get("effective_to")
            if (start and start > day) or (end and day >= end):
                continue
            if filters and any(str(chunk.metadata.get(key)) != str(value) for key, value in filters.items()):
                continue
            results.append(SearchResult(chunk, cosine(query_vector, vector)))
        return sorted(results, key=lambda item: (-item.score, item.chunk.chunk_id))[:top_k]


def lexical_overlap(query: str, text: str) -> float:
    query_counts = Counter(tokenize(query))
    text_counts = Counter(tokenize(text))
    if not query_counts:
        return 0.0
    return sum(min(count, text_counts[token]) for token, count in query_counts.items()) / sum(query_counts.values())

from dataclasses import dataclass, field
from typing import Any


@dataclass(frozen=True)
class Document:
    document_id: str
    text: str
    metadata: dict[str, Any]


@dataclass(frozen=True)
class Chunk:
    chunk_id: str
    document_id: str
    text: str
    metadata: dict[str, Any]


@dataclass(frozen=True)
class SearchResult:
    chunk: Chunk
    score: float


@dataclass
class Trace:
    trace_id: str
    question: str
    candidates: list[SearchResult] = field(default_factory=list)
    evidence: list[SearchResult] = field(default_factory=list)
    prompt: str = ""
    answer: str = ""
    citations: list[str] = field(default_factory=list)
    status: str = "ok"
    runtime: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class Answer:
    text: str
    citations: list[str]
    status: str


@dataclass(frozen=True)
class ChatResult:
    answer: str
    citations: list[str]
    trace_id: str
    needs_clarification: bool = False
    refuse: bool = False

import json
import uuid
import threading
import time
from collections import OrderedDict
from pathlib import Path

from .generation import EvidenceAnswerer, compose_prompt
from .ingestion import chunk_documents, load_policy_documents, load_product_documents
from .models import ChatResult, Trace
from .retrieval import InMemoryIndex


class CustomerServiceRAG:
    def __init__(self, mode: str = "simulation", config_path: Path | None = None) -> None:
        if mode not in {"simulation", "local"}:
            raise ValueError("mode must be simulation or local")
        self.mode = mode
        if mode == "local":
            from .local_models import E5Embedder, MLXAnswerer

            root = Path(__file__).resolve().parents[1]
            config = json.loads((config_path or root / "model-config.json").read_text(encoding="utf-8"))
            self.index = InMemoryIndex(E5Embedder(config["embedding"], root))
            self.answerer = MLXAnswerer(config["generation"], root)
        else:
            self.index = InMemoryIndex()
            self.answerer = EvidenceAnswerer()
        self.traces: OrderedDict[str, Trace] = OrderedDict()
        self._lock = threading.RLock()
        self.indexed_chunks = 0

    def describe(self) -> dict:
        return {"mode": self.mode, "embedding": self.index.embedder.description, "generation": self.answerer.description, "indexed_chunks": self.indexed_chunks}

    def _remember(self, trace: Trace) -> None:
        self.traces[trace.trace_id] = trace
        while len(self.traces) > 100:
            self.traces.popitem(last=False)

    def ingest(self, data_dir: Path) -> int:
        documents = load_policy_documents(data_dir / "policies")
        documents.extend(load_product_documents(data_dir / "products.jsonl"))
        chunks = chunk_documents(documents)
        with self._lock:
            self.index.upsert(chunks)
            self.indexed_chunks = len(chunks)
        return len(chunks)

    def search(self, question: str, top_k: int = 3, filters: dict[str, str] | None = None, as_of: str = "2026-10-03"):
        with self._lock:
            return self.index.search(question, top_k=top_k, filters=filters, as_of=as_of)

    def chat(self, question: str, top_k: int = 3, filters: dict[str, str] | None = None) -> ChatResult:
        with self._lock:
            return self._chat(question, top_k, filters)

    def _chat(self, question: str, top_k: int, filters: dict[str, str] | None) -> ChatResult:
        if not isinstance(question, str) or not question.strip() or len(question) > 2000:
            raise ValueError("question must be a non-empty string of at most 2000 characters")
        if isinstance(top_k, bool) or not isinstance(top_k, int) or not 1 <= top_k <= 20:
            raise ValueError("top_k must be an integer between 1 and 20")
        question = question.strip()
        trace_id = f"trace-{uuid.uuid4().hex[:10]}"
        if "订单" in question:
            answer = "当前演示尚未接入订单查询或身份校验，不能查询订单状态。请通过店铺正式渠道或人工客服处理。"
            self._remember(Trace(
                trace_id=trace_id,
                question=question,
                answer=answer,
                status="clarify",
                runtime={**self.describe(), "model_called": False},
            ))
            return ChatResult(answer, [], trace_id, needs_clarification=True)
        started = time.perf_counter()
        candidates = self.search(question, top_k=top_k, filters=filters)
        searched = time.perf_counter()
        evidence = candidates[:2]
        prompt = compose_prompt(question, evidence)
        try:
            reply = self.answerer.answer(question, evidence, prompt)
        except RuntimeError as exc:
            self._remember(Trace(
                trace_id=trace_id, question=question, candidates=candidates,
                evidence=evidence, prompt=prompt, status="error",
                runtime={**self.describe(), "model_called": self.mode == "local", "error_type": type(exc).__name__},
            ))
            exc.trace_id = trace_id
            raise
        self._remember(Trace(
            trace_id=trace_id,
            question=question,
            candidates=candidates,
            evidence=evidence,
            prompt=prompt,
            answer=reply.text,
            citations=reply.citations,
            status=reply.status,
            runtime={**self.describe(), "model_called": self.mode == "local", "search_seconds": round(searched - started, 6), "generation_seconds": round(time.perf_counter() - searched, 6)},
        ))
        return ChatResult(reply.text, reply.citations, trace_id, needs_clarification=reply.status == "clarify", refuse=reply.status == "refuse")

    def trace_json(self, trace_id: str) -> dict:
        with self._lock:
            trace = self.traces[trace_id]
        return {
            "trace_id": trace.trace_id,
            "question": trace.question,
            "candidates": [
                {"chunk_id": item.chunk.chunk_id, "score": round(item.score, 6), "text": item.chunk.text, "metadata": item.chunk.metadata}
                for item in trace.candidates
            ],
            "evidence": [item.chunk.chunk_id for item in trace.evidence],
            "prompt": trace.prompt,
            "answer": trace.answer,
            "citations": trace.citations,
            "status": trace.status,
            "runtime": trace.runtime,
        }

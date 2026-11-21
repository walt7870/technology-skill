"""Separate governed teaching path; old unrestricted debug Trace stays separate."""

from collections import OrderedDict
import copy
from datetime import date
import json
import threading
import uuid

from .access import AccessDenied, LocalSessions, ScopedOrderReader, can_read_document
from .generation import compose_prompt
from .models import Chunk
from .retrieval import InMemoryIndex


class GovernedCustomerService:
    def __init__(self, sessions: LocalSessions, orders: ScopedOrderReader, embedder, answerer, documents=()):
        self.sessions, self.orders = sessions, orders
        self.embedder, self.answerer = embedder, answerer
        self._lock = threading.RLock()
        self._documents, self._epoch = (), 0
        self._cache, self._traces = OrderedDict(), OrderedDict()
        self.events = []
        self.replace_documents(documents)

    def replace_documents(self, documents):
        """Trusted ingestion only; never mount this method as an unauthenticated endpoint."""
        snapshot = []
        ids = set()
        for document in documents:
            if not isinstance(document, Chunk) or not document.text.strip() or document.chunk_id in ids:
                raise ValueError("Invalid or duplicate knowledge document")
            ids.add(document.chunk_id)
            snapshot.append(copy.deepcopy(document))
        with self._lock:
            self._documents = tuple(snapshot)
            self._epoch += 1
            self._cache.clear()
            # Historical evidence IDs are no longer served after knowledge deletion/update.
            self._traces.clear()

    def _record(self, principal, operation, outcome, evidence=(), cached=False):
        trace_id = "secure-"+uuid.uuid4().hex
        public = {"trace_id": trace_id, "operation": operation, "outcome": outcome,
                  "knowledge_epoch": self._epoch, "evidence": [{"id": x.chunk.chunk_id, "version": x.chunk.metadata.get("version")} for x in evidence],
                  "cached": cached}
        self._traces[trace_id] = (principal, public)
        while len(self._traces) > 100:
            self._traces.popitem(last=False)
        self.events.append({"trace_id": trace_id, "operation": operation, "outcome": outcome, "knowledge_epoch": self._epoch})
        self.events = self.events[-100:]
        return trace_id

    def trace(self, token, trace_id):
        principal = self.sessions.authenticate(token)
        with self._lock:
            owner, trace = self._traces.get(trace_id, (None, None))
            if owner != principal:
                raise AccessDenied("Trace unavailable")
            return copy.deepcopy(trace)

    def request(self, token, payload, as_of="2026-10-03"):
        principal = self.sessions.authenticate(token)
        if not isinstance(payload, dict) or payload.get("operation") not in {"order_status", "policy_question"}:
            raise AccessDenied("Unsupported operation")
        operation = payload["operation"]
        with self._lock:
            if operation == "order_status":
                if set(payload) != {"operation", "order_id"}:
                    raise ValueError("Invalid order request")
                try:
                    order = self.orders.execute(principal, operation, {"order_id": payload["order_id"]})
                except AccessDenied:
                    self._record(principal, operation, "denied")
                    raise
                trace_id = self._record(principal, operation, "allowed")
                return {"status": "answer", "order": order, "trace_id": trace_id, "model_called": False}
            if set(payload) != {"operation", "question"}:
                raise ValueError("Invalid policy request")
            question = payload["question"]
            if not isinstance(question, str) or not question.strip() or len(question) > 2000:
                raise ValueError("Invalid question")
            day = date.fromisoformat(as_of).isoformat()
            key = (principal, self._epoch, day, question)
            if key in self._cache:
                result, evidence = copy.deepcopy(self._cache[key])
                trace_id = self._record(principal, operation, result["status"], evidence, cached=True)
                return {**result, "trace_id": trace_id, "cached": True, "model_called": False}
            allowed = [copy.deepcopy(d) for d in self._documents if can_read_document(principal, d.metadata, day)]
            # Select ACL/time scope before any private text reaches request encoding or generation.
            index = InMemoryIndex(self.embedder)
            index.upsert(allowed)
            evidence = index.search(question, top_k=3, as_of=day) if allowed else []
            if not evidence:
                result = {"status": "refuse", "answer": "当前授权资料没有足够依据。", "citations": [], "model_called": False}
            else:
                prompt = compose_prompt(question, evidence)
                try:
                    reply = self.answerer.answer(question, evidence, prompt)
                except RuntimeError:
                    self._record(principal, operation, "model_error", evidence)
                    raise
                allowed_ids = {x.chunk.chunk_id for x in evidence}
                if reply.status not in {"answer", "clarify", "refuse"} or not isinstance(reply.text, str) or not reply.text.strip() or not isinstance(reply.citations, list) or any(not isinstance(c, str) or c not in allowed_ids for c in reply.citations) or reply.status == "answer" and not reply.citations or reply.status == "refuse" and reply.citations:
                    self._record(principal, operation, "invalid_output", evidence)
                    raise RuntimeError("Invalid structured model output")
                result = {"status": reply.status, "answer": reply.text, "citations": reply.citations, "model_called": True}
            self._cache[key] = copy.deepcopy((result, evidence))
            while len(self._cache) > 100:
                self._cache.popitem(last=False)
            trace_id = self._record(principal, operation, result["status"], evidence)
            return {**result, "trace_id": trace_id, "cached": False}

    def describe(self):
        with self._lock:
            return {"scope": "loopback synthetic teaching sessions, not a production login provider", "knowledge_epoch": self._epoch,
                    "tools": ["order_status"], "embedding": self.embedder.description, "generation": self.answerer.description,
                    "trace_fields": ["trace_id", "operation", "outcome", "knowledge_epoch", "evidence", "cached"]}

    def event_json(self):
        with self._lock:
            return json.dumps(self.events, ensure_ascii=False)

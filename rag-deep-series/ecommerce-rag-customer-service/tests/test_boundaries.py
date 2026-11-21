import http.client
import json
import threading
import unittest
from pathlib import Path

from app.api.server import make_server
from app.ingestion import chunk_documents, load_policy_documents
from app.local_models import ModelOutputError, parse_answer
from app.models import Chunk, Document, SearchResult
from app.retrieval import TeachingEmbedder, cosine
from app.service import CustomerServiceRAG


ROOT = Path(__file__).resolve().parents[1]


class IngestionAndRetrievalTests(unittest.TestCase):
    def setUp(self):
        self.service = CustomerServiceRAG(mode="simulation")
        self.service.ingest(ROOT / "data")

    def test_policy_headers_are_metadata_not_search_content(self):
        documents = load_policy_documents(ROOT / "data/policies")
        self.assertTrue(all(not doc.text.startswith("topic:") for doc in documents))
        for chunk in chunk_documents(documents):
            original = (ROOT / "data/policies" / chunk.metadata["source"]).read_text(encoding="utf-8")
            span = chunk.metadata["source_span"]
            self.assertEqual(original[span["start"]:span["end"]], chunk.text)

    def test_spans_survive_whitespace_and_duplicate_paragraphs(self):
        raw = "  abc def  \n\n  abc def  \n"
        document = Document("sample", raw, {})
        for chunk in chunk_documents([document], max_chars=4):
            span = chunk.metadata["source_span"]
            self.assertEqual(raw[span["start"]:span["end"]], chunk.text)

    def test_current_and_historical_policy_intervals(self):
        for as_of, expected in [("2025-12-31", "return-v1"), ("2026-01-01", "return-v2")]:
            results = self.service.search("退货条件", filters={"topic": "return"}, as_of=as_of)
            self.assertTrue(results)
            self.assertEqual({item.chunk.document_id for item in results}, {expected})

    def test_simulation_vectors_normalized_and_dimensions_checked(self):
        vector = TeachingEmbedder().encode("退货条件")
        self.assertAlmostEqual(sum(x*x for x in vector), 1)
        with self.assertRaises(ValueError):
            cosine([1, 2], [1])

    def test_invalid_questions_and_candidate_limits(self):
        for question in [None, [], "", "  ", "x" * 2001]:
            with self.subTest(question=str(question)[:20]), self.assertRaises(ValueError):
                self.service.chat(question)
        for top_k in [0, -1, 21, True, 2.5, "3"]:
            with self.subTest(top_k=top_k), self.assertRaises(ValueError):
                self.service.search("退货", top_k=top_k)

    def test_order_digits_do_not_bypass_tool_boundary(self):
        result = self.service.chat("订单 123456 到哪里了？")
        trace = self.service.trace_json(result.trace_id)
        self.assertTrue(result.needs_clarification)
        self.assertEqual(trace["candidates"], [])
        self.assertFalse(trace["runtime"]["model_called"])
        self.assertIn("尚未接入", result.answer)

    def test_simulation_has_only_the_evidence_actually_used(self):
        result = self.service.chat("退货条件是什么？")
        trace = self.service.trace_json(result.trace_id)
        self.assertEqual(result.citations, [trace["candidates"][0]["chunk_id"]])
        self.assertEqual(trace["runtime"]["generation"]["backend"], "template-simulation")

    def test_trace_cache_is_bounded(self):
        for _ in range(102):
            self.service.chat("订单号123456")
        self.assertEqual(len(self.service.traces), 100)

    def test_model_failure_preserves_diagnostic_trace_without_fallback(self):
        class FailingAnswerer:
            description = {"backend": "failure-test"}

            def answer(self, *args):
                raise ModelOutputError("Invalid model response")

        self.service.answerer = FailingAnswerer()
        with self.assertRaises(ModelOutputError) as raised:
            self.service.chat("退货条件")
        trace = self.service.trace_json(raised.exception.trace_id)
        self.assertEqual(trace["status"], "error")
        self.assertEqual(trace["answer"], "")
        self.assertTrue(trace["prompt"])
        self.assertTrue(trace["candidates"])


class ModelOutputTests(unittest.TestCase):
    evidence = [SearchResult(Chunk("policy#0", "policy", "规则", {}), 0.8)]

    def test_accepts_grounded_structured_output(self):
        reply = parse_answer('{"status":"answer","answer":"规则答复","citations":["policy#0","policy#0"]}', self.evidence)
        self.assertEqual(reply.citations, ["policy#0"])

    def test_rejects_invented_or_missing_citations(self):
        for raw in [
            '{"status":"answer","answer":"答复","citations":["not-provided"]}',
            '{"status":"answer","answer":"答复","citations":[]}',
            '{"status":"refuse","answer":"不清楚","citations":["policy#0"]}',
            '{"status":[],"answer":"不清楚","citations":[]}',
            '[]', 'not JSON',
        ]:
            with self.subTest(raw=raw), self.assertRaises(ModelOutputError):
                parse_answer(raw, self.evidence)


class HttpBoundaryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.service = CustomerServiceRAG(mode="simulation")
        cls.service.ingest(ROOT / "data")
        cls.server = make_server(cls.service, port=0)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=3)

    def request(self, method, path, body=None, headers=None):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        try:
            if isinstance(body, str):
                body = body.encode("utf-8")
            connection.request(method, path, body, headers or {})
            response = connection.getresponse()
            return response.status, json.loads(response.read())
        finally:
            connection.close()

    def test_health_exposes_actual_backend(self):
        status, payload = self.request("GET", "/health")
        self.assertEqual(status, 200)
        self.assertEqual(payload["mode"], "simulation")
        self.assertGreater(payload["indexed_chunks"], 0)

    def test_valid_chat_and_trace(self):
        status, payload = self.request("POST", "/chat", json.dumps({"question": "退货条件"}), {"Content-Type": "application/json"})
        self.assertEqual(status, 200)
        status, trace = self.request("GET", "/traces/" + payload["trace_id"])
        self.assertEqual(status, 200)
        self.assertEqual(trace["answer"], payload["answer"])

    def test_invalid_body_and_types(self):
        for body in ['[]', '{bad', '{}', '{"question":1}', '{"question":"退货","top_k":true}', 'x' * 16385]:
            with self.subTest(body=body[:50]):
                status, _ = self.request("POST", "/chat", body, {"Content-Type": "application/json"})
                self.assertEqual(status, 400)

    def test_unknown_trace(self):
        status, payload = self.request("GET", "/traces/missing")
        self.assertEqual(status, 404)

    def test_non_local_origin_and_host_rejected(self):
        for headers in [{"Host": "attacker.invalid"}, {"Origin": "https://attacker.invalid"}]:
            status, _ = self.request("GET", "/health", headers=headers)
            self.assertEqual(status, 403)


if __name__ == "__main__":
    unittest.main()

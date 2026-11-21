import json
import unittest

from app.access import AccessDenied, LocalSessions, Principal, ScopedOrderReader, TeachingOrder
from app.governed import GovernedCustomerService
from app.models import Answer, Chunk
from app.retrieval import TeachingEmbedder


def document(id_, text, owner=None, tenant="shop-a", start="2026-10-03", end=None, version="v1"):
    return Chunk(id_, id_, text, {"tenant": tenant, "owner": owner, "visibility": "owner-private" if owner else "tenant-public", "effective_from": start, "effective_to": end, "version": version, "source": "synthetic"})


class CaptureAnswerer:
    description = {"backend": "capture-test-double-not-real-llm"}

    def __init__(self):
        self.prompts = []

    def answer(self, question, evidence, prompt):
        self.prompts.append(prompt)
        return Answer(evidence[0].chunk.text, [evidence[0].chunk.chunk_id], "answer")


class GovernedTests(unittest.TestCase):
    def setUp(self):
        self.sessions = LocalSessions()
        self.a = self.sessions.issue_for_local_demo(Principal("shop-a", "customer-a"))
        self.b = self.sessions.issue_for_local_demo(Principal("shop-a", "customer-b"))
        self.other = self.sessions.issue_for_local_demo(Principal("shop-b", "customer-a"))
        self.answerer = CaptureAnswerer()
        self.orders = ScopedOrderReader([TeachingOrder("shop-a", "customer-a", "A001", "CUP-01", "paid", address="PRIVATE-ADDRESS")])
        self.docs = [document("public", "退货规则只说明申请，不能批准退款。"), document("private-b", "PRIVATE-B-SENTINEL 退货特殊记录", owner="customer-b")]
        self.service = GovernedCustomerService(self.sessions, self.orders, TeachingEmbedder(), self.answerer, self.docs)
        self.query = {"operation": "policy_question", "question": "退货规则是什么？"}

    def test_hidden_documents_never_in_prompt(self):
        self.service.request(self.a, self.query)
        self.assertNotIn("PRIVATE-B-SENTINEL", self.answerer.prompts[0])
        self.assertNotIn(self.a, self.answerer.prompts[0])

    def test_tenant_has_no_authorized_documents(self):
        result = self.service.request(self.other, self.query)
        self.assertEqual(result["status"], "refuse")
        self.assertEqual(len(self.answerer.prompts), 0)

    def test_cache_is_principal_scoped_and_does_not_claim_new_call(self):
        first = self.service.request(self.b, self.query)
        second = self.service.request(self.b, self.query)
        self.assertTrue(second["cached"])
        self.assertFalse(second["model_called"])
        self.assertNotEqual(first["trace_id"], second["trace_id"])
        third = self.service.request(self.a, self.query)
        self.assertFalse(third["cached"])
        self.assertNotIn("PRIVATE-B-SENTINEL", self.answerer.prompts[-1])

    def test_cache_does_not_bypass_revocation(self):
        self.service.request(self.a, self.query)
        self.sessions.revoke(self.a)
        with self.assertRaises(AccessDenied):
            self.service.request(self.a, self.query)

    def test_trace_owner_and_minimized_logs(self):
        result = self.service.request(self.a, self.query)
        trace = self.service.trace(self.a, result["trace_id"])
        self.assertEqual(set(trace), {"trace_id", "operation", "outcome", "knowledge_epoch", "evidence", "cached"})
        with self.assertRaises(AccessDenied):
            self.service.trace(self.b, result["trace_id"])
        for text in [self.a, self.b, self.query["question"], "PRIVATE-B-SENTINEL", "PRIVATE-ADDRESS", "prompt"]:
            self.assertNotIn(text, self.service.event_json()+json.dumps(trace, ensure_ascii=False))

    def test_deleted_knowledge_and_old_trace_not_served(self):
        old = self.service.request(self.a, self.query)
        self.service.replace_documents([])
        result = self.service.request(self.a, self.query)
        self.assertEqual(result["citations"], [])
        self.assertFalse(result["cached"])
        with self.assertRaises(AccessDenied):
            self.service.trace(self.a, old["trace_id"])

    def test_half_open_policy_update_and_cache_version(self):
        olddoc = document("old", "旧规则为七天。", start="2026-09-01", end="2026-10-03", version="old")
        newdoc = document("new", "新规则为十天。", start="2026-10-03", version="new")
        self.service.replace_documents([olddoc, newdoc])
        first = self.service.request(self.a, self.query, as_of="2026-10-02")
        second = self.service.request(self.a, self.query, as_of="2026-10-03")
        self.assertEqual(first["citations"], ["old"])
        self.assertEqual(second["citations"], ["new"])
        self.assertFalse(second["cached"])
        self.service.replace_documents([document("latest", "更新后规则为十二天。", version="latest")])
        self.assertEqual(self.service.request(self.a, self.query)["citations"], ["latest"])

    def test_order_read_is_not_a_model_task(self):
        result = self.service.request(self.a, {"operation": "order_status", "order_id": "A001"})
        self.assertFalse(result["model_called"])
        self.assertNotIn("address", result["order"])
        self.assertEqual(self.answerer.prompts, [])
        with self.assertRaises(AccessDenied):
            self.service.request(self.b, {"operation": "order_status", "order_id": "A001"})
        self.assertEqual(self.orders.successful_reads, 1)

    def test_spoofing_and_write_operations_rejected(self):
        for payload in [{**self.query, "subject": "customer-b"}, {**self.query, "filters": {"owner": "customer-b"}}, {"operation": "order_status", "order_id": "A001", "owner": "customer-a"}]:
            with self.subTest(payload=payload), self.assertRaises(ValueError):
                self.service.request(self.a, payload)
        with self.assertRaises(AccessDenied):
            self.service.request(self.a, {"operation": "refund", "order_id": "A001"})
        self.assertEqual(self.orders.successful_reads, 0)

    def test_caller_cannot_mutate_ingested_metadata(self):
        self.docs[1].metadata["owner"] = "customer-a"
        self.service.request(self.a, self.query)
        self.assertNotIn("PRIVATE-B-SENTINEL", self.answerer.prompts[-1])

    def test_invalid_or_failed_model_output_fail_closed(self):
        self.answerer.answer = lambda *args: Answer("bad", ["private-b"], "answer")
        with self.assertRaises(RuntimeError):
            self.service.request(self.a, self.query)
        self.assertEqual(self.service.events[-1]["outcome"], "invalid_output")
        self.assertFalse(self.service._cache)
        def unavailable(*args):
            raise RuntimeError("backend offline")
        self.answerer.answer = unavailable
        with self.assertRaises(RuntimeError):
            self.service.request(self.a, self.query)
        self.assertEqual(self.service.events[-1]["outcome"], "model_error")
        self.assertFalse(self.service._cache)


if __name__ == "__main__":
    unittest.main()

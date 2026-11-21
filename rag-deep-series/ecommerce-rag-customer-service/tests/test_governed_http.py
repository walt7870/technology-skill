import http.client
import json
import threading
import unittest

from app.access import LocalSessions, Principal, ScopedOrderReader, TeachingOrder
from app.api.governed_server import make_governed_server
from app.governed import GovernedCustomerService
from app.models import Answer, Chunk
from app.retrieval import TeachingEmbedder


class HttpAnswerer:
    description = {"backend": "http-test-double"}

    def answer(self, question, evidence, prompt):
        return Answer("当前资料说明申请规则。", [evidence[0].chunk.chunk_id], "answer")


class GovernedHTTPTests(unittest.TestCase):
    def setUp(self):
        self.sessions = LocalSessions()
        self.a = self.sessions.issue_for_local_demo(Principal("shop-a", "customer-a"))
        self.b = self.sessions.issue_for_local_demo(Principal("shop-a", "customer-b"))
        self.orders = ScopedOrderReader([TeachingOrder("shop-a", "customer-a", "A001", "CUP-01", "paid")])
        chunk = Chunk("rule", "rule", "退货申请规则。", {"tenant": "shop-a", "owner": None, "visibility": "tenant-public", "effective_from": "2026-10-03", "version": "v1"})
        self.service = GovernedCustomerService(self.sessions, self.orders, TeachingEmbedder(), HttpAnswerer(), [chunk])
        self.server = make_governed_server(self.service, port=0)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()

    def request(self, method="POST", path="/request", payload=None, token=None, headers=None):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        request_headers = {"Content-Type": "application/json", **(headers or {})}
        if token is not None:
            request_headers["Authorization"] = "Bearer "+token
        body = json.dumps(payload, ensure_ascii=False).encode() if payload is not None else None
        connection.request(method, path, body=body, headers=request_headers)
        response = connection.getresponse()
        result = (response.status, json.loads(response.read()), response.getheader("Cache-Control"))
        connection.close()
        return result

    def test_real_http_order_and_no_store(self):
        status, result, cache = self.request(payload={"operation": "order_status", "order_id": "A001"}, token=self.a)
        self.assertEqual(status, 200)
        self.assertEqual(cache, "no-store")
        self.assertEqual(result["order"]["status"], "paid")
        self.assertFalse(result["model_called"])

    def test_missing_forged_revoked_sessions(self):
        payload = {"operation": "order_status", "order_id": "A001"}
        for token in [None, "not-a-session-value"*2]:
            self.assertEqual(self.request(payload=payload, token=token)[0], 403)
        self.sessions.revoke(self.a)
        self.assertEqual(self.request(payload=payload, token=self.a)[0], 403)
        self.assertEqual(self.orders.successful_reads, 0)

    def test_other_owner_and_absent_same_response(self):
        responses = [self.request(payload={"operation": "order_status", "order_id": id_}, token=self.b)[:2] for id_ in ["A001", "MISSING"]]
        self.assertEqual(responses[0], responses[1])
        self.assertEqual(responses[0][0], 403)
        self.assertEqual(self.orders.successful_reads, 0)

    def test_body_spoofing_unknown_and_write_operations(self):
        payload = {"operation": "order_status", "order_id": "A001", "owner": "customer-a"}
        self.assertEqual(self.request(payload=payload, token=self.b)[0], 400)
        self.assertEqual(self.request(payload={"operation": "refund", "order_id": "A001"}, token=self.a)[0], 403)
        self.assertEqual(self.request(path="/ingest", payload={}, token=self.a)[0], 404)

    def test_trace_has_owner_scope(self):
        result = self.request(payload={"operation": "policy_question", "question": "退货？"}, token=self.a)[1]
        path = "/traces/"+result["trace_id"]
        self.assertEqual(self.request("GET", path, token=self.a)[0], 200)
        self.assertEqual(self.request("GET", path, token=self.b)[0], 403)
        self.assertEqual(self.request("GET", path)[0], 403)

    def test_nonlocal_host_and_origin(self):
        for headers in [{"Host": "example.org"}, {"Origin": "https://example.org"}]:
            self.assertEqual(self.request(payload={}, token=self.a, headers=headers)[0], 403)

    def test_model_failure_is_not_simulated(self):
        def fail(*args):
            raise RuntimeError("offline")
        self.service.answerer.answer = fail
        status, result, _ = self.request(payload={"operation": "policy_question", "question": "退货？"}, token=self.a)
        self.assertEqual(status, 503)
        self.assertEqual(result["error"], "model_unavailable_or_invalid_output")


if __name__ == "__main__":
    unittest.main()

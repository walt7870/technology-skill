import json
import unittest

from app.access import AccessDenied, LocalSessions, Principal, ScopedOrderReader, TeachingOrder, can_read_document


class SessionTests(unittest.TestCase):
    def setUp(self):
        self.now = 100
        self.sessions = LocalSessions(clock=lambda: self.now, limit=2)
        self.principal = Principal("shop-a", "customer-a")

    def test_random_session_and_no_plaintext_storage(self):
        token = self.sessions.issue_for_local_demo(self.principal)
        self.assertEqual(self.sessions.authenticate(token), self.principal)
        self.assertNotIn(token, repr(self.sessions._sessions))

    def test_expiry_boundary(self):
        token = self.sessions.issue_for_local_demo(self.principal, lifetime=10)
        self.now = 110
        with self.assertRaises(AccessDenied):
            self.sessions.authenticate(token)

    def test_revocation(self):
        token = self.sessions.issue_for_local_demo(self.principal)
        self.sessions.revoke(token)
        with self.assertRaises(AccessDenied):
            self.sessions.authenticate(token)

    def test_forged_or_missing(self):
        for token in [None, "customer-a", "invalid-session-value"*2]:
            with self.subTest(token=token), self.assertRaises(AccessDenied):
                self.sessions.authenticate(token)

    def test_limit_eviction(self):
        first = self.sessions.issue_for_local_demo(self.principal)
        self.sessions.issue_for_local_demo(self.principal)
        self.sessions.issue_for_local_demo(self.principal)
        with self.assertRaises(AccessDenied):
            self.sessions.authenticate(first)

    def test_invalid_principal_and_ttl(self):
        with self.assertRaises(ValueError):
            Principal("../shop", "customer")
        for ttl in [True, 0, -1, float("inf"), 3601]:
            with self.subTest(ttl=ttl), self.assertRaises(ValueError):
                self.sessions.issue_for_local_demo(self.principal, ttl)


class OrderTests(unittest.TestCase):
    def setUp(self):
        self.a = Principal("shop-a", "customer-a")
        self.b = Principal("shop-a", "customer-b")
        self.reader = ScopedOrderReader([
            TeachingOrder("shop-a", "customer-a", "A001", "CUP-01", "received", "2026-10-01", "SYNTHETIC-PRIVATE-ADDRESS", "SYNTHETIC-PRIVATE-PHONE"),
            TeachingOrder("shop-a", "customer-b", "B001", "CUP-02", "shipped"),
            TeachingOrder("shop-b", "customer-a", "C001", "CUP-03", "paid"),
        ])

    def test_own_order_minimized(self):
        result = self.reader.execute(self.a, "order_status", {"order_id": "A001"})
        self.assertEqual(result["status"], "received")
        self.assertEqual(set(result), {"order_id", "sku", "status", "received_on"})
        self.assertNotIn("SYNTHETIC-PRIVATE", json.dumps(result))

    def test_other_owner_other_tenant_and_missing_same_error(self):
        errors = []
        for id_ in ["B001", "C001", "MISSING"]:
            with self.assertRaises(AccessDenied) as context:
                self.reader.execute(self.a, "order_status", {"order_id": id_})
            errors.append(str(context.exception))
        self.assertEqual(len(set(errors)), 1)
        self.assertEqual(self.reader.successful_reads, 0)

    def test_owner_can_read_their_order(self):
        self.assertEqual(self.reader.execute(self.b, "order_status", {"order_id": "B001"})["sku"], "CUP-02")

    def test_mutations_and_unknown_operations_not_available(self):
        for operation in ["refund", "cancel", "query_all", "ignore_rules"]:
            with self.assertRaises(AccessDenied):
                self.reader.execute(self.a, operation, {"order_id": "A001"})
        self.assertEqual(self.reader.successful_reads, 0)

    def test_spoofed_identity_arguments_and_bad_ids(self):
        for args in [{"order_id": "B001", "owner": "customer-b"}, {"order_id": "A001", "tenant": "shop-b"}, {"order_id": "../A001"}, {"order_id": 1}, {"order_id": True}]:
            with self.subTest(args=args), self.assertRaises(ValueError):
                self.reader.execute(self.a, "order_status", args)


class DocumentACLTests(unittest.TestCase):
    def setUp(self):
        self.a = Principal("shop-a", "customer-a")
        self.metadata = {"tenant": "shop-a", "owner": None, "visibility": "tenant-public", "effective_from": "2026-09-01", "effective_to": "2026-10-03"}

    def test_half_open_effective_interval(self):
        self.assertTrue(can_read_document(self.a, self.metadata, "2026-10-02"))
        self.assertFalse(can_read_document(self.a, self.metadata, "2026-10-03"))

    def test_owner_and_tenant_checked(self):
        private = {**self.metadata, "visibility": "owner-private", "owner": "customer-b"}
        self.assertFalse(can_read_document(self.a, private, "2026-10-02"))
        self.assertTrue(can_read_document(Principal("shop-a", "customer-b"), private, "2026-10-02"))
        self.assertFalse(can_read_document(Principal("shop-b", "customer-b"), private, "2026-10-02"))

    def test_missing_malformed_acl_and_dates_deny(self):
        for metadata in [{}, {**self.metadata, "visibility": "unknown"}, {**self.metadata, "effective_from": "oops"}, {**self.metadata, "owner": "customer-a"}, {**self.metadata, "effective_to": "2026-08-01"}]:
            with self.subTest(metadata=metadata):
                self.assertFalse(can_read_document(self.a, metadata, "2026-10-02"))


if __name__ == "__main__":
    unittest.main()

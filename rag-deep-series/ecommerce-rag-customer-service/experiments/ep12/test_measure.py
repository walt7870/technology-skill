import unittest

from measure import latency_summary, mechanical_review, percentile


class MeasureTests(unittest.TestCase):
    def test_nearest_rank_not_interpolation(self):
        self.assertEqual(percentile(list(range(1, 31)), .5), 15)
        self.assertEqual(percentile(list(range(1, 31)), .95), 29)

    def test_failures_not_dropped_from_latency(self):
        result = latency_summary([{"elapsed_ms": 10, "http_status": 200}, {"elapsed_ms": 100, "http_status": 503}])
        self.assertEqual(result["http_failures"], 1)
        self.assertEqual(result["p95_ms"], 100)

    def test_invalid_samples(self):
        for samples in [[], [float("nan")], [-1]]:
            with self.assertRaises(ValueError):
                percentile(samples, .95)

    def test_literal_flags_do_not_claim_semantic_pass(self):
        review = mechanical_review({"status": "answer", "must": ["十"], "gold": ["policy"]},
                                   {"http_status": 200, "result": {"status": "answer", "answer": "十天内直接退款"}, "selected_ids": ["policy"]})
        self.assertTrue(review["required_literals"]["十"])
        self.assertNotIn("business_pass", review)


if __name__ == "__main__":
    unittest.main()

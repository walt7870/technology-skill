import unittest
from pathlib import Path

from app.service import CustomerServiceRAG


ROOT = Path(__file__).resolve().parents[1]


class CustomerServiceRAGTests(unittest.TestCase):
    def setUp(self) -> None:
        self.service = CustomerServiceRAG()
        self.assertGreater(self.service.ingest(ROOT / "data"), 0)

    def test_returns_policy_with_citation(self) -> None:
        result = self.service.chat("签收后多久可以无理由退货？")
        self.assertFalse(result.refuse)
        self.assertTrue(result.citations)
        self.assertIn("退换货", result.answer)

    def test_trace_contains_candidates_prompt_and_answer(self) -> None:
        result = self.service.chat("随行保温杯多久能到？")
        trace = self.service.trace_json(result.trace_id)
        self.assertTrue(trace["candidates"])
        self.assertIn("证据", trace["prompt"])
        self.assertEqual(trace["answer"], result.answer)

    def test_unknown_question_is_not_invented(self) -> None:
        result = self.service.chat("我的真实订单现在到哪里了？")
        self.assertTrue(result.needs_clarification)
        self.assertEqual(result.citations, [])


if __name__ == "__main__":
    unittest.main()

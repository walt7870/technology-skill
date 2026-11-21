import math
import unittest

from metrics import scores, select_context


class MetricsTests(unittest.TestCase):
    def test_two_gold_documents(self):
        result = scores(["other", "a", "b"], ["a", "b"])
        self.assertEqual(result["recall"], 1)
        self.assertEqual(result["rr"], .5)
        self.assertAlmostEqual(result["ndcg"], (1/math.log2(3)+.5)/(1+1/math.log2(3)))

    def test_partial_and_missing(self):
        self.assertEqual(scores(["a"], ["a", "b"])["recall"], .5)
        self.assertEqual(scores(["x"], ["a"]), {"recall": 0, "rr": 0, "ndcg": 0})

    def test_invalid_metrics_rejected(self):
        for ranking, gold, k in [(["a", "a"], ["a"], 3), (["a"], [], 3), (["a"], ["a", "a"], 3), (["a"], ["a"], True)]:
            with self.assertRaises(ValueError):
                scores(ranking, gold, k)

    def test_duplicate_text_and_whole_document_budget(self):
        documents = [{"id": "a", "text": "condition"}, {"id": "copy", "text": " condition "}, {"id": "b", "text": "other"}]
        result = select_context(documents, lambda d: 4, 7)
        self.assertEqual([d["id"] for d in result["documents"]], ["a"])
        self.assertEqual([d["action"] for d in result["decisions"]], ["selected", "duplicate", "budget"])
        self.assertEqual(result["used_tokens"], 4)
        self.assertEqual(documents[0]["text"], "condition")

    def test_empty_zero_and_invalid_budget(self):
        self.assertEqual(select_context([], lambda d: 0, 0)["documents"], [])
        with self.assertRaises(ValueError):
            select_context([], lambda d: 0, -1)


if __name__ == "__main__":
    unittest.main()

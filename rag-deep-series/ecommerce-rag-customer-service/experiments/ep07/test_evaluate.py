import copy
import math
import unittest

from dataset import dataset
from evaluate import parse_output, retrieval_scores, validate_dataset


class EvaluationTests(unittest.TestCase):
    def test_multi_gold_not_hit_rate(self):
        s = retrieval_scores(["a", "x", "y"], ["a", "b"], 3)
        self.assertEqual(s["recall"], .5)
        self.assertTrue(s["hit"])
        self.assertFalse(s["all_gold"])
        self.assertEqual(s["rr"], 1)

    def test_binary_ndcg(self):
        s = retrieval_scores(["x", "a", "b"], ["a", "b"], 3)
        self.assertAlmostEqual(s["ndcg"], (1/math.log2(3)+.5)/(1+1/math.log2(3)))
        self.assertEqual(s["rr"], .5)

    def test_empty_gold_not_perfect(self):
        self.assertTrue(all(v is None for v in retrieval_scores(["x"], [], 3).values()))

    def test_invalid_inputs(self):
        for ranking, gold, k in [(["a", "a"], ["a"], 3), ([], ["a", "a"], 3), ([], ["a"], True)]:
            with self.assertRaises(ValueError):
                retrieval_scores(ranking, gold, k)

    def test_schema_does_not_check_truth(self):
        p = parse_output('{"status":"answer","answer":"保证已退款","citations":["a"]}', [{"id": "a", "text": "不可批准"}])
        self.assertEqual(p["answer"], "保证已退款")

    def test_invalid_citation(self):
        with self.assertRaises(ValueError):
            parse_output('{"status":"answer","answer":"答复","citations":["[a]"]}', [{"id": "a"}])

    def test_split_freeze(self):
        d = dataset()
        self.assertEqual(validate_dataset(d), {"travel": "dev", "glass": "validation", "engrave": "test"})
        self.assertEqual([sum(c["split"] == s for c in d["cases"]) for s in ["dev", "validation", "test"]], [3, 3, 8])

    def test_group_leak_rejected(self):
        d = copy.deepcopy(dataset())
        d["cases"][0]["split"] = "test"
        with self.assertRaises(ValueError):
            validate_dataset(d)

    def test_gold_boundary(self):
        d = dataset()
        d["cases"][0]["gold_ids"] = ["glass-clean"]
        with self.assertRaises(ValueError):
            validate_dataset(d)


if __name__ == "__main__":
    unittest.main()

import math
import unittest

from rank_bm25 import BM25Okapi
from search import corpus, current, reciprocal_rank_fusion, tokenize


class SearchTests(unittest.TestCase):
    def test_sku_is_single_token(self):
        self.assertIn("sku-lamp-002", tokenize("查 SKU-LAMP-002 保修"))
        self.assertNotIn("002", tokenize("SKU-LAMP-002"))

    def test_chinese_words_are_tokenized(self):
        self.assertIn("保温杯", tokenize("保温杯退货申请"))

    def test_dates_are_half_open(self):
        doc = {"effective_from": "2025-01-01", "effective_to": "2026-01-01"}
        self.assertTrue(current(doc, "2025-12-31"))
        self.assertFalse(current(doc, "2026-01-01"))

    def test_current_filter_excludes_old_policy(self):
        ids = [d["id"] for d in corpus() if current(d, "2026-10-03")]
        self.assertNotIn("return-old", ids)
        self.assertIn("return-current", ids)

    def test_rrf_known_example(self):
        ranking, scores = reciprocal_rank_fusion([["a", "b"], ["b", "c"]], constant=0)
        self.assertEqual(ranking, ["b", "a", "c"])
        self.assertEqual(scores["b"], 1.5)

    def test_rrf_tie_and_empty(self):
        self.assertEqual(reciprocal_rank_fusion([["b"], ["a"]])[0], ["a", "b"])
        self.assertEqual(reciprocal_rank_fusion([]), ([], {}))

    def test_rrf_rejects_bad_inputs(self):
        for c in [-1, True, 1.5]:
            with self.assertRaises(ValueError):
                reciprocal_rank_fusion([["a"]], c)
        with self.assertRaises(ValueError):
            reciprocal_rank_fusion([["a", "a"]])

    def test_library_bm25_matches_its_rare_term_formula(self):
        docs = [["rare", "rare", "common"], ["other", "common"], ["third", "common"]]
        bm = BM25Okapi(docs, k1=1.5, b=0.75)
        idf = math.log((3-1+0.5)/(1+0.5))
        expected = idf * 2 * 2.5 / (2+1.5*(1-0.75+0.75*3/(7/3)))
        self.assertAlmostEqual(bm.get_scores(["rare"])[0], expected)
        self.assertEqual(bm.get_scores(["unknown"]).tolist(), [0, 0, 0])

    def test_deterministic_unique_corpus(self):
        rows = corpus()
        self.assertEqual(rows, corpus())
        self.assertEqual(len(rows), len({d["id"] for d in rows}))


if __name__ == "__main__":
    unittest.main()

import unittest

import numpy as np

from run import rank


class DistanceTests(unittest.TestCase):
    def test_rank_ties_are_stable(self):
        self.assertEqual(rank(np.array([0.8, 0.8, 0.1])), [0, 1, 2])

    def test_normalized_identity(self):
        documents = np.array([[1.0, 0.0], [1.0, 1.0], [-1.0, 1.0]])
        documents /= np.linalg.norm(documents, axis=1)[:, None]
        query = np.array([1.0, 0.0])
        scores = documents @ query
        squared_l2 = np.sum((documents - query) ** 2, axis=1)
        np.testing.assert_allclose(squared_l2, 2 - 2 * scores, atol=1e-12)
        self.assertEqual(rank(scores), rank(-squared_l2))

    def test_without_normalization_inner_product_is_not_cosine(self):
        documents = np.array([[1.0, 0.0], [2.0, 2.0]])
        query = np.array([1.0, 0.0])
        dots = documents @ query
        cosine = dots / np.linalg.norm(documents, axis=1)
        self.assertNotEqual(rank(dots), rank(cosine))

    def test_gold_recall_is_not_question_hit_rate(self):
        ranking = [3, 4, 0]
        gold = {2, 3}
        self.assertEqual(len(set(ranking) & gold) / len(gold), 0.5)
        self.assertTrue(bool(set(ranking) & gold))


if __name__ == "__main__":
    unittest.main()

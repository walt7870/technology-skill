"""Isolated FAISS checks; do not import Torch into this process."""

import tempfile
import unittest
from pathlib import Path

import faiss
import numpy as np


class FaissTests(unittest.TestCase):
    def setUp(self):
        faiss.omp_set_num_threads(1)
        self.vectors = np.asarray([[1, 0, 0], [0, 1, 0], [0, 0, 1]], dtype=np.float32)
        self.query = np.asarray([[0.9, 0.3, 0.1]], dtype=np.float32)
        faiss.normalize_L2(self.query)

    def test_flat_matches_numpy_inner_product(self):
        index = faiss.IndexFlatIP(3)
        index.add(self.vectors)
        scores, ids = index.search(self.query, 3)
        expected = (self.query @ self.vectors.T)[0]
        order = np.argsort(-expected)
        np.testing.assert_array_equal(ids[0], order)
        np.testing.assert_allclose(scores[0], expected[order], atol=1e-6)

    def test_hnsw_parameters_and_serialization(self):
        index = faiss.IndexHNSWFlat(3, 16, faiss.METRIC_INNER_PRODUCT)
        index.hnsw.efConstruction = 40
        index.hnsw.efSearch = 64
        index.add(self.vectors)
        scores, ids = index.search(self.query, 3)
        self.assertEqual(ids[0].tolist(), [0, 1, 2])
        with tempfile.TemporaryDirectory(prefix="rag-faiss-test-") as temporary:
            file = Path(temporary) / "index.bin"
            faiss.write_index(index, str(file))
            loaded = faiss.read_index(str(file))
            self.assertEqual(loaded.ntotal, 3)
            self.assertEqual(loaded.hnsw.efSearch, 64)
            next_scores, next_ids = loaded.search(self.query, 3)
        np.testing.assert_array_equal(next_ids, ids)
        np.testing.assert_allclose(next_scores, scores)

    def test_empty_index_has_no_valid_neighbor(self):
        index = faiss.IndexFlatIP(3)
        _, ids = index.search(self.query, 3)
        self.assertEqual(ids[0].tolist(), [-1, -1, -1])

    def test_wrong_dimension_is_rejected(self):
        index = faiss.IndexFlatIP(3)
        with self.assertRaises(AssertionError):
            index.add(np.ones((2, 4), dtype=np.float32))


if __name__ == "__main__":
    unittest.main()

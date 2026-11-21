from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from app.local_models import E5Embedder, MLXAnswerer


class StartupTests(unittest.TestCase):
    def test_missing_embedding_errors_instead_of_simulation(self):
        with tempfile.TemporaryDirectory(prefix="rag-ep12-missing-") as directory:
            with self.assertRaises(FileNotFoundError):
                E5Embedder({"normalize": True, "local_dir": "missing"}, Path(directory))

    def test_missing_generation_errors_instead_of_template(self):
        with tempfile.TemporaryDirectory(prefix="rag-ep12-missing-") as directory:
            with self.assertRaises(FileNotFoundError):
                MLXAnswerer({"local_dir": "missing"}, Path(directory))


if __name__ == "__main__":
    unittest.main()

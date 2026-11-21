"""Isolated E5 process: never load FAISS and Torch OpenMP together on macOS."""

import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from app.local_models import E5Embedder


def main():
    request = json.loads(Path(sys.argv[1]).read_text())
    config = json.loads((ROOT / "model-config.json").read_text())["embedding"]
    embedder = E5Embedder(config, ROOT)
    documents = embedder.encode_documents(request["documents"])
    queries = [embedder.encode_query(q) for q in request["queries"]]
    Path(sys.argv[2]).write_text(json.dumps({"model": embedder.description, "documents": documents, "queries": queries}) + "\n")


if __name__ == "__main__":
    main()

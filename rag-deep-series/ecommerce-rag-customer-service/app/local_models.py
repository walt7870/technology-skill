import json
import threading
from pathlib import Path

from .models import Answer, SearchResult


class ModelOutputError(RuntimeError):
    pass


def parse_answer(raw: str, evidence: list[SearchResult]) -> Answer:
    value = raw.strip()
    if value.startswith("```json") and value.endswith("```"):
        value = value[7:-3].strip()
    try:
        payload = json.loads(value)
    except json.JSONDecodeError as exc:
        raise ModelOutputError("Model did not return valid JSON; no answer was accepted.") from exc
    if not isinstance(payload, dict):
        raise ModelOutputError("Model output must be a JSON object.")
    status, text, citations = payload.get("status"), payload.get("answer"), payload.get("citations")
    if not isinstance(status, str) or status not in {"answer", "clarify", "refuse"} or not isinstance(text, str) or not text.strip():
        raise ModelOutputError("Model output has invalid status or answer.")
    allowed = {item.chunk.chunk_id for item in evidence}
    if not isinstance(citations, list) or any(not isinstance(item, str) or item not in allowed for item in citations):
        raise ModelOutputError("Model cited evidence that was not provided.")
    if (status == "answer" and not citations) or (status == "refuse" and citations):
        raise ModelOutputError("Model output does not satisfy the citation contract.")
    return Answer(text.strip(), list(dict.fromkeys(citations)), status)


class E5Embedder:
    def __init__(self, config: dict, root: Path) -> None:
        if config["normalize"] is not True:
            raise ValueError("This exact cosine baseline requires normalized embeddings.")
        model_path = root / config["local_dir"]
        if not (model_path / "model.safetensors").is_file():
            raise FileNotFoundError("Embedding model missing. Run scripts/download_models.py first.")
        from sentence_transformers import SentenceTransformer

        self.model = SentenceTransformer(str(model_path), device=config["device"], local_files_only=True)
        self.model.max_seq_length = config["max_tokens"]
        self.dimensions = config["dimensions"]
        if self.model.get_embedding_dimension() != self.dimensions:
            raise ValueError("Model dimensions differ from model-config.json.")
        self.config = config
        self.description = {key: config[key] for key in ("repo_id", "revision", "dimensions", "max_tokens", "device")}
        self.description.update(backend="sentence-transformers", normalize=True)
        self._lock = threading.Lock()

    def _encode(self, texts: list[str], prefix: str) -> list[list[float]]:
        with self._lock:
            vectors = self.model.encode(
                [prefix + text for text in texts],
                normalize_embeddings=self.config["normalize"],
                batch_size=8,
                show_progress_bar=False,
                convert_to_numpy=True,
            )
        return vectors.tolist()

    def encode_query(self, text: str) -> list[float]:
        return self._encode([text], self.config["query_prefix"])[0]

    def encode_documents(self, texts: list[str]) -> list[list[float]]:
        return self._encode(texts, self.config["passage_prefix"])


class MLXAnswerer:
    def __init__(self, config: dict, root: Path) -> None:
        model_path = root / config["local_dir"]
        if not (model_path / "config.json").is_file() or not list(model_path.glob("*.safetensors")):
            raise FileNotFoundError("LLM missing. Run scripts/download_models.py first.")
        from mlx_lm import load

        self.model, self.tokenizer = load(str(model_path))
        self.max_tokens = config["max_tokens"]
        self.description = {"backend": "mlx-lm", "repo_id": config["repo_id"], "revision": config["revision"], "max_tokens": self.max_tokens, "temperature": 0}
        self._lock = threading.Lock()

    def answer(self, question: str, evidence: list[SearchResult], prompt: str) -> Answer:
        from mlx_lm import generate
        from mlx_lm.sample_utils import make_sampler

        formatted = self.tokenizer.apply_chat_template(
            json.loads(prompt), tokenize=False, add_generation_prompt=True
        )
        with self._lock:
            raw = generate(self.model, self.tokenizer, prompt=formatted, max_tokens=self.max_tokens, sampler=make_sampler(temp=0), verbose=False)
        return parse_answer(raw, evidence)

"""Check loss input semantics on toy tensors, not model fine-tuning quality."""

import hashlib
import importlib.metadata
import inspect
import json
from pathlib import Path

import torch
from sentence_transformers.sentence_transformer import losses


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    loss_fn = losses.MultipleNegativesRankingLoss(torch.nn.Identity(), scale=1.0)
    queries = torch.tensor([[1.0, 0.0], [0.0, 1.0]], requires_grad=True)
    positives = torch.tensor([[1.0, 0.0], [0.0, 1.0]], requires_grad=True)
    easy = torch.tensor([[-1.0, 0.0], [0.0, -1.0]], requires_grad=True)
    hard = torch.tensor([[0.99, 0.01], [0.01, 0.99]], requires_grad=True)
    pair_loss = loss_fn.compute_loss_from_embeddings([queries, positives], None)
    easy_loss = loss_fn.compute_loss_from_embeddings([queries, positives, easy], None)
    hard_loss = loss_fn.compute_loss_from_embeddings([queries, positives, hard], None)
    hard_loss.backward()
    assert hard_loss > easy_loss > pair_loss
    assert hard.grad is not None and hard.grad.abs().sum() > 0
    source = Path(inspect.getfile(losses.MultipleNegativesRankingLoss))
    report = {
        "scope": "Synthetic tensor loss API and gradient check only; no model fine-tuning or held-out quality test",
        "package_version": importlib.metadata.version("sentence-transformers"),
        "source": "sentence_transformers/sentence_transformer/losses/multiple_negatives_ranking.py",
        "source_sha256": hashlib.sha256(source.read_bytes()).hexdigest(),
        "columns": ["queries", "positives", "explicit_negatives"],
        "batch_size": 2, "candidate_count_with_negatives": 4,
        "pair_loss": pair_loss.item(), "easy_negative_loss": easy_loss.item(),
        "hard_negative_loss": hard_loss.item(), "explicit_negative_gradient_l1": hard.grad.abs().sum().item(),
        "passed": True,
    }
    target = ROOT / "reports/training-api-check.json"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()

"""One real E5 adapter update; compatibility evidence, not a quality benchmark."""

from datetime import datetime, timezone
import hashlib
from importlib.metadata import version
import json
from pathlib import Path
import tempfile
import time

import numpy as np
from peft import LoraConfig
from sentence_transformers import SentenceTransformer, losses
import torch

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "reports/ep08-adapter-probe.json"


def main():
    if OUTPUT.exists():
        raise ValueError("Preserve existing probe; do not overwrite evidence")
    torch.manual_seed(808)
    torch.set_num_threads(4)
    config = json.loads((ROOT / "model-config.json").read_text())["embedding"]
    model = SentenceTransformer(str(ROOT / config["local_dir"]), device="cpu", local_files_only=True)
    queries = ["query: 刻字和确认稿不一致怎么办？", "query: 未使用的杯子可以申请退货吗？"]
    positives = ["passage: 商家刻字与确认稿不一致，转人工核验制作差错。", "passage: 杯子未使用且配件齐全，可按售后规则申请退货审核。"]
    negatives = ["passage: 确认稿本身有误，但实际刻字与确认稿一致，转人工核验顾客确认记录。", "passage: 已使用杯子不能按未使用退货规则处理。"]
    def encode():
        model.eval()
        return model.encode(queries, normalize_embeddings=True, convert_to_numpy=True, show_progress_bar=False)
    baseline = encode()
    model.add_adapter(LoraConfig(r=4, lora_alpha=8, target_modules=["query", "value"], lora_dropout=0, bias="none"))
    initialized = encode()
    initial_error = float(np.max(np.abs(initialized - baseline)))
    assert initial_error < 1e-6, initial_error
    trainable = {name: parameter for name, parameter in model.named_parameters() if parameter.requires_grad}
    assert trainable and all("lora_" in name for name in trainable)
    before = {name: parameter.detach().clone() for name, parameter in trainable.items()}
    loss = losses.MultipleNegativesRankingLoss(model, scale=20)
    features = [model.tokenize(texts) for texts in [queries, positives, negatives]]
    # Eval disables dropout but retains autograd, keeping this input-column probe deterministic.
    model.eval()
    paired = loss(features[:2], None)
    explicit = loss(features, None)
    assert torch.isfinite(paired) and torch.isfinite(explicit)
    assert float(explicit.detach()) > float(paired.detach())
    optimizer = torch.optim.AdamW(trainable.values(), lr=1e-4)
    started = time.perf_counter()
    optimizer.zero_grad()
    explicit.backward()
    gradient = sum(float(p.grad.detach().abs().sum()) for p in trainable.values() if p.grad is not None)
    assert gradient > 0
    optimizer.step()
    elapsed = time.perf_counter() - started
    deltas = {name: float((parameter.detach() - before[name]).abs().max()) for name, parameter in trainable.items()}
    assert max(deltas.values()) > 0
    updated = encode()
    updated_error = float(np.max(np.abs(updated - baseline)))
    assert updated_error > 0
    auto_model = model[0].auto_model
    with tempfile.TemporaryDirectory(prefix="rag-ep08-adapter-probe-") as temporary:
        auto_model.save_pretrained(temporary, safe_serialization=True)
        adapter_files = sorted(p.name for p in Path(temporary).iterdir())
        adapter_bytes = sum(p.stat().st_size for p in Path(temporary).iterdir() if p.is_file())
        assert "adapter_model.safetensors" in adapter_files
        reloaded = SentenceTransformer(str(ROOT / config["local_dir"]), device="cpu", local_files_only=True)
        reloaded.load_adapter(temporary)
        reloaded.eval()
        restored = reloaded.encode(queries, normalize_embeddings=True, convert_to_numpy=True, show_progress_bar=False)
        reload_error = float(np.max(np.abs(updated - restored)))
        assert reload_error < 1e-6, reload_error
    model.disable_adapters()
    disabled_error = float(np.max(np.abs(encode() - baseline)))
    assert disabled_error < 1e-6, disabled_error
    report = {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "scope": "Two authored synthetic triplets, one real CPU fp32 optimizer step; API and parameter update only, not retrieval quality or held-out evaluation.",
        "previous_failure": {"peft": "0.18.0", "transformers": "5.18.0", "error": "The version of PEFT you are using is not compatible, please use a version >= 0.20.0", "observed": "add_adapter raised before training; dependency resolver accepted packages"},
        "versions": {name: version(name) for name in ["peft", "transformers", "sentence-transformers", "torch", "accelerate", "psutil"]},
        "model": config, "seed": 808, "device": "cpu", "dtype": "float32",
        "lora": {"r": 4, "alpha": 8, "target_modules": ["query", "value"], "dropout": 0, "bias": "none"},
        "inputs": {"queries": queries, "positives": positives, "explicit_negatives": negatives},
        "total_parameters": sum(p.numel() for p in model.parameters()),
        "trainable_parameters": sum(p.numel() for p in trainable.values()),
        "trainable_tensors": len(trainable), "matched_linear_layers": len(trainable)//2,
        "initial_embedding_max_abs_error": initial_error,
        "pair_loss": float(paired.detach()), "explicit_negative_loss": float(explicit.detach()),
        "adapter_gradient_l1": gradient, "parameter_max_abs_deltas": deltas,
        "one_backward_optimizer_seconds": elapsed, "updated_embedding_max_abs_delta": updated_error,
        "adapter_files": adapter_files, "adapter_bytes": adapter_bytes,
        "reload_embedding_max_abs_error": reload_error, "disabled_embedding_max_abs_error": disabled_error,
        "code_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(), "passed": True,
    }
    OUTPUT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({k: v for k, v in report.items() if k not in ["inputs", "parameter_max_abs_deltas"]}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

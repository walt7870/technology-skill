"""Verify current frozen inputs and actual cross-encoder token lengths."""

import hashlib
import json
from pathlib import Path

import torch
from sentence_transformers import CrossEncoder

ROOT = Path(__file__).resolve().parents[2]


def main():
    digest = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
    source_path = ROOT / "reports/ep05-retrieval.json"
    source = json.loads(source_path.read_text())
    rerank_path = ROOT / "reports/ep06-rerank.json"
    rerank = json.loads(rerank_path.read_text())
    assert rerank["input_sha256"] == digest(source_path)
    reports = [rerank]
    for name in ["ep06-rewrite-explicit.json", "ep06-context-structured.json"]:
        report = json.loads((ROOT / "reports" / name).read_text())
        reports.append(report)
        if "source_sha256" in report:
            assert report["source_sha256"] == digest(source_path)
        else:
            assert report["input_sha256"] == {"retrieval": digest(source_path), "rerank": digest(rerank_path)}
    for report in reports:
        for relative, expected in report["code_fingerprints"].items():
            assert digest(ROOT / relative) == expected, relative
    config = json.loads(Path(__file__).with_name("model-config.json").read_text())
    model = CrossEncoder(str(ROOT / config["local_dir"]), device="cpu", local_files_only=True,
                         max_length=config["max_length"], activation_fn=torch.nn.Identity())
    docs = {d["id"]: d for d in source["documents"]}
    pairs, identities = [], []
    for case in rerank["cases"]:
        assert set(case["before"]) == {r["id"] for r in case["reranked"]}
        for id_ in case["before"]:
            pairs.append((case["question"], docs[id_]["text"]))
            identities.append({"case": case["id"], "branch": case["branch"], "document": id_})
    features = model.preprocess(pairs)
    lengths = features["attention_mask"].sum(dim=1).tolist()
    assert len(lengths) == len(pairs)
    assert all(0 < length <= config["max_length"] for length in lengths)
    # Also check untruncated tokenizer lengths so reaching the limit is not mistaken for no truncation.
    tokenizer = model.tokenizer
    untruncated = [len(tokenizer(q, d, truncation=False, add_special_tokens=True)["input_ids"]) for q, d in pairs]
    assert lengths == untruncated
    context = reports[2]
    for selection in context["selection"]:
        assert selection["serialized_evidence_tokens"] <= selection["budget_evidence_tokens"]
    rewrite = reports[1]
    missing = next(c for c in rewrite["cases"] if c["id"] == "missing-reference")
    assert missing["route"]["action"] == "clarify" and missing["route"]["query"] is None
    output = {"scope": "Current-input/hash/length integrity only; does not certify answer semantics, production safety or held-out accuracy.",
              "report_sha256": {name: digest(ROOT / "reports" / name) for name in ["ep05-retrieval.json", "ep06-rerank.json", "ep06-rewrite-explicit.json", "ep06-context-structured.json"]},
              "max_effective_pair_tokens": max(lengths), "max_untruncated_pair_tokens": max(untruncated),
              "pair_count": len(pairs), "all_pairs_untruncated": True,
              "pairs": [{**identity, "effective_tokens": length, "untruncated_tokens": full} for identity, length, full in zip(identities, lengths, untruncated)],
              "checks": {"code_and_input_hashes": True, "same_candidate_sets": True, "evidence_budget": True, "missing_reference_guard": True},
              "audit_script_sha256": digest(Path(__file__))}
    (ROOT / "reports/ep06-input-audit.json").write_text(json.dumps(output, ensure_ascii=False, indent=2)+"\n")
    print(json.dumps({k:v for k,v in output.items() if k != "pairs"}, indent=2))


if __name__ == "__main__":
    main()

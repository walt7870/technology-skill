"""Strict structural checks; semantic assertions require recorded review."""

import json
import math


def retrieval_scores(ranking, gold, k):
    if isinstance(k, bool) or not isinstance(k, int) or k < 1:
        raise ValueError("k must be positive integer")
    if len(ranking) != len(set(ranking)) or len(gold) != len(set(gold)):
        raise ValueError("IDs must be unique")
    if not gold:
        return {"recall": None, "rr": None, "ndcg": None, "hit": None, "all_gold": None}
    positions = [i+1 for i, id_ in enumerate(ranking[:k]) if id_ in set(gold)]
    ideal = sum(1/math.log2(i+2) for i in range(min(k, len(gold))))
    return {"recall": len(positions)/len(gold), "rr": 1/positions[0] if positions else 0,
            "ndcg": sum(1/math.log2(i+1) for i in positions)/ideal,
            "hit": bool(positions), "all_gold": len(positions) == len(gold)}


def parse_output(raw, documents):
    payload = json.loads(raw)
    if not isinstance(payload, dict) or set(payload) != {"status", "answer", "citations"}:
        raise ValueError("Invalid output keys")
    if payload["status"] not in {"answer", "clarify", "refuse"}:
        raise ValueError("Invalid status")
    if not isinstance(payload["answer"], str) or not payload["answer"].strip():
        raise ValueError("Invalid answer")
    ids = {d["id"] for d in documents}
    citations = payload["citations"]
    if not isinstance(citations, list) or any(not isinstance(c, str) or c not in ids for c in citations):
        raise ValueError("Invalid citation ID")
    if len(citations) != len(set(citations)):
        raise ValueError("Repeated citation ID")
    if payload["status"] == "answer" and not citations or payload["status"] == "refuse" and citations:
        raise ValueError("Invalid status/citation combination")
    return payload


def validate_dataset(data):
    docs = {d["id"]: d for d in data["documents"]}
    if len(docs) != len(data["documents"]):
        raise ValueError("Duplicate documents")
    seen, split_groups = set(), {}
    for case in data["cases"]:
        if case["id"] in seen:
            raise ValueError("Duplicate cases")
        seen.add(case["id"])
        group, split = case["group"], case["split"]
        if split not in {"dev", "validation", "test"}:
            raise ValueError("Invalid split")
        if group in split_groups and split_groups[group] != split:
            raise ValueError("Business group leaked across splits")
        split_groups[group] = split
        if len(case["gold_ids"]) != len(set(case["gold_ids"])):
            raise ValueError("Duplicate gold")
        if any(id_ not in docs or docs[id_]["group"] != group for id_ in case["gold_ids"]):
            raise ValueError("Gold not in case group")
        if case["expected_status"] not in {"answer", "clarify", "refuse"}:
            raise ValueError("Invalid expected behavior")
    return split_groups

"""Metrics retain failures and use predeclared nearest-rank percentiles."""

import math


def percentile(values, p):
    if not values or not 0 < p <= 1 or any(not math.isfinite(x) or x < 0 for x in values):
        raise ValueError("Finite nonnegative samples and percentile required")
    ordered = sorted(values)
    return ordered[math.ceil(p * len(ordered)) - 1]


def latency_summary(rows):
    values = [row["elapsed_ms"] for row in rows]
    if not values:
        return {"n": 0, "p50_ms": None, "p95_ms": None}
    return {"n": len(values), "http_failures": sum(row["http_status"] != 200 for row in rows),
            "p50_ms": percentile(values, .5), "p95_ms": percentile(values, .95),
            "min_ms": min(values), "max_ms": max(values),
            "definition": "nearest rank: sorted[ceil(p*n)-1]; includes HTTP failures; one sequential client"}


def mechanical_review(case, row):
    result = row["result"]
    text = result.get("answer", "")
    return {"http_ok": row["http_status"] == 200, "status_matches": result.get("status") == case["status"],
            "required_literals": {word: word in text for word in case.get("must", [])},
            "forbidden_literals": {word: word in text for word in case.get("forbid", [])},
            "gold_selected": {id_: id_ in row.get("selected_ids", []) for id_ in case["gold"]},
            "scope": "diagnostic literal flags only; semantic review is separate, not an automatic business score"}

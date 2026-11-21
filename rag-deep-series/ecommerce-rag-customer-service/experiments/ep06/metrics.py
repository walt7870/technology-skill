"""Binary-relevance retrieval metrics and whole-evidence budget selection."""

import math


def scores(ranking, gold, k=3):
    if len(ranking) != len(set(ranking)):
        raise ValueError("Duplicate document IDs in ranking")
    if not gold or len(gold) != len(set(gold)):
        raise ValueError("Gold IDs must be nonempty and unique")
    if isinstance(k, bool) or not isinstance(k, int) or k <= 0:
        raise ValueError("k must be a positive integer")
    expected = set(gold)
    relevant = [i+1 for i, item in enumerate(ranking[:k]) if item in expected]
    dcg = sum(1 / math.log2(position+1) for position in relevant)
    ideal = sum(1 / math.log2(i+2) for i in range(min(len(gold), k)))
    return {"recall": len(relevant)/len(gold), "rr": 1/relevant[0] if relevant else 0,
            "ndcg": dcg/ideal}


def select_context(documents, token_count, budget):
    if isinstance(budget, bool) or not isinstance(budget, int) or budget < 0:
        raise ValueError("budget must be a nonnegative integer")
    chosen, decisions, seen = [], [], set()
    used = 0
    for doc in documents:
        normalized = " ".join(doc["text"].split())
        if normalized in seen:
            decisions.append({"id": doc["id"], "action": "duplicate"})
            continue
        seen.add(normalized)
        tokens = token_count(doc)
        if isinstance(tokens, bool) or not isinstance(tokens, int) or tokens < 0:
            raise ValueError("token_count must return a nonnegative integer")
        if used + tokens > budget:
            decisions.append({"id": doc["id"], "action": "budget", "tokens": tokens})
            continue
        chosen.append(doc)
        used += tokens
        decisions.append({"id": doc["id"], "action": "selected", "tokens": tokens})
    return {"documents": chosen, "used_tokens": used, "decisions": decisions}

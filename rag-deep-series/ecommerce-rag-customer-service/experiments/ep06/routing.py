"""Conservative demo route for an ungrounded reference, not full dialogue resolution."""

import re


def empty_history_reference(history, question):
    return not history and bool(re.match(r"^\s*(?:它|这款|这个|那款|那个)", question))


def route_rewrite(fixture, parsed):
    if empty_history_reference(fixture["history"], fixture["question"]):
        return {"action": "clarify", "reason": "reference_without_history", "query": None}
    if parsed["needs_clarification"]:
        return {"action": "clarify", "reason": "model_requested_clarification", "query": None}
    return {"action": "search", "reason": "schema_accepted", "query": parsed["query"]}

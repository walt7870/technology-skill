"""Bounded evidence selection using NetworkX, not GraphRAG or Self-RAG replication."""

import re
import networkx as nx

ID_PATTERN = re.compile(r"(?<![A-Za-z0-9_-])(?:CUP|LID|RP)-[A-Z](?![A-Za-z0-9_-])")


def graph_select(data, question, limit=6, max_hops=2):
    graph = nx.DiGraph()
    graph.add_nodes_from(d["id"] for d in data["documents"])
    graph.add_edges_from((e["from"], e["to"]) for e in data["edges"])
    seeds = list(dict.fromkeys(ID_PATTERN.findall(question)))
    found, steps = [], []
    for seed in seeds:
        if seed not in graph:
            steps.append({"seed": seed, "stop": "unknown_entity"})
            continue
        for node, depth in nx.single_source_shortest_path_length(graph, seed, cutoff=max_hops).items():
            if node not in found:
                found.append(node)
                steps.append({"node": node, "depth": depth})
            if len(found) >= limit:
                return found, steps+[{"stop": "evidence_budget"}]
    return found, steps+[{"stop": "no_more_reachable_within_hops" if seeds else "no_explicit_entity"}]


def multi_select(data, question, search, limit=6, max_rounds=3):
    lookup = {d["id"]: d for d in data["documents"]}
    pending, seen_queries, selected, steps = [question], set(), [], []
    for round_index in range(max_rounds):
        if not pending:
            return selected, steps+[{"stop": "no_new_reference"}]
        query = pending.pop(0)
        if query in seen_queries:
            return selected, steps+[{"stop": "repeated_query"}]
        seen_queries.add(query)
        ranking = search(query, 2)
        fresh = [id_ for id_ in ranking if id_ not in selected]
        steps.append({"round": round_index+1, "query": query, "ranking": ranking, "new_ids": fresh})
        if not fresh:
            return selected, steps+[{"stop": "no_new_evidence"}]
        for id_ in fresh:
            selected.append(id_)
            for reference in lookup[id_]["refs"]:
                next_query = question+" 请查明关联编号 "+reference
                if reference not in selected and next_query not in seen_queries and next_query not in pending:
                    pending.append(next_query)
            if len(selected) >= limit:
                return selected, steps+[{"stop": "evidence_budget"}]
    return selected, steps+[{"stop": "round_budget", "remaining_queries": len(pending)}]

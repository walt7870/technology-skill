import unittest
from dataset import build, validate
from selection import graph_select, multi_select


class SelectionTests(unittest.TestCase):
    def test_fixture_spans_and_gold(self):
        validate(build())

    def test_graph_has_bounded_provenance_path(self):
        ids, steps = graph_select(build(), "CUP-A的配件和退货规则？")
        self.assertEqual(ids, ["CUP-A", "LID-A", "RP-A"])
        self.assertEqual(max(s.get("depth", 0) for s in steps), 2)

    def test_unknown_entity_does_not_expand(self):
        ids, steps = graph_select(build(), "CUP-Z规则？")
        self.assertEqual(ids, [])
        self.assertEqual(steps[0]["stop"], "unknown_entity")

    def test_graph_budget(self):
        ids, steps = graph_select(build(), "CUP-A和CUP-B", limit=2)
        self.assertEqual(len(ids), 2)
        self.assertEqual(steps[-1]["stop"], "evidence_budget")

    def test_entity_adjacent_chinese_but_not_partial_ascii(self):
        self.assertEqual(graph_select(build(), "商品CUP-A的配件")[0], ["CUP-A", "LID-A", "RP-A"])
        self.assertEqual(graph_select(build(), "XCUP-A CUP-AA CUP-A-1")[0], [])

    def test_multi_stops_on_no_new_evidence(self):
        ids, steps = multi_select(build(), "CUP-A", lambda query, k: ["CUP-A"])
        self.assertEqual(ids, ["CUP-A"])
        self.assertEqual(steps[-1]["stop"], "no_new_evidence")

    def test_round_budget(self):
        ids, steps = multi_select(build(), "CUP-A", lambda query, k: ["CUP-A"], max_rounds=1)
        self.assertEqual(steps[-1]["stop"], "round_budget")


if __name__ == "__main__":
    unittest.main()

import unittest
from pathlib import Path

from structure import expand_parents, fixed_windows, parse_markdown, retrieval_text


class MarkdownStructureTests(unittest.TestCase):
    def setUp(self):
        self.raw = Path(__file__).with_name("structured-policy.md").read_text(encoding="utf-8")
        self.blocks, self.parents = parse_markdown(self.raw)

    def test_all_raw_spans_exact(self):
        for span in [*self.blocks, *self.parents.values()]:
            self.assertEqual(span.text, self.raw[span.start:span.end])

    def test_list_keeps_all_conditions_together(self):
        lists = [x for x in self.blocks if x.kind == "bullet_list_open"]
        self.assertEqual(len(lists), 1)
        for term in ["7 天", "未使用", "完好", "密封圈"]:
            self.assertIn(term, lists[0].text)
        self.assertEqual(lists[0].heading_path, ("澄杯店铺售后规则", "保温杯退货"))

    def test_table_preserves_header_and_rows(self):
        tables = [x for x in self.blocks if x.kind == "table_open"]
        self.assertEqual(len(tables), 1)
        for term in ["商品编号", "必要条件", "SKU-THERMOS-001", "SKU-LAMP-002"]:
            self.assertIn(term, tables[0].text)

    def test_nested_heading_and_parent_scope(self):
        child = next(x for x in self.blocks if "缺少密封圈" in x.text)
        self.assertEqual(child.heading_path[-1], "缺配件如何处理")
        parent = self.parents[child.parent_id]
        self.assertIn("缺配件如何处理", parent.text)
        self.assertNotIn("商品保修", parent.text)

    def test_parent_expansion_deduplicates(self):
        children = [x for x in self.blocks if x.heading_path[-1:] == ("保温杯退货",)]
        result = expand_parents(children, self.parents)
        self.assertEqual(len(result), 1)
        self.assertIn("未使用", result[0].text)
        self.assertIn("拆封", result[0].text)

    def test_heading_context_is_not_mislabelled_as_raw(self):
        child = next(x for x in self.blocks if "缺少密封圈" in x.text)
        self.assertTrue(retrieval_text(child).startswith("澄杯店铺售后规则 / 保温杯退货"))
        self.assertFalse(child.text.startswith("澄杯店铺售后规则"))

    def test_nested_parent_already_covered_by_outer_section(self):
        outer = next(x for x in self.blocks if "拆封本身" in x.text)
        inner = next(x for x in self.blocks if "缺少密封圈" in x.text)
        expanded = expand_parents([outer, inner], self.parents)
        self.assertEqual(len(expanded), 1)
        self.assertIn("拆封本身", expanded[0].text)
        self.assertIn("缺少密封圈", expanded[0].text)

    def test_windows_preserve_spans_and_validate_overlap(self):
        for span in fixed_windows(self.raw, 100, 20):
            self.assertEqual(span.text, self.raw[span.start:span.end])
        for size, overlap in [(0, 0), (100, 100), (True, 0), (100, -1)]:
            with self.assertRaises(ValueError):
                fixed_windows(self.raw, size, overlap)

    def test_heading_in_quote_does_not_change_document_section(self):
        blocks, _ = parse_markdown("# 文档\n\n## 条款\n\n> # 引用里的标题\n> 示例文字\n\n真正的条款。\n")
        child = next(x for x in blocks if "真正的条款" in x.text)
        self.assertEqual(child.heading_path, ("文档", "条款"))


if __name__ == "__main__":
    unittest.main()

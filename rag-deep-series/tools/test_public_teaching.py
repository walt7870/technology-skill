import unittest
from audit_public_teaching import DisplayText, findings


class PublicTeachingTests(unittest.TestCase):
    def test_research_attribution_is_flagged(self):
        self.assertTrue(findings("根据这篇论文提出的方案，参考资料见 arxiv。"))

    def test_rag_evidence_and_natural_intro_are_allowed(self):
        self.assertFalse(findings("今天我们讲检索。回答引用店铺条款，核对来源跨度。本期总结：引用不等于正确。"))

    def test_runtime_dependencies_are_not_visible_text(self):
        parser = DisplayText()
        parser.feed('<script src="https://cdn.test/gsap.js">参考论文</script>'
                    '<style>.x{}</style><p>十一天 &lt; 十二天</p>')
        self.assertEqual(parser.parts, ["十一天 < 十二天"])

    def test_visible_credit_is_not_hidden_by_script(self):
        parser = DisplayText()
        parser.feed('<script>code</script><footer>参考文献</footer>')
        self.assertTrue(findings("\n".join(parser.parts)))


if __name__ == "__main__":
    unittest.main()

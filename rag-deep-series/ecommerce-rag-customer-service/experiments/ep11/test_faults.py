"""Authored fault injections: not spontaneous model errors or semantic lint proof."""

import sys
from pathlib import Path
import tempfile
import unittest

sys.path.insert(0,str(Path(__file__).resolve().parent))
from wiki import Claim, Principal, Reference, Source, Wiki, digest


class FaultTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.wiki=Wiki(Path(self.temp.name)/"wiki")
        self.a,self.b=Principal("shop","a"),Principal("shop","b")
        self.wiki.add_page("policy","规则")
        self.source=Source("rule","v1","签收十二天内申请；未使用、完好、配件齐全。","shop",None,"2026-10-03")
        self.wiki.ingest(self.source)
        self.ref=Reference("rule","v1",(0,len(self.source.text)),self.source.text,digest(self.source.text))

    def test_missing_condition_requires_explicit_review_not_quote_matching(self):
        bad=Claim("fault-missing","policy","CUP-A","returns","12","十二天内，完好、配件齐全即可申请。",(self.ref,))
        self.wiki.propose(bad)
        # Valid provenance can accompany an unfaithful draft. Reviewer rejects it.
        self.assertTrue(self.wiki._verify_reference(self.ref))
        self.wiki.review(bad.id,"main-agent",False,"故障注入：遗漏未使用，不批准")
        self.assertEqual(self.wiki.evidence(self.a,"2026-10-03"),[])

    def test_mixed_acl_fault_not_publicized(self):
        private=Source("private","v1","SYNTHETIC-B-ONLY","shop","b","2026-10-03")
        self.wiki.ingest(private)
        ref=Reference(private.id,private.version,(0,len(private.text)),private.text,digest(private.text))
        mixed=Claim("fault-mixed","policy","CUP-A","case","mixed","十二天规则与SYNTHETIC-B-ONLY混合摘要。",(self.ref,ref))
        self.wiki.propose(mixed)
        self.wiki.review(mixed.id,"main-agent",True,"故障注入：验证权限交集，不是良好内容审校示例")
        self.assertNotIn("SYNTHETIC-B-ONLY",str(self.wiki.view(self.a,"2026-10-03")))
        self.assertIn("SYNTHETIC-B-ONLY",str(self.wiki.view(self.b,"2026-10-03")))

    def test_query_answer_filed_as_draft_not_authoritative(self):
        answer=Claim("answer-draft","policy","CUP-A","returns","12","签收十二天且未使用、完好、配件齐全，才可申请。",(self.ref,))
        self.wiki.propose(answer)
        self.assertEqual(self.wiki.evidence(self.a,"2026-10-03"),[])
        self.assertIn("unreviewed_claim",str(self.wiki.lint(self.a,"2026-10-03")))
        self.wiki.review(answer.id,"main-agent",True,"故障注入草稿示范：逐条核查后单独批准")
        self.assertEqual([c.id for c in self.wiki.evidence(self.a,"2026-10-03")],["answer-draft"])


if __name__=="__main__":
    unittest.main()

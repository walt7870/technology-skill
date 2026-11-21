import sys
from pathlib import Path
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent))
from wiki import Claim, Principal, Reference, Source, Wiki, digest


class WikiTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.wiki = Wiki(Path(self.temp.name)/"run")
        self.a, self.b = Principal("shop", "a"), Principal("shop", "b")
        self.source = Source("policy-v1", "v1", "申请期限十天；未使用、完好、配件齐全。", "shop", None, "2026-09-01", "2026-10-03")
        self.wiki.ingest(self.source)
        self.wiki.add_page("policy", "政策", ["product"])
        self.wiki.add_page("product", "商品", ["policy"])

    def claim(self, id_="c1", source=None, value="10", page="policy", extra=()):
        source = source or self.source
        ref = Reference(source.id, source.version, (0, len(source.text)), source.text, digest(source.text))
        return Claim(id_, page, "CUP-A", "return-policy", value, source.text, (ref,)+extra)

    def approve(self, claim):
        self.wiki.propose(claim)
        self.wiki.review(claim.id, "main-agent", True, "逐条核查原文，非独立人类审校")

    def test_immutable_idempotent_ingest(self):
        epoch = self.wiki.epoch
        self.assertFalse(self.wiki.ingest(self.source))
        self.assertEqual(epoch, self.wiki.epoch)
        with self.assertRaises(ValueError):
            self.wiki.ingest(Source("policy-v1", "v1", "改为十二天", "shop", None, "2026-09-01"))

    def test_unreviewed_not_evidence(self):
        self.wiki.propose(self.claim())
        self.assertEqual(self.wiki.evidence(self.a, "2026-10-02"), [])
        self.assertIn("unreviewed_claim", [x["code"] for x in self.wiki.lint(self.a, "2026-10-02")["findings"]])

    def test_explicit_review_and_reject(self):
        self.wiki.propose(self.claim())
        with self.assertRaises(ValueError):
            self.wiki.review("c1", "agent", "yes", "bad")
        self.wiki.review("c1", "agent", False, "遗漏条件，不批准")
        self.assertEqual(self.wiki.evidence(self.a, "2026-10-02"), [])
        with self.assertRaises(ValueError):
            self.wiki.review("c1", "agent", True, "改成批准")

    def test_provenance_span_hash_version(self):
        for ref in [Reference("policy-v1", "v2", (0, 2), "申请", digest(self.source.text)),
                    Reference("policy-v1", "v1", (0, 2), "错误", digest(self.source.text)),
                    Reference("policy-v1", "v1", (0, 2), "申请", "wrong")]:
            with self.subTest(ref=ref), self.assertRaises(ValueError):
                self.wiki.propose(Claim("bad", "policy", "CUP-A", "return-policy", "10", "十天", (ref,)))

    def test_update_half_open_and_historical(self):
        self.approve(self.claim())
        new = Source("policy-v2", "v2", "申请期限十二天；未使用、完好、配件齐全。", "shop", None, "2026-10-03")
        self.wiki.ingest(new)
        self.approve(self.claim("c2", new, "12"))
        self.assertEqual([c.value for c in self.wiki.evidence(self.a, "2026-10-02")], ["10"])
        self.assertEqual([c.value for c in self.wiki.evidence(self.a, "2026-10-03")], ["12"])

    def test_unreviewed_conflict_blocks_approved_answer(self):
        self.approve(self.claim())
        other = Source("other", "v1", "申请期限八天。", "shop", None, "2026-09-01", "2026-10-03")
        self.wiki.ingest(other)
        self.wiki.propose(self.claim("conflict", other, "8"))
        self.assertEqual(self.wiki.evidence(self.a, "2026-10-02"), [])
        self.assertIn("conflicting_values", [x["code"] for x in self.wiki.lint(self.a, "2026-10-02")["findings"]])

    def test_different_subject_not_conflict(self):
        self.approve(self.claim())
        c = self.claim("different")
        self.wiki.propose(Claim(c.id, c.page, "CUP-B", c.predicate, "8", c.text, c.references))
        self.assertEqual(len(self.wiki.evidence(self.a, "2026-10-02")), 1)

    def test_private_mixed_source_acl_intersection(self):
        private = Source("private-b", "v1", "SYNTHETIC-B-PRIVATE", "shop", "b", "2026-09-01")
        self.wiki.ingest(private)
        ref = Reference(private.id, private.version, (0, len(private.text)), private.text, digest(private.text))
        self.approve(self.claim(extra=(ref,)))
        self.assertEqual(self.wiki.evidence(self.a, "2026-10-02"), [])
        self.assertEqual(len(self.wiki.evidence(self.b, "2026-10-02")), 1)
        self.assertNotIn("private-b", str(self.wiki.view(self.a, "2026-10-02")))
        self.assertEqual(self.wiki.evidence(Principal("other", "b"), "2026-10-02"), [])

    def test_withdraw_reverse_dependency_and_cache(self):
        self.approve(self.claim())
        self.approve(self.claim("product-rule", page="product"))
        count = [0]
        def compute():
            count[0] += 1
            return [c.id for c in self.wiki.evidence(self.a, "2026-10-02")]
        self.assertFalse(self.wiki.cached(self.a, "2026-10-02", "问", "wiki", compute)[1])
        self.assertTrue(self.wiki.cached(self.a, "2026-10-02", "问", "wiki", compute)[1])
        self.assertEqual(self.wiki.withdraw("policy-v1")["pages"], ["policy", "product"])
        self.assertEqual(self.wiki.view(self.a, "2026-10-02")["pages"], {})
        result, cached = self.wiki.cached(self.a, "2026-10-02", "问", "wiki", compute)
        self.assertEqual(result, [])
        self.assertFalse(cached)
        self.assertTrue((self.wiki.root/"raw/policy-v1.json").exists())

    def test_lint_orphans_and_dangling_links(self):
        self.wiki.add_page("orphan", "独立", ["missing"])
        self.approve(self.claim("orphan-claim", page="orphan"))
        codes = [f["code"] for f in self.wiki.lint(self.a, "2026-10-02")["findings"]]
        self.assertIn("orphan_page", codes)
        self.assertIn("dangling_link", codes)

    def test_cache_is_principal_day_mode_scoped(self):
        calls = [0]
        def compute():
            calls[0] += 1
            return calls[0]
        for principal, day, mode in [(self.a,"2026-10-02","wiki"),(self.b,"2026-10-02","wiki"),(self.a,"2026-10-03","wiki"),(self.a,"2026-10-02","raw")]:
            self.assertFalse(self.wiki.cached(principal,day,"问",mode,compute)[1])
        self.assertEqual(calls[0], 4)


if __name__ == "__main__":
    unittest.main()

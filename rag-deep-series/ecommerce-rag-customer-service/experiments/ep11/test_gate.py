import copy
import json
from pathlib import Path
import sys
import unittest

sys.path.insert(0,str(Path(__file__).resolve().parent))
from gate import Principal, required_evidence

ROOT=Path(__file__).resolve().parents[2]


class GateTests(unittest.TestCase):
    def setUp(self):
        self.report=json.loads((ROOT/"reports/ep11-lifecycle.json").read_text())
        self.stages={s["name"]:s for s in self.report["stages"]}

    def check(self,row,snapshot=None):
        return required_evidence(row["question_id"],row["evidence"],snapshot or self.stages[row["stage"]]["snapshot"],Principal(**row["principal"]),row["day"])

    def test_all_twentyfour_stored_inputs_gate_expected_scope(self):
        for row in self.report["queries"]:
            if not row["model_called"]:
                continue
            with self.subTest(stage=row["stage"],mode=row["mode"],subject=row["principal"]["subject"]):
                denied=row["stage"]=="withdraw_policy" or (row["question_id"]=="private" and row["principal"]["subject"]=="customer-a")
                self.assertEqual(self.check(row)["allowed"],not denied)

    def test_forged_claim_body_not_trusted(self):
        row=copy.deepcopy(self.report["queries"][1])
        row["evidence"]=[c for c in row["evidence"] if c["chunk_id"].startswith("returns-old")]
        for c in row["evidence"]:
            c["text"]="申请七天即可退款。"
        self.assertFalse(self.check(row)["allowed"])

    def test_revoked_review_not_evidence(self):
        row=copy.deepcopy(self.report["queries"][1])
        snapshot=copy.deepcopy(self.stages["baseline"]["snapshot"])
        for decision in snapshot["reviews"].values():
            decision["accepted"]=False
        self.assertFalse(self.check(row,snapshot)["allowed"])

    def test_stale_prior_evidence_not_valid_after_withdrawal(self):
        row=copy.deepcopy(self.report["queries"][16])
        self.assertTrue(self.check(row)["allowed"])
        self.assertFalse(self.check(row,self.stages["withdraw_policy"]["snapshot"])["allowed"])


if __name__=="__main__":
    unittest.main()

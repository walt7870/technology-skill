import unittest

from prepare_listening_review import clock, validate_candidate


class ListeningReviewTests(unittest.TestCase):
    def fixture(self):
        cue = {"id": "s00-c0", "start": 0, "end": 2.5, "narration": "未使用"}
        candidate = {"cue": cue["id"], "start": 0, "end": 2.5,
                     "expected": "未使用", "review_status": "pending_listening"}
        return candidate, {cue["id"]: cue}

    def test_millisecond_clock_carries_at_minute_boundary(self):
        self.assertEqual(clock(59.9996), "01:00.000")
        self.assertEqual(clock(1311.3), "21:51.300")

    def test_current_candidate_is_allowed_without_acceptance(self):
        candidate, cues = self.fixture()
        validate_candidate(candidate, cues)
        self.assertEqual(candidate["review_status"], "pending_listening")

    def test_stale_time_or_narration_is_rejected(self):
        for key, value in (("start", 1), ("expected", "已使用"), ("cue", "missing")):
            with self.subTest(key=key):
                candidate, cues = self.fixture()
                candidate[key] = value
                with self.assertRaisesRegex(ValueError, "current timeline"):
                    validate_candidate(candidate, cues)

    def test_diagnostic_cannot_grant_listening_acceptance(self):
        candidate, cues = self.fixture()
        candidate["review_status"] = "passed"
        with self.assertRaisesRegex(ValueError, "cannot certify"):
            validate_candidate(candidate, cues)


if __name__ == "__main__":
    unittest.main()

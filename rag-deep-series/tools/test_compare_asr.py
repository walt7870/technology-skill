import unittest
from compare_asr import compare, normalize


class AsrTests(unittest.TestCase):
    def fixture(self, text):
        return {"model": {"type": "small", "multilingual": True},
                "params": {"language": "zh", "translate": False},
                "transcription": [{"text": text, "offsets": {"from": 0, "to": 1000}}]}

    def test_exact_text_is_not_listening_certification(self):
        report = compare({"cues": [{"id": "a", "start": 0, "end": 2, "narration": "检索。"}]}, self.fixture("检索"))
        self.assertEqual(report["candidates"], [])
        self.assertFalse(report["listening_passed"])

    def test_missing_negation_is_flagged(self):
        report = compare({"cues": [{"id": "a", "start": 0, "end": 2, "narration": "不能批准退款"}]}, self.fixture("能批准退款"))
        self.assertEqual(len(report["candidates"]), 1)

    def test_no_acronym_correction_hides_recognition_errors(self):
        self.assertNotEqual(normalize("RAG"), normalize("REG"))
        self.assertNotEqual(normalize("十天"), normalize("10天"))

    def test_translation_is_rejected(self):
        transcript = self.fixture("检索")
        transcript["params"]["translate"] = True
        with self.assertRaises(ValueError):
            compare({"cues": []}, transcript)

    def test_short_technical_error_is_not_hidden_by_long_context(self):
        expected = "这段说明很长但需要核对向量。" * 10
        report = compare({"cues": [{"id": "a", "start": 0, "end": 2, "narration": expected}]},
                         self.fixture(expected.replace("向量", "相量", 1)))
        self.assertIn("向量", report["candidates"][0]["missing_terms"])

    def test_hallucinated_segment_beyond_audio_is_preserved_and_flagged(self):
        transcript = self.fixture("无关片尾")
        transcript["transcription"][0]["offsets"]["to"] = 8000
        report = compare({"duration": 2, "cues": [{"id": "a", "start": 0, "end": 2, "narration": "检索"}]}, transcript)
        self.assertFalse(report["segment_integrity_passed"])
        self.assertEqual(report["out_of_bounds_segments"][0]["text"], "无关片尾")


if __name__ == "__main__":
    unittest.main()

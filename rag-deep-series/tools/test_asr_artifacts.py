import json
from pathlib import Path
import tempfile
import unittest
from audit_asr_artifacts import audit
from compare_asr import compare
from run_asr_audit import MODEL_SHA, sha


class AsrProvenanceTests(unittest.TestCase):
    def build_fixture(self, root):
        # Synthetic files test provenance checks, not audio or model quality.
        timeline = {"duration": 2, "cues": [{"id": "a", "start": 0, "end": 2, "narration": "检索"}]}
        transcript = {"model": {"type": "medium", "multilingual": True},
                      "params": {"language": "zh", "translate": False},
                      "transcription": [{"text": "检索", "offsets": {"from": 0, "to": 1000}}]}
        for i in range(1, 13):
            base = root / ("ep01-v3" if i == 1 else f"ep{i:02d}")
            audio = base / "assets/audio/narration.wav"
            time = base / "assets/data/timeline.json"
            tr = base / "qa/asr/whisper-medium-q5-zh.json"
            for p in (audio, time, tr):
                p.parent.mkdir(parents=True, exist_ok=True)
            audio.write_bytes(b"synthetic-provenance-test")
            time.write_text(json.dumps(timeline))
            tr.write_text(json.dumps(transcript))
            inputs = {"audio_sha256": sha(audio), "timeline_sha256": sha(time), "model_sha256": MODEL_SHA}
            (tr.parent / "medium-run.json").write_text(json.dumps({"inputs": inputs, "process_exit": 0,
                                                                 "language": "zh", "translate": False}))
            comparison = compare(timeline, transcript)
            comparison["inputs"] = inputs | {"transcript_sha256": sha(tr),
                "comparator_sha256": sha(Path(__file__).with_name("compare_asr.py"))}
            (tr.parent / "medium-comparison.json").write_text(json.dumps(comparison))

    def test_all_sources_are_checked_without_listening_pass(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            self.build_fixture(root)
            report = audit(root)
            self.assertEqual(len(report["episodes"]), 12)
            self.assertTrue(report["diagnostic_artifacts_verified"])
            self.assertFalse(report["listening_passed"])

    def test_late_episode_audio_change_is_rejected(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            self.build_fixture(root)
            (root / "ep12/assets/audio/narration.wav").write_bytes(b"changed")
            with self.assertRaisesRegex(ValueError, "ep12: source mismatch"):
                audit(root)

    def test_diagnostic_cannot_grant_caption_replacement(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            self.build_fixture(root)
            p = root / "ep01-v3/qa/asr/medium-comparison.json"
            data = json.loads(p.read_text())
            data["caption_replacement_allowed"] = True
            p.write_text(json.dumps(data))
            with self.assertRaisesRegex(ValueError, "cannot authorize"):
                audit(root)


if __name__ == "__main__":
    unittest.main()

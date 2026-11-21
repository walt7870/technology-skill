"""Verify ASR provenance separately from transcription and listening acceptance."""
import json
from pathlib import Path
from compare_asr import compare
from run_asr_audit import MODEL_SHA, sha


def audit(root):
    report = {"scope": "Current source-audio/timeline/transcript/comparator fingerprints and diagnostic consistency; not complete listening or final MP4 speech QA",
              "episodes": [], "listening_passed": False, "caption_replacement_allowed": False}
    comparator_sha = sha(Path(__file__).with_name("compare_asr.py"))
    for number in range(1, 13):
        directory = "ep01-v3" if number == 1 else f"ep{number:02d}"
        base = root / directory
        timeline_path = base / "assets/data/timeline.json"
        audio_path = base / "assets/audio/narration.wav"
        transcript_path = base / "qa/asr/whisper-medium-q5-zh.json"
        metadata = json.loads((base / "qa/asr/medium-run.json").read_text())
        stored = json.loads((base / "qa/asr/medium-comparison.json").read_text())
        expected_inputs = {"audio_sha256": sha(audio_path), "timeline_sha256": sha(timeline_path),
                           "model_sha256": MODEL_SHA}
        if metadata["inputs"] != expected_inputs or metadata["process_exit"] != 0:
            raise ValueError(directory + ": source mismatch or ASR process failure")
        if metadata["language"] != "zh" or metadata["translate"]:
            raise ValueError(directory + ": wrong language/task")
        if stored["inputs"] != expected_inputs | {"transcript_sha256": sha(transcript_path),
                                                  "comparator_sha256": comparator_sha}:
            raise ValueError(directory + ": stale diagnostic fingerprints")
        timeline = json.loads(timeline_path.read_text())
        fresh = compare(timeline, json.loads(transcript_path.read_text()))
        for field in ("candidates", "segments", "out_of_bounds_segments", "segment_integrity_passed"):
            if stored[field] != fresh[field]:
                raise ValueError(directory + ": diagnostic differs: " + field)
        if stored["listening_passed"] or stored["caption_replacement_allowed"]:
            raise ValueError(directory + ": diagnostics cannot authorize caption replacement/listening pass")
        report["episodes"].append({"episode": number, "directory": directory,
            "timeline_seconds": timeline["duration"], "segments": fresh["segments"],
            "listening_candidates": len(fresh["candidates"]),
            "out_of_bounds_segments": fresh["out_of_bounds_segments"],
            "source_fingerprints_verified": True, "process_exit": 0})
    report["timeline_total_seconds"] = round(sum(e["timeline_seconds"] for e in report["episodes"]), 3)
    report["total_candidates"] = sum(e["listening_candidates"] for e in report["episodes"])
    report["out_of_bounds_count"] = sum(len(e["out_of_bounds_segments"]) for e in report["episodes"])
    report["diagnostic_artifacts_verified"] = True
    return report


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    report = audit(root)
    (root / "qa/asr-artifact-audit.json").write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n")
    print(json.dumps({key: report[key] for key in ("timeline_total_seconds", "total_candidates",
        "out_of_bounds_count", "diagnostic_artifacts_verified", "listening_passed")}))

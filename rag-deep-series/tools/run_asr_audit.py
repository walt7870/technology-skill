"""Sequential local ASR with temporary PCM cleanup and source fingerprints."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import time
from compare_asr import compare

MODEL_SHA = "19fea4b380c3a618ec4723c3eef2eb785ffba0d0538cf43f8f235e7b3b34220f"


def sha(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def write_comparison(out, timeline, fingerprints, transcript_path):
    report = compare(timeline, json.loads(transcript_path.read_text()))
    report["inputs"] = fingerprints | {"transcript_sha256": sha(transcript_path),
        "comparator_sha256": sha(Path(__file__).with_name("compare_asr.py"))}
    report["transcript_quality_review"] = "See separately authored ASR review; generated triage is not acceptance"
    (out / "medium-comparison.json").write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n")
    return report


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", type=Path, required=True)
    parser.add_argument("--episodes", type=int, nargs="+", default=list(range(1, 13)))
    args = parser.parse_args()
    if sha(args.model) != MODEL_SHA:
        raise ValueError("Unexpected medium-q5_0 model SHA256")
    root = Path(__file__).resolve().parents[1]
    for number in args.episodes:
        if not 1 <= number <= 12:
            raise ValueError("Episode must be 1 through 12")
        base = root / ("ep01-v3" if number == 1 else f"ep{number:02d}")
        source = base / "assets/audio/narration.wav"
        timeline_path = base / "assets/data/timeline.json"
        timeline = json.loads(timeline_path.read_text())
        out = base / "qa/asr"
        out.mkdir(parents=True, exist_ok=True)
        prefix = out / "whisper-medium-q5-zh"
        fingerprints = {"audio_sha256": sha(source), "timeline_sha256": sha(timeline_path),
                        "model_sha256": MODEL_SHA}
        metadata = out / "medium-run.json"
        if metadata.exists() and Path(str(prefix)+".json").exists():
            previous = json.loads(metadata.read_text())
            if previous.get("inputs") == fingerprints and previous.get("process_exit") == 0:
                write_comparison(out, timeline, fingerprints, Path(str(prefix)+".json"))
                print(f"EP{number:02d}: source-matching prior ASR reused", flush=True)
                continue
            raise ValueError("Existing ASR inputs differ; preserve output and create a new run version")
        start = time.monotonic()
        print(f"EP{number:02d}: local Chinese ASR started", flush=True)
        with tempfile.TemporaryDirectory(prefix="rag-asr-") as temporary:
            pcm = Path(temporary) / "input.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-i", str(source), "-ar", "16000", "-ac", "1",
                            "-c:a", "pcm_s16le", str(pcm)], check=True, timeout=120)
            command = ["whisper-cli", "-m", str(args.model), "-l", "zh", "-f", str(pcm),
                       "-oj", "-otxt", "-of", str(prefix), "-t", "4"]
            process = subprocess.run(command, capture_output=True, text=True, timeout=600)
        metadata.write_text(json.dumps({"inputs": fingerprints, "process_exit": process.returncode,
            "elapsed_seconds": round(time.monotonic()-start, 3), "language": "zh", "translate": False,
            "model_revision": "5359861c739e955e79d9a303bcbc70fb988958b1",
            "decode": "CLI defaults: beam5/best-of5, no reference prompt", "threads": 4,
            "complete_listening": False}, ensure_ascii=False, indent=2)+"\n")
        if process.returncode:
            raise RuntimeError(process.stderr[-2000:])
        transcript_path = Path(str(prefix)+".json")
        report = write_comparison(out, timeline, fingerprints, transcript_path)
        print(f"EP{number:02d}: ASR finished, {len(report['candidates'])} listening candidates; quality review pending", flush=True)


if __name__ == "__main__":
    main()

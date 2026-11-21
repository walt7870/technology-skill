import difflib
import json
import re
from pathlib import Path

from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parents[1]
timeline = json.loads((ROOT / "assets/data/timeline.json").read_text())
model = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4, download_root=str(ROOT / ".cache/whisper"))
report = {"method": "Independent Whisper small multilingual ASR", "model": "small", "scenes": []}


def normalize(s):
    return re.sub(r"[^\w]", "", s).lower()


for scene in timeline["scenes"]:
    file = ROOT / f"assets/audio/scene-{scene['index'] + 1:02d}.wav"
    segments, info = model.transcribe(str(file), language="zh", beam_size=5, vad_filter=False, initial_prompt="递归自我改进。人工智能。模型权重。智能体。RSI。Self-Refine。AlphaEvolve。Darwin Gödel Machine。DGM。")
    transcript = "".join(s.text for s in segments)
    reference = normalize(scene["text"])
    recognized = normalize(transcript)
    matcher = difflib.SequenceMatcher(None, reference, recognized, autojunk=False)
    differences = [{"reference": reference[a:b], "recognized": recognized[c:d]} for tag, a, b, c, d in matcher.get_opcodes() if tag != "equal"]
    result = {"id": scene["id"], "heading": scene["heading"], "similarity": round(matcher.ratio(), 4), "transcript": transcript, "differences": differences}
    report["scenes"].append(result)
    (ROOT / "qa/audio-asr.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    print(f"{scene['id']}: similarity {result['similarity']:.3f}", flush=True)

report["complete"] = len(report["scenes"]) == len(timeline["scenes"])
report["minimumSimilarity"] = min(s["similarity"] for s in report["scenes"])
(ROOT / "qa/audio-asr.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")

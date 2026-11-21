"""Produce listening candidates, never replace captions or certify speech quality."""
import argparse
from difflib import SequenceMatcher
import hashlib
import json
from pathlib import Path
import re
import unicodedata

TECHNICAL_TERMS = ("向量", "检索", "索引", "元数据", "归一化", "余弦", "内积", "拒答",
                   "澄清", "权限", "微调", "重排", "Qwen", "Embedding", "RAG", "JSON",
                   "Markdown", "MLX", "LoRA", "Wiki")


def normalize(text):
    return "".join(c.lower() for c in text
                   if not c.isspace() and unicodedata.category(c)[0] not in {"P", "S"})


def compare(timeline, transcript):
    if not transcript["model"]["multilingual"]:
        raise ValueError("Chinese audit requires a multilingual model")
    if transcript["params"]["language"] != "zh" or transcript["params"]["translate"]:
        raise ValueError("Require Chinese transcription, not translation")
    segments = transcript["transcription"]
    duration = timeline.get("duration", max((c["end"] for c in timeline["cues"]), default=0))
    invalid_segments = [{"index": i, "text": s["text"], "offsets": s["offsets"]}
                        for i, s in enumerate(segments)
                        if s["offsets"]["from"] < 0 or s["offsets"]["to"] <= s["offsets"]["from"]
                        or s["offsets"]["to"]/1000 > duration + .1]
    expected = "".join(c["narration"] for c in timeline["cues"])
    observed = "".join(s["text"] for s in segments)
    candidates = []
    for cue in timeline["cues"]:
        selected = [s for s in segments
                    if cue["start"] <= (s["offsets"]["from"] + s["offsets"]["to"])/2000 < cue["end"]]
        actual = "".join(s["text"] for s in selected)
        ratio = SequenceMatcher(None, normalize(cue["narration"]), normalize(actual), autojunk=False).ratio()
        reasons = []
        if ratio < .9:
            reasons.append("string_similarity_below_threshold")
        if re.findall(r"[不未无]", cue["narration"]) != re.findall(r"[不未无]", actual):
            reasons.append("negation_characters_differ")
        missing_terms = [term for term in TECHNICAL_TERMS
                         if cue["narration"].lower().count(term.lower()) > actual.lower().count(term.lower())]
        if missing_terms:
            reasons.append("technical_terms_not_recognized_verbatim")
        if reasons:
            candidates.append({"cue": cue["id"], "start": cue["start"], "end": cue["end"],
                "expected": cue["narration"], "recognized": actual,
                "string_similarity": round(ratio, 4), "reasons": reasons, "missing_terms": missing_terms,
                "review_status": "pending_listening"})
    return {"scope": "Independent ASR listening triage; source narration WAV, not final MP4 audio; no automatic caption edits",
        "model_type": transcript["model"]["type"], "segments": len(segments),
        "segment_integrity_passed": not invalid_segments, "out_of_bounds_segments": invalid_segments,
        "expected_characters": len(normalize(expected)), "recognized_characters": len(normalize(observed)),
        "global_string_similarity": round(SequenceMatcher(None, normalize(expected), normalize(observed), autojunk=False).ratio(), 4),
        "candidate_threshold": .9, "candidates": candidates,
        "limitations": ["String similarity is not WER, CER, pronunciation accuracy or a pass score",
            "Only whitespace, punctuation and symbols removed; no acronym, phonetic or Chinese-number substitutions",
            "Segments assigned by temporal midpoint; boundary-crossing segments can create false mismatches",
            "Negation-character differences are triage only, not complete semantic comparison",
            "All flags require listening; recognition failures do not prove TTS failures"],
        "listening_passed": False, "caption_replacement_allowed": False}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("timeline", type=Path)
    parser.add_argument("transcript", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    report = compare(json.loads(args.timeline.read_text()), json.loads(args.transcript.read_text()))
    report["inputs"] = {str(p): hashlib.sha256(p.read_bytes()).hexdigest()
                        for p in (args.timeline, args.transcript)}
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"model": report["model_type"], "segments": report["segments"],
                     "candidates": len(report["candidates"]), "listening_passed": False}))

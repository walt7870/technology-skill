"""Audit authored public text, not internal research or rendered video pixels."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re


class DisplayText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.excluded = 0
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style"}:
            self.excluded += 1

    def handle_endtag(self, tag):
        if tag in {"script", "style"}:
            self.excluded = max(0, self.excluded - 1)

    def handle_data(self, data):
        if not self.excluded and data.strip():
            self.parts.append(data)


RULES = {
    "external_research_attribution": re.compile(
        r"arxiv|huggingface|karpathy|参考文献|参考资料|"
        r"(?:引用|参考|根据|出自).{0,12}(?:论文|文章|作者)|"
        r"(?:论文|文章).{0,8}(?:指出|提出|认为)", re.I),
    "production_language": re.compile(r"本场|这一场|制作这|按你的要求|不从名词表"),
    "unsupported_superlative": re.compile(r"彻底消灭幻觉|绝对安全|全网最强|维护零成本"),
}


def findings(text):
    return [{"rule": name, "match": match.group(),
             "context": text[max(0, match.start()-30):match.end()+45]}
            for name, pattern in RULES.items() for match in pattern.finditer(text)]


def audit(root):
    result = {"scope": "12 current projects: narration, captions, authored HTML text and descriptions; heuristic editorial flags, not ASR, pixels or semantic certification",
              "episodes": [], "findings": [], "complete_course_qa": False}
    for number in range(1, 13):
        directory = "ep01-v3" if number == 1 else f"ep{number:02d}"
        base = root / directory
        timeline_path = base / "assets/data/timeline.json"
        timeline = json.loads(timeline_path.read_text())
        parser = DisplayText()
        html_path = base / "index.html"
        parser.feed(html_path.read_text())
        parser.close()
        description_path = base / "video-description.md"
        channels = {
            "narration": "\n".join(c["narration"] for c in timeline["cues"]),
            "captions": "\n".join(c["text"] for c in timeline["captions"]),
            "html_display_text": "\n".join(parser.parts),
            "description": description_path.read_text(),
        }
        for channel, text in channels.items():
            result["findings"].extend({"episode": number, "channel": channel, **f}
                                      for f in findings(text))
        result["episodes"].append({"episode": number, "directory": directory,
            "cues": len(timeline["cues"]), "captions": len(timeline["captions"]),
            "opening": timeline["cues"][0]["narration"],
            "closing": timeline["cues"][-1]["narration"],
            "inputs": {str(p.relative_to(root)): hashlib.sha256(p.read_bytes()).hexdigest()
                       for p in (timeline_path, html_path, description_path)}})
    result["text_scan_passed"] = not result["findings"]
    return result


if __name__ == "__main__":
    args = argparse.ArgumentParser()
    args.add_argument("--output", type=Path)
    options = args.parse_args()
    report = audit(Path(__file__).resolve().parents[1])
    data = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if options.output:
        options.output.write_text(data)
    print(json.dumps({"episodes": len(report["episodes"]),
                      "findings": report["findings"],
                      "text_scan_passed": report["text_scan_passed"],
                      "complete_course_qa": False}, ensure_ascii=False))
    raise SystemExit(0 if report["text_scan_passed"] else 1)

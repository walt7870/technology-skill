"""Prepare source-timed listening tasks, without accepting speech quality."""
import json
from pathlib import Path

from audit_asr_artifacts import audit


REASONS = {
    "string_similarity_below_threshold": "识别文本差异较大",
    "negation_characters_differ": "否定字符差异",
    "technical_terms_not_recognized_verbatim": "技术词未逐字识别",
}


def clock(seconds):
    milliseconds = round(seconds * 1000)
    minutes, remainder = divmod(milliseconds, 60000)
    whole, fraction = divmod(remainder, 1000)
    return f"{minutes:02d}:{whole:02d}.{fraction:03d}"


def validate_candidate(candidate, cues):
    cue = cues.get(candidate["cue"])
    if cue is None or any(candidate[key] != cue[source] for key, source in
                          (("start", "start"), ("end", "end"), ("expected", "narration"))):
        raise ValueError("Candidate does not match current timeline: " + candidate["cue"])
    if candidate["review_status"] != "pending_listening":
        raise ValueError("Diagnostic candidate cannot certify listening")


def prepare(root):
    provenance = audit(root)
    lines = ["# 成片重点试听清单", "",
             "来源：现行真实语音时间轴与已核验指纹的本地转写诊断。不是已完成的听感报告。",
             f"{provenance['total_candidates']}个规则标记Cue不是同等数量的配音错误；识别可能误听术语、数字或跨Cue分段。",
             "请在现行MP4按时间定位，核对实际声音、字幕与画面，不以识别文本替换字幕。",
             "重点清单不能替代十二集完整观看；开头需介绍主题并自然引入，结尾需回收案例、结果和边界。",
             "确认问题后记录集数、时间、实际听到的内容与结论；需重配音时同步重建时间轴和成片。", ""]
    for episode in provenance["episodes"]:
        number, directory = episode["episode"], episode["directory"]
        base = root / directory
        timeline = json.loads((base / "assets/data/timeline.json").read_text())
        comparison = json.loads((base / "qa/asr/medium-comparison.json").read_text())
        video = "rag-ep01-v3-revised.mp4" if number == 1 else f"rag-ep{number:02d}-final.mp4"
        if not (base / "output" / video).is_file():
            raise ValueError(directory + ": current final MP4 missing")
        cues = {cue["id"]: cue for cue in timeline["cues"]}
        lines += [f"## EP{number:02d}", "",
                  f"[现行视频](../{directory}/output/{video}) · "
                  f"[原始诊断](../{directory}/qa/asr/medium-comparison.json)", "",
                  f"开头整场：{clock(timeline['scenes'][0]['start'])}–{clock(timeline['scenes'][0]['end'])}；"
                  f"结尾整场：{clock(timeline['scenes'][-1]['start'])}–{clock(timeline['scenes'][-1]['end'])}。", ""]
        for candidate in comparison["candidates"]:
            validate_candidate(candidate, cues)
            reasons = "、".join(REASONS[reason] for reason in candidate["reasons"])
            lines += [f"### {clock(candidate['start'])}–{clock(candidate['end'])} / {candidate['cue']}", "",
                      f"待核对：{reasons}。状态：未试听。", "",
                      "原稿：" + candidate["expected"], "",
                      "识别文本（可能错误）：" + candidate["recognized"], ""]
        for segment in comparison["out_of_bounds_segments"]:
            offsets = segment["offsets"]
            # Keep the raw anomaly; provide only a bounded playback recommendation.
            start = max(0, min(offsets["from"] / 1000, timeline["duration"]) - 5)
            lines += ["### 片尾识别时间异常", "",
                      f"建议播放{clock(start)}至实际片尾{clock(timeline['duration'])}。状态：未试听。",
                      f"识别原始区间：{clock(offsets['from']/1000)}–{clock(offsets['to']/1000)}，"
                      "不裁改识别证据，也不据此认定成片污染。", "",
                      "识别文本（可能错误）：" + segment["text"], ""]
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    result = prepare(root)
    output = root / "qa/listening-review-checklist.md"
    output.write_text(result)
    print(json.dumps({"episodes": result.count("\n## EP"),
                      "diagnostic_candidates": result.count(" / s"),
                      "out_of_bounds_tasks": result.count("### 片尾识别时间异常"), "listening_passed": False,
                      "output": str(output.relative_to(root))}))

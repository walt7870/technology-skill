import asyncio
import hashlib
import html
import json
import re
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / "assets/audio"
DATA = ROOT / "assets/data"
SETTINGS = {"voice": "zh-CN-YunyangNeural", "rate": "-4%", "pitch": "+0Hz", "boundary": "WordBoundary"}
GAP = 0.56


def run(args):
    return subprocess.check_output(args, text=True).strip()


def duration(file):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(file)]))


def normalize(text):
    return "".join(c for c in text if c.isalnum())


def captions_from_words(text, words):
    # Restore punctuation from the script while retaining the engine's real word times.
    source = [(i, c) for i, c in enumerate(text) if c.isalnum()]
    plain = "".join(c for _, c in source)
    cursor = 0
    aligned = []
    for word in words:
        token = normalize(html.unescape(word["text"]))
        if not token:
            continue
        at = plain.find(token, cursor)
        if at != cursor:
            raise ValueError(f"Word alignment failed near {word['text']!r} at {cursor}")
        stop = at + len(token)
        a = source[at][0]
        b = source[stop][0] if stop < len(source) else len(text)
        aligned.append({"start": word["offset"] / 10_000_000, "end": (word["offset"] + word["duration"]) / 10_000_000, "text": text[a:b]})
        cursor = stop
    if cursor != len(plain):
        raise ValueError("Incomplete word alignment")
    cues, group = [], []
    for word in aligned:
        length = len("".join(x["text"] for x in group + [word]).replace("\n", ""))
        if group and length > 32:
            cues.append(group)
            group = []
        group.append(word)
        content = "".join(x["text"] for x in group).strip()
        if len(content) >= 10 and re.search(r"[，。？！；：]\s*$", content):
            cues.append(group)
            group = []
    if group:
        if cues and len("".join(x["text"] for x in group).strip()) < 6 and len("".join(x["text"] for x in cues[-1] + group).replace("\n", "")) <= 36:
            cues[-1].extend(group)
        else:
            cues.append(group)
    return [{"start": g[0]["start"], "end": g[-1]["end"], "text": "".join(w["text"] for w in g).replace("\n", "").strip(), "lines": ["".join(w["text"] for w in g).replace("\n", "").strip()]} for g in cues]


async def generate(scene, semaphore):
    i = scene["index"] + 1
    stem = AUDIO / f"scene-{i:02d}"
    fingerprint = hashlib.sha256((scene["text"] + json.dumps(SETTINGS)).encode()).hexdigest()
    cache = stem.with_suffix(".json")
    async with semaphore:
        saved = json.loads(cache.read_text()) if cache.exists() else {}
        if saved.get("fingerprint") != fingerprint or not stem.with_suffix(".mp3").exists():
            for attempt in range(3):
                words = []
                try:
                    with stem.with_suffix(".mp3").open("wb") as output:
                        async for chunk in edge_tts.Communicate(scene["text"], **SETTINGS).stream():
                            if chunk["type"] == "audio":
                                output.write(chunk["data"])
                            elif chunk["type"] == "WordBoundary":
                                words.append(chunk)
                    saved = {"fingerprint": fingerprint, "words": words}
                    cache.write_text(json.dumps(saved, ensure_ascii=False, indent=2))
                    break
                except Exception:
                    if attempt == 2:
                        raise
                    await asyncio.sleep(2 * (attempt + 1))
        captions = captions_from_words(scene["text"], saved["words"])
        run(["ffmpeg", "-y", "-v", "error", "-i", str(stem.with_suffix(".mp3")), "-af", "afade=t=in:d=0.012,areverse,afade=t=in:d=0.012,areverse", "-ar", "48000", "-ac", "2", str(stem.with_suffix(".wav"))])
        d = duration(stem.with_suffix(".wav"))
        if captions[-1]["end"] > d + 0.08:
            raise ValueError(f"Caption exceeds audio scene {i}")
        print(f"Audio {i:02d}: {d:.2f}s, {len(captions)} cues", flush=True)
        return {**scene, "duration": d, "captions": captions, "file": str(stem.with_suffix(".wav"))}


def srt_clock(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


async def main():
    AUDIO.mkdir(parents=True, exist_ok=True)
    DATA.mkdir(parents=True, exist_ok=True)
    blocks = re.split(r"^##\s+", (ROOT / "script.md").read_text(), flags=re.M)[1:]
    scenes = []
    for index, block in enumerate(blocks):
        heading, text = block.split("\n", 1)
        scenes.append({"index": index, "id": f"s{index + 1:02d}", "heading": heading.split("｜", 1)[1], "text": text.strip()})
    if len(scenes) < 6:
        raise ValueError("Expected at least 6 scenes")
    semaphore = asyncio.Semaphore(2)
    generated = await asyncio.gather(*(generate(s, semaphore) for s in scenes))
    silence = AUDIO / "silence.wav"
    run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", str(GAP), str(silence)])
    timeline = {"timingSource": "Edge TTS real WordBoundary offsets", "voice": SETTINGS, "gap": GAP, "scenes": [], "captions": []}
    cursor, concat = 0.0, []
    for index, scene in enumerate(generated):
        local_cues = scene.pop("captions")
        audio = scene.pop("file")
        timeline["scenes"].append({**scene, "start": round(cursor, 6), "end": round(cursor + scene["duration"], 6)})
        for cue in local_cues:
            timeline["captions"].append({**cue, "scene": scene["id"], "start": round(cue["start"] + cursor, 6), "end": round(cue["end"] + cursor, 6)})
        concat.append(f"file '{audio}'")
        cursor += scene["duration"]
        if index < len(generated) - 1:
            concat.append(f"file '{silence}'")
            cursor += GAP
    (AUDIO / "concat.txt").write_text("\n".join(concat) + "\n")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(AUDIO / "concat.txt"), "-c", "copy", str(AUDIO / "narration.wav")])
    timeline["duration"] = duration(AUDIO / "narration.wav")
    (DATA / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + "\n")
    (ROOT / "captions.srt").write_text("\n\n".join(f"{i + 1}\n{srt_clock(c['start'])} --> {srt_clock(c['end'])}\n{c['text']}" for i, c in enumerate(timeline["captions"])) + "\n")
    print(f"Timeline: {len(generated)} scenes, {len(timeline['captions'])} captions, {timeline['duration']:.3f}s")


if __name__ == "__main__":
    asyncio.run(main())

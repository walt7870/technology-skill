#!/usr/bin/env python3
import json
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "assets" / "data"
AUDIO_DIR = ROOT / "assets" / "audio"
CUE_DIR = AUDIO_DIR / "cues"
MODEL = Path.home() / ".cache" / "hyperframes" / "tts" / "models" / "kokoro-v1.0.onnx"
VOICES = Path.home() / ".cache" / "hyperframes" / "tts" / "voices" / "voices-v1.0.bin"
VOICE = "zf_xiaobei"
SPEED = 0.95
LANG = "zh"
PHONEMIZER_LANG = "cmn"
SCENE_GAP = 0.45


def pause_after(text: str) -> float:
    if text.endswith(("。", "！", "？", ".", "!", "?")):
        return 0.18
    if text.endswith(("；", "：", ";", ":")):
        return 0.13
    return 0.08


def rounded(value: float) -> float:
    return round(value, 3)


timeline = json.loads((DATA_DIR / "timeline.json").read_text(encoding="utf-8"))
model = Kokoro(str(MODEL), str(VOICES))
CUE_DIR.mkdir(parents=True, exist_ok=True)

scene_cursor = 0.0
sample_rate = None
for scene_index, scene in enumerate(timeline["scenes"], start=1):
    scene_start = scene_cursor
    local_cursor = 0.0
    scene_parts = []
    rebuilt_captions = []
    for cue_index, caption in enumerate(scene["captions"], start=1):
        text = caption["text"].strip()
        samples, rate = model.create(text, voice=VOICE, speed=SPEED, lang=PHONEMIZER_LANG, trim=True)
        samples = np.asarray(samples, dtype=np.float32)
        if sample_rate is None:
            sample_rate = rate
        if rate != sample_rate:
            raise RuntimeError(f"sample rate changed: {rate} != {sample_rate}")
        cue_path = CUE_DIR / f"scene-{scene_index:02d}-cue-{cue_index:03d}.wav"
        sf.write(cue_path, samples, sample_rate)
        voice_duration = len(samples) / sample_rate
        rebuilt_captions.append({
            "start": rounded(scene_start + local_cursor),
            "duration": rounded(voice_duration),
            "text": text,
        })
        scene_parts.append(samples)
        local_cursor += voice_duration
        pause = pause_after(text)
        scene_parts.append(np.zeros(round(sample_rate * pause), dtype=np.float32))
        local_cursor += pause

    scene_audio = np.concatenate(scene_parts) if scene_parts else np.zeros(1, dtype=np.float32)
    scene_path = AUDIO_DIR / f"scene-{scene_index:02d}.wav"
    sf.write(scene_path, scene_audio, sample_rate)
    scene["audio"] = f"assets/audio/{scene_path.name}"
    scene["start"] = rounded(scene_start)
    scene["duration"] = rounded(len(scene_audio) / sample_rate)
    scene["captions"] = rebuilt_captions
    scene_cursor = scene_start + scene["duration"] + SCENE_GAP
    print(f"{scene['id']}: {len(rebuilt_captions)} cues, {scene['duration']:.3f}s")

timeline["duration"] = rounded(scene_cursor)
timeline["timingSource"] = "per-caption Kokoro WAV duration"
timeline["voice"] = {
    "engine": "Kokoro-82M via kokoro-onnx",
    "voice": VOICE,
    "speed": SPEED,
    "language": LANG,
    "sampleRate": sample_rate,
}
timeline["silenceGapPolicy"] = {
    "withinSceneSeconds": "0.08; 0.13 after colon/semicolon; 0.18 after sentence end",
    "betweenScenesSeconds": SCENE_GAP,
}
(DATA_DIR / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
(DATA_DIR / "timeline.js").write_text(
    "window.__EP01_TIMELINE = " + json.dumps(timeline, ensure_ascii=False, separators=(",", ":")) + ";\n",
    encoding="utf-8",
)
print(json.dumps({"duration": timeline["duration"], "sampleRate": sample_rate}, ensure_ascii=False))

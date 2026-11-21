import hashlib
import json
import re
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
VIDEO = ROOT / "output/rsi-ep06.mp4"
QA = ROOT / "qa"
timeline = json.loads((ROOT / "assets/data/timeline.json").read_text())
beats = json.loads((ROOT / "assets/data/visual-timeline.json").read_text())


def command(args):
    p = subprocess.run(args, capture_output=True, text=True, check=True)
    return p.stdout, p.stderr


probe = json.loads(command(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(VIDEO)])[0])
(QA / "ffprobe.json").write_text(json.dumps(probe, indent=2) + "\n")
video = next(s for s in probe["streams"] if s["codec_type"] == "video")
audio = next(s for s in probe["streams"] if s["codec_type"] == "audio")
assert video["codec_name"] == "h264" and video["width"] == 1920 and video["height"] == 1080
assert video["r_frame_rate"] == "30/1" and video["pix_fmt"] == "yuv420p"
assert audio["codec_name"] == "aac" and audio["sample_rate"] == "48000" and audio["channels"] == 2
assert abs(float(probe["format"]["duration"]) - timeline["duration"]) < 0.1
report = {"duration": float(probe["format"]["duration"]), "bytes": VIDEO.stat().st_size, "sha256": hashlib.file_digest(VIDEO.open("rb"), "sha256").hexdigest()}

_, black = command(["ffmpeg", "-hide_banner", "-nostats", "-i", str(VIDEO), "-vf", "blackdetect=d=0.15:pix_th=0.02", "-an", "-f", "null", "-"])
_, silence = command(["ffmpeg", "-hide_banner", "-nostats", "-i", str(VIDEO), "-af", "silencedetect=n=-45dB:d=1.5,volumedetect", "-vn", "-f", "null", "-"])
(QA / "black-detect.txt").write_text(black)
(QA / "silence-volume.txt").write_text(silence)
report["blackSegments"] = len(re.findall("black_start:", black))
report["longSilenceSegments"] = len(re.findall("silence_start:", silence))
report["meanVolumeDb"] = re.search(r"mean_volume: ([\d.-]+)", silence).group(1)
report["maxVolumeDb"] = re.search(r"max_volume: ([\d.-]+)", silence).group(1)
print("Encoding, black and silence checks completed", flush=True)

# Compare decoded final audio with the authored narration, including encoder delay.
def pcm(file):
    return np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(file), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"]), dtype=np.float32)

original = pcm(ROOT / "assets/audio/narration.wav")
decoded = pcm(VIDEO)
raw = pcm(ROOT / "assets/audio/narration-original.wav")
mastering_alignment = []
sample_times = [max(1.0, min(timeline["duration"] - 2.0, timeline["duration"] * ratio)) for ratio in (0.05, 0.28, 0.52, 0.76, 0.92)]
for t in sample_times:
    at = int(t * 16000)
    sample = raw[at:at + 16000]
    values = []
    for lag in range(-320, 321):
        other = original[at + lag:at + lag + len(sample)]
        score = float(np.dot(sample, other) / (np.linalg.norm(sample) * np.linalg.norm(other) + 1e-12))
        values.append((score, lag))
    score, lag = max(values)
    mastering_alignment.append({"at": t, "lagMs": lag / 16, "correlation": round(score, 5)})
report["masteringAlignment"] = mastering_alignment
assert all(abs(s["lagMs"]) <= 5 and s["correlation"] > 0.9 for s in mastering_alignment)
alignment = []
for t in sample_times:
    at = int(t * 16000)
    sample = original[at:at + 32000]
    values = []
    for lag in range(-1600, 1601):
        other = decoded[at + lag:at + lag + len(sample)]
        score = float(np.dot(sample, other) / (np.linalg.norm(sample) * np.linalg.norm(other) + 1e-12))
        values.append((score, lag))
    score, lag = max(values)
    alignment.append({"at": t, "lagMs": lag / 16, "correlation": round(score, 5)})
report["audioAlignment"] = alignment
assert all(abs(s["lagMs"]) <= 40 and s["correlation"] > 0.95 for s in alignment)

frame_dir = QA / "frames"
frame_dir.mkdir(exist_ok=True)


def frame(t, name):
    file = frame_dir / f"{name}.jpg"
    command(["ffmpeg", "-y", "-v", "error", "-ss", str(max(t, 0)), "-i", str(VIDEO), "-frames:v", "1", "-q:v", "2", str(file)])
    return file


def sheet(samples, name, columns=4):
    rows = (len(samples) + columns - 1) // columns
    image = Image.new("RGB", (480 * columns, 300 * rows), "#F4F6F5")
    draw = ImageDraw.Draw(image)
    for i, (file, label) in enumerate(samples):
        picture = Image.open(file).convert("RGB")
        picture.thumbnail((480, 270))
        x, y = i % columns * 480, i // columns * 300
        image.paste(picture, (x, y))
        draw.text((x + 8, y + 276), label, fill="#18241F")
    image.save(QA / name, quality=94)


stable = []
pixel_checks = []
for i, b in enumerate(beats):
    t = (b["start"] + b["end"]) / 2
    file = frame(t, f"state-{i + 1:02d}")
    stable.append((file, f"{b['id']} @ {t:.3f}s"))
    reference = Image.open(QA / "browser-frames" / f"state-{i + 1:02d}.png").convert("RGB").resize((480, 270))
    actual = Image.open(file).convert("RGB").resize((480, 270))
    difference = float(np.abs(np.asarray(reference, dtype=np.float32) - np.asarray(actual, dtype=np.float32)).mean())
    pixel_checks.append({"id": b["id"], "meanAbsolutePixelDifference": round(difference, 4)})
    if (i + 1) % 16 == 0 or i == len(beats) - 1:
        sheet(stable[((i // 16) * 16):], f"final-contact-{(i // 16) + 1}.jpg")
        print(f"Reviewed-frame extraction {i + 1}/{len(beats)}", flush=True)

transitions = []
for i, b in enumerate(beats[1:], 1):
    t = b["start"] - 0.45 if b["sceneIndex"] != beats[i - 1]["sceneIndex"] else b["start"]
    for phase, delta in (("before", -0.1), ("blend", 0.2), ("after", 1.2)):
        file = frame(t + delta, f"transition-{i:02d}-{phase}")
        transitions.append((file, f"{b['id']} {phase}"))
    if i % 8 == 0 or i == len(beats) - 1:
        start = ((i - 1) // 8) * 24
        sheet(transitions[start:], f"final-transitions-{(i - 1) // 8 + 1}.jpg", columns=3)
        print(f"Transition extraction {i}/{len(beats) - 1}", flush=True)

scene_midpoints = [(frame((s["start"] + s["end"]) / 2, f"scene-{s['index'] + 1:02d}"), f"Scene {s['index'] + 1:02d}") for s in timeline["scenes"]]
sheet(scene_midpoints, "scene-contact.jpg")
frame(7, "opening")
report.update({"stableStates": len(beats), "sceneMidpoints": len(scene_midpoints), "transitionFrames": len(transitions), "ok": report["blackSegments"] == 0 and report["longSilenceSegments"] == 0})
report["encodedFrameComparison"] = pixel_checks
report["ok"] = report["ok"] and all(c["meanAbsolutePixelDifference"] < 5 for c in pixel_checks)
(QA / "final-media.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report), flush=True)
if not report["ok"]:
    raise SystemExit(1)

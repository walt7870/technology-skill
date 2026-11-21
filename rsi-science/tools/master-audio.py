import json
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / "assets/audio"
original = AUDIO / "narration-original.wav"
shutil.copyfile(AUDIO / "narration.wav", original)
measurement = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(original), "-af", "loudnorm=I=-18:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True, check=True).stderr
values = json.loads(measurement[measurement.rfind("{"):measurement.rfind("}") + 1])
filter_spec = f"loudnorm=I=-18:TP=-1.5:LRA=11:measured_I={values['input_i']}:measured_TP={values['input_tp']}:measured_LRA={values['input_lra']}:measured_thresh={values['input_thresh']}:offset={values['target_offset']}:linear=false:print_format=json"
mastered = AUDIO / "narration-mastered.wav"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(original), "-af", filter_spec, "-ar", "48000", "-ac", "2", str(mastered)], check=True)
mastered.replace(AUDIO / "narration.wav")
(ROOT / "qa/audio-mastering.json").write_text(json.dumps({"targetLUFS": -18, "targetTruePeakDb": -1.5, "measurement": values, "filter": filter_spec}, indent=2) + "\n")
video = ROOT / "output/rsi-science.mp4"
if video.exists():
    replacement = video.with_name("rsi-science-mastered.mp4")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-i", str(AUDIO / "narration.wav"), "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", str(replacement)], check=True)
    replacement.replace(video)
print("Mastered narration and remuxed final video without video re-encoding")

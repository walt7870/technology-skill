#!/usr/bin/env bash
set -euo pipefail
video="$1"
out="$2"
mkdir -p "$out/frames"
duration="$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$video")"
ffprobe -v error -show_streams -show_format "$video" > "$out/ffprobe.txt"
ffmpeg -y -hide_banner -loglevel error -i "$video" -vf "blackdetect=d=0.45:pix_th=0.10,freezedetect=n=-52dB:d=2.5" -an -f null - 2> "$out/detect.txt" || true
ffmpeg -y -hide_banner -loglevel error -i "$video" -vf "fps=1/30,scale=480:-1,tile=4x3:padding=8:margin=8:color=0b1424" -frames:v 1 "$out/contact-sheet.jpg"
for pct in 0.08 0.25 0.50 0.75 0.92; do
  ts="$(awk -v d="$duration" -v p="$pct" 'BEGIN{printf "%.3f",d*p}')"
  name="$(printf '%03d' "$(awk -v p="$pct" 'BEGIN{print p*100}')")"
  ffmpeg -y -hide_banner -loglevel error -ss "$ts" -i "$video" -frames:v 1 "$out/frames/${name}.png"
done
echo "duration=$duration" > "$out/summary.txt"
echo "video=$video" >> "$out/summary.txt"

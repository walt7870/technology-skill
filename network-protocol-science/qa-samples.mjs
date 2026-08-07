import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const configs = [
  { id: "ep01", file: "network-protocol-ep01-full-request-path.mp4" },
  { id: "ep13", file: "network-protocol-ep13-tcp-three-way-handshake.mp4" },
];

function command(name, args, options = {}) {
  const result = spawnSync(name, args, { encoding: "utf8", maxBuffer: 32 * 1024 * 1024, ...options });
  if (result.status !== 0) throw new Error(`${name} failed: ${result.stderr}`);
  return result;
}

function sha256(file) {
  const hash = crypto.createHash("sha256");
  hash.update(fs.readFileSync(file));
  return hash.digest("hex");
}

const rows = [];
for (const config of configs) {
  const dir = path.join(ROOT, "series", config.id);
  const video = path.join(dir, "output", config.file);
  const timeline = JSON.parse(fs.readFileSync(path.join(dir, "assets", "data", "timeline.json"), "utf8"));
  const probe = JSON.parse(command("ffprobe", ["-v", "error", "-show_entries", "format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,sample_rate,channels", "-of", "json", video]).stdout);
  const videoStream = probe.streams.find((stream) => stream.codec_name === "h264");
  const audioStream = probe.streams.find((stream) => stream.codec_name === "aac");
  const blackOutput = command("ffmpeg", ["-hide_banner", "-i", video, "-vf", "blackdetect=d=0.15:pix_th=0.015", "-an", "-f", "null", "-"]).stderr;
  const silenceOutput = command("ffmpeg", ["-hide_banner", "-i", video, "-af", "silencedetect=n=-45dB:d=1.5", "-vn", "-f", "null", "-"]).stderr;
  const black = blackOutput.match(/black_start/g)?.length ?? 0;
  const silence = silenceOutput.match(/silence_start/g)?.length ?? 0;
  const qa = path.join(dir, "qa");
  const frames = path.join(qa, "scene-midpoints");
  fs.mkdirSync(frames, { recursive: true });
  for (const scene of timeline.scenes) {
    const at = scene.start + scene.duration * 0.5;
    command("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-ss", at.toFixed(3), "-i", video, "-frames:v", "1", "-q:v", "2", path.join(frames, `scene-${String(scene.index + 1).padStart(2, "0")}.jpg`)]);
  }
  const interval = Number(probe.format.duration) / 10;
  command("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", video, "-vf", `fps=1/${interval},scale=480:270,tile=5x2:padding=8:margin=8:color=0x101820`, "-frames:v", "1", "-update", "1", path.join(qa, "contact-sheet.jpg")]);
  const maxCaption = Math.max(...timeline.captions.map((cue) => cue.text.length));
  const cueCrossings = timeline.scenes.flatMap((scene) => timeline.captions.filter((cue) => cue.start >= scene.start - 0.001 && cue.start <= scene.end + 0.001 && cue.end > scene.end + 0.15));
  rows.push({
    id: config.id,
    file: video,
    duration: Number(probe.format.duration),
    timelineDuration: timeline.duration,
    size: Number(probe.format.size),
    bitrate: Number(probe.format.bit_rate),
    width: videoStream?.width,
    height: videoStream?.height,
    fps: videoStream?.r_frame_rate,
    sampleRate: audioStream?.sample_rate,
    channels: audioStream?.channels,
    scenes: timeline.scenes.length,
    captions: timeline.captions.length,
    maxCaption,
    cueCrossings: cueCrossings.length,
    black,
    silence,
    sha256: sha256(video),
  });
}

const report = `# 网络协议系列样片质量报告\n\n| 集数 | 时长 | 视频 | 音频 | 场景/字幕 | 最长字幕 | 黑帧 | 长静音 | 时间轴 | SHA-256 |\n|---|---:|---|---|---:|---:|---:|---:|---|---|\n${rows.map((row) => `| ${row.id.toUpperCase()} | ${(row.duration / 60).toFixed(2)} 分 | ${row.width}x${row.height} / ${row.fps} | ${row.sampleRate}Hz / ${row.channels}ch | ${row.scenes}/${row.captions} | ${row.maxCaption} 字 | ${row.black} | ${row.silence} | ${Math.abs(row.duration - row.timelineDuration) < 0.15 && row.cueCrossings === 0 ? "通过" : "异常"} | ${row.sha256.slice(0, 12)} |`).join("\n")}\n`;
fs.mkdirSync(path.join(ROOT, "qa"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "sample-qa-report.md"), report);
fs.writeFileSync(path.join(ROOT, "qa", "sample-results.json"), JSON.stringify(rows, null, 2));
console.log(report);

const failed = rows.some((row) => row.width !== 1920 || row.height !== 1080 || row.fps !== "30/1" || row.sampleRate !== "48000" || row.channels !== 2 || row.black !== 0 || row.silence !== 0 || row.maxCaption > 38 || row.cueCrossings !== 0 || Math.abs(row.duration - row.timelineDuration) >= 0.15);
if (failed) process.exitCode = 1;


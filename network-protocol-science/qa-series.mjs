import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { episodes } from "./series-data.mjs";

const root = process.cwd();
const command = (name, args) => {
  const result = spawnSync(name, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`${name} failed: ${result.stderr}`);
  return result;
};
const hash = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const outputFor = (id) => {
  const outputDir = path.join(root, "series", id, "output");
  const generic = path.join(outputDir, `network-protocol-${id}.mp4`);
  if (fs.existsSync(generic)) return generic;
  if (id === "ep01") return path.join(outputDir, "network-protocol-ep01-full-request-path.mp4");
  if (id === "ep13") return path.join(outputDir, "network-protocol-ep13-tcp-three-way-handshake.mp4");
  return generic;
};

const rows = [];
for (const episode of episodes) {
  const dir = path.join(root, "series", episode.id);
  const video = outputFor(episode.id);
  if (!fs.existsSync(video)) throw new Error(`missing video: ${video}`);
  const timeline = JSON.parse(fs.readFileSync(path.join(dir, "assets", "data", "timeline.json"), "utf8"));
  const probe = JSON.parse(command("ffprobe", ["-v", "error", "-show_entries", "format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,sample_rate,channels", "-of", "json", video]).stdout);
  const videoStream = probe.streams.find((stream) => stream.codec_name === "h264");
  const audioStream = probe.streams.find((stream) => stream.codec_name === "aac");
  const blackText = command("ffmpeg", ["-hide_banner", "-i", video, "-vf", "blackdetect=d=0.15:pix_th=0.015", "-an", "-f", "null", "-"]).stderr;
  const silenceText = command("ffmpeg", ["-hide_banner", "-i", video, "-af", "silencedetect=n=-45dB:d=1.5", "-vn", "-f", "null", "-"]).stderr;
  const qaDir = path.join(dir, "qa");
  const framesDir = path.join(qaDir, "scene-midpoints");
  fs.mkdirSync(framesDir, { recursive: true });
  for (const scene of timeline.scenes) {
    const at = scene.start + scene.duration / 2;
    command("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-ss", at.toFixed(3), "-i", video, "-frames:v", "1", "-q:v", "2", path.join(framesDir, `scene-${String(scene.index + 1).padStart(2, "0")}.jpg`)]);
  }
  const interval = Number(probe.format.duration) / 12;
  command("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", video, "-vf", `fps=1/${interval},scale=480:270,tile=4x3:padding=8:margin=8:color=0x101820`, "-frames:v", "1", "-update", "1", path.join(qaDir, "contact-sheet.jpg")]);
  const crossings = timeline.scenes.flatMap((scene) => timeline.captions.filter((cue) => cue.start >= scene.start - 0.001 && cue.start <= scene.end + 0.001 && cue.end > scene.end + 0.15));
  const row = {
    id: episode.id,
    title: episode.title,
    file: video,
    duration: Number(probe.format.duration),
    timelineDuration: timeline.duration,
    size: Number(probe.format.size),
    width: videoStream?.width,
    height: videoStream?.height,
    fps: videoStream?.r_frame_rate,
    sampleRate: audioStream?.sample_rate,
    channels: audioStream?.channels,
    scenes: timeline.scenes.length,
    captions: timeline.captions.length,
    maxCaption: Math.max(...timeline.captions.flatMap((cue) => (cue.lines ?? [cue.text]).map((line) => [...line].length))),
    crossings: crossings.length,
    black: blackText.match(/black_start/g)?.length ?? 0,
    silence: silenceText.match(/silence_start/g)?.length ?? 0,
    sha256: hash(video),
  };
  row.pass = row.width === 1920 && row.height === 1080 && row.fps === "30/1" && row.sampleRate === "48000" && row.channels === 2 && row.black === 0 && row.silence === 0 && row.maxCaption <= 38 && row.crossings === 0 && Math.abs(row.duration - row.timelineDuration) < 0.15;
  rows.push(row);
  console.log(`${row.id}: ${row.pass ? "PASS" : "FAIL"}, ${(row.duration / 60).toFixed(2)}m, caption=${row.maxCaption}`);
}

const table = rows.map((row) => `| ${row.id.toUpperCase()} | ${row.title} | ${(row.duration / 60).toFixed(2)} 分 | ${row.scenes}/${row.captions} | ${row.maxCaption} | ${row.black}/${row.silence} | ${row.pass ? "通过" : "异常"} |`).join("\n");
const report = `# 网络协议系列质量报告\n\n| 集数 | 标题 | 时长 | 场景/字幕 | 最长字幕 | 黑帧/长静音 | 结果 |\n|---|---|---:|---:|---:|---:|---|\n${table}\n`;
fs.mkdirSync(path.join(root, "qa"), { recursive: true });
fs.writeFileSync(path.join(root, "series-qa-report.md"), report);
fs.writeFileSync(path.join(root, "qa", "series-results.json"), JSON.stringify(rows, null, 2));
if (rows.some((row) => !row.pass)) process.exitCode = 1;

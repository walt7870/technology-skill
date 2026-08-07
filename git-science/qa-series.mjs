import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import episodes from "./series-data.mjs";

const ROOT = process.cwd();
const QA = path.join(ROOT, "qa", "series");
fs.rmSync(QA, { recursive: true, force: true });
fs.mkdirSync(path.join(QA, "video-samples"), { recursive: true });
fs.mkdirSync(path.join(QA, "all-frames"), { recursive: true });

function run(command, args, capture = false) {
  const result = spawnSync(command, args, { encoding: "utf8", stdio: capture ? "pipe" : "inherit" });
  if (result.status !== 0) throw new Error(`${command} failed: ${result.stderr || result.status}`);
  return capture ? `${result.stdout || ""}${result.stderr || ""}` : "";
}

function videoPath(episode) {
  const dir = path.join(ROOT, "series", `ep${String(episode.number).padStart(2, "0")}`, "output");
  return fs.readdirSync(dir).filter((file) => file.endsWith(".mp4")).map((file) => path.join(dir, file))[0];
}

const results = [];
for (const episode of episodes) {
  const id = `ep${String(episode.number).padStart(2, "0")}`;
  const dir = path.join(ROOT, "series", id);
  const video = videoPath(episode);
  const timeline = JSON.parse(fs.readFileSync(path.join(dir, "timeline.json"), "utf8"));
  const probe = JSON.parse(run("ffprobe", ["-v", "error", "-show_entries", "format=duration,size:stream=codec_name,width,height,r_frame_rate,sample_rate,channels", "-of", "json", video], true));
  const duration = Number(probe.format.duration);
  const videoStream = probe.streams.find((stream) => stream.width);
  const audioStream = probe.streams.find((stream) => stream.sample_rate);
  const uncontained = timeline.captions.filter((cue) => !timeline.scenes.some((scene) => cue.start >= scene.start - 0.002 && cue.end <= scene.end + 0.002));
  const framesDir = path.join(dir, "frames");
  const frames = fs.readdirSync(framesDir).filter((file) => /^scene-\d+\.png$/.test(file)).sort();
  frames.forEach((file, index) => fs.copyFileSync(path.join(framesDir, file), path.join(QA, "all-frames", `${id}-${String(index).padStart(2, "0")}.png`)));
  const firstCue = timeline.captions.find((cue) => cue.start > 0.2) || timeline.captions[0];
  const sampleAt = (firstCue.start + firstCue.end) / 2;
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-ss", sampleAt.toFixed(3), "-i", video, "-frames:v", "1", path.join(QA, "video-samples", `${id}.jpg`)]);
  const detect = run("ffmpeg", ["-hide_banner", "-i", video, "-vf", "blackdetect=d=0.25:pix_th=0.05", "-af", "silencedetect=n=-45dB:d=3", "-f", "null", "-"], true);
  const blackSegments = [...detect.matchAll(/black_start:/g)].length;
  const longSilences = [...detect.matchAll(/silence_start:/g)].length;
  const checks = {
    videoCodec: videoStream?.codec_name === "h264",
    dimensions: videoStream?.width === 1920 && videoStream?.height === 1080,
    fps: videoStream?.r_frame_rate === "30/1",
    audioCodec: audioStream?.codec_name === "aac",
    audioRate: audioStream?.sample_rate === "48000" && audioStream?.channels === 2,
    durationRange: duration >= 240 && duration <= 330,
    durationMatch: Math.abs(duration - timeline.duration) < 1,
    sceneCount: frames.length === episode.scenes.length,
    captionsContained: uncontained.length === 0,
    noBlackSegments: blackSegments === 0,
    noLongSilence: longSilences === 0,
  };
  results.push({ episode: episode.number, title: episode.title, duration, captions: timeline.captions.length, frames: frames.length, blackSegments, longSilences, checks, pass: Object.values(checks).every(Boolean), video });
}

run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-pattern_type", "glob", "-i", path.join(QA, "all-frames", "*.png"), "-vf", "scale=240:135,tile=10x17:padding=5:margin=5:color=202a2c", "-frames:v", "1", path.join(QA, "all-scenes-contact-sheet.jpg")]);
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-pattern_type", "glob", "-i", path.join(QA, "video-samples", "*.jpg"), "-vf", "scale=384:216,tile=5x4:padding=7:margin=7:color=202a2c", "-frames:v", "1", path.join(QA, "video-samples-contact-sheet.jpg")]);

const scripts = episodes.map((episode) => fs.readFileSync(path.join(ROOT, "series", `ep${String(episode.number).padStart(2, "0")}`, "script.md"), "utf8")).join("\n");
const forbidden = [...scripts.matchAll(/本视频含AI辅助生成内容|面试|初学者|按用户要求|这一集我们先|先把定位说清楚/g)].map((match) => match[0]);
const summary = {
  generatedAt: new Date().toISOString(),
  episodes: results.length,
  passed: results.filter((result) => result.pass).length,
  failed: results.filter((result) => !result.pass).map((result) => result.episode),
  forbiddenPhrases: forbidden,
  minDuration: Math.min(...results.map((result) => result.duration)),
  maxDuration: Math.max(...results.map((result) => result.duration)),
  totalDuration: results.reduce((sum, result) => sum + result.duration, 0),
  results,
};
fs.writeFileSync(path.join(QA, "report.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify({ episodes: summary.episodes, passed: summary.passed, failed: summary.failed, forbiddenPhrases: forbidden.length, minDuration: summary.minDuration, maxDuration: summary.maxDuration, totalDuration: summary.totalDuration }, null, 2));

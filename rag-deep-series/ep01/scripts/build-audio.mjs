import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildTimeline, validateCueSource } from "./lib/timeline.mjs";

const projectDir = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const cueSourcePath = path.join(projectDir, "assets/data/cues.json");
const cueAudioDir = path.join(projectDir, "assets/audio/cues");
const silenceDir = path.join(projectDir, "assets/audio/silence");
const narrationPath = path.join(projectDir, "assets/audio/narration.wav");
const timelinePath = path.join(projectDir, "assets/data/timeline.json");
const manifestPath = path.join(cueAudioDir, "manifest.json");
const concatPath = path.join(projectDir, "assets/audio/concat.txt");

const settings = {
  voice: "zh-CN-YunjianNeural",
  rate: "-8%",
  pitch: "-12Hz",
  sampleRate: 48000,
  channels: 2,
  cueGap: 0.18,
  sceneGap: 0.42,
};

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: projectDir,
    encoding: "utf8",
    stdio: options.capture ? "pipe" : "inherit",
  });
  if (result.status !== 0) {
    throw new Error(`${command} failed (${result.status}): ${result.stderr || "see command output"}`);
  }
  return result.stdout?.trim() ?? "";
}

function durationOf(file) {
  const output = run("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1",
    file,
  ], { capture: true });
  const duration = Number(output);
  if (!Number.isFinite(duration) || duration <= 0) throw new Error(`invalid duration for ${file}`);
  return Number(duration.toFixed(6));
}

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function createSilence(file, duration) {
  if (fs.existsSync(file) && Math.abs(durationOf(file) - duration) < 0.002) return;
  run("ffmpeg", [
    "-y", "-v", "error",
    "-f", "lavfi",
    "-i", `anullsrc=r=${settings.sampleRate}:cl=stereo`,
    "-t", String(duration),
    "-ar", String(settings.sampleRate),
    "-ac", String(settings.channels),
    "-c:a", "pcm_s16le",
    file,
  ]);
}

fs.mkdirSync(cueAudioDir, { recursive: true });
fs.mkdirSync(silenceDir, { recursive: true });

const cues = JSON.parse(fs.readFileSync(cueSourcePath, "utf8"));
validateCueSource(cues);
const previousManifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : { cues: [] };
const previousById = new Map(previousManifest.cues?.map((item) => [item.id, item]) ?? []);
const manifestCues = [];

for (const [index, cue] of cues.entries()) {
  const basename = path.join(cueAudioDir, cue.id);
  const txtPath = `${basename}.txt`;
  const mp3Path = `${basename}.mp3`;
  const srtPath = `${basename}.srt`;
  const wavPath = `${basename}.wav`;
  const hash = sha256(JSON.stringify({ narration: cue.narration, settings }));
  const previous = previousById.get(cue.id);
  const reusable = previous?.hash === hash && [txtPath, mp3Path, srtPath, wavPath].every(fs.existsSync);

  if (!reusable) {
    fs.writeFileSync(txtPath, `${cue.narration}\n`);
    run("edge-tts", [
      "--file", txtPath,
      "--voice", settings.voice,
      `--rate=${settings.rate}`,
      `--pitch=${settings.pitch}`,
      "--write-media", mp3Path,
      "--write-subtitles", srtPath,
    ]);
    run("ffmpeg", [
      "-y", "-v", "error",
      "-i", mp3Path,
      "-ar", String(settings.sampleRate),
      "-ac", String(settings.channels),
      "-c:a", "pcm_s16le",
      wavPath,
    ]);
  }

  const duration = durationOf(wavPath);
  manifestCues.push({
    id: cue.id,
    scene: cue.scene,
    hash,
    duration,
    files: {
      text: path.relative(projectDir, txtPath),
      mp3: path.relative(projectDir, mp3Path),
      srt: path.relative(projectDir, srtPath),
      wav: path.relative(projectDir, wavPath),
    },
  });
  console.log(`[audio ${String(index + 1).padStart(2, "0")}/${cues.length}] ${cue.id} ${reusable ? "cached" : "generated"} ${duration.toFixed(3)}s`);
}

fs.writeFileSync(manifestPath, `${JSON.stringify({ settings, cues: manifestCues }, null, 2)}\n`);

const cueSilencePath = path.join(silenceDir, "cue-gap-0.18.wav");
const sceneSilencePath = path.join(silenceDir, "scene-gap-0.42.wav");
createSilence(cueSilencePath, settings.cueGap);
createSilence(sceneSilencePath, settings.sceneGap);

const concatFiles = [];
for (let index = 0; index < manifestCues.length; index += 1) {
  concatFiles.push(path.join(projectDir, manifestCues[index].files.wav));
  if (index < manifestCues.length - 1) {
    concatFiles.push(cues[index].scene === cues[index + 1].scene ? cueSilencePath : sceneSilencePath);
  }
}
const concatBody = concatFiles
  .map((file) => `file '${file.replaceAll("'", "'\\''")}'`)
  .join("\n");
fs.writeFileSync(concatPath, `${concatBody}\n`);
run("ffmpeg", [
  "-y", "-v", "error",
  "-f", "concat",
  "-safe", "0",
  "-i", concatPath,
  "-ar", String(settings.sampleRate),
  "-ac", String(settings.channels),
  "-c:a", "pcm_s16le",
  narrationPath,
]);

const timeline = buildTimeline(cues, manifestCues, settings.cueGap, settings.sceneGap);
fs.writeFileSync(timelinePath, `${JSON.stringify(timeline, null, 2)}\n`);

const narrationDuration = durationOf(narrationPath);
if (Math.abs(narrationDuration - timeline.duration) >= 0.05) {
  throw new Error(`narration/timeline mismatch: ${narrationDuration} vs ${timeline.duration}`);
}

console.log(JSON.stringify({
  cues: cues.length,
  scenes: timeline.scenes.length,
  timelineDuration: timeline.duration,
  narrationDuration,
  narration: path.relative(projectDir, narrationPath),
  timeline: path.relative(projectDir, timelinePath),
}, null, 2));

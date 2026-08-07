import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const episodeId = process.argv[2];

if (!episodeId) {
  throw new Error("Usage: node tools/make-episode-contact-sheet.mjs ep00");
}

const timelineFile = path.join(ROOT, "generated", episodeId, "timeline.json");
const outputNames = {
  ep10: "ep10-producer-consumer-task-queue.mp4"
};
const videoFile = path.join(ROOT, "output", outputNames[episodeId] || `${episodeId}.mp4`);
const outDir = path.join(ROOT, "generated", episodeId, "midpoints");
const sheet = path.join(ROOT, "generated", episodeId, "contact-sheet-midpoints.jpg");

if (!fs.existsSync(timelineFile)) throw new Error(`Missing timeline: ${timelineFile}`);
if (!fs.existsSync(videoFile)) throw new Error(`Missing video: ${videoFile}`);

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`${command} failed (${result.status})`);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const timeline = JSON.parse(fs.readFileSync(timelineFile, "utf8"));
const frames = timeline.scenes.map((scene, index) => {
  const midpoint = Math.max(0, scene.start + scene.audioDuration / 2);
  const file = path.join(outDir, `${String(index + 1).padStart(2, "0")}-${scene.id}.jpg`);
  run("ffmpeg", [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-ss",
    midpoint.toFixed(3),
    "-i",
    videoFile,
    "-frames:v",
    "1",
    "-q:v",
    "2",
    file
  ]);
  return file;
});

const columns = frames.length <= 9 ? 3 : 4;
const rows = Math.ceil(frames.length / columns);
const listFile = path.join(outDir, "frames.txt");
fs.writeFileSync(listFile, frames.map((file) => `file '${file.replaceAll("'", "'\\''")}'`).join("\n") + "\n");
run("ffmpeg", [
  "-y",
  "-hide_banner",
  "-loglevel",
  "error",
  "-f",
  "concat",
  "-safe",
  "0",
  "-i",
  listFile,
  "-vf",
  `scale=480:270,tile=${columns}x${rows}:padding=12:margin=12:color=0x172126`,
  "-frames:v",
  "1",
  sheet
]);

console.log(`Wrote ${sheet}`);

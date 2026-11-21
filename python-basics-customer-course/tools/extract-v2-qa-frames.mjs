import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const episode = process.argv[2];
if (!episode) throw new Error("Usage: node tools/extract-v2-qa-frames.mjs ep01");
const epDir = path.join(root, "series-v2", episode);
const timeline = JSON.parse(fs.readFileSync(path.join(epDir, "assets", "data", "timeline.json"), "utf8"));
const video = path.join(epDir, "output", `${episode}-v2.mp4`);
const framesDir = path.join(epDir, "qa", "frames");
fs.mkdirSync(framesDir, { recursive: true });

function run(args) {
  const result = spawnSync("ffmpeg", args, { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`ffmpeg failed (${result.status})`);
}

const files = [];
for (const [index, scene] of timeline.scenes.entries()) {
  const midpoint = ((Number(scene.start) + Number(scene.end)) / 2).toFixed(3);
  const safeId = String(scene.id).replace(/[^a-zA-Z0-9_-]/g, "-");
  const output = path.join(framesDir, `${String(index + 1).padStart(2, "0")}-${safeId}.jpg`);
  run(["-hide_banner", "-loglevel", "error", "-y", "-ss", midpoint, "-i", video, "-frames:v", "1", output]);
  files.push(output);
}
const rows = Math.ceil(files.length / 2);
run(["-hide_banner", "-loglevel", "error", "-y", "-pattern_type", "glob", "-i", path.join(framesDir, "*.jpg"), "-vf", `scale=480:-1,tile=2x${rows}:padding=8:margin=8`, "-frames:v", "1", path.join(epDir, "qa", "contact-sheet.jpg")]);
console.log(`Extracted ${files.length} midpoint frames for ${episode}`);

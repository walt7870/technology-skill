import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const timeline = JSON.parse(fs.readFileSync(path.join(root, "assets/data/timeline.json"), "utf8"));
const video = path.join(root, "output/ai-coding-codex-verifiable-delivery.mp4");
const midpointDir = path.join(root, "qa/encoded-midpoints");
const transitionDir = path.join(root, "qa/encoded-transitions");
fs.mkdirSync(midpointDir, { recursive: true });
fs.mkdirSync(transitionDir, { recursive: true });

function run(args) {
  const result = spawnSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", ...args], { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`ffmpeg failed (${result.status})`);
}

function extract(time, output) {
  run(["-ss", time.toFixed(3), "-i", video, "-frames:v", "1", "-q:v", "2", output]);
}

timeline.scenes.forEach((scene, index) => {
  extract((scene.start + scene.end) / 2, path.join(midpointDir, `scene-${String(index + 1).padStart(2, "0")}.jpg`));
});

const hardIncoming = new Set([1, 7]);
timeline.scenes.slice(1).forEach((scene, index) => {
  const previous = timeline.scenes[index];
  const incomingIndex = index + 1;
  const time = hardIncoming.has(incomingIndex)
    ? scene.start + 0.01
    : scene.start - (scene.chapter !== previous.chapter ? 0.52 : 0.42) / 2;
  extract(time, path.join(transitionDir, `transition-${String(incomingIndex).padStart(2, "0")}.jpg`));
});

run([
  "-framerate", "1", "-pattern_type", "glob", "-i", path.join(midpointDir, "*.jpg"),
  "-vf", "scale=480:270,tile=4x5", "-frames:v", "1", path.join(root, "qa/encoded-video-contact-sheet.jpg"),
]);
run([
  "-framerate", "1", "-pattern_type", "glob", "-i", path.join(transitionDir, "*.jpg"),
  "-vf", "scale=480:270,tile=4x5", "-frames:v", "1", path.join(root, "qa/encoded-transition-contact-sheet.jpg"),
]);

console.log("Extracted 20 encoded scene midpoints and 19 encoded transition midpoints.");

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const config = JSON.parse(fs.readFileSync(path.join(root, "project-config.json"), "utf8"));
const timeline = JSON.parse(fs.readFileSync(path.join(root, "assets/data/timeline.json"), "utf8"));
const video = path.join(root, config.outputFile);
const midpointDir = path.join(root, "qa/encoded-scene-midpoints");
const transitionDir = path.join(root, "qa/encoded-transition-midpoints");

fs.mkdirSync(midpointDir, { recursive: true });
fs.mkdirSync(transitionDir, { recursive: true });

function run(args) {
  const result = spawnSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", ...args], {
    stdio: "inherit",
  });
  if (result.status !== 0) throw new Error(`ffmpeg failed (${result.status})`);
}

function extract(time, output) {
  run(["-ss", time.toFixed(3), "-i", video, "-frames:v", "1", "-q:v", "2", output]);
}

timeline.scenes.forEach((scene, index) => {
  extract(
    (scene.start + scene.end) / 2,
    path.join(midpointDir, `scene-${String(index + 1).padStart(2, "0")}.jpg`),
  );
});

const hardIncoming = new Set([1, 7]);
timeline.scenes.slice(1).forEach((scene, index) => {
  const previous = timeline.scenes[index];
  const incomingIndex = index + 1;
  const time = hardIncoming.has(incomingIndex)
    ? scene.start + 0.01
    : scene.start - (scene.chapter !== previous.chapter ? 0.52 : 0.42) / 2;
  extract(
    time,
    path.join(transitionDir, `transition-${String(incomingIndex).padStart(2, "0")}.jpg`),
  );
});

function contactSheet(sourceDir, count, output) {
  const rows = Math.ceil(count / 4);
  run([
    "-framerate", "1", "-pattern_type", "glob", "-i", path.join(sourceDir, "*.jpg"),
    "-vf", `scale=480:270,tile=4x${rows}`,
    "-frames:v", "1", output,
  ]);
}

contactSheet(
  midpointDir,
  timeline.scenes.length,
  path.join(root, "qa/encoded-scene-contact-sheet.jpg"),
);
contactSheet(
  transitionDir,
  timeline.scenes.length - 1,
  path.join(root, "qa/encoded-transition-contact-sheet.jpg"),
);

console.log(
  `Extracted ${timeline.scenes.length} encoded scene midpoints and ${timeline.scenes.length - 1} transition midpoints.`,
);

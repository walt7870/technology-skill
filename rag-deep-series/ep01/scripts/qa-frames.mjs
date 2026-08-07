import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectDir = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const input = path.resolve(process.argv[2] || path.join(projectDir, "output/rag-ep01-draft.mp4"));
const timeline = JSON.parse(fs.readFileSync(path.join(projectDir, "assets/data/timeline.json"), "utf8"));
const qaDir = path.join(projectDir, "qa");
const midpointDir = path.join(qaDir, "midpoints");
const transitionDir = path.join(qaDir, "transitions");

if (!fs.existsSync(input)) throw new Error(`video not found: ${input}`);
fs.mkdirSync(midpointDir, { recursive: true });
fs.mkdirSync(transitionDir, { recursive: true });

function run(command, args) {
  const result = spawnSync(command, args, { cwd: projectDir, encoding: "utf8", stdio: "pipe" });
  if (result.status !== 0) throw new Error(`${command} failed: ${result.stderr}`);
}

function extract(time, output) {
  run("ffmpeg", [
    "-y", "-v", "error",
    "-ss", time.toFixed(3),
    "-i", input,
    "-frames:v", "1",
    "-vf", "scale=1920:1080:flags=lanczos",
    output,
  ]);
}

for (const scene of timeline.scenes) {
  const midpoint = (scene.start + scene.end) / 2;
  extract(midpoint, path.join(midpointDir, `mid-${String(scene.index).padStart(2, "0")}.png`));
}

for (let index = 1; index < timeline.scenes.length; index += 1) {
  const boundary = timeline.scenes[index].start;
  const stem = `boundary-${String(index).padStart(2, "0")}`;
  extract(Math.max(0, boundary - 0.3), path.join(transitionDir, `${stem}-a.png`));
  extract(boundary, path.join(transitionDir, `${stem}-b.png`));
  extract(Math.min(timeline.duration - 0.001, boundary + 0.3), path.join(transitionDir, `${stem}-c.png`));
}

run("ffmpeg", [
  "-y", "-v", "error",
  "-framerate", "1",
  "-i", path.join(midpointDir, "mid-%02d.png"),
  "-vf", "scale=480:270:flags=lanczos,tile=5x2:padding=8:margin=8:color=#FFFCF2",
  "-frames:v", "1",
  path.join(qaDir, "contact-sheet.jpg"),
]);

const transitionList = path.join(qaDir, "transition-images.txt");
const transitionFiles = [];
for (let index = 1; index < timeline.scenes.length; index += 1) {
  const stem = `boundary-${String(index).padStart(2, "0")}`;
  for (const suffix of ["a", "b", "c"]) {
    transitionFiles.push(path.join(transitionDir, `${stem}-${suffix}.png`));
  }
}
fs.writeFileSync(transitionList, `${transitionFiles.map((file) => `file '${file}'`).join("\n")}\n`);
run("ffmpeg", [
  "-y", "-v", "error",
  "-f", "concat", "-safe", "0", "-i", transitionList,
  "-vf", "scale=480:270:flags=lanczos,tile=3x9:padding=8:margin=8:color=#FFFCF2",
  "-frames:v", "1",
  path.join(qaDir, "transition-sheet.jpg"),
]);

console.log(JSON.stringify({
  input,
  midpoints: timeline.scenes.length,
  transitionFrames: transitionFiles.length,
  contactSheet: path.join(qaDir, "contact-sheet.jpg"),
  transitionSheet: path.join(qaDir, "transition-sheet.jpg"),
}, null, 2));

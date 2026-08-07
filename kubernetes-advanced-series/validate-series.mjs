import fs from "node:fs";
import path from "node:path";
import { episodes } from "./series-data-full.mjs";

const root = process.cwd();
let failed = false;
for (const episode of episodes) {
  const file = path.join(root, "series", episode.id, "assets/data/timeline.json");
  if (!fs.existsSync(file)) { console.log(`${episode.id}  MISSING`); failed = true; continue; }
  const timeline = JSON.parse(fs.readFileSync(file, "utf8"));
  const durationOk = timeline.duration >= 480 && timeline.duration <= 720;
  const scenesOk = timeline.scenes.length >= 9;
  const captionsOk = timeline.captions.length >= 35;
  const startsOk = timeline.scenes.every((scene, index) => index === 0 ? scene.start === 0 : scene.start > timeline.scenes[index - 1].end);
  const endOk = Math.abs(timeline.scenes.at(-1).end - timeline.duration) < .08;
  const ok = durationOk && scenesOk && captionsOk && startsOk && endOk;
  if (!ok) failed = true;
  console.log(`${episode.id}  ${ok ? "OK" : "FAIL"}  ${timeline.duration.toFixed(2)}s  scenes=${timeline.scenes.length}  captions=${timeline.captions.length}`);
}
if (failed) process.exit(1);

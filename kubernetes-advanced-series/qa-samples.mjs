import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ids = process.argv.slice(2).length ? process.argv.slice(2) : ["ep01", "ep15"];
for (const id of ids) {
  const dir = path.join(process.cwd(), "series", id);
  const video = path.join(dir, "output", `kubernetes-advanced-${id}.mp4`);
  if (!fs.existsSync(video)) throw new Error(`Missing render: ${video}`);
  const result = spawnSync("bash", [path.join(process.cwd(), "scripts", "check-video.sh"), video, path.join(dir, "qa")], { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`${id} QA failed`);
}

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { episodes } from "./series-data-full.mjs";

const root = process.cwd();
const ids = new Set(process.argv.slice(2).filter((x) => !x.startsWith("--")));
const qualityArg = process.argv.find((x) => x.startsWith("--quality="));
const quality = qualityArg?.split("=")[1] ?? "high";
const selected = ids.size ? episodes.filter((x) => ids.has(x.id)) : episodes;

for (const episode of selected) {
  const dir = path.join(root, "series", episode.id);
  const outputDir = path.join(dir, "output");
  const output = path.join(outputDir, `kubernetes-advanced-${episode.id}.mp4`);
  fs.mkdirSync(outputDir, { recursive: true });
  const result = spawnSync("npx", ["--yes", "hyperframes@0.7.54", "render", ".", "--output", output, "--quality", quality, "--strict", "--quiet"], { cwd: dir, stdio: "inherit" });
  if (result.status !== 0) throw new Error(`${episode.id} render failed with ${result.status}`);
  console.log(`${episode.id}: ${output}`);
}

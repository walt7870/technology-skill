import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { episodes } from "./series-data.mjs";

const root = process.cwd();
const requested = new Set(process.argv.slice(2));
const selected = requested.size ? episodes.filter((episode) => requested.has(episode.id)) : episodes;

for (const episode of selected) {
  const dir = path.join(root, "series", episode.id);
  const outputDir = path.join(dir, "output");
  const output = path.join(outputDir, `network-protocol-${episode.id}.mp4`);
  const legacy = episode.id === "ep01"
    ? path.join(outputDir, "network-protocol-ep01-full-request-path.mp4")
    : episode.id === "ep13"
      ? path.join(outputDir, "network-protocol-ep13-tcp-three-way-handshake.mp4")
      : null;
  if (fs.existsSync(output) || (legacy && fs.existsSync(legacy))) {
    console.log(`${episode.id}: skip existing output`);
    continue;
  }
  fs.mkdirSync(outputDir, { recursive: true });
  console.log(`${episode.id}: rendering ${episode.title}`);
  const result = spawnSync("npx", ["--yes", "hyperframes@0.7.54", "render", ".", "--output", output, "--quality", "high", "--strict", "--quiet"], {
    cwd: dir,
    stdio: "inherit",
  });
  if (result.status !== 0) throw new Error(`${episode.id} render failed with ${result.status}`);
}

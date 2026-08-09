import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const episodes = process.argv.slice(2);
if (episodes.length === 0) {
  console.error("Usage: node tools/process-basic-episodes.mjs ep06 ep07 ...");
  process.exit(1);
}

function run(command, args, cwd) {
  execFileSync(command, args, { cwd, stdio: "inherit" });
}

for (const ep of episodes) {
  const dir = path.join(ROOT, "series", ep);
  const source = path.join(dir, "episode-source.mjs");
  if (!existsSync(source)) throw new Error(`Missing source: ${source}`);
  console.log(`\n=== ${ep.toUpperCase()} build ===`);
  run("node", [path.join(ROOT, "tools", "build-basic-episode.mjs")], dir);
  console.log(`\n=== ${ep.toUpperCase()} QA/render ===`);
  run("node", [path.join(ROOT, "tools", "qa-basic-episode.mjs")], dir);
}

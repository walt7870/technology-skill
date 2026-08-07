import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { episodes } from "./series-data-full.mjs";

const root = process.cwd();
const concurrency = Number(process.env.RENDER_CONCURRENCY ?? 4);
const workers = process.env.RENDER_WORKERS ?? "2";
const quality = process.env.RENDER_QUALITY ?? "high";
const force = process.argv.includes("--force");
const requested = new Set(process.argv.slice(2).filter((x) => /^ep\d{2}$/.test(x)));
const selected = (requested.size ? episodes.filter((x) => requested.has(x.id)) : episodes).filter((episode) => {
  const output = path.join(root, "series", episode.id, "output", `kubernetes-advanced-${episode.id}.mp4`);
  return force || !fs.existsSync(output);
});

let cursor = 0;
let failed = false;
const started = Date.now();

function render(episode) {
  return new Promise((resolve) => {
    const dir = path.join(root, "series", episode.id);
    const outputDir = path.join(dir, "output");
    const output = path.join(outputDir, `kubernetes-advanced-${episode.id}.mp4`);
    const logDir = path.join(dir, "qa");
    fs.mkdirSync(outputDir, { recursive: true }); fs.mkdirSync(logDir, { recursive: true });
    const log = fs.openSync(path.join(logDir, "render.log"), "w");
    console.log(`${episode.id} START ${episode.title}`);
    const child = spawn("npx", ["--yes", "hyperframes@0.7.54", "render", ".", "--output", output, "--quality", quality, "--workers", workers, "--strict", "--quiet"], { cwd: dir, stdio: ["ignore", log, log] });
    child.on("close", (code) => {
      fs.closeSync(log);
      const seconds = ((Date.now() - started) / 1000).toFixed(0);
      if (code !== 0) { failed = true; console.log(`${episode.id} FAIL code=${code} elapsed=${seconds}s`); }
      else console.log(`${episode.id} DONE elapsed=${seconds}s`);
      resolve();
    });
  });
}

async function worker() {
  while (cursor < selected.length) await render(selected[cursor++]);
}

if (!selected.length) console.log("all requested renders already exist");
else await Promise.all(Array.from({ length: Math.min(concurrency, selected.length) }, worker));
if (failed) process.exit(1);

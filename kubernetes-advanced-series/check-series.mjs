import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { episodes } from "./series-data-full.mjs";

const root = process.cwd();
const requested = new Set(process.argv.slice(2));
const selected = requested.size ? episodes.filter((x) => requested.has(x.id)) : episodes;
const concurrency = 4;
let cursor = 0;
let failed = false;

function command(args, cwd) {
  return new Promise((resolve) => {
    const child = spawn("npx", ["--yes", "hyperframes@0.7.54", ...args], { cwd });
    let stdout = ""; let stderr = "";
    child.stdout.on("data", (chunk) => { stdout += chunk; });
    child.stderr.on("data", (chunk) => { stderr += chunk; });
    child.on("close", (code) => resolve({ code, stdout, stderr }));
  });
}

async function checkEpisode(episode) {
  const dir = path.join(root, "series", episode.id);
  const checked = await command(["check", "--json"], dir);
  fs.writeFileSync(path.join(dir, "qa-check.json"), checked.stdout);
  let checkData;
  try { checkData = JSON.parse(checked.stdout); } catch { checkData = { ok: false }; }
  const inspected = await command(["inspect", ".", "--samples", "22", "--json"], dir);
  fs.writeFileSync(path.join(dir, "qa-inspect.json"), inspected.stdout);
  let inspectData;
  try { inspectData = JSON.parse(inspected.stdout); } catch { inspectData = { ok: false }; }
  const ok = checked.code === 0 && checkData.ok && inspected.code === 0 && inspectData.ok;
  if (!ok) failed = true;
  console.log(`${episode.id}  ${ok ? "OK" : "FAIL"}  check=${checkData.layout?.totalIssueCount ?? "?"}  inspect22=${inspectData.totalIssueCount ?? "?"}`);
}

async function worker() {
  while (cursor < selected.length) {
    const episode = selected[cursor++];
    await checkEpisode(episode);
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, selected.length) }, worker));
if (failed) process.exit(1);

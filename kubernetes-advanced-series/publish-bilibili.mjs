import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const publishDir = path.join(root, "publish_bilibili");
const metadata = JSON.parse(fs.readFileSync(path.join(publishDir, "publish-metadata.json"), "utf8"));
const wrapper = "/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct";
const cookies = "/Users/niu/project/AI/技术科普/git-science/publish_bilibili/cookies.json";
const logsDir = path.join(publishDir, "logs");
const stateFile = path.join(publishDir, "publish-state.json");
const intervalMs = 90_000;
fs.mkdirSync(logsDir, { recursive: true });

const state = fs.existsSync(stateFile)
  ? JSON.parse(fs.readFileSync(stateFile, "utf8"))
  : { startedAt: new Date().toISOString(), items: {} };

function run(args, options = {}) {
  return spawnSync(wrapper, ["-u", cookies, ...args], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
    ...options,
  });
}

function list(maxPages = 5) {
  const result = run(["list", "--max-pages", String(maxPages)]);
  if (result.status !== 0) throw new Error(result.stderr || result.stdout || "biliup list failed");
  return result.stdout;
}

function findLine(output, title) {
  return output
    .split(/\r?\n/)
    .map((line) => line.replace(/\x1b\[[0-9;]*m/g, ""))
    .find((line) => line.includes(title));
}

function saveState() {
  fs.writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
}

for (const item of metadata) {
  if (!fs.existsSync(item.video)) throw new Error(`Missing video: ${item.video}`);
  if (!fs.existsSync(item.cover)) throw new Error(`Missing cover: ${item.cover}`);

  const existing = findLine(list(), item.title);
  if (existing) {
    const [bvid, , status] = existing.split("\t");
    state.items[item.id] = { title: item.title, bvid, status, skippedAsExisting: true };
    saveState();
    console.log(`[SKIP] ${item.id.toUpperCase()} ${bvid} ${status}`);
    continue;
  }

  console.log(`[UPLOAD] ${item.id.toUpperCase()} ${item.title}`);
  const result = run([
    "upload",
    "--submit",
    "web",
    "--copyright",
    "1",
    "--tid",
    "231",
    "--cover",
    item.cover,
    "--title",
    item.title,
    "--desc",
    item.description,
    "--dynamic",
    item.dynamic,
    "--tag",
    item.tags.join(","),
    "--no-reprint",
    "1",
    item.video,
  ]);
  fs.writeFileSync(
    path.join(logsDir, `${item.id}.log`),
    `${result.stdout ?? ""}\n${result.stderr ?? ""}`,
  );
  if (result.status !== 0) {
    state.items[item.id] = { title: item.title, error: true, exitCode: result.status };
    saveState();
    throw new Error(`${item.id.toUpperCase()} upload failed; see logs/${item.id}.log`);
  }

  await new Promise((resolve) => setTimeout(resolve, 8_000));
  const verified = findLine(list(2), item.title);
  if (!verified) {
    state.items[item.id] = { title: item.title, submittedButUnverified: true };
    saveState();
    throw new Error(`${item.id.toUpperCase()} submitted but could not be verified; no retry`);
  }

  const [bvid, , status] = verified.split("\t");
  state.items[item.id] = { title: item.title, bvid, status, verifiedAt: new Date().toISOString() };
  saveState();
  console.log(`[VERIFIED] ${item.id.toUpperCase()} ${bvid} ${status}`);

  if (item.number < metadata.length) {
    console.log(`[WAIT] ${intervalMs / 1000}s`);
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
}

state.completedAt = new Date().toISOString();
saveState();
console.log("[DONE] Kubernetes advanced series processed");

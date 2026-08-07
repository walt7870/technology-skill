#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const publishDir = path.join(root, "publish", "bilibili");
const schedulePath = path.join(publishDir, "ai-coding-series-schedule-2026-07-21_2026-07-31.json");
const cookiePath = path.resolve(process.env.BILI_COOKIE || "/Users/niu/Documents/storycreate/书籍拆解/publish/bilibili/cookies.json");
const pauseMs = Number(process.env.BILI_UPLOAD_PAUSE_MS || 120000);
const submit = process.env.BILI_SUBMIT || "web";
const args = parseArgs(process.argv.slice(2));
const logDir = path.join(publishDir, "logs");
const statePath = path.join(publishDir, "ai-coding-series-submit-state.json");
fs.mkdirSync(logDir, { recursive: true });
const logPath = path.join(logDir, `submit-${new Date().toISOString().replace(/[:.]/g, "-")}.log`);

if (!args.yes && !args.dryRun) throw new Error("Use --dry-run or --yes.");
if (args.yes && !fs.existsSync(cookiePath)) throw new Error(`Missing cookie: ${cookiePath}`);
if (pauseMs < 60000 && args.yes) throw new Error("Refusing upload pause below 60000 ms.");

const schedule = JSON.parse(fs.readFileSync(schedulePath, "utf8"));
const now = Date.now();
const minAllowed = now + 4 * 60 * 60 * 1000;
const maxAllowed = now + 15 * 24 * 60 * 60 * 1000;
const allJobs = schedule.slots.map((slot, index) => {
  const configPath = path.join(root, slot.config);
  const post = JSON.parse(fs.readFileSync(configPath, "utf8"));
  const scheduled = post.dtime * 1000;
  if (scheduled < minAllowed || scheduled > maxAllowed) throw new Error(`${slot.episode} outside Bilibili schedule window`);
  if (post.title !== slot.title) throw new Error(`${slot.episode} title mismatch`);
  if (/系列第|第\s*\d+\s*集/.test(post.title)) throw new Error(`${slot.episode} public title contains episode numbering`);
  if (post.title.length > 80) throw new Error(`${slot.episode} title too long`);
  if (!post.description || !Array.isArray(post.tags) || !post.tags.length || post.tags.length > 10) throw new Error(`${slot.episode} metadata invalid`);
  if (!fs.existsSync(post.video) || !fs.existsSync(post.cover)) throw new Error(`${slot.episode} media missing`);
  const epDir = path.dirname(path.dirname(post.video));
  const gapPath = path.join(epDir, "qa", "audio-gap-check.json");
  const qaPath = path.join(epDir, "qa-report.md");
  if (!fs.existsSync(gapPath) || !fs.existsSync(qaPath)) throw new Error(`${slot.episode} QA missing`);
  const gaps = JSON.parse(fs.readFileSync(gapPath, "utf8"));
  if (!gaps.length || gaps.some((gap) => !gap.pass)) throw new Error(`${slot.episode} audio gap QA failed`);
  return { index, slot, post, configPath };
});
const priorState = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, "utf8")) : { submitted: [] };
const alreadySubmitted = new Set(priorState.submitted.map((item) => item.episode));
const jobs = args.yes ? allJobs.filter((job) => !alreadySubmitted.has(job.slot.episode)) : allJobs;

log(`# Bilibili AI coding series ${args.dryRun ? "dry-run" : "submit"}`);
log(`jobs=${jobs.length} pause=${pauseMs}ms submit=${submit} cookie=${cookiePath}`);
for (let position = 0; position < jobs.length; position += 1) {
  const job = jobs[position];
  log(`\n[${position + 1}/${jobs.length}] series=${job.index + 1}/11 ${job.slot.episode} @ ${job.slot.planned_at}`);
  log(`title=${job.post.title}`);
  log(`video=${job.post.video}`);
  log(`cover=${job.post.cover}`);
  log(`tid=${job.post.tid} tags=${job.post.tags.join("、")}`);
  log(`description=\n${job.post.description}`);
  if (args.dryRun) continue;

  const commandArgs = [
    "-u", cookiePath, "upload",
    "--submit", submit,
    "--copyright", "1",
    "--source", "",
    "--tid", String(job.post.tid),
    "--title", job.post.title,
    "--desc", job.post.description,
    "--dynamic", job.post.dynamic,
    "--tag", job.post.tags.join(","),
    "--no-reprint", String(job.post.no_reprint),
    "--cover", job.post.cover,
    "--dtime", String(job.post.dtime),
    job.post.video
  ];
  const result = spawnSync("biliup", commandArgs, { cwd: root, encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  if (result.stdout) log(result.stdout.trimEnd());
  if (result.stderr) log(result.stderr.trimEnd());
  if (result.status !== 0) throw new Error(`${job.slot.episode} submit failed; stopped without retry`);

  const state = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, "utf8")) : { submitted: [] };
  state.submitted.push({ episode: job.slot.episode, planned_at: job.slot.planned_at, submitted_at: new Date().toISOString(), output: `${result.stdout || ""}${result.stderr || ""}`.slice(-3000) });
  fs.writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`);
  if (position < jobs.length - 1) {
    log(`pause ${pauseMs}ms before next upload`);
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, pauseMs);
  }
}

log(`\ncompleted=${jobs.length}`);

function parseArgs(input) {
  return { yes: input.includes("--yes"), dryRun: input.includes("--dry-run") };
}

function log(message) {
  console.log(message);
  fs.appendFileSync(logPath, `${message}\n`);
}

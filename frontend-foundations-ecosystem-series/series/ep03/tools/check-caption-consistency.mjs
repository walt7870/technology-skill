import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const PARTS = path.join(ROOT, "assets/audio/parts");
const TIMELINE = path.join(ROOT, "assets/data/timeline.json");

function parseTime(value) {
  const [h, m, rest] = value.split(":");
  const [s, ms] = rest.split(",");
  return Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms) / 1000;
}

function parseSrt(file) {
  if (!statSync(file, { throwIfNoEntry: false })) return [];
  const text = readFileSync(file, "utf8").trim();
  if (!text) return [];
  return text.split(/\n\s*\n/).flatMap((block) => {
    const lines = block.split(/\n/).map((line) => line.trim()).filter(Boolean);
    if (lines.length < 3) return [];
    const match = lines[1].match(/(.+) --> (.+)/);
    return match ? [{ start: parseTime(match[1]), end: parseTime(match[2]), text: lines.slice(2).join(" ") }] : [];
  });
}

function normalize(text) {
  return text.normalize("NFKC").replace(/\s+/g, "");
}

function digest(text) {
  return createHash("sha256").update(normalize(text)).digest("hex");
}

function asciiTokens(text) {
  return [...text.matchAll(/[A-Za-z][A-Za-z0-9_.+/#-]*/g)].map((match) => match[0]);
}

const timeline = JSON.parse(readFileSync(TIMELINE, "utf8"));
const reports = timeline.scenes.map((scene, index) => {
  const base = path.join(PARTS, `scene-${String(index + 1).padStart(2, "0")}`);
  const source = readFileSync(`${base}.txt`, "utf8");
  const rawSrt = parseSrt(`${base}.srt`).map((cue) => cue.text).join("");
  const captions = timeline.captions.filter((cue) => cue.sceneId === scene.id).map((cue) => cue.text);
  const finalText = captions.join("");
  const tokens = asciiTokens(source);
  const splitTokens = [...new Set(captions.flatMap((text) => asciiTokens(text)).filter((token) => !tokens.includes(token)))];
  const missingWholeTokens = [...new Set(tokens.filter((token) => !captions.some((caption) => caption.includes(token))))];
  return {
    sceneId: scene.id,
    sourceRawSrtMatch: normalize(source) === normalize(rawSrt),
    sourceTimelineMatch: normalize(source) === normalize(finalText),
    asciiTokensAtomic: splitTokens.length === 0 && missingWholeTokens.length === 0,
    sourceHash: digest(source),
    rawSrtHash: digest(rawSrt),
    timelineHash: digest(finalText),
    splitTokens,
    missingWholeTokens
  };
});

const ok = reports.every((report) => report.sourceRawSrtMatch && report.sourceTimelineMatch && report.asciiTokensAtomic);
console.log(JSON.stringify({ ok, scenes: reports }, null, 2));
if (!ok) process.exit(1);

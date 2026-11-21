import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const AUDIO = path.join(ROOT, "assets/audio");
const DATA = path.join(ROOT, "assets/data");
const PARTS = path.join(AUDIO, "parts");
const spec = JSON.parse(readFileSync(path.join(ROOT, "episode-spec.json"), "utf8"));
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-8%";
const PITCH = "-10Hz";

function run(cmd, args) { execFileSync(cmd, args, { stdio: "pipe", cwd: ROOT }); }
function duration(file) { return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nokey=1:noprint_wrappers=1", file], { encoding: "utf8" }).trim()); }
function parseTime(value) { const [h, m, rest] = value.split(":"); const [s, ms] = rest.split(","); return Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms) / 1000; }
function parseSrt(file) {
  if (!statSync(file, { throwIfNoEntry: false })) return [];
  const text = readFileSync(file, "utf8").trim();
  if (!text) return [];
  return text.split(/\n\s*\n/).flatMap((block) => {
    const lines = block.split(/\n/).map((line) => line.trim()).filter(Boolean);
    const match = lines[1]?.match(/(.+) --> (.+)/);
    return match ? [{ start: parseTime(match[1]), end: parseTime(match[2]), text: lines.slice(2).join(" ") }] : [];
  });
}
function tokens(text) {
  const parts = []; let current = ""; let ascii = false;
  for (const char of text.trim()) {
    const nowAscii = /[A-Za-z0-9_./+#-]/.test(char);
    if (!nowAscii) {
      if (current) { parts.push(current); current = ""; }
      parts.push(char); ascii = false; continue;
    }
    if (nowAscii !== ascii && current) { parts.push(current); current = ""; }
    current += char; ascii = nowAscii;
  }
  if (current) parts.push(current); return parts;
}
function splitCue(cue, max = 24) {
  const lines = []; let line = "";
  for (const token of tokens(cue.text)) { if ((line + token).length > max && line) { lines.push(line); line = token.trimStart(); } else line += token; }
  if (line) lines.push(line);
  if (lines.length < 2) return [{ ...cue, text: cue.text.trim() }];
  const total = lines.reduce((sum, item) => sum + item.length, 0); let cursor = cue.start;
  return lines.map((text, index) => { const span = index === lines.length - 1 ? cue.end - cursor : (cue.end - cue.start) * text.length / total; const item = { start: Number(cursor.toFixed(3)), end: Number((cursor + span).toFixed(3)), text: text.trim() }; cursor += span; return item; });
}

mkdirSync(PARTS, { recursive: true }); mkdirSync(DATA, { recursive: true });
writeFileSync(path.join(AUDIO, "narration-source.md"), `# EP${String(spec.number).padStart(2, "0")} 正式配音稿\n\n${spec.scenes.map((scene, index) => `## ${String(index + 1).padStart(2, "0")} ${scene.title}\n\n${scene.text}`).join("\n\n")}\n`, "utf8");
let offset = 0; const captions = []; const concat = []; const scenes = [];
for (const [index, scene] of spec.scenes.entries()) {
  const base = path.join(PARTS, `part-${String(index + 1).padStart(3, "0")}`); const txt = `${base}.txt`; const mp3 = `${base}.mp3`; const wav = `${base}.wav`; const srt = `${base}.srt`;
  writeFileSync(txt, scene.text, "utf8");
  run("edge-tts", ["--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`, "--file", txt, "--write-media", mp3, "--write-subtitles", srt]);
  run("ffmpeg", ["-y", "-v", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
  const start = offset; const dur = duration(wav);
  for (const cue of parseSrt(srt)) for (const split of splitCue(cue)) captions.push({ start: Number((offset + split.start).toFixed(3)), end: Number((offset + split.end).toFixed(3)), text: split.text });
  offset += dur; concat.push(`file '${wav.replaceAll("'", "'\\\\''")}'`); scenes.push({ ...scene, start: Number(start.toFixed(3)), end: Number(offset.toFixed(3)) });
}
writeFileSync(path.join(AUDIO, "concat.txt"), concat.join("\n") + "\n", "utf8");
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(AUDIO, "concat.txt"), "-c", "copy", path.join(AUDIO, "narration.wav")]);
const data = { title: spec.title, duration: Number(duration(path.join(AUDIO, "narration.wav")).toFixed(3)), voice: { chinese: VOICE, rate: RATE, pitch: PITCH }, scenes, captions };
writeFileSync(path.join(DATA, "episode-data.js"), `window.EPISODE_DATA = ${JSON.stringify(data, null, 2)};\n`, "utf8");
writeFileSync(path.join(DATA, "timeline.json"), JSON.stringify(data, null, 2) + "\n", "utf8");
writeFileSync(path.join(AUDIO, "voice-settings.json"), JSON.stringify({ voice: VOICE, rate: RATE, pitch: PITCH }, null, 2) + "\n", "utf8");
console.log(JSON.stringify({ episode: spec.number, duration: data.duration, scenes: scenes.length, captions: captions.length, maxCaption: Math.max(...captions.map((cue) => cue.text.length)) }, null, 2));

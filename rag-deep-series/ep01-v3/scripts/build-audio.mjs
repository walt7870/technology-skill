import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectDir = process.env.RAG_EPISODE_DIR
  ? path.resolve(process.env.RAG_EPISODE_DIR)
  : path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const cues = JSON.parse(fs.readFileSync(path.join(projectDir, "assets/data/cues.json"), "utf8"));
const cueDir = path.join(projectDir, "assets/audio/cues");
const silenceDir = path.join(projectDir, "assets/audio/silence");
const manifestPath = path.join(cueDir, "manifest.json");
const concatPath = path.join(projectDir, "assets/audio/concat.txt");
const narrationPath = path.join(projectDir, "assets/audio/narration.wav");
const timelinePath = path.join(projectDir, "assets/data/timeline.json");
const settings = { voice: "zh-CN-YunjianNeural", rate: "-8%", pitch: "-12Hz", sampleRate: 48000, cueGap: 0.18, sceneGap: 0.42 };

function run(command, args, capture = false) {
  const result = spawnSync(command, args, { cwd: projectDir, encoding: "utf8", stdio: capture ? "pipe" : "inherit" });
  if (result.status !== 0) throw new Error(`${command} failed: ${result.stderr || "see output"}`);
  return result.stdout?.trim() ?? "";
}
function duration(file) {
  return Number(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", file], true));
}
function hash(value) { return crypto.createHash("sha256").update(value).digest("hex"); }
function makeSilence(file, seconds) {
  if (fs.existsSync(file) && Math.abs(duration(file) - seconds) < 0.002) return;
  run("ffmpeg", ["-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(seconds), "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", file]);
}

fs.mkdirSync(cueDir, { recursive: true });
fs.mkdirSync(silenceDir, { recursive: true });
const old = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : { cues: [] };
const oldById = new Map(old.cues.map((cue) => [cue.id, cue]));
const manifest = [];
for (const cue of cues) {
  const base = path.join(cueDir, cue.id);
  const txt = `${base}.txt`, mp3 = `${base}.mp3`, wav = `${base}.wav`, srt = `${base}.srt`;
  const cueHash = hash(JSON.stringify({ narration: cue.narration, settings }));
  const cached = oldById.get(cue.id)?.hash === cueHash && [txt, mp3, wav, srt].every(fs.existsSync);
  if (!cached) {
    fs.writeFileSync(txt, `${cue.narration}\n`);
    let success = false;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        run("edge-tts", ["--file", txt, "--voice", settings.voice, `--rate=${settings.rate}`, `--pitch=${settings.pitch}`, "--write-media", mp3, "--write-subtitles", srt], true);
        success = true; break;
      } catch (error) {
        if (attempt === 3) throw error;
        console.log(cue.id + " retry " + (attempt + 1));
      }
    }
    if (!success) throw new Error("TTS failed");
    run("ffmpeg", ["-y", "-v", "error", "-i", mp3, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", wav]);
  }
  manifest.push({ id: cue.id, scene: cue.scene, hash: cueHash, duration: Number(duration(wav).toFixed(6)), files: { wav: path.relative(projectDir, wav), srt: path.relative(projectDir, srt) } });
  fs.writeFileSync(manifestPath, `${JSON.stringify({ settings, cues: manifest }, null, 2)}\n`);
  console.log(`${cue.id} ${cached ? "cached" : "generated"} ${duration(wav).toFixed(3)}s`);
}
fs.writeFileSync(manifestPath, `${JSON.stringify({ settings, cues: manifest }, null, 2)}\n`);
const cueGap = path.join(silenceDir, "cue.wav"), sceneGap = path.join(silenceDir, "scene.wav");
makeSilence(cueGap, settings.cueGap); makeSilence(sceneGap, settings.sceneGap);
const concat = [];
for (let index = 0; index < manifest.length; index += 1) {
  concat.push(path.join(projectDir, manifest[index].files.wav));
  if (index < manifest.length - 1) concat.push(cues[index].scene === cues[index + 1].scene ? cueGap : sceneGap);
}
fs.writeFileSync(concatPath, `${concat.map((file) => `file '${file.replaceAll("'", "'\\''")}'`).join("\n")}\n`);
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", concatPath, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", narrationPath]);
let cursor = 0;
const timed = cues.map((cue, index) => {
  if (index > 0) cursor += cues[index - 1].scene === cue.scene ? settings.cueGap : settings.sceneGap;
  const item = manifest[index];
  const start = Number(cursor.toFixed(3));
  const end = Number((cursor + item.duration).toFixed(3));
  cursor = end;
  return { ...cue, start, end, duration: item.duration };
});
const scenes = [...new Set(timed.map((cue) => cue.scene))].map((scene) => {
  const members = timed.filter((cue) => cue.scene === scene);
  return { index: scene, start: members[0].start, end: members.at(-1).end, duration: Number((members.at(-1).end - members[0].start).toFixed(3)) };
});
const timeline = { settings, duration: Number(cursor.toFixed(3)), scenes, cues: timed, captions: timed.map((cue) => ({ id: cue.id, scene: cue.scene, start: cue.start, end: cue.end, text: cue.subtitle.join("\n"), lines: cue.subtitle })) };
fs.writeFileSync(timelinePath, `${JSON.stringify(timeline, null, 2)}\n`);
console.log(JSON.stringify({ duration: timeline.duration, scenes: scenes.length, cues: cues.length }, null, 2));

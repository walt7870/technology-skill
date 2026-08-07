import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import episode from "../ep10/video-data.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const GENERATED = path.join(ROOT, "generated", episode.id);
const AUDIO = path.join(GENERATED, "audio");
const GAP = 0.25;
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-8%";
const PITCH = "-10Hz";

fs.mkdirSync(AUDIO, { recursive: true });

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    stdio: options.capture ? "pipe" : "inherit",
    encoding: options.capture ? "utf8" : undefined
  });
  if (result.status !== 0) {
    throw new Error(`${command} failed (${result.status})${result.stderr ? `\n${result.stderr}` : ""}`);
  }
  return result.stdout || "";
}

function durationOf(file) {
  return Number(
    run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], {
      capture: true
    }).trim()
  );
}

function parseClock(value) {
  const [hh, mm, rest] = value.replace(",", ".").split(":");
  return Number(hh) * 3600 + Number(mm) * 60 + Number(rest);
}

function parseSrt(file, offset, sceneIndex) {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r", "").trim();
  if (!raw) return [];
  return raw
    .split(/\n\n+/)
    .map((block) => {
      const lines = block.split("\n");
      const timing = lines.findIndex((line) => line.includes(" --> "));
      if (timing < 0) return null;
      const [start, end] = lines[timing].split(" --> ").map(parseClock);
      const text = lines
        .slice(timing + 1)
        .join(" ")
        .replace(/<[^>]+>/g, "")
        .trim();
      return { sceneIndex, start: offset + start, end: offset + end, text };
    })
    .filter(Boolean);
}

function splitCaption(caption, indexPrefix, maxChars = 24) {
  const chunkText = (text) => {
    const tokens = text.match(/[A-Za-z0-9_+./()[\]-]+|./gu) || [];
    const chunks = [];
    let current = "";
    for (const token of tokens) {
      const next = current + token;
      if (current && next.length > maxChars) {
        chunks.push(current.trim());
        current = token.trimStart();
      } else {
        current = next;
      }
    }
    if (current.trim()) chunks.push(current.trim());
    return chunks;
  };

  const pieces = caption.text
    .split(/(?<=[，。；！？：])/)
    .flatMap((piece) => {
      const trimmed = piece.trim();
      if (!trimmed) return [];
      if (trimmed.length <= maxChars) return [trimmed];
      return chunkText(trimmed);
    })
    .filter(Boolean);

  const totalChars = pieces.reduce((sum, piece) => sum + piece.length, 0);
  let cursor = caption.start;
  return pieces.map((piece, pieceIndex) => {
    const end =
      pieceIndex === pieces.length - 1
        ? caption.end
        : cursor + ((caption.end - caption.start) * piece.length) / totalChars;
    const item = {
      id: `${indexPrefix}_${pieceIndex}`,
      sceneIndex: caption.sceneIndex,
      start: Number(cursor.toFixed(3)),
      end: Number(end.toFixed(3)),
      text: piece
    };
    cursor = end;
    return item;
  });
}

function escapeConcatPath(file) {
  return file.replaceAll("'", "'\\''");
}

const settings = JSON.stringify({ voice: VOICE, rate: RATE, pitch: PITCH }, null, 2) + "\n";
const settingsFile = path.join(AUDIO, "voice-settings.json");
const voiceChanged = !fs.existsSync(settingsFile) || fs.readFileSync(settingsFile, "utf8") !== settings;
fs.writeFileSync(settingsFile, settings);

const silence = path.join(AUDIO, "silence.wav");
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(GAP), silence]);

const concatLines = [];
const timeline = { duration: 0, scenes: [], captions: [] };

episode.scenes.forEach((scene, sceneIndex) => {
  const textFile = path.join(AUDIO, `${scene.id}.txt`);
  const mp3 = path.join(AUDIO, `${scene.id}.mp3`);
  const wav = path.join(AUDIO, `${scene.id}.wav`);
  const srt = path.join(AUDIO, `${scene.id}.srt`);
  const text = `${scene.narration.join("\n")}\n`;
  const textChanged = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== text;
  fs.writeFileSync(textFile, text);

  if (voiceChanged || textChanged || !fs.existsSync(mp3) || !fs.existsSync(srt)) {
    run("edge-tts", [
      "--file",
      textFile,
      "--voice",
      VOICE,
      `--rate=${RATE}`,
      `--pitch=${PITCH}`,
      "--write-media",
      mp3,
      "--write-subtitles",
      srt
    ]);
  }

  if (voiceChanged || textChanged || !fs.existsSync(wav)) {
    run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
  }

  const start = timeline.duration;
  const audioDuration = durationOf(wav);
  const duration = audioDuration + (sceneIndex < episode.scenes.length - 1 ? GAP : 0);
  timeline.scenes.push({
    id: scene.id,
    sceneIndex,
    start: Number(start.toFixed(3)),
    end: Number((start + duration).toFixed(3)),
    duration: Number(duration.toFixed(3)),
    audioDuration: Number(audioDuration.toFixed(3))
  });

  parseSrt(srt, start, sceneIndex).forEach((caption, captionIndex) => {
    timeline.captions.push(...splitCaption(caption, `${scene.id}_${captionIndex}`));
  });

  concatLines.push(`file '${escapeConcatPath(wav)}'`);
  if (sceneIndex < episode.scenes.length - 1) concatLines.push(`file '${escapeConcatPath(silence)}'`);
  timeline.duration += duration;
});

const concatFile = path.join(AUDIO, "concat.txt");
const narration = path.join(GENERATED, "narration.wav");
fs.writeFileSync(concatFile, concatLines.join("\n") + "\n");
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", concatFile, "-c", "copy", narration]);

timeline.duration = Number(durationOf(narration).toFixed(3));

const js = `window.PY_EPISODE = ${JSON.stringify(episode, null, 2)};\nwindow.PY_EPISODE_TIMELINE = ${JSON.stringify(timeline, null, 2)};\n`;
fs.writeFileSync(path.join(GENERATED, "episode-data.js"), js);
fs.writeFileSync(path.join(GENERATED, "timeline.json"), JSON.stringify(timeline, null, 2) + "\n");

const htmlFile = path.join(ROOT, "ep10.html");
let html = fs.readFileSync(htmlFile, "utf8");
html = html.replace(/(data-composition-id="python-concurrency-ep10" data-start="0" data-duration=")[^"]+(")/, `$1${timeline.duration}$2`);
fs.writeFileSync(htmlFile, html);

console.log(`Generated ${episode.no} narration ${timeline.duration.toFixed(1)}s with ${timeline.captions.length} captions`);

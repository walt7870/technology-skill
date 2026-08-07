import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import episodes from "../video-data.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const GENERATED = path.join(ROOT, "generated");
const AUDIO = path.join(GENERATED, "audio");
const GAP = 0.35;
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
    run(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file],
      { capture: true }
    ).trim()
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
  const pieces = caption.text
    .split(/(?<=[，。；！？：])/)
    .flatMap((piece) => {
      const trimmed = piece.trim();
      if (!trimmed) return [];
      if (trimmed.length <= maxChars) return [trimmed];
      const chunks = [];
      for (let i = 0; i < trimmed.length; i += maxChars) chunks.push(trimmed.slice(i, i + maxChars));
      return chunks;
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

function sceneText(episode) {
  return `${episode.narration.join("\n")}\n`;
}

const settings = JSON.stringify({ voice: VOICE, rate: RATE, pitch: PITCH }, null, 2) + "\n";
const settingsFile = path.join(AUDIO, "voice-settings.json");
const voiceChanged = !fs.existsSync(settingsFile) || fs.readFileSync(settingsFile, "utf8") !== settings;
fs.writeFileSync(settingsFile, settings);

const silence = path.join(AUDIO, "silence.wav");
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(GAP), silence]);

const concatLines = [];
const timeline = { duration: 0, scenes: [], captions: [] };

episodes.forEach((episode, sceneIndex) => {
  const textFile = path.join(AUDIO, `${episode.id}.txt`);
  const mp3 = path.join(AUDIO, `${episode.id}.mp3`);
  const wav = path.join(AUDIO, `${episode.id}.wav`);
  const srt = path.join(AUDIO, `${episode.id}.srt`);
  const text = sceneText(episode);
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
  const duration = audioDuration + (sceneIndex < episodes.length - 1 ? GAP : 0);
  timeline.scenes.push({
    id: episode.id,
    sceneIndex,
    start: Number(start.toFixed(3)),
    end: Number((start + duration).toFixed(3)),
    duration: Number(duration.toFixed(3)),
    audioDuration: Number(audioDuration.toFixed(3))
  });

  const parsedCaptions = parseSrt(srt, start, sceneIndex);
  parsedCaptions.forEach((caption, captionIndex) => {
    timeline.captions.push(...splitCaption(caption, `${episode.id}_${captionIndex}`));
  });

  concatLines.push(`file '${escapeConcatPath(wav)}'`);
  if (sceneIndex < episodes.length - 1) concatLines.push(`file '${escapeConcatPath(silence)}'`);
  timeline.duration += duration;
});

const concatFile = path.join(AUDIO, "concat.txt");
const narration = path.join(GENERATED, "narration.wav");
fs.writeFileSync(concatFile, concatLines.join("\n") + "\n");
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", concatFile, "-c", "copy", narration]);

timeline.duration = Number(durationOf(narration).toFixed(3));

const js = `window.PY_CONCURRENCY_EPISODES = ${JSON.stringify(episodes, null, 2)};\nwindow.PY_CONCURRENCY_TIMELINE = ${JSON.stringify(timeline, null, 2)};\n`;
fs.writeFileSync(path.join(GENERATED, "preview-data.js"), js);
fs.writeFileSync(path.join(GENERATED, "timeline.json"), JSON.stringify(timeline, null, 2) + "\n");

const indexFile = path.join(ROOT, "index.html");
let indexHtml = fs.readFileSync(indexFile, "utf8");
indexHtml = indexHtml.replace(
  /(data-composition-id="python-concurrency-first-half" data-start="0" data-duration=")[^"]+(")/,
  `$1${timeline.duration}$2`
);
fs.writeFileSync(indexFile, indexHtml);

console.log(`Generated narration ${timeline.duration.toFixed(1)}s with ${timeline.captions.length} captions`);

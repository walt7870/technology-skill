#!/usr/bin/env node

import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2];
const reuseMedia = process.argv.includes('--reuse-media');
if (!target) {
  console.error('usage: synthesize-edge-scenes.mjs /path/to/hyperframes');
  process.exit(2);
}

const root = path.resolve(target);
const textDir = path.join(root, 'assets', 'text');
const audioDir = path.join(root, 'assets', 'audio');
const dataDir = path.join(root, 'assets', 'data');
const voice = process.env.ELECTRON_TTS_VOICE || 'zh-CN-YunyangNeural';
const rate = process.env.ELECTRON_TTS_RATE || '+2%';
const pitch = process.env.ELECTRON_TTS_PITCH || '+0Hz';
const sceneGap = 0;

function run(command, args) {
  execFileSync(command, args, {stdio: 'inherit'});
}

function durationOf(file) {
  return Number(execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration',
    '-of', 'default=nokey=1:noprint_wrappers=1', file,
  ], {encoding: 'utf8'}).trim());
}

function parseTime(value) {
  const [hours, minutes, tail] = value.trim().split(':');
  const [seconds, milliseconds = '0'] = tail.split(',');
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds) + Number(milliseconds) / 1000;
}

function parseSrt(file) {
  const contents = fs.readFileSync(file, 'utf8').trim();
  if (!contents) return [];
  return contents.split(/\n\s*\n/).flatMap((block) => {
    const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const timing = lines.findIndex((line) => line.includes(' --> '));
    if (timing < 0 || timing === lines.length - 1) return [];
    const [start, end] = lines[timing].split(' --> ').map(parseTime);
    return [{start, end, text: lines.slice(timing + 1).join(' ').trim()}];
  });
}

function tokens(text) {
  const result = [];
  let current = '';
  let ascii = false;
  for (const char of text.trim()) {
    const isAscii = /[A-Za-z0-9_.+/#@%=-]/.test(char);
    if (isAscii) {
      if (!ascii && current) result.push(current);
      current += char;
      ascii = true;
      continue;
    }
    if (ascii && current) result.push(current);
    current = char;
    ascii = false;
    result.push(current);
    current = '';
  }
  if (current) result.push(current);
  return result;
}

function tokenWeight(token) {
  if (/^[，。；：、,.!?;:()（）「」【】]/u.test(token)) return 0.35;
  if (/^[A-Za-z0-9_.+/#@%=-]+$/u.test(token)) return Math.min(6, Math.max(2, token.length * 0.38));
  return 1;
}

function joinTokens(values) {
  return values.reduce((out, value, index) => {
    const before = values[index - 1];
    const gap = index > 0 && /^[A-Za-z0-9_.+/#@%=-]+$/.test(before) && /^[A-Za-z0-9_.+/#@%=-]+$/.test(value);
    return `${out}${gap ? ' ' : ''}${value}`;
  }, '');
}

function splitCaption(text, maxWeight = 20) {
  const groups = [];
  let group = [];
  let weight = 0;
  for (const token of tokens(text)) {
    const next = weight + tokenWeight(token);
    const punctuation = /^[，。；：、,.!?;:()（）「」【】]$/u.test(token);
    if (group.length && !punctuation && next > maxWeight) {
      groups.push(group);
      group = [];
      weight = 0;
    }
    group.push(token);
    weight += tokenWeight(token);
  }
  if (group.length) groups.push(group);
  while (groups.length > 1 && joinTokens(groups.at(-1)).replace(/\s/g, '').length < 5) {
    groups.at(-2).push(...groups.pop());
  }
  return groups.map(joinTokens);
}

function buildCaptions(srtCues, offset, sceneEnd) {
  const captions = [];
  for (const cue of srtCues) {
    const pieces = splitCaption(cue.text);
    const weights = pieces.map((piece) => tokens(piece).reduce((sum, token) => sum + tokenWeight(token), 0));
    const total = weights.reduce((sum, value) => sum + value, 0) || 1;
    let cursor = cue.start;
    pieces.forEach((text, index) => {
      const duration = index === pieces.length - 1
        ? cue.end - cursor
        : (cue.end - cue.start) * weights[index] / total;
      const end = Math.min(cue.end, cursor + duration);
      captions.push({
        start: Number((offset + cursor).toFixed(3)),
        duration: Number(Math.max(0.08, end - cursor).toFixed(3)),
        text,
      });
      cursor = end;
    });
  }
  if (captions.length) {
    const first = captions[0];
    const leadIn = first.start - offset;
    if (leadIn > 0) {
      first.start = Number(offset.toFixed(3));
      first.duration = Number((first.duration + leadIn).toFixed(3));
    }
    const last = captions.at(-1);
    const actualEnd = last.start + last.duration;
    if (sceneEnd - actualEnd > 0.01) last.duration = Number((last.duration + sceneEnd - actualEnd).toFixed(3));
  }
  return captions;
}

function speechText(text) {
  return text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\r/g, '')
    .replace(/\n{2,}/g, '。\n')
    .replace(/\n/g, ' ')
    .replace(/。\s*。/g, '。')
    .trim();
}

fs.mkdirSync(audioDir, {recursive: true});
const timelinePath = path.join(dataDir, 'timeline.json');
const oldTimeline = JSON.parse(fs.readFileSync(timelinePath, 'utf8'));
const scenes = [];
let cursor = 0;

for (let index = 1; index <= 6; index += 1) {
  const id = String(index).padStart(2, '0');
  const raw = fs.readFileSync(path.join(textDir, `scene-${id}.txt`), 'utf8').trim();
  const source = speechText(raw);
  const sceneText = path.join(audioDir, `scene-${id}.edge.txt`);
  const mp3 = path.join(audioDir, `scene-${id}.edge.mp3`);
  const srt = path.join(audioDir, `scene-${id}.edge.srt`);
  const wav = path.join(audioDir, `scene-${id}.wav`);
  fs.writeFileSync(sceneText, `${source}\n`, 'utf8');
  if (!reuseMedia || !fs.existsSync(mp3) || !fs.existsSync(srt)) {
    run('edge-tts', ['--voice', voice, `--rate=${rate}`, `--pitch=${pitch}`, '--file', sceneText, '--write-media', mp3, '--write-subtitles', srt]);
  }
  run('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', mp3, '-af', 'afade=t=in:st=0:d=0.012,areverse,afade=t=in:st=0:d=0.012,areverse', '-ar', '48000', '-ac', '2', wav]);
  const duration = durationOf(wav);
  const start = cursor;
  const end = start + duration;
  const previous = oldTimeline.scenes[index - 1];
  scenes.push({
    id: previous.id,
    audio: `assets/audio/scene-${id}.wav`,
    text: raw,
    start: Number(start.toFixed(3)),
    duration: Number(duration.toFixed(3)),
    captions: buildCaptions(parseSrt(srt), start, end),
  });
  cursor = end + (index < 6 ? sceneGap : 0);
}

const timeline = {
  ...oldTimeline,
  duration: Number(cursor.toFixed(3)),
  scenes,
  timingSource: 'Edge TTS scene WAV duration with Edge SRT phrase boundaries',
  voice: {
    engine: 'Microsoft Edge TTS',
    voice,
    speed: rate,
    pitch,
    language: 'zh-CN',
    sampleRate: 48000,
  },
  silenceGapPolicy: {
    withinSceneSeconds: 'native Edge TTS phrasing; 12 ms fades at scene edges',
    betweenScenesSeconds: sceneGap,
  },
};
fs.writeFileSync(timelinePath, `${JSON.stringify(timeline, null, 2)}\n`, 'utf8');
fs.writeFileSync(path.join(dataDir, 'timeline.js'), `window.__EP01_TIMELINE = ${JSON.stringify(timeline)};\n`, 'utf8');
console.log(JSON.stringify({
  episode: path.basename(path.dirname(root)),
  duration: timeline.duration,
  voice: timeline.voice,
  scenes: scenes.map((scene) => ({id: scene.id, duration: scene.duration, captions: scene.captions.length})),
}, null, 2));

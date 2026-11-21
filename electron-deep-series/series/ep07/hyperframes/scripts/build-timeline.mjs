import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const textDir = path.join(root, 'assets/text');
const audioDir = path.join(root, 'assets/audio');
const outDir = path.join(root, 'assets/data');
fs.mkdirSync(outDir, {recursive: true});

const tokenize = (text) => text.match(/[A-Za-z][A-Za-z0-9._-]*|\d+(?:\.\d+)?|[\u4e00-\u9fff]|[，。！？；：、,.!?;:()（）「」【】%+—-]/g) || [];
const isPunctuation = (token) => /^[，。！？；：、,.!?;:()（）「」【】%+—-]$/.test(token);
const isLatin = (token) => /^[A-Za-z][A-Za-z0-9._-]*$/.test(token);
const isAsciiWord = (token) => /^(?:[A-Za-z][A-Za-z0-9._-]*|\d+(?:\.\d+)?)$/.test(token);
const weight = (token) => isPunctuation(token) ? 0.35 : isLatin(token) ? 2.5 : 1;
const renderGroup = (group) => group.reduce((text, token, index) => {
  const previous = group[index - 1];
  return `${text}${index > 0 && isAsciiWord(previous) && isAsciiWord(token) ? ' ' : ''}${token}`;
}, '');

const getDuration = (file) => {
  if (!fs.existsSync(file)) return 1;
  const result = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {encoding: 'utf8'});
  if (result.status !== 0) throw new Error(result.stderr || `ffprobe failed: ${file}`);
  return Number(result.stdout.trim());
};

const makeGroups = (text, start, duration) => {
  const tokens = tokenize(text);
  const groups = [];
  let current = [];
  let currentWeight = 0;
  for (const token of tokens) {
    const nextWeight = currentWeight + weight(token);
    const hardBreak = current.length > 0 && !isPunctuation(token) && nextWeight > 18;
    if (hardBreak) {
      groups.push(current);
      current = [];
      currentWeight = 0;
    }
    current.push(token);
    currentWeight += weight(token);
    if (isPunctuation(token) && /[。！？；：]/.test(token)) {
      groups.push(current);
      current = [];
      currentWeight = 0;
    }
  }
  if (current.length) groups.push(current);
  const weights = groups.map((group) => group.reduce((sum, token) => sum + weight(token), 0));
  const totalWeight = weights.reduce((sum, value) => sum + value, 0) || 1;
  let cursor = start;
  return groups.map((group, index) => {
    const groupDuration = duration * (weights[index] / totalWeight);
    const end = index === groups.length - 1 ? start + duration : cursor + groupDuration;
    const item = {start: Number(cursor.toFixed(3)), duration: Number((end - cursor).toFixed(3)), text: renderGroup(group)};
    cursor = end;
    return item;
  });
};

const scenes = [];
let cursor = 0;
for (let i = 1; i <= 6; i += 1) {
  const id = `S${String(i).padStart(2, '0')}`;
  const audio = `scene-${String(i).padStart(2, '0')}.wav`;
  const text = fs.readFileSync(path.join(textDir, audio.replace('.wav', '.txt')), 'utf8').trim();
  const duration = getDuration(path.join(audioDir, audio));
  const start = cursor;
  scenes.push({id, audio: `assets/audio/${audio}`, text, start: Number(start.toFixed(3)), duration: Number(duration.toFixed(3)), captions: makeGroups(text, start, duration)});
  cursor += duration + 0.45;
}

const timeline = {fps: 30, width: 1920, height: 1080, duration: Number(cursor.toFixed(3)), scenes};
fs.writeFileSync(path.join(outDir, 'timeline.json'), `${JSON.stringify(timeline, null, 2)}\n`);
fs.writeFileSync(path.join(outDir, 'timeline.js'), `window.__EP01_TIMELINE = ${JSON.stringify(timeline)};\n`);
console.log(JSON.stringify({duration: timeline.duration, scenes: scenes.map(({id, start, duration, captions}) => ({id, start, duration, captionCount: captions.length}))}, null, 2));

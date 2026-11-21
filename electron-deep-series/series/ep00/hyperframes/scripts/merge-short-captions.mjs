import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const jsonPath = path.join(root, 'assets/data/timeline.json');
const jsPath = path.join(root, 'assets/data/timeline.js');
const timeline = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

function visibleLength(text) {
  return [...text.replace(/\s+/g, '')].length;
}

function isAwkward(text) {
  const trimmed = text.trim();
  if (/^[，。；：！？、,.!?;:]+$/u.test(trimmed)) return true;
  if (visibleLength(trimmed) <= 3) return true;
  return /^[A-Za-z][A-Za-z0-9_.()/-]*[：:；;，,。.!?]?$/u.test(trimmed);
}

function joinText(left, right) {
  const needsSpace = /[A-Za-z0-9]$/u.test(left) && /^[A-Za-z0-9]/u.test(right);
  return `${left}${needsSpace ? ' ' : ''}${right}`;
}

let merged = 0;
for (const scene of timeline.scenes) {
  const captions = scene.captions.map((caption) => ({...caption}));
  for (let index = 0; index < captions.length;) {
    const current = captions[index];
    if (!isAwkward(current.text) || captions.length === 1) {
      index += 1;
      continue;
    }

    const previous = captions[index - 1];
    const next = captions[index + 1];
    const previousCombined = previous ? visibleLength(joinText(previous.text, current.text)) : Infinity;
    if (previous && (previousCombined <= 64 || !next)) {
      const end = current.start + current.duration;
      previous.text = joinText(previous.text, current.text);
      previous.duration = Number((end - previous.start).toFixed(3));
      captions.splice(index, 1);
      merged += 1;
      index = Math.max(0, index - 1);
      continue;
    }

    if (next) {
      const end = next.start + next.duration;
      current.text = joinText(current.text, next.text);
      current.duration = Number((end - current.start).toFixed(3));
      captions.splice(index + 1, 1);
      merged += 1;
      index += 1;
      continue;
    }

    index += 1;
  }
  scene.captions = captions;
}

fs.writeFileSync(jsonPath, `${JSON.stringify(timeline, null, 2)}\n`);
fs.writeFileSync(jsPath, `window.__EP01_TIMELINE = ${JSON.stringify(timeline)};\n`);
console.log(JSON.stringify({merged, captions: timeline.scenes.reduce((sum, scene) => sum + scene.captions.length, 0)}, null, 2));

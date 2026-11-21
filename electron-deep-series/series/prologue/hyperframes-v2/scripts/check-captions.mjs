import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const timeline = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/timeline.json'), 'utf8'));
const errors = [];

for (const scene of timeline.scenes) {
  const captions = scene.captions || [];
  if (!captions.length) errors.push(`${scene.id}: no captions`);
  const fullEnglishTokens = scene.text.match(/[A-Za-z][A-Za-z0-9._-]*/g) || [];
  const captionText = captions.map((caption) => caption.text).join('\n');
  for (const token of fullEnglishTokens) {
    if (!captionText.includes(token)) errors.push(`${scene.id}: English token split or missing: ${token}`);
  }
  for (const caption of captions) {
    const compact = caption.text.replace(/\s+/g, '');
    if (caption.duration < 0.35) errors.push(`${scene.id}: caption shorter than 0.35s: ${caption.text}`);
    if (compact.length <= 3) errors.push(`${scene.id}: caption too short: ${caption.text}`);
    if (/^[A-Za-z][A-Za-z0-9_.()/-]*[：:；;，,。.!?]?$/u.test(caption.text.trim())) errors.push(`${scene.id}: isolated English token: ${caption.text}`);
  }
  for (let index = 1; index < captions.length; index += 1) {
    const previousEnd = captions[index - 1].start + captions[index - 1].duration;
    if (captions[index].start < previousEnd - 0.01) errors.push(`${scene.id}: overlapping captions at ${index}`);
  }
  const first = captions[0];
  const last = captions.at(-1);
  if (first && Math.abs(first.start - scene.start) > 0.01) errors.push(`${scene.id}: first caption misses audio start`);
  if (last && Math.abs(scene.start + scene.duration - (last.start + last.duration)) > 0.25) errors.push(`${scene.id}: last caption misses audio end`);
}

console.log(JSON.stringify({scenes: timeline.scenes.length, captions: timeline.scenes.reduce((sum, scene) => sum + scene.captions.length, 0), errors}, null, 2));
if (errors.length) process.exit(1);

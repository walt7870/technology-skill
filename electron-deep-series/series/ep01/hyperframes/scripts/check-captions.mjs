import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const timeline = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/timeline.json'), 'utf8'));
const errors = [];
let captionCount = 0;
let shortest = Infinity;
let longestText = 0;

for (const scene of timeline.scenes) {
  const captions = scene.captions || [];
  captionCount += captions.length;
  if (!captions.length) errors.push(`${scene.id}: no captions`);
  const expectedWords = scene.text.match(/[A-Za-z][A-Za-z0-9._-]*/g) || [];
  const captionText = captions.map((caption) => caption.text).join('\n');
  for (const word of expectedWords) {
    if (!captionText.includes(word)) errors.push(`${scene.id}: English token split or missing: ${word}`);
  }
  for (const caption of captions) {
    shortest = Math.min(shortest, caption.duration);
    longestText = Math.max(longestText, [...caption.text].length);
    if (caption.duration < 0.35) errors.push(`${scene.id}: caption shorter than 0.35s: ${caption.text}`);
    const compactText = caption.text.replace(/\s+/g, '');
    if (/^[，。；：！？、,.!?;:]+$/u.test(compactText)) errors.push(`${scene.id}: isolated punctuation: ${caption.text}`);
    if ([...compactText].length <= 3) errors.push(`${scene.id}: awkward short caption: ${caption.text}`);
    if (/^[A-Za-z][A-Za-z0-9_.()/-]*[：:；;，,。.!?]?$/u.test(caption.text.trim())) errors.push(`${scene.id}: isolated English token: ${caption.text}`);
  }
  for (let index = 1; index < captions.length; index += 1) {
    const previousEnd = captions[index - 1].start + captions[index - 1].duration;
    if (captions[index].start < previousEnd - 0.01) errors.push(`${scene.id}: overlapping captions at ${index}`);
  }
  const first = captions[0];
  const last = captions.at(-1);
  if (Math.abs(first.start - scene.start) > 0.01) errors.push(`${scene.id}: first caption does not start with audio`);
  const trailingGap = (scene.start + scene.duration) - (last.start + last.duration);
  if (trailingGap < -0.02 || trailingGap > 0.25) errors.push(`${scene.id}: caption/audio trailing gap out of range: ${trailingGap.toFixed(3)}s`);
}

console.log(JSON.stringify({scenes: timeline.scenes.length, captions: captionCount, shortestCaptionSeconds: Number(shortest.toFixed(3)), longestCaptionCharacters: longestText, errors}, null, 2));
if (errors.length) process.exit(1);

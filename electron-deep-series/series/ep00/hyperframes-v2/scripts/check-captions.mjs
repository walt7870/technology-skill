import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(process.argv[2] || fileURLToPath(new URL('..', import.meta.url)));
const timeline = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/timeline.json'), 'utf8'));
const errors = [];
for (const scene of timeline.scenes) {
  const cues = scene.captions || [];
  if (!cues.length) errors.push(`${scene.id}: no captions`);
  const combined = cues.map((cue) => cue.text).join('\n');
  for (const token of scene.text.match(/[A-Za-z][A-Za-z0-9._-]*/g) || []) if (!combined.includes(token)) errors.push(`${scene.id}: English token split or missing: ${token}`);
  for (const cue of cues) {
    const compact = cue.text.replace(/\s+/g, '');
    if (cue.duration < 0.35) errors.push(`${scene.id}: caption shorter than 0.35s: ${cue.text}`);
    if (compact.length <= 3) errors.push(`${scene.id}: caption too short: ${cue.text}`);
    if (/^[A-Za-z][A-Za-z0-9_.()/-]*[：:；;，,。.!?]?$/u.test(cue.text.trim())) errors.push(`${scene.id}: isolated English token: ${cue.text}`);
  }
  for (let index = 1; index < cues.length; index += 1) if (cues[index].start < cues[index - 1].start + cues[index - 1].duration - 0.01) errors.push(`${scene.id}: overlapping captions at ${index}`);
  const first = cues[0]; const last = cues.at(-1);
  if (first && Math.abs(first.start - scene.start) > 0.01) errors.push(`${scene.id}: first caption misses audio start`);
  if (last && Math.abs(scene.start + scene.duration - (last.start + last.duration)) > 0.25) errors.push(`${scene.id}: last caption misses audio end`);
}
console.log(JSON.stringify({scenes: timeline.scenes.length, captions: timeline.scenes.reduce((sum, scene) => sum + scene.captions.length, 0), errors}, null, 2));
if (errors.length) process.exit(1);

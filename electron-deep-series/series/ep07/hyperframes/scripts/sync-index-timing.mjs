import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const timeline = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/timeline.json'), 'utf8'));
const indexPath = path.join(root, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[^"]+/, `$1${timeline.duration}`);
for (let index = 0; index < timeline.scenes.length; index += 1) {
  const scene = timeline.scenes[index];
  const id = `narration-s${String(index + 1).padStart(2, '0')}`;
  const pattern = new RegExp(`(<audio id="${id}"[^>]*data-start=")[^"]+(" data-duration=")[^"]+`);
  html = html.replace(pattern, `$1${scene.start}$2${scene.duration}`);
  const trackPattern = new RegExp(`(<audio id="${id}"[^>]*data-track-index=")[^"]+`);
  html = html.replace(trackPattern, `$1${index}`);
}
fs.writeFileSync(indexPath, html);
console.log(JSON.stringify({duration: timeline.duration, scenes: timeline.scenes.map(({id, start, duration}) => ({id, start, duration}))}, null, 2));

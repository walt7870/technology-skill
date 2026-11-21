#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const eps = process.argv.slice(2).length ? process.argv.slice(2) : Array.from({ length: 10 }, (_, i) => `ep${String(i + 1).padStart(2, '0')}`);
const gap = 0;
for (const ep of eps) {
  const dir = path.join(root, 'series', ep, 'hyperframes');
  const jsonPath = path.join(dir, 'assets', 'data', 'timeline.json');
  const jsPath = path.join(dir, 'assets', 'data', 'timeline.js');
  const timeline = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  let start = 0;
  for (let i = 0; i < timeline.scenes.length; i++) {
    const wav = path.join(dir, 'assets', 'audio', `scene-${String(i + 1).padStart(2, '0')}.wav`);
    const duration = Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', wav], { encoding: 'utf8' }).stdout.trim());
    const scene = timeline.scenes[i];
    const oldStart = scene.start;
    scene.start = Number(start.toFixed(3));
    scene.duration = Number(duration.toFixed(3));
    const sceneEnd = scene.start + scene.duration;
    for (const caption of scene.captions) {
      caption.start = Number((scene.start + (caption.start - oldStart)).toFixed(3));
      if (caption.start + caption.duration > sceneEnd) caption.duration = Number(Math.max(0.08, sceneEnd - caption.start).toFixed(3));
    }
    start += duration + (i < timeline.scenes.length - 1 ? gap : 0);
  }
  timeline.duration = Number(start.toFixed(3));
  fs.writeFileSync(jsonPath, `${JSON.stringify(timeline, null, 2)}\n`);
  fs.writeFileSync(jsPath, `window.__EP01_TIMELINE = ${JSON.stringify(timeline)};\n`);
  console.log(`${ep}: ${timeline.duration.toFixed(3)}s`);
}

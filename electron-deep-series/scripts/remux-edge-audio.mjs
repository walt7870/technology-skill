#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const episodes = process.argv.slice(2);
const eps = episodes.length ? episodes : Array.from({ length: 10 }, (_, i) => `ep${String(i + 1).padStart(2, '0')}`);
const gap = 0;

function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  if (r.status !== 0) throw new Error(`${cmd} failed\n${r.stderr}`);
  return r.stdout.trim();
}

for (const ep of eps) {
  const dir = path.join(root, 'series', ep, 'hyperframes');
  const oldVideo = path.join(dir, 'renders', `electron-${ep}-final-local.mp4`);
  const output = path.join(dir, 'renders', `electron-${ep}-final-local-v3.mp4`);
  const wavs = Array.from({ length: 6 }, (_, i) => path.join(dir, 'assets', 'audio', `scene-${String(i + 1).padStart(2, '0')}.wav`));
  if (!fs.existsSync(oldVideo) || wavs.some((f) => !fs.existsSync(f))) throw new Error(`${ep}: missing source video/audio`);
  const durations = wavs.map((f) => Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', f])));
  const total = durations.reduce((a, b) => a + b, 0) + gap * (durations.length - 1);
  const oldDuration = Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', oldVideo]));
  const args = ['-y', '-i', oldVideo, ...wavs.flatMap((f) => ['-i', f])];
  let chains;
  if (gap < 0) {
    let offset = 0;
    const labels = durations.map((duration, i) => {
      const label = `a${i}`;
      const delay = Math.max(0, Math.round(offset * 1000));
      offset += duration + (i < durations.length - 1 ? gap : 0);
      return `[${i + 1}:a]adelay=${delay}|${delay}[${label}]`;
    });
    labels.push(`${durations.map((_, i) => `[a${i}]`).join('')}amix=inputs=${durations.length}:duration=longest:dropout_transition=0:normalize=0,atrim=duration=${total.toFixed(3)},aresample=48000[aout]`);
    chains = labels;
  } else {
    for (let i = 0; gap > 0 && i < durations.length - 1; i++) {
      args.push('-f', 'lavfi', '-t', gap.toFixed(3), '-i', 'anullsrc=r=48000:cl=stereo');
    }
    const concatInputs = [];
    for (let i = 0; i < durations.length; i++) {
      concatInputs.push(`[${i + 1}:a]`);
      if (gap > 0 && i < durations.length - 1) concatInputs.push(`[${durations.length + 1 + i}:a]`);
    }
    chains = [`${concatInputs.join('')}concat=n=${concatInputs.length}:v=0:a=1,aresample=48000[aout]`];
  }
  args.push('-filter_complex', chains.join(';'), '-map', '0:v:0', '-map', '[aout]', '-vf', `setpts=PTS*${(total / oldDuration).toFixed(9)}`, '-t', total.toFixed(3), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart', output);
  console.log(`${ep}: ${oldDuration.toFixed(3)}s -> ${total.toFixed(3)}s`);
  run('ffmpeg', args);
}

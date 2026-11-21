#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const eps = process.argv.slice(2).length ? process.argv.slice(2) : Array.from({ length: 10 }, (_, i) => `ep${String(i + 1).padStart(2, '0')}`);
for (const ep of eps) {
  const dir = path.join(root, 'series', ep, 'hyperframes', 'assets', 'audio');
  for (let i = 1; i <= 6; i++) {
    const file = path.join(dir, `scene-${String(i).padStart(2, '0')}.wav`);
    const tmp = `${file}.trimmed.wav`;
    const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', file, '-af', 'areverse,silenceremove=start_periods=1:start_duration=0.10:start_threshold=-45dB:start_silence=0.25,areverse', '-ar', '48000', '-ac', '2', tmp], { encoding: 'utf8' });
    if (r.status !== 0) throw new Error(`${ep} scene ${i}: ${r.stderr}`);
    fs.renameSync(tmp, file);
  }
  console.log(`${ep}: trimmed scene tails`);
}

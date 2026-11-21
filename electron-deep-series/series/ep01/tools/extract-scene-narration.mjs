#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'

const [scriptPath, outputDir] = process.argv.slice(2)
if (!scriptPath || !outputDir) {
  process.stderr.write('usage: extract-scene-narration.mjs <script.md> <output-dir>\n')
  process.exit(2)
}

const markdown = fs.readFileSync(scriptPath, 'utf8')
const scanText = `${markdown}\n## __END__\n`
const matches = [...scanText.matchAll(/^## (S\d+) (.+)\n\n### 旁白\n\n([\s\S]*?)(?=^### 证据提示)/gm)]

if (matches.length === 0) {
  throw new Error(`No scene narration found in ${scriptPath}`)
}

fs.mkdirSync(outputDir, { recursive: true })
const manifest = []

for (const [, id, title, narration] of matches) {
  const filename = `scene-${id.slice(1)}.txt`
  const text = narration.trim().replace(/\n{3,}/g, '\n\n')
  fs.writeFileSync(path.join(outputDir, filename), `${text}\n`)
  manifest.push({ id, title, textFile: filename, characters: [...text].length })
}

fs.writeFileSync(path.join(outputDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
process.stdout.write(`${JSON.stringify(manifest, null, 2)}\n`)

#!/usr/bin/env node

import fs from 'node:fs'

const forbiddenPhrases = [
  '不急',
  '先别急',
  '先不讨论',
  '暂时不讨论',
  '大家好',
  '今天我们来',
  '本集先讲',
  '这一期我们',
  '接下来',
  '下面我们',
  '让我们',
  '对于初学者',
  '面试常问',
  '值得注意的是',
  '需要注意的是',
  '显而易见',
  '不难发现',
  '众所周知',
  '简单来说',
  '其实',
  '可以看到',
  '话不多说',
  '说到这里',
  '看到这里',
  '总而言之',
  '以上就是',
  '希望对你有帮助',
  '下期更加精彩',
]

const filePaths = process.argv.slice(2)

if (filePaths.length === 0) {
  process.stderr.write('usage: check-public-narration.mjs <script.md> [...more scripts]\n')
  process.exit(2)
}

let failed = false

for (const filePath of filePaths) {
  const markdown = fs.readFileSync(filePath, 'utf8')
  const scanText = `${markdown}\n## __END__\n`
  const narrationSections = [...scanText.matchAll(/^### 旁白\n\n([\s\S]*?)(?=^### |^## )/gm)]
  const narration = narrationSections.map((match) => match[1]).join('\n')

  if (narrationSections.length === 0) {
    process.stderr.write(`${filePath}: no public narration sections found\n`)
    failed = true
    continue
  }

  for (const phrase of forbiddenPhrases) {
    if (narration.includes(phrase)) {
      process.stderr.write(`${filePath}: forbidden filler phrase: ${phrase}\n`)
      failed = true
    }
  }

  const compactLength = narration.replace(/\s/g, '').length
  process.stdout.write(
    `${filePath}: ${narrationSections.length} narration sections, ${compactLength} non-space characters\n`,
  )
}

if (failed) process.exit(1)

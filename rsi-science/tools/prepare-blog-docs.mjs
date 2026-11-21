import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blog = path.resolve(process.argv[2] || '/Users/niu/project/blog/docs');
const target = path.join(blog, 'docs/ai/rsi');
const assets = path.join(blog, 'public/ai/rsi');
fs.mkdirSync(target, {recursive:true});
fs.mkdirSync(assets, {recursive:true});
for (const name of ['index.md', '01-recursive-self-improvement.md']) {
  fs.copyFileSync(path.join(root, 'articles', name), path.join(target, name));
}
fs.copyFileSync(path.join(root, 'articles/assets/two-round-feedback.svg'), path.join(assets, 'two-round-feedback.svg'));
console.log(`Prepared RSI blog pages: ${target}`);

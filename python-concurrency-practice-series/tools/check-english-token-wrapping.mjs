import fs from "node:fs";

const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");

const requiredSnippets = [
  "const richText =",
  "class=\"en-token\"",
  "white-space: nowrap",
  "word-break: keep-all"
];

for (const snippet of requiredSnippets) {
  if (!html.includes(snippet)) {
    throw new Error(`English token wrapping guard missing: ${snippet}`);
  }
}

const directEscRenderPatterns = [
  /\$\{esc\(episode\.title\)\}/,
  /\$\{esc\(episode\.evidence\)\}/,
  /\$\{esc\(episode\.points\[0\]\)\}/,
  /\$\{esc\(caption\.text\)\}/,
  /\$\{esc\(node\)\}/
];

for (const pattern of directEscRenderPatterns) {
  if (pattern.test(html)) {
    throw new Error(`Text render should use richText instead of direct esc: ${pattern}`);
  }
}

console.log("English token wrapping guard passed");

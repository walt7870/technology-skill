import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const articlesDir = path.join(root, "articles");
const outputDir = path.join(root, "visuals", "output");
const svgDir = path.join(root, "visuals", "svg");
const expected = 16;
const diagramHeavyArticles = new Set([9, 10, 11, 15, 16]);
const errors = [];

if (!fs.existsSync(articlesDir)) {
  errors.push("articles/ does not exist");
} else {
  const articles = fs.readdirSync(articlesDir).filter((file) => /^\d{2}-.*\.md$/.test(file)).sort();
  if (articles.length !== expected) errors.push(`expected ${expected} articles, found ${articles.length}`);
  for (const file of articles) {
    const content = fs.readFileSync(path.join(articlesDir, file), "utf8");
    const compactLength = content.replace(/\s/g, "").length;
    const images = [...content.matchAll(/!\[([^\]]*)\]\(([^\)]+)\)/g)];
    const imageCount = images.length;
    const number = Number(file.slice(0, 2));
    const minimumImages = diagramHeavyArticles.has(number) ? 11 : 9;
    if (compactLength < 6000) errors.push(`${file}: ${compactLength} non-whitespace chars, need 6000`);
    if (imageCount < minimumImages) errors.push(`${file}: ${imageCount} images, need ${minimumImages}`);
    for (const [, alt, target] of images) {
      if (!alt.trim()) errors.push(`${file}: image has empty alt text (${target})`);
      if (!/^https?:\/\//.test(target)) {
        const localImage = path.resolve(articlesDir, target);
        if (!fs.existsSync(localImage)) errors.push(`${file}: missing local image ${target}`);
      }
    }
    for (const marker of ["## 真实问题", "## 机制", "## 失败模式", "## 生产边界", "## 实践清单", "最后核验"]) {
      if (!content.includes(marker)) errors.push(`${file}: missing ${marker}`);
    }
  }
}

if (fs.existsSync(outputDir)) {
  const outputFiles = fs.readdirSync(outputDir, { recursive: true }).map(String);
  const diagrams = outputFiles.filter((file) => file.endsWith(".png") && !file.includes("contact-sheet"));
  const pngCount = diagrams.length;
  const contactSheetCount = outputFiles.filter((file) => file.endsWith("contact-sheet.png")).length;
  if (pngCount < 154) errors.push(`only ${pngCount} diagram PNG files, need at least 154`);
  if (contactSheetCount < 16) errors.push(`only ${contactSheetCount} contact sheets, need at least 16`);
  for (const file of diagrams) {
    const png = fs.readFileSync(path.join(outputDir, file));
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    if (width !== 1600 || height !== 900) errors.push(`${file}: ${width}x${height}, need 1600x900`);
  }
} else {
  errors.push("visuals/output/ does not exist");
}

if (fs.existsSync(svgDir)) {
  const svgCount = fs.readdirSync(svgDir, { recursive: true }).filter((file) => String(file).endsWith(".svg")).length;
  if (svgCount < 154) errors.push(`only ${svgCount} editable SVG files, need at least 154`);
} else {
  errors.push("visuals/svg/ does not exist");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Series gate passed: 16 articles, local images, alt text, 154+ editable diagrams, dimensions, and 16 contact sheets verified.");

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { articles, expectedDiagramCount } from "./diagram-specs.mjs";

const root = process.cwd();
const sourceRoot = path.join(root, "visuals", "svg");
const outputRoot = path.join(root, "visuals", "output");
const W = 1600;
const H = 900;
const colors = {
  paper: "#F2F0EA", ink: "#172126", teal: "#287E79", blue: "#4D72A8",
  yellow: "#E7B64D", coral: "#B84A3A", green: "#5D8F72", muted: "#5D706E",
  paleTeal: "#E5EFEB", paleBlue: "#E8EEF6", paleYellow: "#FFF5CF", paleCoral: "#F8E6E1",
};

const escapeXml = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const splitItem = (value) => {
  const [title, description = ""] = String(value).split("|");
  return { title, description };
};

function wrap(value, limit = 11) {
  const tokens = String(value).match(/[A-Za-z0-9_.$<>{}()/:+-]+|\s+|./gu) ?? [];
  const lines = [];
  let current = "";
  let width = 0;
  const unitWidth = (token) => /^[\x00-\x7F]+$/.test(token) ? token.length * 0.58 : Array.from(token).length;
  for (const token of tokens) {
    const nextWidth = unitWidth(token);
    if (current && width + nextWidth > limit) {
      lines.push(current.trim());
      current = token.trimStart();
      width = unitWidth(current);
    } else {
      current += token;
      width += nextWidth;
    }
  }
  if (current.trim()) lines.push(current.trim());
  return lines.slice(0, 3);
}

function textBlock(value, x, y, options = {}) {
  const { size = 26, fill = colors.ink, weight = 700, anchor = "middle", limit = 11, line = 1.28, family = "PingFang SC, Microsoft YaHei, sans-serif" } = options;
  const lines = wrap(value, limit);
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-family="${family}" font-size="${size}" font-weight="${weight}" letter-spacing="0">${lines.map((part, index) => `<tspan x="${x}" dy="${index ? size * line : 0}">${escapeXml(part)}</tspan>`).join("")}</text>`;
}

function node(item, x, y, width, height, index, accent = colors.teal) {
  const parsed = splitItem(item);
  const fills = [colors.paleTeal, colors.paleBlue, colors.paleYellow, colors.paleCoral];
  return `<g>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="8" fill="${fills[index % fills.length]}" stroke="${accent}" stroke-width="3"/>
    <rect x="${x}" y="${y}" width="10" height="${height}" rx="4" fill="${accent}"/>
    ${textBlock(parsed.title, x + width / 2 + 5, y + 48, { size: 27, limit: Math.max(9, Math.floor(width / 19)) })}
    ${parsed.description ? textBlock(parsed.description, x + width / 2 + 5, y + height - 30, { size: 19, fill: colors.muted, weight: 500, limit: Math.max(11, Math.floor(width / 15)) }) : ""}
  </g>`;
}

function arrow(x1, y1, x2, y2, accent = colors.coral, dashed = false) {
  return `<path d="M ${x1} ${y1} L ${x2} ${y2}" fill="none" stroke="${accent}" stroke-width="4" ${dashed ? 'stroke-dasharray="10 8"' : ""} marker-end="url(#arrow)"/>`;
}

function renderFlow(items, area) {
  const gap = 22;
  const width = (area.w - gap * (items.length - 1)) / items.length;
  const y = area.y + 170;
  const links = items.slice(0, -1).map((_, i) => arrow(area.x + (i + 1) * width + i * gap, y + 80, area.x + (i + 1) * (width + gap) - 5, y + 80)).join("");
  const nodes = items.map((item, i) => node(item, area.x + i * (width + gap), y, width, 160, i, i === items.length - 1 ? colors.teal : colors.blue)).join("");
  return links + nodes;
}

function renderTimeline(items, area) {
  const y = area.y + 220;
  const start = area.x + 60;
  const step = (area.w - 120) / Math.max(1, items.length - 1);
  let svg = `<line x1="${start}" y1="${y}" x2="${start + step * (items.length - 1)}" y2="${y}" stroke="${colors.ink}" stroke-width="5"/>`;
  items.forEach((item, i) => {
    const x = start + i * step;
    const p = splitItem(item);
    svg += `<circle cx="${x}" cy="${y}" r="18" fill="${i === items.length - 1 ? colors.yellow : colors.teal}" stroke="${colors.ink}" stroke-width="4"/>`;
    svg += textBlock(p.title, x, y - 70 - (i % 2) * 45, { size: 24, limit: 8 });
    svg += textBlock(p.description, x, y + 62 + (i % 2) * 45, { size: 18, fill: colors.muted, weight: 500, limit: 10 });
  });
  return svg;
}

function renderLayers(items, area) {
  const height = Math.min(78, (area.h - 30 - (items.length - 1) * 12) / items.length);
  const widthStep = 55;
  return items.map((item, i) => {
    const parsed = splitItem(item);
    const width = area.w - i * widthStep * 2;
    const x = area.x + i * widthStep;
    const y = area.y + 32 + i * (height + 12);
    const accent = i === 0 ? colors.coral : i === items.length - 1 ? colors.blue : colors.teal;
    const fills = [colors.paleTeal, colors.paleBlue, colors.paleYellow, colors.paleCoral];
    return `<g>
      <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="8" fill="${fills[i % fills.length]}" stroke="${accent}" stroke-width="3"/>
      <rect x="${x}" y="${y}" width="10" height="${height}" rx="4" fill="${accent}"/>
      ${textBlock(parsed.title, x + 34, y + height / 2 + 8, { size: 24, anchor: "start", limit: 999 })}
      ${parsed.description ? textBlock(parsed.description, x + width - 28, y + height / 2 + 7, { size: 18, anchor: "end", fill: colors.muted, weight: 500, limit: 999 }) : ""}
    </g>`;
  }).join("");
}

function renderMatrix(items, area) {
  const cols = items.length <= 4 ? 2 : 3;
  const rows = Math.ceil(items.length / cols);
  const gap = 22;
  const width = (area.w - gap * (cols - 1)) / cols;
  const height = Math.min(170, (area.h - 30 - gap * (rows - 1)) / rows);
  return items.map((item, i) => node(item, area.x + (i % cols) * (width + gap), area.y + 35 + Math.floor(i / cols) * (height + gap), width, height, i, [colors.teal, colors.blue, colors.yellow, colors.coral][i % 4])).join("");
}

function renderCompare(items, area) {
  const gap = 24;
  const width = (area.w - gap * (items.length - 1)) / items.length;
  return items.map((item, i) => {
    const parsed = splitItem(item);
    const x = area.x + i * (width + gap);
    const accent = [colors.teal, colors.blue, colors.yellow, colors.coral][i % 4];
    return `<g><rect x="${x}" y="${area.y + 40}" width="${width}" height="${area.h - 75}" rx="8" fill="#FAF9F5" stroke="${accent}" stroke-width="4"/>
      <rect x="${x}" y="${area.y + 40}" width="${width}" height="72" rx="7" fill="${accent}"/>
      ${textBlock(parsed.title, x + width / 2, area.y + 84, { size: 26, fill: i === 2 ? colors.ink : "#FFFFFF", limit: 9 })}
      ${textBlock(parsed.description, x + width / 2, area.y + 175, { size: 22, fill: colors.ink, weight: 550, limit: Math.max(8, Math.floor(width / 22)), line: 1.5 })}
    </g>`;
  }).join("");
}

function renderQuadrant(items, area) {
  const cx = area.x + area.w / 2;
  const cy = area.y + area.h / 2 + 10;
  const cellW = area.w / 2 - 24;
  const cellH = area.h / 2 - 24;
  let svg = `<line x1="${area.x}" y1="${cy}" x2="${area.x + area.w}" y2="${cy}" stroke="${colors.ink}" stroke-width="3" marker-end="url(#arrowInk)"/>
    <line x1="${cx}" y1="${area.y + area.h}" x2="${cx}" y2="${area.y}" stroke="${colors.ink}" stroke-width="3" marker-end="url(#arrowInk)"/>`;
  const pos = [[area.x, area.y], [cx + 24, area.y], [area.x, cy + 24], [cx + 24, cy + 24]];
  items.slice(0, 4).forEach((item, i) => { svg += node(item, pos[i][0], pos[i][1], cellW, cellH, i, [colors.teal, colors.blue, colors.yellow, colors.coral][i]); });
  return svg;
}

function renderState(items, area) {
  const count = items.length;
  const radius = Math.min(250, area.h / 2 - 55);
  const cx = area.x + area.w / 2;
  const cy = area.y + area.h / 2 + 5;
  const positions = items.map((_, i) => ({ x: cx + Math.cos((-Math.PI / 2) + i * Math.PI * 2 / count) * (area.w / 2 - 155), y: cy + Math.sin((-Math.PI / 2) + i * Math.PI * 2 / count) * radius }));
  let svg = positions.map((p, i) => arrow(p.x, p.y, positions[(i + 1) % count].x, positions[(i + 1) % count].y, i === count - 1 ? colors.yellow : colors.coral, i === count - 1)).join("");
  positions.forEach((p, i) => { svg += node(items[i], p.x - 110, p.y - 58, 220, 116, i, [colors.teal, colors.blue, colors.yellow, colors.coral][i % 4]); });
  return svg;
}

function renderOrderState(items, area) {
  const positions = [
    { x: area.x + 90, y: area.y + 80 },
    { x: area.x + area.w - 340, y: area.y + 80 },
    { x: area.x + 90, y: area.y + area.h - 170 },
    { x: area.x + area.w - 340, y: area.y + area.h - 170 },
  ];
  let svg = "";
  svg += arrow(positions[0].x + 250, positions[0].y + 68, positions[1].x - 10, positions[1].y + 68, colors.teal);
  svg += textBlock("cancel", (positions[0].x + positions[1].x + 250) / 2, positions[0].y + 48, { size: 20, fill: colors.teal, family: "SF Mono, Menlo, monospace" });
  svg += `<path d="M ${positions[1].x + 55} ${positions[1].y} C ${positions[1].x + 55} ${positions[1].y - 78}, ${positions[1].x + 195} ${positions[1].y - 78}, ${positions[1].x + 195} ${positions[1].y}" fill="none" stroke="${colors.yellow}" stroke-width="4" stroke-dasharray="10 8" marker-end="url(#arrow)"/>`;
  svg += textBlock("repeat / idempotent", positions[1].x + 125, positions[1].y - 54, { size: 17, fill: colors.muted, family: "SF Mono, Menlo, monospace", limit: 18 });
  svg += arrow(positions[2].x + 250, positions[2].y + 68, positions[2].x + 440, positions[2].y + 68, colors.coral, true);
  svg += textBlock("409 CONFLICT", positions[2].x + 365, positions[2].y + 48, { size: 18, fill: colors.coral, family: "SF Mono, Menlo, monospace" });
  svg += arrow(positions[3].x, positions[3].y + 68, positions[3].x - 190, positions[3].y + 68, colors.coral, true);
  svg += textBlock("404 NOT FOUND", positions[3].x - 105, positions[3].y + 48, { size: 18, fill: colors.coral, family: "SF Mono, Menlo, monospace" });
  items.slice(0, 4).forEach((item, i) => { svg += node(item, positions[i].x, positions[i].y, 250, 138, i, [colors.teal, colors.blue, colors.yellow, colors.coral][i]); });
  return svg;
}

function renderSequence(items, area) {
  const participants = Array.from(new Set(items.flatMap((item) => {
    const [route] = String(item).split("|");
    return route.split("->");
  })));
  const px = new Map(participants.map((p, i) => [p, area.x + 70 + i * ((area.w - 140) / Math.max(1, participants.length - 1))]));
  let svg = participants.map((p) => `${textBlock(p, px.get(p), area.y + 45, { size: 22, limit: 8 })}<line x1="${px.get(p)}" y1="${area.y + 70}" x2="${px.get(p)}" y2="${area.y + area.h - 20}" stroke="${colors.muted}" stroke-width="2" stroke-dasharray="8 8"/>`).join("");
  items.forEach((item, i) => {
    const [route, label = ""] = String(item).split("|");
    const [from, to] = route.split("->");
    const y = area.y + 105 + i * ((area.h - 145) / Math.max(1, items.length - 1));
    svg += arrow(px.get(from), y, px.get(to), y, i % 3 === 2 ? colors.yellow : colors.teal);
    svg += textBlock(label, (px.get(from) + px.get(to)) / 2, y - 10, { size: 17, fill: colors.ink, weight: 600, limit: 15 });
  });
  return svg;
}

function renderBoundary(items, area) {
  const centerX = area.x + area.w * 0.28;
  const centerW = area.w * 0.44;
  const centerY = area.y + 90;
  const centerH = area.h - 180;
  let svg = `<rect x="${centerX}" y="${centerY}" width="${centerW}" height="${centerH}" rx="12" fill="${colors.paleTeal}" stroke="${colors.teal}" stroke-width="5" stroke-dasharray="14 9"/>
    ${textBlock("AGENT WORKSPACE", centerX + centerW / 2, centerY + 45, { size: 22, fill: colors.teal, family: "SF Mono, Menlo, monospace" })}`;
  const positions = [[area.x, area.y + 25], [area.x + area.w - 310, area.y + 25], [area.x, area.y + area.h - 150], [area.x + area.w - 310, area.y + area.h - 150], [centerX + 85, centerY + 100]];
  items.slice(0, 5).forEach((item, i) => { svg += node(item, positions[i][0], positions[i][1], i === 4 ? centerW - 170 : 310, 125, i, i === 4 ? colors.teal : colors.coral); });
  return svg;
}

function renderEvidence(items, area) {
  const gap = 16;
  const height = (area.h - 45 - gap * (items.length - 1)) / items.length;
  return items.map((item, i) => {
    const parsed = splitItem(item);
    const y = area.y + 25 + i * (height + gap);
    return `<g><circle cx="${area.x + 30}" cy="${y + height / 2}" r="22" fill="${i === items.length - 1 ? colors.yellow : colors.teal}"/><text x="${area.x + 30}" y="${y + height / 2 + 8}" text-anchor="middle" fill="${colors.ink}" font-size="25" font-weight="900">✓</text>
      <rect x="${area.x + 72}" y="${y}" width="${area.w - 72}" height="${height}" rx="7" fill="${i % 2 ? colors.paleBlue : "#FAF9F5"}" stroke="${colors.ink}" stroke-width="2"/>
      ${textBlock(parsed.title, area.x + 105, y + height / 2 + 8, { size: 24, anchor: "start", limit: 12 })}
      ${textBlock(parsed.description, area.x + area.w - 30, y + height / 2 + 7, { size: 19, anchor: "end", fill: colors.muted, weight: 500, limit: 22 })}</g>`;
  }).join("");
}

function renderFunnel(items, area) {
  const maxW = area.w - 40;
  const minW = area.w * 0.48;
  const height = (area.h - 45) / items.length;
  return items.map((item, i) => {
    const width = maxW - (maxW - minW) * i / Math.max(1, items.length - 1);
    const x = area.x + (area.w - width) / 2;
    const y = area.y + i * height;
    const nextWidth = i === items.length - 1 ? width : maxW - (maxW - minW) * (i + 1) / Math.max(1, items.length - 1);
    const nx = area.x + (area.w - nextWidth) / 2;
    const accent = [colors.teal, colors.blue, colors.yellow, colors.coral][i % 4];
    const parsed = splitItem(item);
    return `<path d="M ${x} ${y} L ${x + width} ${y} L ${nx + nextWidth} ${y + height - 8} L ${nx} ${y + height - 8} Z" fill="${i % 2 ? colors.paleBlue : colors.paleTeal}" stroke="${accent}" stroke-width="3"/>
      ${textBlock(parsed.title, area.x + area.w / 2, y + height / 2 - 2, { size: 24, limit: 14 })}
      ${parsed.description ? textBlock(parsed.description, area.x + area.w / 2, y + height / 2 + 25, { size: 17, fill: colors.muted, weight: 500, limit: 18 }) : ""}`;
  }).join("");
}

function diagramBody(figure, area) {
  if (figure.kind === "state" && (figure.title.includes("订单状态") || figure.title.includes("取消订单"))) return renderOrderState(figure.items, area);
  const handlers = { flow: renderFlow, timeline: renderTimeline, layers: renderLayers, matrix: renderMatrix, compare: renderCompare, quadrant: renderQuadrant, state: renderState, sequence: renderSequence, boundary: renderBoundary, evidence: renderEvidence, funnel: renderFunnel };
  return (handlers[figure.kind] ?? renderMatrix)(figure.items, area);
}

function createSvg(article, figure, index) {
  const area = { x: 315, y: 225, w: 1225, h: 490 };
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M 48 0 L 0 0 0 48" fill="none" stroke="${colors.teal}" stroke-width="1" opacity="0.12"/></pattern>
    <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="${colors.coral}"/></marker>
    <marker id="arrowInk" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="${colors.ink}"/></marker>
  </defs>
  <rect width="${W}" height="${H}" fill="${colors.paper}"/>
  <rect x="250" width="1350" height="${H}" fill="url(#grid)"/>
  <rect width="250" height="${H}" fill="${colors.ink}"/>
  <rect x="0" y="0" width="9" height="${H}" fill="${colors.teal}"/>
  <rect x="28" y="48" width="17" height="17" fill="${colors.coral}" transform="rotate(45 36.5 56.5)"/>
  ${textBlock("AI CODING / 工程", 62, 64, { size: 20, fill: "#FFFFFF", anchor: "start", limit: 18 })}
  ${textBlock(`第 ${article.id} 篇`, 36, 130, { size: 18, fill: "#9EC8C4", anchor: "start", family: "SF Mono, Menlo, monospace" })}
  ${textBlock(article.chapter, 36, 172, { size: 28, fill: "#FFFFFF", anchor: "start", limit: 8 })}
  <rect x="28" y="214" width="194" height="3" fill="${colors.yellow}"/>
  ${textBlock(String(index + 1).padStart(2, "0"), 36, 790, { size: 56, fill: colors.yellow, anchor: "start", family: "SF Mono, Menlo, monospace" })}
  ${textBlock(`/ ${String(article.figures.length).padStart(2, "0")}`, 112, 788, { size: 20, fill: "#AAB8B9", anchor: "start", family: "SF Mono, Menlo, monospace" })}
  ${textBlock(article.watermark, 1540, 175, { size: 88, fill: colors.teal, weight: 900, anchor: "end", limit: 24, family: "SF Mono, Menlo, monospace" }).replace('fill="#287E79"', 'fill="#287E79" opacity="0.13"')}
  ${textBlock(figure.kind.toUpperCase(), 315, 58, { size: 18, fill: colors.teal, anchor: "start", family: "SF Mono, Menlo, monospace" })}
  ${textBlock(figure.title, 315, 112, { size: 44, anchor: "start", limit: 28 })}
  ${figure.subtitle ? textBlock(figure.subtitle, 315, 156, { size: 21, fill: colors.muted, weight: 500, anchor: "start", limit: 45 }) : ""}
  <rect x="295" y="200" width="1265" height="545" rx="10" fill="#F9F8F3" stroke="#91A39F" stroke-width="2"/>
  ${diagramBody(figure, area)}
  <rect x="295" y="772" width="1265" height="86" rx="6" fill="${colors.ink}"/>
  <circle cx="332" cy="815" r="8" fill="${colors.yellow}"/>
  ${textBlock(figure.conclusion, 356, 823, { size: 24, fill: "#FFFFFF", anchor: "start", limit: 42, weight: 650 })}
  <text x="1540" y="46" text-anchor="end" fill="${colors.muted}" font-family="SF Mono, Menlo, monospace" font-size="15">1600 × 900 · STRUCTURE FIGURE</text>
</svg>`;
}

async function loadPlaywright() {
  const npxRoot = path.join(os.homedir(), ".npm", "_npx");
  for (const entry of fs.readdirSync(npxRoot)) {
    const candidate = path.join(npxRoot, entry, "node_modules", "playwright", "index.mjs");
    if (fs.existsSync(candidate)) return import(pathToFileURL(candidate).href);
  }
  throw new Error("Playwright not found in ~/.npm/_npx; run a HyperFrames command first.");
}

function contactSheetHtml(article, imageDir) {
  const images = article.figures.map((figure, index) => `<figure><img src="${pathToFileURL(path.join(imageDir, `fig-${String(index + 1).padStart(2, "0")}.png`)).href}"/><figcaption>${String(index + 1).padStart(2, "0")} · ${escapeXml(figure.title)}</figcaption></figure>`).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;padding:24px;background:#172126;color:#fff;font-family:PingFang SC,sans-serif}h1{font-size:28px;margin:0 0 20px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}figure{margin:0;background:#263B3E;padding:8px}img{display:block;width:100%;height:auto}figcaption{font-size:17px;padding:10px 4px 4px;color:#F2F0EA}</style></head><body><h1>${escapeXml(article.id)} · ${escapeXml(article.title)} · 图形联系表</h1><div class="grid">${images}</div></body></html>`;
}

fs.mkdirSync(sourceRoot, { recursive: true });
fs.mkdirSync(outputRoot, { recursive: true });
let written = 0;
for (const article of articles) {
  const svgDir = path.join(sourceRoot, `ep${article.id}`);
  const pngDir = path.join(outputRoot, `ep${article.id}`);
  fs.mkdirSync(svgDir, { recursive: true });
  fs.mkdirSync(pngDir, { recursive: true });
  article.figures.forEach((figure, index) => {
    fs.writeFileSync(path.join(svgDir, `fig-${String(index + 1).padStart(2, "0")}.svg`), createSvg(article, figure, index));
    written += 1;
  });
}

if (process.argv.includes("--svg-only")) {
  console.log(`Generated ${written} SVG diagrams.`);
  process.exit(0);
}

const { chromium } = await loadPlaywright();
const browser = await chromium.launch({ headless: true, executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
for (const article of articles) {
  const svgDir = path.join(sourceRoot, `ep${article.id}`);
  const pngDir = path.join(outputRoot, `ep${article.id}`);
  for (let index = 0; index < article.figures.length; index += 1) {
    const id = String(index + 1).padStart(2, "0");
    await page.goto(pathToFileURL(path.join(svgDir, `fig-${id}.svg`)).href);
    await page.screenshot({ path: path.join(pngDir, `fig-${id}.png`) });
  }
  const sheetFile = path.join(pngDir, "contact-sheet.html");
  fs.writeFileSync(sheetFile, contactSheetHtml(article, pngDir));
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.goto(pathToFileURL(sheetFile).href);
  await page.screenshot({ path: path.join(pngDir, "contact-sheet.png"), fullPage: true });
}
await browser.close();
console.log(`Rendered ${written}/${expectedDiagramCount} diagrams and ${articles.length} contact sheets.`);

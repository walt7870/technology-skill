import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const episodeId = process.argv[2];

if (!episodeId) {
  throw new Error("Usage: node tools/sync-episode-script.mjs ep00");
}

const dataFile = path.join(ROOT, episodeId, "video-data.mjs");
const { default: episode } = await import(`${pathToFileURL(dataFile).href}?t=${Date.now()}`);

const lines = [
  `# ${episode.no}｜${episode.title}`,
  "",
  "## 视频定位",
  "",
  `- 副标题：${episode.subtitle}`,
  "- 口播来源：`video-data.mjs`，视频画面、字幕和音频从同一份数据生成。",
  "- 展开方式：先说明讲什么和为什么需要，再引入示例，最后进入概念、方法和收束。",
  "",
  "## 分场口播",
  ""
];

episode.scenes.forEach((scene, index) => {
  lines.push(`### ${String(index + 1).padStart(2, "0")}｜${scene.chapter}｜${scene.title}`, "");
  lines.push(`视觉关键词：${[scene.evidence, ...(scene.detail || [])].join("；")}`, "");
  scene.narration.forEach((paragraph) => {
    lines.push(paragraph, "");
  });
});

lines.push("## 结尾承接", "");
lines.push(episode.scenes.at(-1).evidence, "");

fs.writeFileSync(path.join(ROOT, episodeId, "script.md"), lines.join("\n"));
console.log(`Synced ${episodeId}/script.md`);

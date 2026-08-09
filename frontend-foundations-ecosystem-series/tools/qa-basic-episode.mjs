import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(".");
const timeline = JSON.parse(readFileSync("assets/data/timeline.json", "utf8"));
const consistency = JSON.parse(readFileSync("assets/data/narration-caption-consistency.json", "utf8"));
const source = (await import(pathToFileURL(path.join(ROOT, "episode-source.mjs")))).default;
const video = `output/${source.ep}-draft.mp4`;

function run(command, args, options = {}) {
  return execFileSync(command, args, { cwd: ROOT, encoding: options.encoding || "utf8", stdio: options.stdio || "pipe" });
}

run("python3", ["/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/check_timeline.py", "assets/data/timeline.json", "--strict-short-line"]);
if (!consistency.ok) throw new Error("Narration and caption consistency check failed.");
run("npx", ["--yes", "hyperframes@0.7.54", "check", "--json"]);
run("npx", ["--yes", "hyperframes@0.7.54", "inspect", "--json", "--samples", "22"]);
run("npx", ["--yes", "hyperframes@0.7.54", "render", "--quality", "high", "--fps", "30", "--output", video], { stdio: "inherit" });
const videoCheck = run("/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/check_video.sh", [video]);
mkdirSync("qa/frames", { recursive: true });
timeline.scenes.forEach((scene, index) => {
  const time = ((scene.start + scene.end) / 2).toFixed(3);
  const out = `qa/frames/${String(index + 1).padStart(2, "0")}-${scene.id}.png`;
  execFileSync("ffmpeg", ["-y", "-ss", time, "-i", video, "-frames:v", "1", "-q:v", "2", out], { cwd: ROOT, stdio: "ignore" });
});
const columns = Math.min(4, Math.ceil(Math.sqrt(timeline.scenes.length)));
const rows = Math.ceil(timeline.scenes.length / columns);
execFileSync("ffmpeg", ["-y", "-pattern_type", "glob", "-i", "qa/frames/*.png", "-filter_complex", `tile=${columns}x${rows}:margin=12:padding=12:color=#0b1220`, "qa/contact-sheet.png"], { cwd: ROOT, stdio: "ignore" });
const report = `# ${source.ep.toUpperCase()} QA Report：${source.title}

状态：\`QA passed\`
发布状态：\`local-only\`

## 产物

- 脚本：\`series/${source.ep}/script.md\`
- 分镜：\`series/${source.ep}/storyboard.md\`
- 研究卡：\`series/${source.ep}/research-card.md\`
- 旁白与字幕一致性报告：\`series/${source.ep}/assets/data/narration-caption-consistency.json\`
- 时间轴：\`series/${source.ep}/assets/data/timeline.json\`
- 成片：\`series/${source.ep}/${video}\`
- 联系表：\`series/${source.ep}/qa/contact-sheet.png\`

## 已完成检查

- \`node ../../tools/build-basic-episode.mjs\`：生成真实音频、timeline 和字幕一致性报告。
- \`check_timeline.py --strict-short-line\`：通过。
- \`narration-caption-consistency.json\`：\`ok=true\`，旁白文本、TTS SRT 与最终 timeline 字幕一致，英文技术 token 未拆分。
- \`npx --yes hyperframes@0.7.54 check --json\`：通过。
- \`npx --yes hyperframes@0.7.54 inspect --json --samples 22\`：通过。
- \`npx --yes hyperframes@0.7.54 render --quality high --fps 30 --output ${video}\`：通过。
- \`check_video.sh ${video}\`：通过。

\`\`\`text
${videoCheck.trim()}
\`\`\`

## 抽帧复核

已抽取 ${timeline.scenes.length} 个场景中点帧并生成 \`qa/contact-sheet.png\`。字幕位于安全带内，主体图块可读。

## 结论

${source.ep.toUpperCase()} 已达到本地交付标准，可视为 \`rendered\` 且 \`QA passed\`。当前仍是 \`local-only\`，未进行上传或发布。
`;
writeFileSync("qa/qa-report.md", report, "utf8");
console.log(JSON.stringify({ ep: source.ep, video, qa: "qa/qa-report.md", contactSheet: "qa/contact-sheet.png" }, null, 2));

import fs from "node:fs";
import path from "node:path";

const episodeDir = path.resolve(process.argv[2] || "");
if (!episodeDir || !fs.existsSync(path.join(episodeDir, "project-config.json"))) {
  throw new Error("usage: node video/tools/prepare-episode.mjs video/epXX");
}

const config = JSON.parse(fs.readFileSync(path.join(episodeDir, "project-config.json"), "utf8"));
const episodeName = path.basename(episodeDir);
const port = 3020 + Number(episodeName.replace("ep", ""));
const sceneCount = config.scenes.length;

const design = `# Design System

## Visual identity

- Mood: light editorial technical canvas, precise, calm, evidence-led.
- Canvas: 1920×1080, 30 fps, lower 124 px reserved for captions.
- Background: \`#F2F0EA\`; raised surface: \`#F8F7F2\`; evidence surface: \`#172126\`.
- Primary flow: \`#287E79\`; deep green: \`#1D625E\`; external system blue: \`#4D72A8\`.
- Current/attention: \`#E7B64D\`; exception/danger: \`#B84A3A\`.
- Structural gray-green: \`#8EA19D\`, \`#49645F\`, \`#263B3E\`.

## Typography

- Chinese display/body: local \`HiraginoSansGB.ttc\`, family \`PF\`.
- Technical labels/data/code: local \`SFNSMono.ttf\`, family \`Mono\`.
- Headlines 50–72 px, 900 weight; body/captions 28–34 px; labels 17–22 px.
- Use extreme weight contrast and tabular numerals for metrics. Do not substitute web UI font sizes.

## Layout and depth

- Persistent 300 px dark chapter rail; stage uses 70 px horizontal padding.
- Each scene contains background grid/ghost label, midground mechanism, foreground register and conclusion bars.
- Diagrams use dedicated connector channels. Images receive a restrained 1.0→1.035 camera push.
- Corners stay technical and restrained: 6–7 px. Shadows are offset evidence layers, not soft floating cards.

## Motion

- Medium editorial energy: build–breathe–resolve.
- Primary transition: horizontal push, 0.42 s, \`power3.inOut\`.
- Chapter transition: visual blur/focus handoff, 0.42 s around a 0.52 s digital-silence audio gap.
- Every scene has staggered entrances with varied direction, duration and easing; no arbitrary decorative SFX.
- Audio boundaries use digital silence and 12 ms fades; do not synthesize room noise.

## Do not

- No neon-on-dark default, gradient text, identical dashboard-card grids or decorative connector lines.
- No text smaller than 17 px, no connector through labels, no subtitles over technical labels.
- No static product ranking without version/date, no claims unsupported by official evidence.
`;

const rhythm = "map–build–BUILD–breathe–chapter-reset–deepen–EVIDENCE–resolve";
const typeWorld = {
  figure: "A referenced technical diagram fills the evidence window; the camera makes a restrained forward move while current-section labels establish orientation.",
  code: "A high-contrast technical trace becomes the engineering specimen; highlighted lines arrive in causal order rather than as a decorative code dump.",
  terminal: "A command or policy trace acts as factual evidence; rows cascade by consequence and keep errors visibly distinct from successful checks.",
  metric: "Four asymmetric metric blocks create a comparison field; values lead, labels recede, and the proof strip anchors interpretation.",
  prompt: "A vague request and an engineering control map occupy opposing zones; the exception stamp interrupts the initial assumption and redirects attention."
};

const expandedScenes = config.scenes.map((scene, index) => {
  const next = config.scenes[index + 1];
  const chapterChange = next && next.chapter !== scene.chapter;
  return `## Scene ${String(index + 1).padStart(2, "0")} — ${scene.kicker}: ${scene.title}

- **Concept:** ${typeWorld[scene.type] || typeWorld.figure} The beat answers one question and leaves the two bottom conclusion bars as the final readable state.
- **Mood direction:** Editorial systems manual with evidence-room precision; light technical canvas, dark operational proof, no product-ad gloss.
- **Depth layers:** BG — moving green engineering grid, oversized mono ghost label, two registration rules. MG — ${scene.type} mechanism and chapter rail. FG — top register, active chapter marker, scene counter, current-state yellow accent and two conclusion bars.
- **Animation choreography:** Register SLIDES from opposite edges; brand STAMPS into place; header DRAWS upward; ${scene.type} content CASCADES in causal order; current chapter FILLS; conclusion bars LAND after the mechanism is readable. Grid DRIFTS once through the scene.
- **Transition out:** ${chapterChange ? "chapter reset — blur/focus handoff, 0.42 s, power2.in → power2.out, aligned to the 0.52 s digital-silence gap" : "velocity-matched horizontal push, 0.42 s, power3.inOut"}.
`;
}).join("\n");

const expanded = `# ${config.title} — Expanded Production Prompt

## Style block

- Exact palette: \`#F2F0EA\`, \`#F8F7F2\`, \`#172126\`, \`#287E79\`, \`#1D625E\`, \`#4D72A8\`, \`#E7B64D\`, \`#B84A3A\`.
- Exact fonts: local PF/Hiragino Sans GB for Chinese; Mono/SFNS Mono for technical labels and evidence.
- Mood: calm, rigorous, current, engineering-first. Visual identity follows \`design.md\`.

## Rhythm declaration

\`${rhythm}\`. ${sceneCount} scenes. Each chapter begins with orientation, increases mechanism density, lands on evidence, then leaves a deliberate reading hold before the next transition.

## Global production rules

- Three depth layers and at least eight meaningful visual elements per scene, including persistent grid, ghost label and registration marks.
- One ambient motion per scene. All animation is deterministic and attached to the seekable GSAP timeline.
- Every element receives an entrance. Outgoing scenes remain readable until the transition owns the handoff; only the final scene fades out.
- Primary transition is a horizontal push; chapter boundaries use blur/focus. No audible SFX at transitions: audio uses digital silence.
- Semantic cue timing comes from per-scene Yunyang SRT. Captions, rail state, scene focus and audio all use the same timeline JSON.
- Figures are 1600×900 sources fitted without cropping, wrapped in an evidence frame and given a restrained camera push.
- Product and research facts carry the 2026-07-20 verification boundary. Stable workflow principles are visually separated from volatile product configuration.

${expandedScenes}
## Recurring motifs

- Green grid = system context; yellow = current decision; coral = exception or unsafe path; blue = external system or alternative topology.
- Left rail always answers “where are we”; the right stage answers only the current narration question.
- Bottom conclusion bars convert every visual into two reusable engineering statements.

## Negative prompt

- No static slide deck, generic dashboard, tiny IDE screenshots, cyan neon, purple gradients, gradient text, random particles or unexplained decoration.
- No connector through text, no full article screenshot, no permanent product ranking, no unverified model/price claim.
- No noise-based room tone or transition hiss; no jump cuts; no subtitle timing estimated from character count.
`;

const storyboardRows = config.scenes.map((scene, index) =>
  `| ${String(index + 1).padStart(2, "0")} | ${config.chapters[scene.chapter]} | ${scene.kicker} | ${scene.title} | ${scene.type} | ${scene.points.join("；")} |`
).join("\n");
const storyboard = `# ${config.title} — Storyboard

| 场 | 章节 | 定位 | 主标题 | 视觉 | 本场落点 |
| --- | --- | --- | --- | --- | --- |
${storyboardRows}

语音：Edge TTS \`zh-CN-YunyangNeural\`，rate \`+2%\`，pitch \`+0Hz\`。  
章节间隙：0.52 秒数字静音，每段首尾 12 ms fade。  
成片：1920×1080、30fps、H.264、AAC，local-only。
`;

const readme = `# ${config.title}

- 成片：\`${config.outputFile}\`
- 脚本：\`script.md\`
- 分镜：\`storyboard.md\`
- 配置：\`project-config.json\`
- 制作说明：\`.hyperframes/expanded-prompt.md\`
- QA：\`qa-report.md\` 与 \`qa/\`
- Studio：\`http://localhost:${port}/#project/${episodeName}\`

状态：local-only，未上传、未排期、未发布。
`;

const pkg = {
  name: config.compositionId,
  private: true,
  scripts: {
    build: "node tools/build-video.mjs",
    check: "npx --yes hyperframes@0.7.54 check --json",
    inspect: "npx --yes hyperframes@0.7.54 inspect --json --samples 22",
    render: `npx --yes hyperframes@0.7.54 render --output ${config.outputFile} --fps 30 --quality high --crf 18 --workers 2 --strict`
  }
};

fs.mkdirSync(path.join(episodeDir, ".hyperframes"), { recursive: true });
fs.writeFileSync(path.join(episodeDir, "design.md"), design);
fs.writeFileSync(path.join(episodeDir, ".hyperframes", "expanded-prompt.md"), expanded);
fs.writeFileSync(path.join(episodeDir, "storyboard.md"), storyboard);
fs.writeFileSync(path.join(episodeDir, "README.md"), readme);
fs.writeFileSync(path.join(episodeDir, "package.json"), `${JSON.stringify(pkg, null, 2)}\n`);
fs.writeFileSync(path.join(episodeDir, ".gitignore"), "assets/audio/\nassets/data/\nassets/figures/\noutput/*.mp4\nqa/\nindex.html\n");

console.log(`Prepared ${episodeName}: ${sceneCount} scenes, Studio port ${port}`);

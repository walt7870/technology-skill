import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const timeline = JSON.parse(fs.readFileSync(path.join(projectDir, "assets/data/timeline.json"), "utf8"));

const esc = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const escSingleAttribute = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll("'", "&#39;");

const num = (value) => Number(value.toFixed(3));

const sceneHosts = timeline.scenes.map((scene, index) => {
  const nextStart = timeline.scenes[index + 1]?.start ?? timeline.duration;
  const duration = num(nextStart - scene.start);
  const localCues = timeline.cues
    .filter((cue) => cue.scene === scene.index)
    .map((cue) => ({
      ...cue,
      localStart: num(cue.start - scene.start),
      localEnd: num(cue.end - scene.start),
    }));
  const values = escSingleAttribute(JSON.stringify({
    sceneIndex: scene.index,
    sceneDuration: duration,
    cuesJson: JSON.stringify(localCues),
  }));
  return `      <div id="scene-host-${String(scene.index).padStart(2, "0")}" class="clip scene-host" data-composition-src="compositions/scene-${String(scene.index).padStart(2, "0")}.html" data-composition-id="scene-host-${String(scene.index).padStart(2, "0")}" data-start="${scene.start}" data-duration="${duration}" data-track-index="0" data-variable-values='${values}'></div>`;
}).join("\n");

const captions = timeline.cues.map((cue) => {
  const lines = cue.subtitle.map((line) => `<span>${esc(line)}</span>`).join("");
  return `        <div id="caption-${cue.id}" class="clip caption-cue" data-start="${cue.start}" data-duration="${cue.duration}" data-track-index="4" data-cue-id="${cue.id}"><div id="caption-inner-${cue.id}" class="caption-inner">${lines}</div></div>`;
}).join("\n");

const transitionClips = timeline.scenes.slice(1).map((scene) => {
  if (scene.index === 8) {
    return `      <div id="transition-shutter-08" class="clip transition-overlay shutter-transition" data-start="${num(scene.start - 0.28)}" data-duration="0.56" data-track-index="2"><div id="shutter-top" class="shutter-panel shutter-top"></div><div id="shutter-bottom" class="shutter-panel shutter-bottom"></div></div>`;
  }
  return `      <div id="transition-editorial-${String(scene.index).padStart(2, "0")}" class="clip transition-overlay editorial-transition" data-start="${num(scene.start - 0.35)}" data-duration="0.7" data-track-index="2"><div id="editorial-panel-${scene.index}" class="editorial-panel"></div></div>`;
}).concat([
  `      <div id="transition-final-hold" class="clip transition-overlay final-hold" data-start="${num(timeline.duration - 0.6)}" data-duration="0.6" data-track-index="2"><div id="final-color-hold" class="final-color-panel"></div></div>`,
]).join("\n");

const captionTweens = timeline.cues.map((cue) => {
  const enter = Math.min(0.22, cue.duration * 0.18);
  const exit = Math.min(0.16, cue.duration * 0.14);
  return `      tl.set("#caption-inner-${cue.id}", { visibility: "visible" }, ${cue.start});
      tl.fromTo("#caption-inner-${cue.id}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: ${num(enter)}, ease: "power2.out" }, ${cue.start});
      tl.to("#caption-inner-${cue.id}", { opacity: 0, y: -8, duration: ${num(exit)}, ease: "power2.in", immediateRender: false }, ${num(cue.end - exit)});
      tl.set("#caption-inner-${cue.id}", { visibility: "hidden" }, ${cue.end});`;
}).join("\n");

const transitionTweens = timeline.scenes.slice(1).map((scene) => {
  if (scene.index === 8) {
    const start = num(scene.start - 0.28);
    return `      tl.fromTo("#shutter-top", { y: -540 }, { y: 0, duration: 0.28, ease: "power3.in" }, ${start});
      tl.fromTo("#shutter-bottom", { y: 540 }, { y: 0, duration: 0.28, ease: "power3.in" }, ${start});
      tl.to("#shutter-top", { y: -540, duration: 0.28, ease: "power3.out" }, ${scene.start});
      tl.to("#shutter-bottom", { y: 540, duration: 0.28, ease: "power3.out" }, ${scene.start});`;
  }
  return `      tl.fromTo("#editorial-panel-${scene.index}", { x: 1920 }, { x: -1920, duration: 0.7, ease: "power2.inOut" }, ${num(scene.start - 0.35)});`;
}).concat([
  `      tl.fromTo("#final-color-hold", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "sine.inOut" }, ${num(timeline.duration - 0.6)});`,
]).join("\n");

const captionChecks = timeline.cues.map((cue) =>
  `        { id: "${cue.id}", end: ${cue.end} }`,
).join(",\n");

const html = `<!doctype html>
<html lang="zh-CN" data-resolution="landscape">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <link rel="stylesheet" href="compositions/shared.css" />
    <style>
      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #FFFCF2; }
      .scene-host { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: hidden; }
      .narration { position: absolute; width: 1px; height: 1px; opacity: 0; }
      .transition-overlay { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: hidden; z-index: 70; }
      .editorial-panel { position: absolute; inset: 0; width: 1920px; height: 1080px; background: #FFFCF2; border-left: 18px solid #EB5E28; border-right: 4px solid #252422; will-change: transform; }
      .shutter-panel { position: absolute; left: 0; width: 1920px; height: 540px; background: #252422; will-change: transform; }
      .shutter-top { top: 0; }
      .shutter-bottom { top: 540px; }
      .final-color-panel { position: absolute; inset: 0; width: 1920px; height: 1080px; background: #FFFCF2; opacity: 0; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="rag-ep01" data-start="0" data-duration="${timeline.duration}" data-width="1920" data-height="1080">
${sceneHosts}
${transitionClips}
      <audio id="narration-track" class="clip narration" data-start="0" data-duration="${timeline.duration}" data-track-index="3" src="assets/audio/narration.wav" preload="auto"></audio>
      <div class="caption-stage" data-layout-allow-occlusion aria-hidden="true">
${captions}
      </div>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
${captionTweens}
${transitionTweens}
      const captionChecks = [
${captionChecks}
      ];
      for (const check of captionChecks) {
        tl.time(Math.min(${timeline.duration}, check.end + 0.01), false);
        const element = document.querySelector("#caption-inner-" + check.id);
        const style = element ? getComputedStyle(element) : null;
        if (!style || (Number(style.opacity) > 0.01 && style.visibility !== "hidden")) {
          console.warn("[caption self-lint] " + check.id + " remains visible after cue end");
        }
      }
      tl.time(0, false);
      window.__timelines["rag-ep01"] = tl;
    </script>
  </body>
</html>
`;

fs.writeFileSync(path.join(projectDir, "index.html"), html);
console.log(JSON.stringify({
  composition: "rag-ep01",
  duration: timeline.duration,
  scenes: timeline.scenes.length,
  captions: timeline.cues.length,
  output: path.join(projectDir, "index.html"),
}, null, 2));

# RAG 深度科普 EP01 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 制作一条 14–16 分钟、1920×1080 的 RAG 深度科普样片，用 Cue 驱动的 Trace 视觉让旁白、字幕、节点高亮和证据移动严格对齐。

**Architecture:** 系列资料留在 `rag-deep-series/`，单集 HyperFrames 工程位于 `rag-deep-series/ep01/`。`script.md` 是面向观众的内容源，`assets/data/cues.json` 是语义与视觉状态源；构建脚本按 Cue 生成中文配音、字幕与唯一 `timeline.json`，再生成根合成和十个聚焦单一问题的子合成。所有动画确定性构建并从时间轴取值，不按字数估时。

**Tech Stack:** Node.js 24、HyperFrames 0.7.54、HTML/CSS/SVG、GSAP 3.14.2、Edge TTS 中文语音、FFmpeg/FFprobe 8、Node `node:test`、Python 时间轴守卫、HyperFrames check/inspect/render。

**Repository note:** `/Users/niu/project/AI/技术科普` 不是 Git 仓库。本计划不初始化新仓库，也不包含 commit 步骤；每个任务以测试、生成物和 QA 报告作为检查点。

---

## File map

### Series-level files

- `rag-deep-series/docs/superpowers/specs/2026-07-26-rag-ep01-design.md`：已确认的内容与视觉规格，只读基线。
- `rag-deep-series/docs/superpowers/plans/2026-07-26-rag-ep01-implementation.md`：本执行计划。
- `rag-deep-series/sources.md`：论文结论、可使用表述、禁止过度推断和核验日期。

### Episode project

- `rag-deep-series/ep01/package.json`：固定版本的构建、测试、检查和渲染命令。
- `rag-deep-series/ep01/meta.json`：标题、分辨率、帧率、案例免责声明和版本基线。
- `rag-deep-series/ep01/design.md`：Evidence Trace Lab 视觉身份。
- `rag-deep-series/ep01/.hyperframes/expanded-prompt.md`：逐段世界观、景深、动作与转场说明。
- `rag-deep-series/ep01/script.md`：十段公开旁白。
- `rag-deep-series/ep01/assets/data/cues.json`：65–85 条 Cue 的语义与视觉动作源。
- `rag-deep-series/ep01/assets/data/timeline.json`：由真实音频时长生成的唯一时间轴。
- `rag-deep-series/ep01/assets/audio/cues/`：逐 Cue 文本、MP3、WAV 和 SRT。
- `rag-deep-series/ep01/assets/audio/narration.wav`：全片拼接旁白。
- `rag-deep-series/ep01/scripts/lib/timeline.mjs`：Cue 校验、字幕折行和时间轴构建纯函数。
- `rag-deep-series/ep01/scripts/build-audio.mjs`：逐 Cue TTS、转码、拼接和时间轴输出。
- `rag-deep-series/ep01/scripts/build-composition.mjs`：从时间轴生成根合成。
- `rag-deep-series/ep01/scripts/qa-frames.mjs`：按场景中点和转场边界抽帧并生成联系表。
- `rag-deep-series/ep01/tests/timeline.test.mjs`：时间轴契约测试。
- `rag-deep-series/ep01/tests/composition.test.mjs`：合成结构静态测试。
- `rag-deep-series/ep01/compositions/scene-00-hook.html` 至 `scene-09-boundaries.html`：十个场景子合成。
- `rag-deep-series/ep01/compositions/shared.css`：版式、排版、证据身份和字幕安全区。
- `rag-deep-series/ep01/index.html`：生成的 HyperFrames 根合成。
- `rag-deep-series/ep01/output/rag-ep01.mp4`：最终成片。
- `rag-deep-series/ep01/qa/contact-sheet.jpg`：每段中点联系表。
- `rag-deep-series/ep01/qa/transition-sheet.jpg`：九个边界前、中、后联系表。
- `rag-deep-series/ep01/qa-report.md`：自动与人工 QA 证据。

### Scene responsibilities

| 文件 | 单一问题 | 主要视觉机制 |
| --- | --- | --- |
| `scene-00-hook.html` | 为什么会答出旧政策 | 答案与新旧制度证据冲突 |
| `scene-01-memory.html` | RAG 增加了什么 | 参数、上下文、外部知识三层记忆 |
| `scene-02-indexing.html` | 文档怎样可检索 | 解析、切块、Embedding、索引双轨地图 |
| `scene-03-embedding.html` | 语义相似怎样工作 | 简化语义空间与相关性边界 |
| `scene-04-retrieval.html` | Top-K 怎样产生 | 候选排序与 Metadata 过滤 |
| `scene-05-augmentation.html` | Augmented 发生在哪 | Prompt 容器与上下文预算 |
| `scene-06-generation.html` | 模型是在查库还是生成 | 证据到答案与引用回连 |
| `scene-07-trace.html` | 全链路有哪些检查点 | `TRACE-RAG-001` 回放 |
| `scene-08-failures.html` | RAG 为什么仍会错 | 四种故障注入和错误传播 |
| `scene-09-boundaries.html` | 什么时候选 RAG | RAG、长上下文、微调三路归位 |

---

### Task 1: Scaffold the episode and lock the runtime

**Files:**
- Create: `rag-deep-series/ep01/`
- Modify: `rag-deep-series/ep01/package.json`
- Create: `rag-deep-series/ep01/meta.json`

- [ ] **Step 1: Scaffold a blank 1920×1080 HyperFrames project**

Run from `rag-deep-series/`:

```bash
HYPERFRAMES_SKIP_SKILLS=1 npx --yes hyperframes@0.7.54 init ep01 \
  --example blank --resolution landscape --non-interactive
```

Expected: `ep01/index.html`, `ep01/package.json` and HyperFrames project metadata exist.

- [ ] **Step 2: Replace package scripts with the fixed production commands**

`ep01/package.json` must contain:

```json
{
  "name": "rag-deep-series-ep01",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test tests/*.test.mjs",
    "build:audio": "node scripts/build-audio.mjs",
    "build:composition": "node scripts/build-composition.mjs",
    "build": "npm run build:audio && npm run build:composition",
    "check": "npx --yes hyperframes@0.7.54 check --json",
    "inspect": "npx --yes hyperframes@0.7.54 inspect --json --samples 22",
    "preview": "npx --yes hyperframes@0.7.54 preview --port 3021",
    "render:draft": "npx --yes hyperframes@0.7.54 render --output output/rag-ep01-draft.mp4 --quality draft --fps 30",
    "render": "npx --yes hyperframes@0.7.54 render --output output/rag-ep01.mp4 --quality high --fps 30"
  }
}
```

- [ ] **Step 3: Add immutable episode metadata**

Create `ep01/meta.json`:

```json
{
  "id": "rag-deep-series-ep01",
  "title": "让模型先找证据，再回答：一条 RAG 请求的完整旅程",
  "createdAt": "2026-07-26T00:00:00+08:00",
  "width": 1920,
  "height": 1080,
  "fps": 30,
  "language": "zh-CN",
  "caseDisclaimer": "报销制度与金额均为虚构教学案例",
  "researchVerifiedAt": "2026-07-26"
}
```

- [ ] **Step 4: Verify the toolchain in the episode directory**

Run:

```bash
node --version
ffmpeg -version
ffprobe -version
npx --yes hyperframes@0.7.54 info
```

Expected: Node major version ≥22, FFmpeg/FFprobe available, HyperFrames detects `ep01/index.html`.

---

### Task 2: Establish the visual identity and expanded production prompt

**Files:**
- Create: `rag-deep-series/ep01/design.md`
- Create: `rag-deep-series/ep01/.hyperframes/expanded-prompt.md`

- [ ] **Step 1: Write `design.md` before any composition HTML**

Use this exact palette and visual contract:

```markdown
# Evidence Trace Lab

## Mood

Editorial evidence desk meets observability trace viewer: calm, precise, tactile, and analytical. The viewer follows one identifiable question and one identifiable evidence fragment through the system.

## Palette

- Canvas: `#FFFCF2`
- Primary ink: `#252422`
- Secondary ink: `#403D39`
- Muted structure: `#CCC5B9`
- Active evidence: `#EB5E28`

No additional hex colors may appear in compositions. Opacity variants of these colors are allowed.

## Typography

- Chinese narration labels and headings: `PingFang SC`, fallback `Microsoft YaHei`, sans-serif.
- Trace IDs, code, vectors and metadata: `SF Mono`, fallback `Menlo`, monospace.
- Headlines use 760–900 weight; body uses 350–450; code uses 500–650.
- Headline 64–104px; body 28–38px; labels 20–24px; captions 34–42px.

## Geometry

- Corners: 0–6px. Evidence chips may use 6px; primary panels stay square.
- Structural lines: 2–4px.
- No soft dashboard card grid. Use rails, document sheets, trace lanes and bounded evidence windows.

## Motion

- Primary motion: evidence moves along fixed rails; camera focus follows it.
- Entrances are confident and brief; holds are long enough to read.
- One shared ambient drift or paper-grain movement per scene.
- Primary transition: editorial push, 0.35s, `power2.inOut`.
- Accent transition at failure injection: shutter, 0.28s, `power3.inOut`.

## Avoid

- No permanent left navigation.
- No neon, purple-blue gradients, glass cards, dashboard UI, code rain or decorative particles.
- No future node highlights before its narration Cue.
- No duplicated chapter list or one large static diagram lasting through multiple unrelated assertions.
```

- [ ] **Step 2: Expand the approved spec into per-scene production direction**

Write `.hyperframes/expanded-prompt.md` with:

- style block quoting the exact five palette values and two font stacks;
- rhythm declaration `conflict-BREATHE-build-build-TRACE-breathe-FAILURE-resolve`;
- ten scene sections matching the scene responsibility table;
- for every scene: concept, mood, BG/MG/FG layers, 8–10 purposeful elements, choreography verbs for every moving element, Cue handoffs and transition out;
- recurring motifs `Q-001`, `DOC-2026-TRAVEL §3.2`, `DOC-2024-TRAVEL §3.2`, `TRACE-RAG-001`;
- negative prompt copied from `design.md` plus “no unverified benchmark numbers”.

- [ ] **Step 3: Pause for expanded-prompt review**

Report the file path, scene count and declared rhythm. Construction must not start until the user says to continue.

---

### Task 3: Write the source matrix and final narration

**Files:**
- Create: `rag-deep-series/sources.md`
- Create: `rag-deep-series/ep01/script.md`

- [ ] **Step 1: Create a claim-level source matrix**

For each factual claim, record `claim`, `source`, `allowed wording`, `avoid wording`, and `scene`. The matrix must include at least:

- original RAG parametric/non-parametric memory distinction;
- DPR dense retrieval role;
- modern RAG broader than joint-trained 2020 RAG;
- similarity is relevance scoring, not truth proof;
- RAG does not guarantee removal of hallucination;
- long-context versus RAG is a cost/quality trade-off, not a universal winner.

- [ ] **Step 2: Write ten narration sections**

Use headings `## 00｜` through `## 09｜`. Keep public narration free of production language such as “本集先讲”“对于初学者”“面试中”. Use the fictional policy identifiers exactly as defined in the spec.

- [ ] **Step 3: Check content length and banned phrases**

Run:

```bash
python3 - <<'PY'
from pathlib import Path
import re
s = Path('script.md').read_text()
body = re.sub(r'^#.*$', '', s, flags=re.M)
count = len(re.sub(r'\s+', '', body))
assert 3200 <= count <= 3800, count
assert len(re.findall(r'^## \d{2}｜', s, flags=re.M)) == 10
for phrase in ['本集先讲', '开场先把', '对于初学者', '面试中']:
    assert phrase not in s, phrase
print({'chars': count, 'sections': 10, 'banned_phrases': 0})
PY
```

Expected: 3,200–3,800 non-whitespace characters, 10 sections, zero banned phrases.

- [ ] **Step 4: Perform a spoken-language review**

Read every section aloud or use a quick TTS pass. Rewrite sentences with consecutive English tokens, ambiguous numbers, overly long clauses or unnatural punctuation. Write `Embedding` and `Top-K` in the final form the chosen voice pronounces clearly.

---

### Task 4: Define and test the Cue contract

**Files:**
- Create: `rag-deep-series/ep01/assets/data/cues.json`
- Create: `rag-deep-series/ep01/scripts/lib/timeline.mjs`
- Create: `rag-deep-series/ep01/tests/timeline.test.mjs`

- [ ] **Step 1: Write the failing Cue validation tests**

`tests/timeline.test.mjs` must test these exact failures: duplicate Cue ID, empty narration, missing `visual.action`, invalid scene index, caption longer than 36 display units without a deliberate line split, and overlap after timing construction.

```js
import test from "node:test";
import assert from "node:assert/strict";
import { validateCueSource, buildTimeline } from "../scripts/lib/timeline.mjs";

const valid = [
  {
    id: "s00-c00",
    scene: 0,
    narration: "模型回答，每晚最多报销六百元。",
    subtitle: ["模型回答，每晚最多报销六百元。"],
    visual: { focus: "answer", action: "reveal-old-answer", evidence: "DOC-2024-TRAVEL §3.2" }
  }
];

test("accepts a complete cue", () => assert.doesNotThrow(() => validateCueSource(valid)));
test("rejects duplicate ids", () => assert.throws(() => validateCueSource([...valid, ...valid]), /duplicate/i));
test("rejects a cue without a visual action", () => {
  const broken = structuredClone(valid);
  broken[0].visual.action = "";
  assert.throws(() => validateCueSource(broken), /visual action/i);
});
test("builds ordered non-overlapping timing", () => {
  const timeline = buildTimeline(valid, [{ id: "s00-c00", duration: 2.4 }], 0.18);
  assert.deepEqual(timeline.cues.map(({ start, end }) => [start, end]), [[0, 2.4]]);
});
```

- [ ] **Step 2: Run tests and verify the module is missing**

Run: `npm test`

Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `scripts/lib/timeline.mjs`.

- [ ] **Step 3: Implement the minimal deterministic timeline module**

Create `scripts/lib/timeline.mjs` with this complete implementation:

```js
const round = (value) => Number(value.toFixed(3));

export function displayUnits(text) {
  return [...text].reduce((sum, char) => {
    if (/\s/u.test(char)) return sum;
    if (/[，。！？；：、,.!?;:'"()（）【】\[\]-]/u.test(char)) return sum + 0.5;
    return sum + (/^[\x00-\x7F]$/u.test(char) ? 0.55 : 1);
  }, 0);
}

export function validateCueSource(cues) {
  if (!Array.isArray(cues) || cues.length === 0) throw new Error("cues must be a non-empty array");
  const ids = new Set();
  for (const cue of cues) {
    if (!/^s\d{2}-c\d{2}$/.test(cue.id ?? "")) throw new Error(`invalid cue id: ${cue.id}`);
    if (ids.has(cue.id)) throw new Error(`duplicate cue id: ${cue.id}`);
    ids.add(cue.id);
    if (!Number.isInteger(cue.scene) || cue.scene < 0 || cue.scene > 9) {
      throw new Error(`invalid scene for ${cue.id}`);
    }
    if (!cue.narration?.trim()) throw new Error(`empty narration for ${cue.id}`);
    if (!Array.isArray(cue.subtitle) || cue.subtitle.length < 1 || cue.subtitle.length > 2) {
      throw new Error(`subtitle must contain one or two lines for ${cue.id}`);
    }
    for (const line of cue.subtitle) {
      if (!line.trim() || line.length > 36 || displayUnits(line) > 36) {
        throw new Error(`caption line exceeds 36 units for ${cue.id}: ${line}`);
      }
    }
    if (!cue.visual?.focus?.trim()) throw new Error(`missing visual focus for ${cue.id}`);
    if (!cue.visual?.action?.trim()) throw new Error(`missing visual action for ${cue.id}`);
  }
}

export function validateTimeline(timeline) {
  if (timeline.cues[0]?.start !== 0) throw new Error("timeline must start at zero");
  for (let index = 0; index < timeline.cues.length; index += 1) {
    const cue = timeline.cues[index];
    if (!(cue.end > cue.start)) throw new Error(`invalid range for ${cue.id}`);
    if (index > 0 && cue.start < timeline.cues[index - 1].end) {
      throw new Error(`cue overlap at ${cue.id}`);
    }
    const scene = timeline.scenes.find((item) => item.index === cue.scene);
    if (!scene || cue.start < scene.start || cue.end > scene.end) {
      throw new Error(`cue crosses scene boundary: ${cue.id}`);
    }
  }
}

export function buildTimeline(cues, audioDurations, cueGap = 0.18, sceneGap = 0.42) {
  validateCueSource(cues);
  const durations = new Map(audioDurations.map((item) => [item.id, Number(item.duration)]));
  if (durations.size !== cues.length) throw new Error("audio manifest does not match cue count");
  let cursor = 0;
  const timedCues = cues.map((cue, index) => {
    const duration = durations.get(cue.id);
    if (!Number.isFinite(duration) || duration <= 0) throw new Error(`invalid audio duration for ${cue.id}`);
    if (index > 0) cursor += cues[index - 1].scene === cue.scene ? cueGap : sceneGap;
    const start = round(cursor);
    const end = round(cursor + duration);
    cursor = end;
    return { ...cue, start, end, duration: round(duration) };
  });
  const scenes = [...new Set(timedCues.map((cue) => cue.scene))].map((index) => {
    const members = timedCues.filter((cue) => cue.scene === index);
    return {
      index,
      start: members[0].start,
      end: members.at(-1).end,
      duration: round(members.at(-1).end - members[0].start)
    };
  });
  const captions = timedCues.map((cue) => ({
    id: cue.id,
    scene: cue.scene,
    start: cue.start,
    end: cue.end,
    text: cue.subtitle.join("\n"),
    lines: cue.subtitle
  }));
  const timeline = { duration: round(cursor), scenes, cues: timedCues, captions };
  validateTimeline(timeline);
  return timeline;
}
```

This module rounds all public times to three decimals, preserves Cue order and never uses wall-clock time or randomness.

- [ ] **Step 4: Run tests and verify they pass**

Run: `npm test`

Expected: all Cue contract tests PASS.

- [ ] **Step 5: Author the complete Cue source**

Create 65–85 entries across scenes 0–9. Every entry must have:

```json
{
  "id": "s03-c04",
  "scene": 3,
  "narration": "相似度只是在排序相关候选，不是在证明事实真假。",
  "subtitle": ["相似度只是在排序相关候选，", "不是在证明事实真假。"],
  "visual": {
    "focus": "semantic-space",
    "action": "separate-relevance-from-truth",
    "evidence": "DOC-2026-TRAVEL §3.2"
  }
}
```

No two consecutive Cue entries may reuse the same `visual.action` unless the second continues an explicitly named multi-step movement.

---

### Task 5: Build per-Cue Chinese narration and the real timeline

**Files:**
- Create: `rag-deep-series/ep01/scripts/build-audio.mjs`
- Modify: `rag-deep-series/ep01/tests/timeline.test.mjs`
- Generate: `rag-deep-series/ep01/assets/audio/cues/*`
- Generate: `rag-deep-series/ep01/assets/audio/narration.wav`
- Generate: `rag-deep-series/ep01/assets/data/timeline.json`

- [ ] **Step 1: Add a failing test for audio-manifest integration**

Test that every Cue ID appears exactly once in an audio manifest and that missing or non-positive durations are rejected.

- [ ] **Step 2: Implement `build-audio.mjs`**

Use:

- voice `zh-CN-YunjianNeural`;
- rate `-8%`;
- pitch `-12Hz`;
- inter-Cue silence `0.18s`;
- inter-scene silence `0.42s`.

For each Cue, write files such as `assets/audio/cues/s00-c00.txt`, generate MP3 and SRT with `edge-tts`, convert to 48kHz stereo WAV with FFmpeg, and obtain duration with FFprobe. Regenerate only when text or voice settings change. Concatenate Cue WAVs and explicit silence files into `narration.wav`, then call `buildTimeline` and write `timeline.json`.

- [ ] **Step 3: Generate the audio and timeline**

Run:

```bash
npm run build:audio
```

Expected: 65–85 Cue audio sets, one narration WAV and one timeline JSON.

- [ ] **Step 4: Run the strict timeline guard**

Run:

```bash
python3 /Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/check_timeline.py \
  assets/data/timeline.json --strict-short-line
```

Expected: zero overlaps, zero Cue crossings, zero isolated punctuation or short dangling final lines.

- [ ] **Step 5: Verify actual duration and Cue alignment**

Run a Node assertion that audio duration and `timeline.duration` differ by less than 0.05 seconds, scene count is 10, Cue count is within 65–85 and every Cue has one visual action.

---

### Task 6: Generate the composition shell and test its structure

**Files:**
- Create: `rag-deep-series/ep01/scripts/build-composition.mjs`
- Create: `rag-deep-series/ep01/tests/composition.test.mjs`
- Create: `rag-deep-series/ep01/compositions/shared.css`
- Generate: `rag-deep-series/ep01/index.html`

- [ ] **Step 1: Write failing composition structure tests**

Tests must assert:

- root has `data-composition-id="rag-ep01"`, `data-width="1920"`, `data-height="1080"`;
- ten non-overlapping scene hosts use `data-composition-src`;
- narration is a separate `<audio>` clip;
- one caption element exists per Cue;
- `window.__timelines["rag-ep01"]` is registered;
- no `Math.random`, `Date.now`, `repeat: -1`, `data-layer`, `data-end`, or `<br>` appears.

- [ ] **Step 2: Run tests and verify the generator is missing**

Run: `npm test`

Expected: composition test FAIL because `index.html` has not been generated to the required contract.

- [ ] **Step 3: Implement the root generator**

`build-composition.mjs` reads `timeline.json` and emits:

- ten scene hosts on one visual track;
- `narration.wav` on audio track 3;
- a persistent caption stage on track 4;
- GSAP caption entrances and exits using exact Cue start/end times;
- hard `tl.set(... visibility: "hidden")` at every Cue end;
- root timeline registration.

- [ ] **Step 4: Implement shared static style**

`shared.css` uses only the five `design.md` colors. Define the 146px bottom caption safety band, 84px top trace metadata rail, evidence chip identities, document sheets, fixed trace rails, camera frame, code typography and reduced-motion-safe static states.

- [ ] **Step 5: Run tests until all composition structure checks pass**

Run: `npm test`

Expected: all tests PASS.

---

### Task 7: Build all ten hero frames before animation

**Files:**
- Create: all ten `rag-deep-series/ep01/compositions/scene-*.html` files from the scene responsibility table.

- [ ] **Step 1: Invoke the `gsap` skill before writing animation code**

At this task, read the GSAP skill and HyperFrames transition catalog. Do not add timelines yet.

- [ ] **Step 2: Build scene 00–04 static hero frames**

Each file is a sub-composition `<template>` with one root `data-composition-id`, full-size `.scene-content`, scoped styles and no asynchronous logic. At the most information-dense timestamp, all labels, connectors and evidence chips must fit without overlap.

- [ ] **Step 3: Build scene 05–09 static hero frames**

Use the same fixed identities and rail coordinates for `Q-001`, both document IDs and `TRACE-RAG-001`. The full map coordinates must not change between scenes 02, 07 and 08.

- [ ] **Step 4: Generate the root and inspect selected hero timestamps**

Run:

```bash
npm run build:composition
RAG_MIDPOINTS=$(node -e 'const t=require("./assets/data/timeline.json"); console.log(t.scenes.map(s=>((s.start+s.end)/2).toFixed(3)).join(","))')
npx --yes hyperframes@0.7.54 inspect --json --at "$RAG_MIDPOINTS"
```

Expected: no text overflow, clipping, crossed labels or canvas escape at any midpoint.

---

### Task 8: Add Cue-driven motion and transitions

**Files:**
- Modify: all ten `rag-deep-series/ep01/compositions/scene-*.html`
- Modify: `rag-deep-series/ep01/scripts/build-composition.mjs`

- [ ] **Step 1: Map every Cue action to one deterministic tween or state change**

Inside each scene, load the scene’s Cue slice synchronously from inline data generated by `build-composition.mjs`. Use `tl.fromTo()` for entrances, `tl.to()` only for in-scene state changes, and no exit animation before a scene transition.

- [ ] **Step 2: Implement the stable-map camera language**

The complete map remains in fixed coordinates. Focus changes animate a wrapper camera using `x`, `y`, and `scale`; evidence movement animates a separate chip wrapper so camera and evidence never stack transform tweens on the same element.

- [ ] **Step 3: Implement primary and accent transitions**

Use editorial push for related scenes and shutter only when entering the four-failure sequence. Do not mix CSS and shader transitions. Outgoing content remains fully visible until transition capture.

- [ ] **Step 4: Add one finite ambient motion per scene**

Attach ambient motion to each registered timeline. Use finite repeat counts derived from scene duration; no standalone GSAP tween and no infinite repeat.

- [ ] **Step 5: Add caption self-lint**

After constructing caption tweens and before registering the root timeline, seek to every Cue end + 0.01s and warn if the caption is not opacity 0 or hidden, then seek back to zero.

---

### Task 9: Run fast build and animation QA

**Files:**
- Modify: files reported by checks only.
- Generate: `rag-deep-series/ep01/.hyperframes/anim-map/animation-map.json`

- [ ] **Step 1: Run unit tests and rebuild**

Run:

```bash
npm test
npm run build
```

Expected: tests pass; audio and composition regenerate without errors.

- [ ] **Step 2: Run HyperFrames checks**

Run:

```bash
npm run check
npm run inspect
```

Expected: zero errors and zero unreviewed warnings.

- [ ] **Step 3: Generate and review the animation map**

Run:

```bash
node /Users/niu/.agents/skills/hyperframes/scripts/animation-map.mjs . \
  --out .hyperframes/anim-map
```

Review every `offscreen`, `collision`, `invisible`, `paced-fast`, `paced-slow` and dead-zone flag. Fix unintended issues; document intentional narration holds.

- [ ] **Step 4: Re-run checks after every correction batch**

Expected: final check/inspect output is clean and animation-map flags are either removed or explicitly justified in `qa-report.md`.

---

### Task 10: Render a draft and perform sampled-frame review

**Files:**
- Generate: `rag-deep-series/ep01/output/rag-ep01-draft.mp4`
- Generate: `rag-deep-series/ep01/qa/contact-sheet.jpg`
- Generate: `rag-deep-series/ep01/qa/transition-sheet.jpg`
- Create: `rag-deep-series/ep01/scripts/qa-frames.mjs`

- [ ] **Step 1: Render the draft**

Run: `npm run render:draft`

Expected: a playable 1920×1080, 30fps draft with narration.

- [ ] **Step 2: Implement and run frame extraction**

`qa-frames.mjs` reads scene boundaries from `timeline.json`, extracts every scene midpoint plus boundary −0.3s, exact boundary and boundary +0.3s, then uses FFmpeg tile filters to create both contact sheets.

- [ ] **Step 3: Inspect every scene midpoint and boundary**

Check exact evidence identity, subtitle switch, line wrapping, first/last rail nodes, connectors, Prompt budget, code text, version metadata and all four failure injections at original resolution.

- [ ] **Step 4: Correct defects and rerender only after a batch**

If one template defect appears, scan all ten scenes for the same pattern before rerendering.

---

### Task 11: Render and verify the final master

**Files:**
- Generate: `rag-deep-series/ep01/output/rag-ep01.mp4`
- Create: `rag-deep-series/ep01/qa-report.md`

- [ ] **Step 1: Run the complete pre-render gate**

Run:

```bash
npm test
npm run build
npm run check
npm run inspect
```

Expected: all commands exit 0.

- [ ] **Step 2: Render the high-quality master**

Run: `npm run render`

- [ ] **Step 3: Verify encoding, black frames and silence**

Run:

```bash
/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/check_video.sh \
  output/rag-ep01.mp4
```

Expected: 1920×1080, H.264, 30fps, AAC audio, no unintended black frame or long silence.

- [ ] **Step 4: Regenerate final contact sheets from the master**

Run `node scripts/qa-frames.mjs output/rag-ep01.mp4` and visually inspect every output again.

- [ ] **Step 5: Write the evidence-based QA report**

Record title, actual duration, Cue count, caption limits, exact check commands and exit status, codec/fps/audio, black-frame and silence results, contact sheet paths, manual observations, remaining limitations and SHA-256.

---

### Task 12: Handoff the local-only sample episode

**Files:**
- Modify: `rag-deep-series/ep01/README.md`

- [ ] **Step 1: Write a concise project README**

Include build, preview, check, render and QA commands; explain `script.md → cues.json → timeline.json → compositions → MP4`; state that the policy example is fictional.

- [ ] **Step 2: Verify every handoff link resolves**

Verify the project directory, design, expanded prompt, sources, script, timeline, QA report, contact sheets and final MP4 all exist and are non-empty.

- [ ] **Step 3: Report publication state**

State `local-only`. Do not upload, schedule or publish without a new explicit instruction.

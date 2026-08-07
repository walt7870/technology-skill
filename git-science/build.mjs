import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const AUDIO = path.join(ROOT, "assets", "audio");
const DATA = path.join(ROOT, "assets", "data");
const OUTPUT = path.join(ROOT, "output");
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-8%";
const PITCH = "-12Hz";
const GAP = 0.22;

const chapters = ["整体入口", "存储模型", "历史与引用", "协作与治理"];
const meta = [
  { chapter: 0, kicker: "真实问题", title: "代码改坏后，怎样找回正确状态", type: "restore", points: ["定位引入问题的修改", "恢复时保留仍有价值的新工作"] },
  { chapter: 0, kicker: "版本控制", title: "每次提交都带着上下文", type: "versions", points: ["内容、作者、时间与说明", "版本之间存在明确演变关系"] },
  { chapter: 0, kicker: "分布式", title: "每个克隆都能拥有完整历史", type: "distributed", points: ["本地可查看历史、分支和提交", "远程负责交换，不是唯一工作中心"] },
  { chapter: 1, kicker: "快照模型", title: "Git 保存项目在某一刻的状态", type: "snapshot", points: ["提交引用完整项目快照", "未变化内容可继续复用"] },
  { chapter: 1, kicker: "仓库边界", title: "工作文件与 .git 数据分开保存", type: "repository", points: ["工作区用于编辑", ".git 保存对象、引用、索引和配置"] },
  { chapter: 1, kicker: "三棵树", title: "工作区、暂存区与 HEAD", type: "trees", points: ["add 选择下一次提交内容", "commit 根据暂存区生成快照"] },
  { chapter: 1, kicker: "对象数据库", title: "blob、tree 与 commit 组成对象图", type: "objects", points: ["blob 保存内容，tree 组织目录", "commit 连接快照和父提交"] },
  { chapter: 2, kicker: "提交历史", title: "父指针把一次次快照连接起来", type: "history", points: ["普通提交通常有一个父节点", "合并提交可以连接多条开发线"] },
  { chapter: 2, kicker: "引用模型", title: "分支是指向提交的可移动名称", type: "branch", points: ["创建分支只增加一个引用", "新提交推动当前分支向前"] },
  { chapter: 2, kicker: "远程协作", title: "仓库之间交换对象与引用", type: "remote", points: ["fetch 获取并更新远程跟踪状态", "push 发送本地新增对象和引用"] },
  { chapter: 3, kicker: "内容寻址", title: "内容变化会产生新的对象标识", type: "integrity", points: ["对象可被校验和复用", "完整性不等于作者身份可信"] },
  { chapter: 3, kicker: "操作闭环", title: "编辑、检查、暂存、提交、同步", type: "workflow", points: ["每条命令对应一次状态变化", "先确认证据，再改变历史"] },
  { chapter: 3, kicker: "能力边界", title: "Git 不是完整的软件交付平台", type: "boundaries", points: ["LFS、评审、CI 与权限各有职责", "流程质量仍由工程治理保证"] },
  { chapter: 3, kicker: "完整模型", title: "所有命令都在操作状态、对象和引用", type: "summary", points: ["工作区 → 暂存区 → 对象图", "HEAD、分支与远程提供可读入口"] },
];

fs.mkdirSync(AUDIO, { recursive: true });
fs.mkdirSync(DATA, { recursive: true });
fs.mkdirSync(OUTPUT, { recursive: true });

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`${command} failed with ${result.status}`);
}

function durationOf(file) {
  const result = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(`ffprobe failed: ${file}`);
  return Number(result.stdout.trim());
}

function parseClock(value) {
  const [hh, mm, rest] = value.replace(",", ".").split(":");
  return Number(hh) * 3600 + Number(mm) * 60 + Number(rest);
}

function parseSrt(file, offset) {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r", "").trim();
  if (!raw) return [];
  return raw.split(/\n\n+/).map((block) => {
    const lines = block.split("\n");
    const timingIndex = lines.findIndex((line) => line.includes(" --> "));
    if (timingIndex < 0) return null;
    const [start, end] = lines[timingIndex].split(" --> ").map(parseClock);
    return { start: offset + start, end: offset + end, text: lines.slice(timingIndex + 1).join(" ").replace(/<[^>]+>/g, "").trim() };
  }).filter(Boolean);
}

function splitCaptions(captions, maxChars = 24) {
  const result = [];
  for (const cue of captions) {
    const pieces = cue.text.split(/(?<=[，。；！？：])/).flatMap((piece) => {
      if (piece.length <= maxChars) return [piece];
      const chunks = [];
      for (let i = 0; i < piece.length; i += maxChars) chunks.push(piece.slice(i, i + maxChars));
      return chunks;
    }).map((piece) => piece.trim()).filter(Boolean);
    const weight = pieces.reduce((sum, piece) => sum + piece.length, 0);
    let cursor = cue.start;
    pieces.forEach((piece, index) => {
      const end = index === pieces.length - 1 ? cue.end : cursor + (cue.end - cue.start) * piece.length / weight;
      result.push({ start: Number(cursor.toFixed(3)), end: Number(end.toFixed(3)), text: piece });
      cursor = end;
    });
  }
  return result;
}

function parseScript() {
  const markdown = fs.readFileSync(path.join(ROOT, "script.md"), "utf8");
  return markdown.split(/^##\s+/m).slice(1).map((block, index) => {
    const [heading, ...body] = block.split("\n");
    return { index, heading: heading.replace(/^\d{2}｜/, "").trim(), text: body.join("\n").trim(), ...meta[index] };
  });
}

function prepareAudio(scenes) {
  const settings = JSON.stringify({ voice: VOICE, rate: RATE, pitch: PITCH }, null, 2) + "\n";
  const settingsFile = path.join(AUDIO, "voice-settings.json");
  const voiceChanged = !fs.existsSync(settingsFile) || fs.readFileSync(settingsFile, "utf8") !== settings;
  fs.writeFileSync(settingsFile, settings);
  const silence = path.join(AUDIO, "silence.wav");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(GAP), silence]);

  let cursor = 0;
  const timedScenes = [];
  const captions = [];
  const concat = [];
  scenes.forEach((scene, index) => {
    const id = String(index).padStart(2, "0");
    const textFile = path.join(AUDIO, `scene-${id}.txt`);
    const mp3 = path.join(AUDIO, `scene-${id}.mp3`);
    const wav = path.join(AUDIO, `scene-${id}.wav`);
    const srt = path.join(AUDIO, `scene-${id}.srt`);
    const nextText = scene.text + "\n";
    const textChanged = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== nextText;
    fs.writeFileSync(textFile, nextText);
    if (voiceChanged || textChanged || !fs.existsSync(mp3) || !fs.existsSync(srt)) {
      run("edge-tts", ["--file", textFile, "--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`, "--write-media", mp3, "--write-subtitles", srt]);
    }
    if (voiceChanged || textChanged || !fs.existsSync(wav)) {
      run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
    }
    const duration = durationOf(wav);
    timedScenes.push({ ...scene, start: cursor, end: cursor + duration, duration });
    captions.push(...splitCaptions(parseSrt(srt, cursor)));
    concat.push(`file '${wav.replaceAll("'", "'\\''")}'`);
    if (index < scenes.length - 1) concat.push(`file '${silence.replaceAll("'", "'\\''")}'`);
    cursor += duration + (index < scenes.length - 1 ? GAP : 0);
  });
  const concatFile = path.join(AUDIO, "concat.txt");
  const narration = path.join(AUDIO, "narration.wav");
  fs.writeFileSync(concatFile, concat.join("\n") + "\n");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", concatFile, "-c", "copy", narration]);
  return { scenes: timedScenes, captions, duration: durationOf(narration) };
}

const e = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const node = (label, cls = "") => `<div class="node ${cls}">${label}</div>`;
const commit = (id, cls = "") => `<div class="commit ${cls}"><i></i><span>${id}</span></div>`;

function diagram(type) {
  const diagrams = {
    restore: `<div class="restore-stack"><div class="file-sheet old">昨日可用</div><div class="file-sheet current">当前修改</div><div class="fault">错误出现</div><div class="return-arrow">回到正确状态，同时保留新工作</div></div>`,
    versions: `<div class="version-row">${node("V1<br><small>初始功能</small>", "accent")}${node("V2<br><small>增加校验</small>")}${node("V3<br><small>修复问题</small>")}</div><div class="context-strip"><b>每个版本</b><span>内容</span><span>作者</span><span>时间</span><span>说明</span></div>`,
    distributed: `<div class="compare"><div><h3>集中式</h3><div class="central">中央历史</div><div class="mini-row"><span>工作副本</span><span>工作副本</span></div></div><div><h3>Git 分布式</h3><div class="mini-row repos"><span>完整仓库 A</span><span>完整仓库 B</span></div><div class="remote-box">远程交换入口</div></div></div>`,
    snapshot: `<div class="snapshot-grid"><div class="files"><span class="changed">app.js · 已改变</span><span>config.yml · 未改变</span><span>README · 未改变</span></div><div class="big-arrow">→</div><div class="snapshot-card"><b>提交 C3</b><span>项目完整快照</span><small>未变化内容继续引用已有对象</small></div></div>`,
    repository: `<div class="repo-boundary"><div class="workspace"><b>工作区</b><span>可编辑文件</span><span>当前修改</span></div><div class="gitdir"><b>.git</b><span>objects</span><span>refs</span><span>index</span><span>config</span></div></div>`,
    trees: `<div class="three-trees">${node("工作区<br><small>正在编辑</small>", "work")}${node("暂存区<br><small>下一次提交</small>", "index")}${node("HEAD<br><small>当前提交</small>", "head")}</div><div class="commands"><span class="add">git add →</span><span class="commit-cmd">git commit →</span></div>`,
    objects: `<div class="object-map"><div class="object-col"><b>内容</b>${node("blob a17f", "blob")}${node("blob 92c1", "blob")}</div><div class="object-col"><b>目录</b>${node("tree 7bd2", "tree")}</div><div class="object-col"><b>历史</b>${node("commit c31e", "commit-node")}</div><svg viewBox="0 0 800 260" aria-hidden="true"><path d="M210 88 C300 88 300 118 385 118 M210 190 C300 190 300 142 385 142 M510 130 C590 130 610 130 680 130"/></svg></div>`,
    history: `<div class="history-graph"><div class="line main-line"></div>${commit("C1")}${commit("C2")}${commit("C3", "active")}${commit("C4")}</div><div class="merge-note">每个提交指向父提交；合并提交可以连接两条开发线</div>`,
    branch: `<div class="branch-graph"><div class="base-line"></div>${commit("A")}${commit("B")}${commit("C", "main-c")}${commit("D", "feature-d")}<div class="branch-label main-label">main</div><div class="branch-label feature-label">feature</div><div class="head-label">HEAD</div></div>`,
    remote: `<div class="remote-flow">${node("开发者 A<br><small>本地完整仓库</small>", "local-a")}<div class="transfer"><span>push →</span><span>← fetch</span></div>${node("origin<br><small>远程对象与引用</small>", "origin")}${node("开发者 B<br><small>本地完整仓库</small>", "local-b")}</div>`,
    integrity: `<div class="hash-flow"><div class="content-box">文件内容<br><small>order total = 120</small></div><div class="hash-arrow">计算标识 →</div><div class="hash-id">7f3a…91c2</div></div><div class="integrity-change"><span>内容改变</span><b>标识随之改变</b><span class="new-hash">b82d…407e</span></div>`,
    workflow: `<div class="workflow-row">${node("编辑", "active")}${node("status / diff")}${node("add")}${node("commit")}${node("fetch / push")}</div><div class="workflow-rule">先确认当前状态，再执行改变状态的命令</div>`,
    boundaries: `<div class="boundary-grid"><div><b>Git 核心</b><span>文本历史</span><span>分支与合并</span><span>对象完整性</span></div><div><b>工程平台补齐</b><span>代码评审</span><span>CI/CD</span><span>权限与备份</span></div><div><b>扩展工具</b><span>Git LFS</span><span>托管平台</span><span>签名与策略</span></div></div>`,
    summary: `<div class="summary-flow">${node("工作区")}${node("暂存区")}${node("对象图", "accent")}${node("分支 / HEAD")}${node("远程仓库")}</div><div class="summary-caption">查看 · 创建 · 移动 · 组合</div>`,
  };
  return diagrams[type];
}

function sceneHtml(scene) {
  const chapterList = chapters.map((chapter, index) => `<li class="${index === scene.chapter ? "active" : ""}"><span>0${index + 1}</span>${chapter}</li>`).join("");
  return `<section class="scene" id="scene-${scene.index}">
    <aside class="rail"><div class="brand"><i></i><div><b>GIT / 从原理到协作</b><small>第 01 集 · Git 是什么</small></div></div><ol>${chapterList}</ol><div class="count">${String(scene.index + 1).padStart(2, "0")}<span>/ ${meta.length}</span></div></aside>
    <main class="stage"><header><div class="kicker">${e(scene.kicker)}</div><h2>${e(scene.title)}</h2></header><div class="visual ${scene.type}" id="visual-${scene.index}">${diagram(scene.type)}</div><ul class="points"><li>${e(scene.points[0])}</li><li>${e(scene.points[1])}</li></ul></main>
  </section>`;
}

function buildHtml(timeline) {
  const scenes = timeline.scenes.map(sceneHtml).join("\n");
  const captions = timeline.captions.map((cue, index) => `<div class="caption" id="caption-${index}">${e(cue.text)}</div>`).join("\n");
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080"><title>Git 是什么：代码历史如何被保存与协作</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><style>
  @font-face{font-family:"Noto Sans CJK SC";src:local("Noto Sans CJK SC")}@font-face{font-family:"Microsoft YaHei";src:local("Microsoft YaHei")}
  .rail li span{color:#6c8d8f!important}.rail li.active span{color:#e7b64d!important}
  @font-face{font-family:PF;src:local("PingFang SC")}@font-face{font-family:Mono;src:local("SF Mono")}*{box-sizing:border-box}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#172126;font-family:PF,"Noto Sans CJK SC","Microsoft YaHei",sans-serif;color:#172126}#git-video{position:relative;width:1920px;height:1080px;overflow:hidden;background:#f2f0ea}.scene{position:absolute;inset:0;display:grid;grid-template-columns:330px 1fr;opacity:0}.rail{position:relative;padding:58px 38px;background:#172126;color:#f7f4ed;border-right:1px solid #365056}.brand{display:flex;gap:16px;align-items:center;margin-bottom:72px}.brand i{width:19px;height:19px;background:#e35d3f;transform:rotate(45deg);border-radius:2px}.brand b{font-size:24px;letter-spacing:0}.brand small{display:block;margin-top:7px;color:#8fb8b5;font-size:16px}.rail ol{list-style:none;margin:0;padding:0;display:grid;gap:18px}.rail li{display:flex;align-items:center;gap:18px;min-height:64px;padding:0 16px;border-left:4px solid transparent;color:#9ba9ab;font-size:24px}.rail li span{font:17px Mono,monospace;color:#66888a}.rail li.active{background:#23383b;border-left-color:#e7b64d;color:#fff}.rail li.active span{color:#e7b64d}.count{position:absolute;left:50px;bottom:64px;font:700 54px Mono,monospace;color:#e7b64d}.count span{font-size:19px;color:#93a3a5}.stage{position:relative;padding:58px 78px 214px;background-color:#f2f0ea;background-image:linear-gradient(#dcd9d1 1px,transparent 1px),linear-gradient(90deg,#dcd9d1 1px,transparent 1px);background-size:54px 54px;overflow:hidden}.stage header{height:176px}.kicker{color:#287e79;font-size:23px;font-weight:700}.stage h2{margin:15px 0 0;max-width:1280px;font-size:50px;line-height:1.18;letter-spacing:0}.visual{position:relative;height:510px;border:2px solid #9aaba7;background:rgba(248,247,242,.96);border-radius:7px;padding:42px 48px;overflow:hidden}.points{position:absolute;left:78px;right:78px;bottom:184px;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:18px;list-style:none}.points li{min-height:64px;padding:17px 20px 17px 48px;background:#1d3033;color:#f7f4ed;border-left:5px solid #e7b64d;font-size:22px;line-height:1.35}.points li:before{content:"";position:absolute;margin:10px 0 0 -25px;width:9px;height:9px;border-radius:50%;background:#e7b64d}.node{display:grid;place-items:center;min-width:190px;min-height:98px;padding:14px;border:2px solid #61827e;background:#eef3ef;border-radius:6px;text-align:center;font-size:27px;font-weight:700}.node small{font-size:17px;color:#60706f;font-weight:500}.node.accent{border-color:#e35d3f;background:#fff1ea}.caption-stage{position:absolute;z-index:30;left:430px;right:100px;bottom:78px;height:92px;display:grid;place-items:center}.caption{position:absolute;max-width:1320px;padding:16px 34px;background:rgba(23,33,38,.96);border:1px solid #52706e;border-radius:6px;color:#fff;text-align:center;font-size:32px;line-height:1.42;font-weight:560;opacity:0}.progress{position:absolute;z-index:40;left:330px;right:0;top:0;height:8px;background:#c7ccc8}.progress i{display:block;width:100%;height:100%;background:linear-gradient(90deg,#e35d3f,#e7b64d,#287e79);transform-origin:left}.restore-stack{position:relative;width:100%;height:100%}.file-sheet{position:absolute;width:360px;height:220px;padding:32px;border:2px solid #67837f;background:#fff;font-size:32px;font-weight:700}.file-sheet.old{left:120px;top:70px}.file-sheet.current{left:370px;top:125px;border-color:#b7463e}.fault{position:absolute;left:760px;top:100px;padding:22px 32px;background:#b7463e;color:#fff;font-size:27px}.return-arrow{position:absolute;left:645px;top:245px;width:500px;border-top:5px solid #287e79;padding-top:18px;color:#287e79;font-size:24px;font-weight:700}.version-row,.three-trees,.workflow-row,.summary-flow{height:270px;display:flex;align-items:center;justify-content:space-between;gap:22px}.version-row .node,.workflow-row .node,.summary-flow .node{position:relative;flex:1}.version-row .node:not(:last-child):after,.workflow-row .node:not(:last-child):after,.summary-flow .node:not(:last-child):after{content:"→";position:absolute;right:-33px;color:#e35d3f;font-size:30px}.context-strip{display:flex;align-items:center;gap:18px;padding:20px;background:#23383b;color:#fff}.context-strip b{margin-right:auto}.context-strip span{padding:8px 16px;border:1px solid #71908d}.compare{height:100%;display:grid;grid-template-columns:1fr 1fr;gap:36px}.compare>div{padding:20px 34px;border:2px solid #879b97}.compare h3{margin:0 0 32px;font-size:29px}.central,.remote-box{margin:0 auto 30px;width:280px;padding:24px;background:#4d72a8;color:#fff;text-align:center;font-size:24px}.mini-row{display:flex;justify-content:center;gap:24px}.mini-row span{padding:20px;border:2px solid #78908c}.repos span{background:#eaf2ed}.snapshot-grid{height:100%;display:grid;grid-template-columns:1fr 100px 1.2fr;align-items:center;gap:20px}.files{display:grid;gap:18px}.files span{padding:19px;border:2px solid #7e918e;background:#fff;font-size:22px}.files .changed{border-color:#e35d3f;background:#fff0ea}.big-arrow{text-align:center;font-size:56px;color:#e35d3f}.snapshot-card{padding:46px;background:#23383b;color:#fff;border-left:8px solid #e7b64d}.snapshot-card b{display:block;font-size:35px}.snapshot-card span,.snapshot-card small{display:block;margin-top:20px;font-size:23px}.snapshot-card small{color:#b7c8c4;font-size:18px}.repo-boundary{height:100%;display:grid;grid-template-columns:1fr 1.15fr;gap:40px}.workspace,.gitdir{padding:36px;border:3px solid #4d72a8;background:#edf2f8}.gitdir{border-color:#e35d3f;background:#fff0ea;display:grid;grid-template-columns:1fr 1fr;gap:16px}.workspace b,.gitdir b{display:block;grid-column:1/-1;font-size:36px}.workspace span,.gitdir span{display:block;margin-top:18px;padding:15px;border:1px solid #80918f;font-size:22px}.commands{position:absolute;left:230px;right:230px;bottom:72px;display:flex;justify-content:space-around;color:#e35d3f;font:700 24px Mono,monospace}.object-map{position:relative;height:100%;display:grid;grid-template-columns:1fr 1fr 1fr;gap:100px}.object-col{z-index:2;display:grid;align-content:center;gap:20px}.object-col>b{text-align:center;font-size:22px;color:#287e79}.object-col .node{min-height:76px;font:700 22px Mono,monospace}.object-map svg{position:absolute;inset:70px 80px;width:calc(100% - 160px);height:300px}.object-map path{fill:none;stroke:#e35d3f;stroke-width:5}.history-graph,.branch-graph{position:relative;height:330px;display:flex;align-items:center;justify-content:space-around}.history-graph .line,.branch-graph .base-line{position:absolute;left:130px;right:130px;top:164px;height:5px;background:#5c817b}.commit{z-index:2;display:grid;place-items:center;gap:15px}.commit i{width:54px;height:54px;border-radius:50%;background:#f2f0ea;border:8px solid #287e79}.commit span{padding:8px 14px;background:#172126;color:#fff;font:20px Mono,monospace}.commit.active i{border-color:#e35d3f}.merge-note,.workflow-rule,.summary-caption{margin:0 auto;padding:18px 30px;background:#23383b;color:#fff;text-align:center;font-size:22px}.branch-graph .commit{position:absolute;top:120px}.branch-graph .commit:nth-child(2){left:140px}.branch-graph .commit:nth-child(3){left:410px}.branch-graph .main-c{left:700px}.branch-graph .feature-d{left:700px;top:260px}.branch-graph:after{content:"";position:absolute;left:455px;top:188px;width:270px;height:105px;border-left:5px solid #e7b64d;border-bottom:5px solid #e7b64d;transform:skewX(-28deg)}.branch-label,.head-label{position:absolute;padding:9px 18px;color:#fff;font:700 20px Mono,monospace}.main-label{left:820px;top:72px;background:#e35d3f}.feature-label{left:820px;top:338px;background:#287e79}.head-label{left:705px;top:58px;background:#4d72a8}.remote-flow{height:100%;display:grid;grid-template-columns:1fr 160px 1fr 1fr;align-items:center;gap:24px}.transfer{display:grid;gap:24px;color:#e35d3f;font:700 21px Mono,monospace}.origin{background:#eaf0f8;border-color:#4d72a8}.hash-flow{height:250px;display:flex;align-items:center;justify-content:center;gap:45px}.content-box,.hash-id{padding:32px 42px;border:2px solid #6c8581;background:#fff;font-size:28px}.content-box small{font:18px Mono,monospace}.hash-arrow{font-size:24px;color:#287e79}.hash-id,.new-hash{font:700 25px Mono,monospace;color:#fff;background:#172126}.integrity-change{display:flex;align-items:center;justify-content:center;gap:28px;font-size:22px}.integrity-change b{color:#b7463e}.integrity-change span{padding:14px}.boundary-grid{height:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:26px}.boundary-grid>div{padding:28px;border:2px solid #78908c;background:#fff}.boundary-grid b{display:block;margin-bottom:22px;font-size:27px;color:#287e79}.boundary-grid span{display:block;margin-top:14px;padding:13px 16px;background:#e8ece8;font-size:21px}.summary-caption{width:520px;border-top:5px solid #e35d3f;font-size:26px}
  </style></head><body><div id="git-video" data-composition-id="git-video" data-width="1920" data-height="1080" data-start="0" data-duration="${timeline.duration.toFixed(3)}">${scenes}<div class="progress"><i></i></div><div class="caption-stage">${captions}</div><audio id="narration" data-start="0" data-duration="${timeline.duration.toFixed(3)}" data-track-index="3" src="assets/audio/narration.wav"></audio></div><script>
  const data=${JSON.stringify(timeline)};const tl=gsap.timeline({paused:true});gsap.set(".scene",{opacity:0});gsap.set(".caption",{opacity:0,y:6});gsap.set(".progress i",{scaleX:0});data.scenes.forEach((s,i)=>{const id="#scene-"+i;if(i===0){tl.set(id,{opacity:1},0);tl.set(id+" header",{opacity:1,y:0},0);tl.set("#visual-"+i,{opacity:1,y:0},0);tl.set(id+" .points",{opacity:1,y:0},0)}else{tl.fromTo(id,{opacity:0},{opacity:1,duration:.55,ease:"power2.out"},s.start);tl.fromTo(id+" header",{opacity:0,y:12},{opacity:1,y:0,duration:.55,ease:"power2.out"},s.start+.08);tl.fromTo("#visual-"+i,{opacity:0,y:10},{opacity:1,y:0,duration:.62,ease:"power2.out"},s.start+.16);tl.fromTo(id+" .points",{opacity:0,y:8},{opacity:1,y:0,duration:.5,ease:"power2.out"},s.start+.26)}if(i<data.scenes.length-1)tl.to(id,{opacity:0,duration:.55,ease:"power2.inOut"},data.scenes[i+1].start)});data.captions.forEach((c,i)=>{tl.set("#caption-"+i,{opacity:1,y:0},c.start);tl.set("#caption-"+i,{opacity:0,y:0},c.end)});tl.to(".progress i",{scaleX:1,duration:data.duration,ease:"none"},0);window.__timelines=window.__timelines||{};window.__timelines["git-video"]=tl;</script></body></html>`;
}

const scenes = parseScript();
if (scenes.length !== meta.length) throw new Error(`script scenes ${scenes.length} != metadata ${meta.length}`);
const timeline = prepareAudio(scenes);
fs.writeFileSync(path.join(DATA, "timeline.json"), JSON.stringify(timeline, null, 2) + "\n");
fs.writeFileSync(path.join(ROOT, "index.html"), buildHtml(timeline));
console.log(`Built ${timeline.scenes.length} scenes, ${timeline.captions.length} captions, ${timeline.duration.toFixed(2)}s`);

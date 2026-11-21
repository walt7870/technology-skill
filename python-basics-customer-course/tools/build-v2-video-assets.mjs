import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const EPISODE = process.argv[2] || "ep01";
const epDir = path.join(ROOT, "series-v2", EPISODE);
const dataFile = path.join(epDir, "video-data.mjs");
const voice = "zh-CN-YunyangNeural";
const rate = "-6%";
const pitch = "-2Hz";
const voiceProfile = `${voice}|${rate}|${pitch}|v1`;
const gap = 0.25;

const v2EpisodeFraming = {
  ep13: ["这一期我们讲五个技术点：数据体检为什么要先检查输入契约，表头、样本、空值和重复记录分别说明什么，以及怎样让体检结果可解释、可回查。", "总结一下：数据体检不是把所有问题都自动修掉，而是先确认输入是否符合约定，再分类报告表头、空值、重复和格式问题。每个问题都要指向原始行和处理建议，清洗才不会变成黑箱。体检报告的价值在于把下一步交给人：哪些行可修，哪些规则要确认，哪些输入应该直接退回。"],
  ep14: ["这一期我们讲五个技术点：分组统计怎样选择分组键，字典计数怎样累计，明细怎样汇聚成小表，排序怎样服务阅读，以及统计口径怎样避免误导。", "总结一下：汇总前先定义问题、分组键和计数单位；字典负责累计，排序负责呈现，原始明细负责追溯。只有输入可信、口径明确，排行数字才有业务意义。分组键一旦变化，分母和排序都会变化，所以报告中必须把统计周期、去重方式和未分类数据一并说明。看见一个第一名之前，先问它按什么规则被算成第一名。统计表是结论的入口，不是原始事实的替代品。"],
  ep15: ["这一期我们讲五个技术点：订单字段怎样组成校验规则，多条异常怎样同时保留，状态、金额和时间如何互相验证，异常原因怎样输出，以及怎样控制误报。", "总结一下：订单校验不是给记录贴一个模糊的异常标签，而是让每条规则留下具体原因。金额、状态和时间要分别验证，多个原因可以并存，原始订单要保留，边界样例要覆盖。"],
  ep16: ["这一期我们讲五个技术点：日报数字从哪里来，统计结果怎样组织成文本，标题和口径怎样写清，输出路径怎样稳定，以及读者如何回查明细。", "总结一下：日报不是把数字拼在一起，而是把日期、口径、关键指标、异常说明和来源路径组织成可阅读的结果。每个数字都能回到明细，文件命名和目录也能被重复运行。"],
  ep17: ["这一期我们讲五个技术点：解释器和依赖为什么绑定，venv 怎样隔离环境，pip 到底安装给谁，requirements 怎样描述依赖，以及如何诊断环境不一致。", "总结一下：虚拟环境隔离的是解释器、安装目录和依赖集合；pip 要跟实际解释器绑定，requirements 只描述需要什么，不能代替版本验证。交付时把环境事实和运行命令一起说明。诊断时不要只看终端里的 pip 成功提示，要同时打印 sys.executable，并用这个解释器执行 -m pip show 包名。两个命令指向同一环境，安装结果才真正属于正在运行的程序。环境问题优先核对路径，再核对版本，最后才考虑重新安装。先确认事实，再动依赖。"],
  ep18: ["这一期我们讲五个技术点：traceback 怎样表示调用路径，最后一行为什么是排错入口，异常类型和触发值怎样配合，以及如何从报错定位到源码行。", "总结一下：读 traceback 先看最后一行的异常类型和信息，再沿调用栈回到文件、行号和触发值。报错不是一句恐吓，而是一条失败路径；修复前要用最小样例验证原因。修复后还要保留原来的失败样例：它会成为回归测试，证明同一个输入不会在下次改动时重新走回这条失败路径。定位到代码行以后，先确认输入是否符合预期，再决定修改规则还是修正数据。让证据决定修复方向。"],
  ep19: ["这一期我们讲五个技术点：批处理为什么会被一行脏数据中断，try/except 怎样捕获异常，哪些错误可以记录跳过，哪些错误必须停止，以及如何保留错误上下文。", "总结一下：异常处理不是把所有错误都吞掉。可预期的单行坏数据要记录原值、行号和原因后继续；环境、配置和输出失败通常必须停止。继续运行的前提是证据完整。错误清单和成功结果要分开输出，处理总数、成功数与失败数也要能对上，批处理才不是表面上跑完。"],
  ep20: ["这一期我们讲五个技术点：日志和 print 有什么区别，日志级别怎样划分，时间、数量和文件名为何重要，异常上下文怎样保留，以及无人值守任务怎样复盘。", "总结一下：print 适合临时观察，日志负责长期记录执行轨迹。开始结束、输入输出数量、警告和异常上下文要有稳定格式；日志不是装饰，而是无人值守任务的事实证据。日志字段保持稳定，后续才能按时间、任务编号或文件名搜索，把一次用户反馈还原成一段连续执行过程。"],
  ep21: ["这一期我们讲五个技术点：一次 API 请求经过哪些层，超时和状态码分别说明什么，JSON 结构怎样验证，认证信息怎样处理，以及业务字段为什么还要再次检查。", "总结一下：HTTP 200 只代表传输层得到成功响应，不代表结构和业务数据可用。请求、状态码、JSON 解析、结构检查和字段校验要分层记录，超时和认证信息也要有明确边界。排错时按这条链逐层缩小范围，就不会把字段缺失误判成网络故障，也不会因为一次超时就假设服务一定不可用。"],
  ep22: ["这一期我们讲五个技术点：批量文件怎样扫描，输入输出目录为什么必须隔离，筛选规则怎样避免误处理，命名怎样保证不覆盖，以及重复运行怎样保持可核对。", "总结一下：批量文件工具要先划清输入输出边界，再筛选、处理、命名和对账。每个输出能回到来源，重复运行不把旧结果当新输入，才算真正可靠。对可重跑任务来说，处理前后都要统计文件数量；数量不相符时先停下来核对过滤条件和命名规则，而不是直接覆盖结果。输出文件名也是一次可追溯的处理记录。"],
  ep23: ["这一期我们讲五个技术点：硬编码路径为什么限制复用，命令行参数怎样传入，argparse 怎样形成工具契约，默认值和必填项怎样设计，以及输入校验怎样提前阻止错误。", "总结一下：参数把变化从源码移到命令行，但工具契约必须同时说明参数、默认值、类型和校验规则。--help 负责让人知道怎么用，输入验证负责让错误尽早暴露。参数错误要在读取文件或写出结果之前失败，调用者才能立刻知道是命令写错，而不是等任务跑到一半才发现输入不成立。"],
  ep24: ["这一期我们讲五个技术点：一个 Python 工具的最小交付包包含什么，README 怎样说明输入输出，样例怎样验证，版本和依赖怎样记录，以及验收怎样证明别人可以独立运行。", "总结一下：可交付的 Python 工具不只有一个脚本，还要有入口、说明、样例、输出目录、依赖和错误处理边界。验收要由不熟悉作者的人按文档完成一次运行，并能核对结果和失败入口。"],
};

function applyEpisodeFraming(episode) {
  const framing = v2EpisodeFraming[episode.id];
  if (!framing) return;
  episode.scenes[0].narration.unshift(framing[0]);
  episode.scenes.at(-1).narration.push(framing[1]);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd || ROOT,
    env: process.env,
    stdio: options.capture ? "pipe" : "inherit",
    encoding: options.capture ? "utf8" : undefined,
  });
  if (result.status !== 0) {
    throw new Error(`${command} failed (${result.status})${result.stderr ? `\n${result.stderr}` : ""}`);
  }
  return result.stdout || "";
}

function ensureDir(directory) {
  fs.mkdirSync(directory, { recursive: true });
}

function write(file, content) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, content, "utf8");
}

function durationOf(file) {
  return Number(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { capture: true }).trim());
}

function parseClock(value) {
  const [hours, minutes, seconds] = value.replace(",", ".").split(":");
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

function readCaptions(file, offset, sceneIndex) {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r", "").trim();
  if (!raw) return [];
  return raw.split(/\n\n+/).flatMap((block, cueIndex) => {
    const lines = block.split("\n");
    const timingIndex = lines.findIndex((line) => line.includes(" --> "));
    if (timingIndex < 0) return [];
    const [start, end] = lines[timingIndex].split(" --> ").map(parseClock);
    const text = lines.slice(timingIndex + 1).join(" ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (!text) return [];
    const parts = [];
    for (let cursor = 0; cursor < text.length; cursor += 30) parts.push(text.slice(cursor, cursor + 30));
    const total = parts.reduce((sum, part) => sum + part.length, 0) || 1;
    let cursor = start;
    return parts.map((part, partIndex) => {
      const partEnd = partIndex === parts.length - 1 ? end : cursor + (end - start) * part.length / total;
      const caption = {
        id: `s${String(sceneIndex + 1).padStart(2, "0")}_c${String(cueIndex + 1).padStart(2, "0")}_${partIndex + 1}`,
        sceneIndex,
        start: Number((offset + cursor).toFixed(3)),
        end: Number((offset + partEnd).toFixed(3)),
        text: part,
      };
      cursor = partEnd;
      return caption;
    });
  }).flat();
}

function escapeHtml(value) {
  return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function safeClass(value) {
  return String(value ?? "").replace(/[^a-zA-Z0-9_-]/g, "");
}

function renderTerminal(lines = [], label = "TERMINAL") {
  return `<div class="terminal-window"><div class="terminal-bar"><span class="terminal-dots"><i></i><i></i><i></i></span><span>${escapeHtml(label)}</span></div><div class="terminal-body">${lines.map((line, index) => `<div class="terminal-line ${safeClass(line.kind)} reveal-item"><span class="line-no">${String(index + 1).padStart(2, "0")}</span><span>${escapeHtml(line.text)}</span></div>`).join("")}</div></div>`;
}

function renderTree(entries = []) {
  return `<div class="file-tree"><div class="tree-label">PROJECT TREE</div>${entries.map((entry) => `<div class="tree-row ${safeClass(entry.state)} reveal-item" style="--depth:${Number(entry.depth) || 0}"><span class="tree-branch"></span><span class="tree-icon">${entry.state === "data" ? "▦" : entry.state === "script" ? "◇" : "▾"}</span><span>${escapeHtml(entry.name)}</span>${entry.state === "cwd" ? '<b>cwd</b>' : ""}</div>`).join("")}</div>`;
}

function renderCode(lines = []) {
  return `<pre class="code">${lines.map((line, index) => `<span class="code-line reveal-item"><b>${String(index + 1).padStart(2, "0")}</b>${escapeHtml(line || " ")}</span>`).join("\n")}</pre>`;
}

function renderTechBrief(episode, scene) {
  const labels = episode.subtitle.split(/[、，,]/).map((label) => label.trim()).filter(Boolean).slice(0, 3);
  return `<section class="tech-brief" aria-label="本集技术导览"><div class="tech-brief-head"><span class="tech-signal"><i></i><i></i><i></i> SIGNAL ONLINE</span><span class="tech-code">${escapeHtml(episode.no)} / PYTHON FOUNDATIONS</span></div><div class="tech-brief-body"><div class="tech-route" data-layout-ignore><span></span><i></i><span></span><i></i><span></span></div><div class="tech-labels">${labels.map((label, index) => `<b class="reveal-item"><em>0${index + 1}</em>${escapeHtml(label)}</b>`).join("")}</div><p>${escapeHtml(scene.chapter)} · 本集从这里展开</p></div></section>`;
}

function renderVisual(scene) {
  if (scene.visual === "terminal-failure" || scene.visual === "terminal-success") {
    return `<div class="terminal-stack">${renderTerminal(scene.terminal, scene.visual === "terminal-failure" ? "RUN FAILURE" : "RUN CHECK")}${scene.badges ? `<div class="status-badges">${scene.badges.map((badge, index) => `<div class="status-badge ${index ? "bad" : "good"} reveal-item"><span>${index ? "×" : "✓"}</span>${escapeHtml(badge)}</div>`).join("")}</div>` : ""}</div>`;
  }
  if (scene.visual === "command-map") {
    return `<div class="command-layout"><div class="command-map">${(scene.command || []).map((item, index) => `<div class="command-card reveal-item"><span class="step-no">0${index + 1}</span><code>${escapeHtml(item.token)}</code><p>${escapeHtml(item.label)}</p></div>${index === 0 ? '<div class="command-arrow reveal-item">→</div>' : ""}`).join("")}</div>${renderTerminal(scene.terminal, "RESOLUTION")}</div>`;
  }
  if (scene.visual === "directory-trace") {
    return `<div class="directory-layout"><div>${renderTerminal(scene.terminal, "CURRENT LOCATION")}<div class="action-list">${(scene.actions || []).map((action) => `<code class="reveal-item">${escapeHtml(action)}</code>`).join("")}</div></div>${renderTree(scene.tree)}</div>`;
  }
  if (scene.visual === "location-compare") {
    return `<div class="location-layout"><div class="location-columns">${(scene.columns || []).map((column, index) => `<article class="location-card ${index ? "script-dir" : "cwd-dir"} reveal-item"><span>${index ? "SCRIPT DIR" : "CWD"}</span><h2>${escapeHtml(column.title)}</h2><code>${escapeHtml(column.value)}</code><p>${escapeHtml(column.note)}</p></article>`).join("")}</div>${renderTerminal(scene.terminal, "RELATIVE PATH")}</div>`;
  }
  if (scene.visual === "code-path") {
    return `<div class="code-path-layout">${renderCode(scene.code)}<div class="path-flow">${(scene.flow || []).map((item, index) => `<div class="path-node reveal-item"><span>0${index + 1}</span><code>${escapeHtml(item)}</code></div>${index < scene.flow.length - 1 ? '<i class="path-arrow reveal-item">→</i>' : ""}`).join("")}</div><div class="boundary-note reveal-item">固定随包资源 ✓　用户输入路径 → 应由参数明确提供</div></div>`;
  }
  if (scene.visual === "error-layers") {
    return `<div class="error-table"><div class="error-head"><span>终端最后一条提示</span><span>失败位置</span><span>先检查什么</span></div>${(scene.rows || []).map((row, index) => `<div class="error-row reveal-item"><b>0${index + 1}</b><code>${escapeHtml(row.error)}</code><span>${escapeHtml(row.layer)}</span><p>${escapeHtml(row.action)}</p></div>`).join("")}</div>`;
  }
  if (scene.visual === "run-checklist") {
    return `<div class="checklist-layout"><div class="run-checklist">${(scene.steps || []).map((step, index) => `<div class="run-step reveal-item"><b>${String(index + 1).padStart(2, "0")}</b><code>${escapeHtml(step.command)}</code><span>${escapeHtml(step.label)}</span><i>✓</i></div>`).join("")}</div><div class="delivery-tree reveal-item"><span>customer_tool/</span><span>├── hello_customer.py</span><span>├── customers.csv</span><span>└── outputs/</span><b>可重复运行</b></div></div>`;
  }
  if (scene.headers && scene.rows) {
    return `<div class="data-table"><div class="data-table-row data-table-head" style="--cols:${scene.headers.length}">${scene.headers.map((header) => `<b>${escapeHtml(header)}</b>`).join("")}</div>${scene.rows.map((row, index) => `<div class="data-table-row reveal-item" style="--cols:${scene.headers.length}"><span class="row-index">${String(index + 1).padStart(2, "0")}</span>${row.map((cell) => `<span>${escapeHtml(cell)}</span>`).join("")}</div>`).join("")}</div>`;
  }
  if (scene.flow && scene.flow.length) {
    return `<div class="generic-flow">${scene.flow.map((item, index) => `<div class="flow-node reveal-item"><b>${String(index + 1).padStart(2, "0")}</b><span>${escapeHtml(typeof item === "string" ? item : item.title)}</span>${typeof item === "object" && item.note ? `<small>${escapeHtml(item.note)}</small>` : ""}</div>${index < scene.flow.length - 1 ? '<i class="flow-arrow reveal-item">→</i>' : ""}`).join("")}</div>`;
  }
  if (scene.columns && scene.columns.length) {
    return `<div class="generic-columns" style="--cols:${scene.columns.length}">${scene.columns.map((column, index) => `<article class="generic-column reveal-item"><b>${String(index + 1).padStart(2, "0")}</b><h2>${escapeHtml(column.title)}</h2><code>${escapeHtml(column.value || "")}</code><p>${escapeHtml(column.note || "")}</p></article>`).join("")}</div>`;
  }
  if (scene.cards && scene.cards.length) {
    return `<div class="generic-cards">${scene.cards.map((card, index) => `<article class="generic-card reveal-item"><b>${String(index + 1).padStart(2, "0")}</b><h2>${escapeHtml(card.title || card)}</h2>${card.value ? `<code>${escapeHtml(card.value)}</code>` : ""}${card.note ? `<p>${escapeHtml(card.note)}</p>` : ""}</article>`).join("")}</div>`;
  }
  if (scene.items && scene.counters) {
    return `<div class="queue-layout"><div class="queue-items">${scene.items.map((item, index) => { const value = typeof item === "object" ? item.label : item; const status = typeof item === "object" ? item.status : "处理中"; return `<div class="queue-item reveal-item"><b>${String(index + 1).padStart(2, "0")}</b><span>${escapeHtml(value)}</span><i>${escapeHtml(status)}</i></div>`; }).join("")}</div><div class="queue-counters">${scene.counters.map((counter) => `<div class="counter-card reveal-item"><strong>${escapeHtml(counter.value)}</strong><span>${escapeHtml(counter.label)}</span></div>`).join("")}</div></div>`;
  }
  if (scene.points && scene.points.length) {
    return `<div class="generic-timeline">${scene.points.map((point, index) => `<div class="timeline-point reveal-item"><b>${escapeHtml(point.label || String(index + 1).padStart(2, "0"))}</b><span>${escapeHtml(point.title || point)}</span>${point.note ? `<small>${escapeHtml(point.note)}</small>` : ""}</div>`).join("")}</div>`;
  }
  if (scene.tree && scene.tree.length) return renderTree(scene.tree);
  if (scene.code) return renderCode(scene.code);
  return `<div class="nodes">${(scene.nodes || []).map((node, index) => `<div class="node ${index === 0 ? "focus" : ""} reveal-item">${escapeHtml(node)}</div>`).join("")}</div>`;
}

function buildScriptMarkdown(episode) {
  const sections = episode.scenes.map((scene) => `### ${scene.chapter}｜${scene.title}\n\n${scene.narration.join("\n\n")}`).join("\n\n");
  return `# ${episode.no}｜${episode.title}\n\n## 视频定位\n\n- 副标题：${episode.subtitle}\n- 口播与画面来源：\`video-data.mjs\`。\n- 发布状态：\`local-only\`。\n\n## 口播\n\n${sections}\n`;
}

function buildExpandedPrompt(episode) {
  const beats = episode.scenes.map((scene, index) => `## 场景 ${String(index + 1).padStart(2, "0")}｜${scene.title}\n\n- 概念：围绕“${scene.chapter}”只回答当前问题；主体使用 ${scene.visual} 画面语言。\n- 画面：从旁白中的真实值、代码、错误、表格或流程提取信息，不显示下一场内容。\n- 编排：标题先建立问题，主体结构按语义依次进入；本场至少保留一个静态阅读段。\n- 过渡：整屏方向推入，上一场保持完整到本场覆盖完成。\n- 旁白焦点：${scene.narration[0]}`).join("\n\n");
  return `# ${episode.no} HyperFrames 制作展开\n\n## 视觉身份\n\n- 1920×1080、30fps、中文技术教程。\n- 背景 \`#f5f1e9\`，浅面板 \`#fffdf8\`，薄荷层次 \`#dce9e3\`。\n- 正文 \`#172b2d\`，主强调 \`#18736e\`，章节 \`#925a29\`，错误 \`#d75b43\`，路径/进度 \`#d99743\`。\n- 字体继承 V2：PingFang SC / Noto Sans CJK SC / Microsoft YaHei；代码使用 SF Mono。\n- 全屏内容画面，底部保留字幕安全带；无左侧目录。\n\n## 节奏\n\n\`具体问题-拆解证据-机制推进-边界反例-结果收束\`。各场叙事和画面顺序由本集数据决定，不复用固定目录模板。\n\n${beats}\n\n## 负面约束\n\n- 不出现“本集产物”“核心判断”“验收动作”等制作语言。\n- 不用与旁白无关的装饰、未来章节或通用四卡占位。\n- 不估算字幕时间，不做无真实字词时间戳的卡拉 OK 高亮。\n`;
}

function buildHtml(episode, timeline) {
  const compositionId = `python-basics-v2-${episode.id}`;
  const scenes = episode.scenes.map((scene, index) => {
    const visual = renderVisual(scene);
    const captions = timeline.captions.filter((caption) => caption.sceneIndex === index).map((caption) => `<div class="caption" id="caption-${caption.id}">${escapeHtml(caption.text)}</div>`).join("");
    const techBrief = index === 0 ? renderTechBrief(episode, scene) : "";
    return `<section class="scene ${index === 0 ? "intro-scene" : ""}" id="scene-${index}"><div class="ambient ambient-a" data-layout-ignore></div><div class="ambient ambient-b" data-layout-ignore></div><div class="grid-lines" data-layout-ignore></div><div class="chapter">${escapeHtml(scene.chapter)}</div><main><p class="episode">${escapeHtml(episode.no)} · Python 基础</p>${techBrief}<h1>${escapeHtml(scene.title)}</h1><div class="visual ${safeClass(scene.visual)}">${visual}</div></main>${captions}</section>`;
  }).join("");
  const cssOverride = `.tree-row b{background:#1d3034!important;color:#eef8f3!important;border-color:#d99743!important}
.code-line b{color:#839895!important}.path-arrow,.command-arrow{color:#c2873c!important}
.data-table{width:100%;display:flex;flex-direction:column;justify-content:center;gap:10px}.data-table-row{display:grid;grid-template-columns:58px repeat(var(--cols),minmax(0,1fr));gap:12px;align-items:center;padding:15px 18px;border:2px solid #90aaa2;border-radius:9px;background:#f8fbf8;color:#294342;font-size:23px}.data-table-head{grid-template-columns:repeat(var(--cols),minmax(0,1fr));padding-left:88px;border:0;background:transparent;color:#5b726f;font-size:19px}.data-table-row .row-index{color:#925a29;font:800 18px/1 "SF Mono",monospace}.data-table-row span:not(.row-index){overflow-wrap:anywhere}.generic-flow{width:100%;display:flex;align-items:center;justify-content:center;gap:16px}.flow-node{flex:1;min-height:160px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;border:3px solid #668982;border-radius:12px;background:#f8fbf8;text-align:center}.flow-node b,.generic-card>b,.generic-column>b{color:#925a29;font:800 18px/1 "SF Mono",monospace}.flow-node span{color:#172b2d;font-size:31px;font-weight:850}.flow-node small{color:#4b6462;font-size:21px}.flow-arrow{color:#c2873c;font-size:44px;font-style:normal;font-weight:900}.generic-columns{width:100%;display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:22px}.generic-column{position:relative;display:flex;flex-direction:column;justify-content:center;gap:15px;padding:30px;border:3px solid #668982;border-radius:12px;background:#f8fbf8}.generic-column:nth-child(even){border-color:#d99743;background:#fff8e9}.generic-column h2,.generic-card h2{margin:0;color:#172b2d;font-size:32px}.generic-column code,.generic-card code{color:#18736e;font:800 25px/1.35 "SF Mono",monospace;overflow-wrap:anywhere}.generic-column p,.generic-card p{margin:0;color:#4b6462;font-size:23px;line-height:1.35}.generic-cards{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.generic-card{position:relative;display:flex;flex-direction:column;justify-content:center;gap:10px;min-height:130px;padding:24px 28px;border:2px solid #90aaa2;border-radius:11px;background:#f8fbf8}.generic-card:nth-child(3n+1){border-color:#d75b43;background:#fff1e9}.queue-layout{width:100%;display:grid;grid-template-columns:1.3fr .7fr;gap:24px}.queue-items{display:flex;flex-direction:column;justify-content:center;gap:10px}.queue-item{display:grid;grid-template-columns:52px 1fr 96px;gap:14px;align-items:center;padding:14px 18px;border:2px solid #90aaa2;border-radius:9px;background:#f8fbf8}.queue-item b{color:#925a29;font:800 17px/1 "SF Mono",monospace}.queue-item span{font-size:25px;font-weight:750}.queue-item i{padding:5px 10px;border-radius:999px;background:#e3f0eb;color:#18736e;text-align:center;font-size:19px;font-style:normal;font-weight:800}.queue-counters{display:flex;flex-direction:column;justify-content:center;gap:20px}.counter-card{display:flex;align-items:baseline;justify-content:space-between;padding:26px;border:3px solid #18736e;border-radius:12px;background:#ebf5f1}.counter-card strong{color:#18736e;font:900 58px/1 "SF Mono",monospace}.counter-card span{font-size:24px;font-weight:800}.generic-timeline{position:relative;width:100%;display:flex;align-items:center;justify-content:space-between;gap:18px}.generic-timeline:before{content:"";position:absolute;left:7%;right:7%;top:50%;height:4px;background:#d99743}.timeline-point{position:relative;z-index:1;flex:1;min-height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;border:3px solid #668982;border-radius:50%;background:#f8fbf8;text-align:center}.timeline-point b{color:#925a29;font:800 18px/1 "SF Mono",monospace}.timeline-point span{font-size:27px;font-weight:850}.timeline-point small{color:#4b6462;font-size:19px}.intro-scene .episode{color:#087f87}.intro-scene h1{margin:14px 0 22px;font-size:58px}.tech-brief{position:relative;z-index:2;margin-top:18px;padding:14px 20px 16px;border:2px solid #0f9aa4;border-radius:10px;background:#0d2228;color:#dff8f8;overflow:hidden}.tech-brief:before,.tech-brief:after{content:"";position:absolute;pointer-events:none}.tech-brief:before{top:0;right:0;width:190px;height:100%;border-left:2px solid #1ec8c6;border-bottom:2px solid #1ec8c6;opacity:.52}.tech-brief:after{left:0;right:0;bottom:0;height:5px;background:#e6b553}.tech-brief-head{display:flex;justify-content:space-between;align-items:center;color:#7cd5d0;font:700 17px/1 "SF Mono",monospace;letter-spacing:.08em}.tech-signal{display:flex;align-items:center;gap:6px}.tech-signal i{width:7px;height:7px;border-radius:50%;background:#38e0c7;box-shadow:0 0 12px #38e0c7}.tech-signal i:nth-child(2){opacity:.7}.tech-signal i:nth-child(3){opacity:.4}.tech-code{color:#e6b553}.tech-brief-body{display:grid;grid-template-columns:300px 1fr auto;align-items:center;gap:22px;margin-top:13px}.tech-route{display:flex;align-items:center;gap:10px}.tech-route span{display:block;width:35px;height:35px;border:2px solid #38e0c7;border-radius:50%;background:#102f35;box-shadow:0 0 18px rgba(56,224,199,.38)}.tech-route i{display:block;flex:1;height:2px;background:#38e0c7}.tech-labels{display:flex;gap:10px;flex-wrap:wrap}.tech-labels b{display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid rgba(124,213,208,.72);border-radius:6px;color:#efffff;font-size:19px}.tech-labels em{color:#e6b553;font:700 14px/1 "SF Mono",monospace;font-style:normal}.tech-brief-body p{margin:0;color:#8bd8d6;font-size:18px;font-weight:700;white-space:nowrap}`;
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080"><title>${escapeHtml(episode.title)}</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><script src="./assets/data/episode-data.js"></script>
<style>${cssOverride}.visual>.file-tree{width:min(960px,100%);height:100%;display:flex;flex-direction:column;justify-content:center;padding:22px 36px}.visual>.file-tree .tree-label{margin-bottom:12px}.visual>.file-tree .tree-row{gap:10px;margin:6px 0;padding:8px 14px 8px calc(16px + var(--depth) * 36px);font-size:24px;line-height:1.2}.visual>.file-tree .tree-row b{font-size:16px}.visual>.file-tree .tree-branch{left:calc(11px + var(--depth) * 36px);top:-11px;width:16px}.visual>.file-tree .tree-icon{width:22px}
@font-face{font-family:"PingFang SC";src:local("PingFang SC")}@font-face{font-family:"Noto Sans CJK SC";src:local("Noto Sans CJK SC")}@font-face{font-family:"Microsoft YaHei";src:local("Microsoft YaHei")}@font-face{font-family:"SF Mono";src:local("SF Mono")}*{box-sizing:border-box}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#f5f1e9;color:#172b2d;font-family:"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif}.root{position:relative;width:1920px;height:1080px;overflow:hidden;background:#f5f1e9}.scene{position:absolute;inset:0;opacity:0;width:100%;height:100%;padding:68px 96px 176px;overflow:hidden;background:radial-gradient(circle at 84% 12%,rgba(220,233,227,.92),rgba(220,233,227,0) 36%),linear-gradient(135deg,#f5f1e9 0%,#fffdf8 62%,#edf3ee 100%)}.scene main{position:relative;z-index:3;width:100%;height:100%;display:flex;flex-direction:column}.episode{margin:0;color:#18736e;font-size:23px;font-weight:750;letter-spacing:.03em}.chapter{position:absolute;z-index:4;right:96px;top:68px;padding:8px 16px;border:2px solid rgba(146,90,41,.45);border-radius:999px;background:rgba(255,253,248,.82);color:#925a29;font-size:22px;font-weight:700}.scene h1{margin:18px 0 34px;max-width:1580px;font-size:68px;line-height:1.1;letter-spacing:-.035em;font-weight:850}.ambient{position:absolute;z-index:0;border-radius:50%;pointer-events:none}.ambient-a{width:420px;height:420px;right:-90px;top:-120px;border:3px solid rgba(24,115,110,.18)}.ambient-b{width:220px;height:220px;left:-70px;bottom:82px;border:28px solid rgba(217,151,67,.12)}.grid-lines{position:absolute;z-index:0;inset:0;opacity:.16;background-image:linear-gradient(rgba(23,43,45,.22) 1px,rgba(23,43,45,0) 1px),linear-gradient(90deg,rgba(23,43,45,.18) 1px,rgba(23,43,45,0) 1px);background-size:96px 96px}.visual{position:relative;z-index:2;flex:1;display:flex;align-items:stretch;justify-content:center;min-height:0;padding:34px;border:2px solid #90aaa2;border-radius:14px;background:rgba(255,253,248,.88);box-shadow:0 18px 50px rgba(43,65,60,.14)}.nodes{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.node{min-height:120px;display:grid;place-items:center;padding:22px;border:2px solid #668982;border-radius:10px;background:#f8fbf8;color:#1c3738;text-align:center;font-size:34px;font-weight:800;line-height:1.25}.node.focus{border-color:#d75b43;background:#fff1e9}.terminal-stack,.command-layout,.location-layout,.code-path-layout{width:100%;display:flex;flex-direction:column;gap:22px;min-height:0}.terminal-window{width:100%;flex:1;min-height:0;overflow:hidden;border:3px solid #172b2d;border-radius:12px;background:#1d3034;color:#eef8f3;box-shadow:0 18px 38px rgba(23,43,45,.18)}.terminal-bar{height:48px;display:flex;align-items:center;justify-content:space-between;padding:0 22px;border-bottom:2px solid #385054;color:#b8cbc5;font:700 18px/1 "SF Mono",ui-monospace,monospace;letter-spacing:.1em}.terminal-dots{display:flex;gap:9px}.terminal-dots i{display:block;width:12px;height:12px;border-radius:50%;background:#d75b43}.terminal-dots i:nth-child(2){background:#d99743}.terminal-dots i:nth-child(3){background:#6aa397}.terminal-body{display:flex;flex-direction:column;justify-content:center;gap:12px;height:calc(100% - 48px);padding:26px 30px}.terminal-line{display:grid;grid-template-columns:44px 1fr;gap:14px;align-items:start;color:#d9e7e2;font:26px/1.42 "SF Mono",ui-monospace,monospace;white-space:normal;overflow-wrap:anywhere}.terminal-line .line-no{color:#839895;font-size:18px;padding-top:5px}.terminal-line.prompt{color:#eef8f3}.terminal-line.error{color:#ff9b84;font-weight:700}.terminal-line.success{color:#8dd2b5}.terminal-line.meta{color:#dcb77b}.status-badges{display:grid;grid-template-columns:1fr 1fr;gap:18px}.status-badge{display:flex;align-items:center;gap:16px;padding:16px 24px;border:2px solid #79a69a;border-radius:10px;background:#e8f3ec;color:#155e56;font-size:27px;font-weight:800}.status-badge span{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#18736e;color:#fff}.status-badge.bad{border-color:#df806d;background:#fff0e9;color:#9d3f2f}.status-badge.bad span{background:#d75b43}.command-map{display:grid;grid-template-columns:1fr 80px 1.6fr;gap:18px;align-items:center}.command-card{position:relative;padding:52px 28px 22px;border:3px solid #668982;border-radius:12px;background:#f8fbf8}.command-card code{display:block;color:#172b2d;font:800 42px/1.2 "SF Mono",ui-monospace,monospace}.command-card p{margin:12px 0 0;color:#18736e;font-size:24px;font-weight:750}.step-no{position:absolute;left:28px;top:16px;color:#925a29;font:800 20px/1 "SF Mono",monospace}.command-arrow{color:#d99743;text-align:center;font-size:64px;font-weight:900}.command-layout .terminal-window{max-height:255px}.directory-layout{width:100%;display:grid;grid-template-columns:1.18fr .82fr;gap:24px;min-height:0}.directory-layout>div:first-child{display:flex;flex-direction:column;gap:18px;min-height:0}.directory-layout .terminal-window{min-height:280px}.file-tree{position:relative;padding:34px;border:3px solid #668982;border-radius:12px;background:#f8fbf8;overflow:hidden}.tree-label{margin-bottom:24px;color:#925a29;font:800 19px/1 "SF Mono",monospace;letter-spacing:.08em}.tree-row{position:relative;display:flex;align-items:center;gap:12px;margin:15px 0;padding:13px 16px 13px calc(18px + var(--depth) * 42px);border-radius:8px;color:#1c3738;font:700 27px/1.25 "SF Mono",monospace}.tree-row.cwd{background:#fff0e5}.tree-row.script{color:#18736e}.tree-row.data{color:#925a29}.tree-row b{margin-left:auto;padding:4px 10px;border-radius:999px;background:#d75b43;color:#172b2d;font-size:18px}.tree-branch{position:absolute;left:calc(12px + var(--depth) * 42px);top:-18px;bottom:50%;width:18px;border-left:2px solid #90aaa2;border-bottom:2px solid #90aaa2}.tree-icon{width:24px;color:#d75b43}.action-list{display:grid;gap:10px}.action-list code{padding:12px 18px;border-left:6px solid #d99743;background:#f2eadb;color:#172b2d;font:700 21px/1.35 "SF Mono",monospace}.location-layout{justify-content:center}.location-columns{display:grid;grid-template-columns:1fr 1fr;gap:24px}.location-card{position:relative;padding:24px 28px;border:3px solid #d99743;border-radius:12px;background:#fff8e9}.location-card.script-dir{border-color:#18736e;background:#ebf5f1}.location-card>span{color:#925a29;font:800 18px/1 "SF Mono",monospace;letter-spacing:.08em}.location-card h2{margin:12px 0;font-size:30px}.location-card code{display:block;color:#172b2d;font:700 22px/1.4 "SF Mono",monospace;overflow-wrap:anywhere}.location-card p{margin:14px 0 0;color:#4b6462;font-size:23px}.location-layout .terminal-window{max-height:190px}.code-path-layout{justify-content:center}.code{width:100%;margin:0;padding:26px 34px;border-radius:10px;background:#1d3034;color:#eef8f3;font:25px/1.45 "SF Mono",ui-monospace,monospace;white-space:pre-wrap}.code-line{display:block}.code-line b{display:inline-block;width:46px;color:#68817e;font-size:17px;font-weight:600}.path-flow{display:grid;grid-template-columns:1fr 44px 1fr 44px 1fr 44px 1fr;align-items:center;gap:8px}.path-node{padding:18px;border:2px solid #668982;border-radius:10px;background:#f8fbf8;text-align:center}.path-node span{display:block;color:#925a29;font:800 17px/1 "SF Mono",monospace}.path-node code{display:block;margin-top:8px;color:#172b2d;font:800 23px/1.25 "SF Mono",monospace}.path-arrow{color:#d99743;text-align:center;font-size:38px;font-style:normal;font-weight:900}.boundary-note{padding:13px 20px;border:2px solid #d99743;border-radius:8px;background:#fff7e8;color:#6d4a22;text-align:center;font-size:22px;font-weight:700}.error-table{width:100%;display:flex;flex-direction:column;justify-content:center}.error-head,.error-row{display:grid;grid-template-columns:90px 1.35fr .75fr 1fr;gap:18px;align-items:center}.error-head{padding:0 20px 12px 112px;color:#5b726f;font-size:20px;font-weight:700}.error-row{margin:8px 0;padding:18px 20px;border:2px solid #90aaa2;border-radius:10px;background:#f8fbf8}.error-row>b{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#d75b43;color:#fff;font:800 22px/1 "SF Mono",monospace}.error-row code{color:#9d3f2f;font:800 25px/1.25 "SF Mono",monospace}.error-row span{color:#18736e;font-size:25px;font-weight:800}.error-row p{margin:0;color:#334b4a;font-size:23px}.checklist-layout{width:100%;display:grid;grid-template-columns:1.35fr .65fr;gap:26px;align-items:stretch}.run-checklist{display:flex;flex-direction:column;justify-content:center;gap:12px}.run-step{display:grid;grid-template-columns:60px 1.25fr 1fr 42px;gap:16px;align-items:center;padding:18px 20px;border:2px solid #90aaa2;border-radius:10px;background:#f8fbf8}.run-step>b{color:#925a29;font:800 20px/1 "SF Mono",monospace}.run-step code{color:#172b2d;font:750 22px/1.3 "SF Mono",monospace}.run-step span{color:#46605e;font-size:23px;font-weight:700}.run-step i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#18736e;color:#fff;font-style:normal;font-weight:900}.delivery-tree{display:flex;flex-direction:column;justify-content:center;gap:15px;padding:30px;border:3px solid #18736e;border-radius:12px;background:#1d3034;color:#eef8f3;font:700 24px/1.25 "SF Mono",monospace}.delivery-tree b{margin-top:18px;padding:12px;border-radius:8px;background:#18736e;text-align:center;font-family:"PingFang SC",sans-serif;font-size:25px}.caption{position:absolute;z-index:20;left:96px;right:96px;bottom:58px;min-height:78px;display:grid;place-items:center;padding:14px 36px;border-radius:8px;background:rgba(24,48,51,.95);color:#fff;font-size:32px;font-weight:550;line-height:1.3;text-align:center;opacity:0;visibility:hidden}.progress{position:absolute;z-index:30;left:0;right:0;bottom:0;height:10px;background:rgba(24,48,51,.16)}.progress i{display:block;width:100%;height:100%;transform:scaleX(0);transform-origin:left;background:#d99743}
</style></head><body><div class="root" data-composition-id="${compositionId}" data-start="0" data-duration="${timeline.duration}" data-width="1920" data-height="1080"><audio id="narration" src="./assets/audio/narration.mp3" data-start="0" data-duration="${timeline.duration}" data-track-index="3"></audio>${scenes}<div class="progress"><i></i></div></div>
<script>
const episode=window.PY_BASICS_EPISODE;
const timeline=window.PY_BASICS_TIMELINE;
const tl=gsap.timeline({paused:true});
gsap.set('.scene',{opacity:0});
gsap.set('.caption',{opacity:0,visibility:'hidden'});
episode.scenes.forEach((scene,index)=>{
  const info=timeline.scenes[index];
  const selector='#scene-'+index;
  tl.set(selector,{opacity:1,x:0,zIndex:index+1},info.start);
  if(index>0) tl.set('#scene-'+(index-1),{opacity:0},info.start);
  tl.fromTo(selector+' .episode',{opacity:0,x:-28},{opacity:1,x:0,duration:.3,ease:'expo.out'},info.start+.02);
  tl.fromTo(selector+' .chapter',{opacity:0,x:26},{opacity:1,x:0,duration:.28,ease:'power2.out'},info.start+.04);
  tl.fromTo(selector+' h1',{opacity:0,y:26},{opacity:1,y:0,duration:.36,ease:'power4.out'},info.start+.06);
  tl.fromTo(selector+' .visual',{opacity:0,y:24,scale:.99},{opacity:1,y:0,scale:1,duration:.4,ease:'power3.out'},info.start+.1);
  document.querySelectorAll(selector+' .reveal-item').forEach((item,itemIndex)=>{
    const fromX=itemIndex%3===0?-22:itemIndex%3===1?22:0;
    const fromY=itemIndex%3===2?18:0;
    const eases=['power2.out','expo.out','sine.out'];
    tl.fromTo(item,{opacity:0,x:fromX,y:fromY},{opacity:1,x:0,y:0,duration:.34+(itemIndex%3)*.06,ease:eases[itemIndex%3]},info.start+.16+Math.min(itemIndex*.055,.35));
  });
  tl.fromTo(selector+' .ambient-a',{scale:.96,rotation:-3},{scale:1.04,rotation:3,duration:Math.max(2,info.duration),ease:'sine.inOut'},info.start);
  tl.fromTo(selector+' .ambient-b',{x:-10,y:8},{x:12,y:-8,duration:Math.max(2,info.duration),ease:'none'},info.start);
  timeline.captions.filter(c=>c.sceneIndex===index).forEach(c=>{
    const captionSelector='#caption-'+c.id;
    tl.set(captionSelector,{opacity:1,y:0,visibility:'visible'},c.start);
    tl.set(captionSelector,{opacity:0,visibility:'hidden'},c.end);
  });
});
tl.fromTo('.progress i',{scaleX:0},{scaleX:1,duration:timeline.duration,ease:'none'},0);
window.__timelines=window.__timelines||{};
window.__timelines['${compositionId}']=tl;
if(!window.__hyperframes){
  gsap.set('#scene-0',{opacity:1,x:0});
  gsap.set('#scene-0 .episode,#scene-0 .chapter,#scene-0 h1,#scene-0 .visual,#scene-0 .reveal-item',{opacity:1,x:0,y:0,scale:1});
}
</script></body></html>`;
}

const { default: episode } = await import(`${pathToFileURL(dataFile).href}?t=${Date.now()}`);
applyEpisodeFraming(episode);
const audioDir = path.join(epDir, "assets", "audio");
const dataDir = path.join(epDir, "assets", "data");
const outputDir = path.join(epDir, "output");
ensureDir(audioDir); ensureDir(dataDir); ensureDir(outputDir);
const voiceProfileFile = path.join(audioDir, ".voice-profile");
const voiceChanged = !fs.existsSync(voiceProfileFile) || fs.readFileSync(voiceProfileFile, "utf8") !== voiceProfile;
if (!fs.existsSync(path.join(epDir, "script.md"))) write(path.join(epDir, "script.md"), buildScriptMarkdown(episode));
if (!fs.existsSync(path.join(epDir, ".hyperframes", "expanded-prompt.md"))) write(path.join(epDir, ".hyperframes", "expanded-prompt.md"), buildExpandedPrompt(episode));
const silence = path.join(audioDir, "silence.wav");
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(gap), silence]);
const timeline = { duration: 0, scenes: [], captions: [], voice: { name: voice, rate, pitch } };
const concat = [];
for (const [index, scene] of episode.scenes.entries()) {
  const safeId = scene.id || `scene-${String(index + 1).padStart(2, "0")}`;
  const textFile = path.join(audioDir, `${safeId}.txt`);
  const mp3 = path.join(audioDir, `${safeId}.mp3`);
  const wav = path.join(audioDir, `${safeId}.wav`);
  const srt = path.join(audioDir, `${safeId}.srt`);
  const text = `${scene.narration.join("\n")}\n`;
  const changed = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== text;
  write(textFile, text);
  if (voiceChanged || changed || !fs.existsSync(mp3) || !fs.existsSync(srt)) run("edge-tts", ["--file", textFile, "--voice", voice, `--rate=${rate}`, `--pitch=${pitch}`, "--write-media", mp3, "--write-subtitles", srt]);
  if (voiceChanged || changed || !fs.existsSync(wav)) run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
  const start = timeline.duration;
  const audioDuration = durationOf(wav);
  const sceneDuration = audioDuration + (index < episode.scenes.length - 1 ? gap : 0);
  timeline.scenes.push({ id: safeId, sceneIndex: index, start: Number(start.toFixed(3)), end: Number((start + sceneDuration).toFixed(3)), duration: Number(sceneDuration.toFixed(3)), audioDuration: Number(audioDuration.toFixed(3)) });
  timeline.captions.push(...readCaptions(srt, start, index).map((caption) => ({ ...caption, end: Number(Math.min(caption.end, start + audioDuration).toFixed(3)) })));
  concat.push(`file '${wav.replaceAll("'", "'\\''")}'`);
  if (index < episode.scenes.length - 1) concat.push(`file '${silence}'`);
  timeline.duration += sceneDuration;
}
write(path.join(audioDir, "concat.txt"), `${concat.join("\n")}\n`);
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", path.join(audioDir, "concat.txt"), "-c", "copy", path.join(audioDir, "narration.wav")]);
run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", path.join(audioDir, "narration.wav"), "-c:a", "libmp3lame", "-b:a", "128k", path.join(audioDir, "narration.mp3")]);
write(voiceProfileFile, voiceProfile);
timeline.duration = Number(durationOf(path.join(audioDir, "narration.wav")).toFixed(3));
write(path.join(dataDir, "episode-data.js"), `window.PY_BASICS_EPISODE=${JSON.stringify(episode)};window.PY_BASICS_TIMELINE=${JSON.stringify(timeline)};\n`);
write(path.join(dataDir, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`);
write(path.join(epDir, "index.html"), buildHtml(episode, timeline));
write(path.join(epDir, "hyperframes.json"), `${JSON.stringify({ name: `python-basics-v2-${EPISODE}`, version: "1.0.0", composition: "index.html", width: 1920, height: 1080, fps: 30 }, null, 2)}\n`);
console.log(`Built ${episode.no} V2: ${timeline.duration.toFixed(1)}s, captions=${timeline.captions.length}, voice=${voice}`);

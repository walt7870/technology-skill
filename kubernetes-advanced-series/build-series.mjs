import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { episodes } from "./series-data-full.mjs";

const ROOT = process.cwd();
const SERIES = path.join(ROOT, "series");
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-14%";
const PITCH = "-12Hz";
const GAP = 0.70;
const requested = new Set(process.argv.slice(2));

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: "inherit", ...options });
  if (result.status !== 0) throw new Error(`${command} failed with ${result.status}`);
}

function sleep(ms) { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); }

function durationOf(file) {
  const result = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(`ffprobe failed for ${file}`);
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
    const i = lines.findIndex((line) => line.includes(" --> "));
    if (i < 0) return null;
    const [start, end] = lines[i].split(" --> ").map(parseClock);
    return { start: +(offset + start).toFixed(3), end: +(offset + end).toFixed(3), text: lines.slice(i + 1).join(" ").replace(/<[^>]+>/g, "").trim() };
  }).filter((cue) => cue?.text);
}

function captionLines(value, limit = 34) {
  const chars = [...String(value).trim()];
  const lines = [];
  while (chars.length > limit) {
    let cut = -1;
    for (let i = limit - 1; i >= Math.floor(limit * .55); i -= 1) {
      if (/[，。！？；：、,;: ]/.test(chars[i])) { cut = i + 1; break; }
    }
    if (cut < 0) cut = limit;
    lines.push(chars.splice(0, cut).join("").trim());
    while (chars[0] === " ") chars.shift();
  }
  if (chars.length) lines.push(chars.join("").trim());
  return lines;
}

function edgeTts(textFile, mp3, srt) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const result = spawnSync("edge-tts", ["--file", textFile, "--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`, "--write-media", mp3, "--write-subtitles", srt], { stdio: "inherit" });
    if (result.status === 0 && fs.existsSync(mp3) && fs.existsSync(srt)) return;
    if (attempt < 3) sleep(4000 * attempt);
  }
  throw new Error(`edge-tts failed: ${textFile}`);
}

function h(value) { return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"); }
function lines(value) { return h(value).replaceAll("\n", "<br>"); }
function list(items, cls = "") { return `<div class="v-list ${cls}">${items.map((x, i) => `<div class="v-row"><span>${String(i + 1).padStart(2, "0")}</span><b>${lines(x)}</b></div>`).join("")}</div>`; }

function renderVisual(v) {
  if (v.type === "flow") return `<div class="flow">${v.nodes.map((x, i) => `<div class="flow-node ${v.highlights?.includes(i) ? "hot" : ""}"><small>${String(i + 1).padStart(2, "0")}</small><b>${lines(x)}</b></div>${i < v.nodes.length - 1 ? '<i class="arrow"></i>' : ""}`).join("")}</div>`;
  if (v.type === "counter") return `<div class="counters">${[v.desired, v.actual, v.recovered].map((x, i) => `<div class="counter c${i}"><strong>${x}</strong><span>${h(v.labels[i])}</span><div>${Array.from({ length: 3 }, (_, j) => `<i class="pod ${j < x ? "on" : ""}"></i>`).join("")}</div></div>`).join('<i class="arrow"></i>')}</div>`;
  if (v.type === "object") return `<div class="object-pair"><div><h3>SPEC · 意图</h3>${v.left.map((x) => `<p>${h(x)}</p>`).join("")}</div><i class="bi-arrow">⇄</i><div><h3>STATUS · 观察</h3>${v.right.map((x) => `<p>${h(x)}</p>`).join("")}</div></div>`;
  if (v.type === "cascade") return `<div class="cascade">${v.levels.map((x, i) => `<div style="width:${94 - i * 10}%"><small>L${i + 1}</small><b>${lines(x)}</b></div>`).join("")}</div>`;
  if (v.type === "hub") return `<div class="hub"><div class="hub-center">${h(v.center)}</div>${v.satellites.map((x, i) => `<div class="sat s${i}">${lines(x)}</div>`).join("")}<p>${h(v.blocked)}</p></div>`;
  if (v.type === "compare") return `<div class="compare"><div class="bad"><h3>${h(v.left.title)}</h3>${v.left.rows.map((x) => `<p>${h(x)}</p>`).join("")}</div><div class="good"><h3>${h(v.right.title)}</h3>${v.right.rows.map((x) => `<p>${h(x)}</p>`).join("")}</div></div>`;
  if (v.type === "convergence") return `<div class="chart"><div class="chart-title">期望状态与实际状态的偏差</div><svg viewBox="0 0 900 330"><path class="axis" d="M70 25 V275 H855"/><path class="curve" d="M70 55 C180 80 190 145 300 125 S430 200 535 195 S680 260 845 270"/>${v.points.map((p, i) => `<circle cx="${70 + i * 155}" cy="${55 + (8 - p[1]) * 27}" r="8"/>`).join("")}</svg><div class="chart-notes">${v.annotations.map((x) => `<span>${h(x)}</span>`).join("")}</div></div>`;
  if (v.type === "terminal") return `<div class="terminal"><header><i></i><i></i><i></i><b>KIND · OBSERVATION</b></header>${v.commands.map((x) => `<p><span>$</span> ${h(x)}</p>`).join("")}</div>`;
  if (v.type === "ladder") return `<div class="ladder">${v.steps.map((x, i) => `<div><small>${String(i + 1).padStart(2, "0")}</small><b>${lines(x)}</b></div>`).join('<i class="down">↓</i>')}</div>`;
  if (v.type === "stack") return `<div class="stack">${v.layers.map((x, i) => `<div class="${i === v.accentIndex ? "hot" : ""}"><small>${String(i + 1).padStart(2, "0")}</small><b>${h(x)}</b></div>`).join("")}</div>`;
  if (v.type === "mapping") return `<div class="mapping">${list(v.left)}<div class="scheme">${h(v.center)}</div>${list(v.right)}</div>`;
  if (v.type === "fanIn") return `<div class="fanin"><div>${v.sources.map((x) => `<p>${h(x)}</p>`).join("")}</div><i>▶</i><strong>${h(v.target)}</strong><small>${h(v.note)}</small></div>`;
  if (v.type === "queue") return `<div class="queue"><div>${v.items.map((x) => `<span>${h(x)}</span>`).join("")}</div><i class="arrow"></i><div>${v.merged.map((x) => `<span class="merged">${h(x)}</span>`).join("")}</div><i class="arrow"></i>${list(v.outcomes, "outcomes")}</div>`;
  if (v.type === "cycle") return `<div class="cycle">${v.steps.map((x, i) => `<div class="cy c${i}"><span>${String(i + 1).padStart(2, "0")}</span><b>${h(x)}</b></div>`).join("")}<div class="cycle-core">RECONCILE<br>LEVEL-BASED</div></div>`;
  if (v.type === "split") return `<div class="compare split"><div><h3>${h(v.left.title)}</h3>${v.left.rows.map((x) => `<p>${h(x)}</p>`).join("")}</div><div><h3>${h(v.right.title)}</h3>${v.right.rows.map((x) => `<p>${h(x)}</p>`).join("")}</div></div>`;
  if (v.type === "operatorFlow") return `<div class="operator-flow"><div class="leader"><span>${h(v.leader[0])}</span><span>${h(v.leader[1])}</span></div><div class="flow">${v.nodes.map((x, i) => `<div class="flow-node hot"><small>${String(i + 1).padStart(2, "0")}</small><b>${h(x)}</b></div>${i < v.nodes.length - 1 ? '<i class="arrow"></i>' : ""}`).join("")}</div></div>`;
  return list(Object.values(v).filter(Array.isArray).flat().map(String));
}

function sceneMarkup(scene, timeline) {
  const nav = timeline.scenes.map((x, i) => `<li class="${i === scene.index ? "active" : ""}"><span>${String(i + 1).padStart(2, "0")}</span><b>${h(x.label)}</b></li>`).join("");
  return `<section class="scene" id="scene-${scene.index}"><aside><div class="brand"><span>KUBERNETES ADVANCED</span><strong>机制 · 扩展 · 生态</strong><small>${h(timeline.episode.chapter)}</small></div><ol>${nav}</ol><div class="source"><small>SOURCE MAP</small><b>模块 · 流程 · 阅读入口</b></div></aside><main><div class="headline"><div class="kicker">${h(scene.label)}</div><h1>${h(scene.title)}</h1><p>${h(scene.summary)}</p></div><div class="visual"><div class="visual-core">${renderVisual(scene.visual)}</div><div class="evidence"><span>EVIDENCE / BOUNDARY</span><b>${h(scene.evidence)}</b></div></div></main></section>`;
}

function buildHtml(timeline) {
  const scenes = timeline.scenes.map((x) => sceneMarkup(x, timeline)).join("\n");
  const captions = timeline.captions.map((cue, i) => `<div class="caption lines-${cue.lines.length}" id="caption-${i}">${cue.lines.map((line) => `<span>${h(line)}</span>`).join("")}</div>`).join("\n");
  const data = JSON.stringify(timeline);
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080"><title>${h(timeline.episode.title)}</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><style>
@font-face{font-family:"PingFang SC";src:local("PingFang SC")}@font-face{font-family:PF;src:local("PingFang SC")}@font-face{font-family:Mono;src:local("SF Mono")}*{box-sizing:border-box}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#0b1424;color:#f4f8fc;font-family:PF,"PingFang SC",sans-serif}.video{position:relative;width:1920px;height:1080px;overflow:hidden;background:radial-gradient(circle at 87% 4%,rgba(50,108,229,.2),transparent 28%),#0b1424}.scene{position:absolute;inset:0;display:grid;grid-template-columns:390px 1fr;opacity:0}.scene:first-of-type{opacity:1}aside{position:relative;padding:38px 28px;background:rgba(10,23,40,.95);border-right:1px solid rgba(130,149,171,.28)}.brand{display:grid;gap:7px;padding:0 4px 24px;border-bottom:1px solid rgba(130,149,171,.24)}.brand span,.source small{color:${timeline.episode.accent};font:15px Mono;letter-spacing:2px}.brand strong{font-size:30px}.brand small{color:#8295ab;font:16px Mono}ol{display:grid;gap:6px;margin:25px 0;padding:0;list-style:none}li{display:grid;grid-template-columns:40px 1fr;align-items:center;min-height:55px;padding:7px 12px;border:1px solid transparent;border-radius:7px;color:#8295ab}li span{font:14px Mono;color:#61758d}li b{font-size:18px}li.active{border-color:${timeline.episode.accent};background:#172a42;color:#f4f8fc}li.active span{color:#f2c14e}.source{position:absolute;left:32px;right:30px;bottom:34px;padding:15px;border-left:4px solid ${timeline.episode.accent};background:#111f33}.source b{display:block;margin-top:6px;color:#b5c4d6;font-size:16px}main{padding:54px 62px 218px;display:flex;flex-direction:column;gap:30px;min-width:0}.headline{flex:none}.kicker{display:inline-block;padding:7px 14px;border-left:5px solid ${timeline.episode.accent};background:#172a42;color:${timeline.episode.accent};font-size:20px;font-weight:700}h1{margin:15px 0 8px;max-width:1300px;font-size:51px;line-height:1.15;letter-spacing:-1px}.headline p{margin:0;max-width:1300px;color:#b5c4d6;font-size:24px;line-height:1.45}.visual{flex:1;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) auto;padding:30px 35px 0;border:1px solid rgba(130,149,171,.35);border-radius:10px;background:rgba(17,31,51,.87);box-shadow:0 22px 70px rgba(0,0,0,.24)}.visual-core{display:flex;align-items:center;justify-content:center;min-height:0}.evidence{margin:22px -35px 0;padding:17px 34px;display:grid;grid-template-columns:205px 1fr;align-items:center;border-top:1px solid rgba(130,149,171,.24);background:#0e1b2d}.evidence span{color:#f2c14e;font:14px Mono;letter-spacing:1px}.evidence b{font-size:19px;color:#d9e4ef}.flow,.counters,.mapping,.queue{display:flex;align-items:center;justify-content:center;width:100%}.flow-node{display:grid;place-items:center;align-content:center;width:188px;min-height:135px;padding:14px;border:1px solid #59708a;border-radius:8px;background:#111f33;text-align:center}.flow-node small,.stack small,.v-row span{color:#8295ab;font:14px Mono}.flow-node b{margin-top:8px;font-size:20px;line-height:1.25}.flow-node.hot{border-color:${timeline.episode.accent};box-shadow:0 0 0 5px ${timeline.episode.accent}20}.arrow{display:block;width:42px;height:2px;background:#8295ab;position:relative}.arrow:after{content:"";position:absolute;right:-1px;top:-5px;border-left:10px solid #8295ab;border-top:6px solid transparent;border-bottom:6px solid transparent}.counters{gap:25px}.counter{width:280px;padding:28px;border:1px solid #59708a;background:#111f33;text-align:center}.counter strong{display:block;color:#f2c14e;font:72px Mono}.counter span{color:#b5c4d6;font-size:20px}.counter div{display:flex;justify-content:center;gap:10px;margin-top:23px}.pod{width:40px;height:40px;border:2px solid #42566e;border-radius:8px}.pod.on{border-color:${timeline.episode.accent};background:${timeline.episode.accent}55}.c1{border-color:#f06a6a}.c2{border-color:#49c17d}.object-pair{display:grid;grid-template-columns:1fr 90px 1fr;width:min(1040px,100%);align-items:center}.object-pair>div{padding:25px;border:1px solid #59708a;background:#111f33}.object-pair h3,.compare h3{margin:0 0 18px;color:${timeline.episode.accent};font-size:24px}.object-pair p,.compare p{margin:9px 0;padding:12px 15px;background:#172a42;color:#d9e4ef;font:19px Mono}.bi-arrow{text-align:center;color:#f2c14e;font:42px Mono}.cascade{display:flex;flex-direction:column;align-items:center;gap:9px;width:100%}.cascade div{display:grid;grid-template-columns:70px 1fr;align-items:center;min-height:70px;padding:0 24px;border:1px solid #59708a;background:#111f33}.cascade small{color:#f2c14e;font:16px Mono}.cascade b{font-size:21px}.hub{position:relative;width:950px;height:360px}.hub-center{position:absolute;left:355px;top:120px;width:240px;padding:45px 20px;border:2px solid ${timeline.episode.accent};background:#172a42;text-align:center;font:25px Mono}.sat{position:absolute;width:190px;padding:20px;border:1px solid #59708a;background:#111f33;text-align:center;font-size:19px}.sat:after{content:"";position:absolute;background:#59708a}.s0{left:20px;top:20px}.s1{right:20px;top:20px}.s2{left:20px;bottom:20px}.s3{right:20px;bottom:20px}.hub p{position:absolute;left:340px;bottom:18px;width:270px;margin:0;color:#f2c14e;text-align:center;font-size:18px}.compare{display:grid;grid-template-columns:1fr 1fr;gap:25px;width:min(1060px,100%)}.compare>div{padding:27px;border:1px solid #59708a;background:#111f33}.compare .bad{border-color:#f06a6a}.compare .bad h3{color:#f06a6a}.compare .good{border-color:#49c17d}.compare .good h3{color:#49c17d}.chart{width:100%}.chart-title{color:#b5c4d6;text-align:center;font-size:21px}.chart svg{width:100%;height:310px}.axis{fill:none;stroke:#59708a;stroke-width:3}.curve{fill:none;stroke:${timeline.episode.accent};stroke-width:7}.chart circle{fill:#f2c14e}.chart-notes{display:flex;justify-content:space-around;color:#b5c4d6;font-size:18px}.terminal{width:min(1020px,100%);padding-bottom:20px;border:1px solid #59708a;border-radius:8px;background:#09121e}.terminal header{display:flex;gap:8px;align-items:center;padding:13px 18px;background:#172a42}.terminal header i{width:13px;height:13px;border-radius:50%;background:#f06a6a}.terminal header i:nth-child(2){background:#f2c14e}.terminal header i:nth-child(3){background:#49c17d}.terminal header b{margin-left:auto;color:#8295ab;font:14px Mono}.terminal p{margin:18px 25px;color:#d9e4ef;font:20px Mono}.terminal p span{color:#49c17d}.ladder{display:flex;flex-direction:column;align-items:center;width:850px}.ladder div{display:grid;grid-template-columns:70px 1fr;align-items:center;width:100%;padding:15px 24px;border:1px solid #59708a;background:#111f33}.ladder small{color:#f2c14e;font:15px Mono}.ladder b{font-size:20px}.down{height:25px;color:${timeline.episode.accent};font:24px Mono}.stack{display:grid;gap:10px;width:min(1000px,100%)}.stack div{display:grid;grid-template-columns:70px 1fr;align-items:center;min-height:72px;padding:0 24px;border:1px solid #59708a;background:#111f33}.stack div.hot{border-color:${timeline.episode.accent};background:#172a42}.stack b{font-size:21px}.v-list{display:grid;gap:10px}.v-row{display:grid;grid-template-columns:45px 1fr;align-items:center;min-width:250px;padding:17px;border:1px solid #59708a;background:#111f33}.v-row b{font:18px Mono}.mapping{gap:45px}.scheme{display:grid;place-items:center;width:220px;height:150px;border-radius:50%;border:3px solid ${timeline.episode.accent};background:#172a42;color:#f2c14e;font:27px Mono}.fanin{display:grid;grid-template-columns:400px 80px 280px;align-items:center;gap:20px}.fanin div{display:grid;gap:9px}.fanin p{margin:0;padding:14px;border:1px solid #59708a;background:#111f33;text-align:center;font-size:19px}.fanin>i{color:${timeline.episode.accent};font-size:42px}.fanin>strong{padding:40px 20px;border:2px solid ${timeline.episode.accent};background:#172a42;text-align:center;font:23px Mono}.fanin>small{grid-column:1/-1;color:#f2c14e;text-align:center;font-size:18px}.queue{gap:20px}.queue>div:not(.v-list){display:grid;gap:9px}.queue span{padding:12px 20px;border:1px solid #59708a;background:#111f33;font:18px Mono}.queue .merged{border-color:${timeline.episode.accent}}.outcomes{min-width:320px}.cycle{position:relative;width:900px;height:390px}.cy{position:absolute;display:grid;place-items:center;align-content:center;width:190px;height:90px;border:1px solid #59708a;background:#111f33}.cy span{color:#f2c14e;font:14px Mono}.cy b{margin-top:5px;font-size:18px}.c0{left:355px;top:0}.c1{right:40px;top:75px}.c2{right:40px;bottom:35px}.c3{left:355px;bottom:0}.c4{left:40px;bottom:35px}.c5{left:40px;top:75px}.cycle-core{position:absolute;left:340px;top:145px;width:220px;padding:25px;border-radius:50%;border:2px solid ${timeline.episode.accent};background:#172a42;color:${timeline.episode.accent};text-align:center;font:20px/1.5 Mono}.split h3{color:#49c17d}.operator-flow{width:100%}.leader{display:flex;justify-content:center;gap:20px;margin-bottom:45px}.leader span{padding:13px 24px;border:1px solid #59708a;background:#111f33;font:17px Mono}.leader span:first-child{border-color:#49c17d;color:#49c17d}.progress{position:absolute;z-index:50;left:390px;right:0;top:0;height:7px;background:rgba(255,255,255,.06)}.progress-fill{height:100%;transform-origin:left;background:linear-gradient(90deg,${timeline.episode.accent},#49c17d,#f2c14e)}.caption-stage{position:absolute;z-index:70;left:450px;right:62px;bottom:70px;min-height:122px;display:grid;place-items:center}.caption{position:absolute;display:grid;gap:2px;max-width:1340px;padding:13px 30px;border:1px solid ${timeline.episode.accent}88;border-radius:8px;background:rgba(5,13,24,.95);box-shadow:0 16px 45px rgba(0,0,0,.4);opacity:0;text-align:center;font-size:29px;line-height:1.35;font-weight:580;visibility:hidden}.caption.lines-3{font-size:25px}.caption span{display:block}.corner{position:absolute;z-index:80;right:35px;top:25px;color:#61758d;font:14px Mono;letter-spacing:1px}
main{padding-bottom:285px}.brand span,.source small,.kicker{color:#76a2ff}li span,.corner,.flow-node small,.stack small,.v-row span{color:#b5c4d6}.flow-node b{max-width:100%;overflow-wrap:anywhere;word-break:break-word}
html,body{background:#edf2f4;color:#17232d}.video{background:radial-gradient(circle at 88% 4%,${timeline.episode.accent}18,transparent 29%),linear-gradient(135deg,#f4f7f8,#eaf0f2)}aside{background:rgba(231,238,241,.97);border-right:1px solid #cfdbdf}.brand{border-bottom-color:#cad6da}.brand span,.source small{color:#18745e}.brand strong,h1{color:#17232d}.brand small{color:#52636d}li{color:#52636d}li span{color:#52636d}li.active{border-color:${timeline.episode.accent};background:#fff;color:#17232d;box-shadow:0 9px 24px rgba(57,77,88,.09)}li.active span{color:#805d10}.source{border-left-color:#239a78;background:rgba(255,255,255,.72);box-shadow:0 8px 20px rgba(57,77,88,.06)}.source b{color:#51636e}main{background:linear-gradient(160deg,rgba(255,255,255,.2),rgba(226,235,238,.25))}.kicker{border-left-color:#239a78;background:#e3f2ec;color:#176e5a;border-radius:0 7px 7px 0}.headline p{color:#5e6d78}.visual{border-color:#d4dfe2;background:rgba(250,252,252,.96);box-shadow:0 22px 58px rgba(57,77,88,.12)}.evidence{border-top-color:#d8e2e5;background:#f1f5f6}.evidence span{color:#805d10}.evidence b{color:#30414b}.flow-node,.counter,.object-pair>div,.cascade div,.sat,.compare>div,.stack div,.v-row,.fanin p,.queue span,.cy,.leader span{border-color:#d1dde1;background:#fff;color:#17232d;box-shadow:0 9px 22px rgba(57,77,88,.06)}.flow-node.hot,.stack div.hot,.queue .merged{border-color:${timeline.episode.accent};background:${timeline.episode.accent}0d;box-shadow:0 0 0 5px ${timeline.episode.accent}12,0 9px 22px rgba(57,77,88,.06)}.flow-node small,.stack small,.v-row span{color:#52636d}.arrow{background:#9aabb3}.arrow:after{border-left-color:#9aabb3}.counter strong,.cascade small,.ladder small{color:#805d10}.counter span,.chart-title,.chart-notes{color:#5e6d78}.object-pair p,.compare p{background:#f0f4f5;color:#30414b}.object-pair h3{color:#176e5a}.hub-center,.scheme,.cycle-core{border-color:${timeline.episode.accent};background:#fff;color:#17232d;box-shadow:0 14px 34px rgba(57,77,88,.1)}.hub p{color:#805d10}.compare .bad{border-color:#edc8c2;background:#f8e8e5}.compare .bad h3{color:#a9453b}.compare .bad p{background:rgba(255,255,255,.58)}.compare .good{border-color:#b9dfd0;background:#e4f3ed}.compare .good h3{color:#176e5a}.compare .good p{background:rgba(255,255,255,.64)}.split>div:first-child{border-color:#cfe0e5;background:#edf4f6}.split>div:last-child{border-color:#b9dfd0;background:#e4f3ed}.chart .axis{stroke:#a8b8bf}.chart-notes span{padding:8px 18px;border-radius:7px;background:#fff;box-shadow:0 6px 16px rgba(57,77,88,.06)}.terminal{border-color:#ccdadd;background:#fff;box-shadow:0 15px 34px rgba(57,77,88,.09)}.terminal header{background:#e8eef0}.terminal header b{color:#52636d}.terminal p{color:#273842}.terminal p span{color:#176e5a}.ladder div{border-color:#d1dde1;background:#fff;color:#17232d;box-shadow:0 7px 18px rgba(57,77,88,.05)}.down{color:#52636d}.fanin>strong{border-color:${timeline.episode.accent};background:#fff;color:#17232d;box-shadow:0 12px 28px rgba(57,77,88,.09)}.fanin>small{color:#176e5a}.operator-flow .flow-node{background:#fff}.leader span:first-child{border-color:#239a78;color:#176e5a;background:#e4f3ed}.progress{background:rgba(23,35,45,.08)}.caption{border-color:${timeline.episode.accent}88;background:rgba(255,255,255,.97);color:#17232d;box-shadow:0 15px 38px rgba(57,77,88,.16)}.corner{color:#4b5d67}.c1{border-color:#e1a9a1}.c2{border-color:#86cdb2}
</style></head><body><div class="video" data-composition-id="${timeline.episode.id}" data-width="1920" data-height="1080" data-start="0" data-duration="${timeline.duration.toFixed(3)}">${scenes}<div class="progress"><div class="progress-fill"></div></div><div class="caption-stage">${captions}</div><div class="corner">DESIRED / OBSERVED / RECONCILE</div><audio id="narration" data-start="0" data-duration="${timeline.duration.toFixed(3)}" data-track-index="3" src="assets/audio/narration.wav" data-volume="1"></audio><script>
const data=${data};const tl=gsap.timeline({paused:true});gsap.set(".scene",{autoAlpha:0});gsap.set(".caption",{autoAlpha:0,y:8});gsap.set(".progress-fill",{scaleX:0});data.scenes.forEach((scene,index)=>{const id="#scene-"+index;const t=scene.start;tl.fromTo(id,{autoAlpha:0,scale:1.015},{autoAlpha:1,scale:1,duration:.48,ease:"power2.out"},t);tl.fromTo(id+" .kicker",{x:-26,opacity:0},{x:0,opacity:1,duration:.48,ease:"power3.out"},t+.1);tl.fromTo(id+" h1",{y:18,opacity:0},{y:0,opacity:1,duration:.58,ease:"power3.out"},t+.16);tl.fromTo(id+" .headline p",{y:15,opacity:0},{y:0,opacity:1,duration:.55,ease:"power2.out"},t+.24);tl.fromTo(id+" .visual",{y:24,opacity:0},{y:0,opacity:1,duration:.72,ease:"power3.out"},t+.28);tl.fromTo(id+" .visual-core > *",{scale:.97,opacity:0},{scale:1,opacity:1,duration:.72,ease:"back.out(1.2)"},t+.42);tl.fromTo(id+" .evidence",{y:12,opacity:0},{y:0,opacity:1,duration:.5,ease:"power2.out"},t+.72);if(index<data.scenes.length-1){const nt=data.scenes[index+1].start;tl.to(id,{autoAlpha:0,scale:.99,duration:.46,ease:"power2.in"},nt-.46)}});data.captions.forEach((cue,index)=>{const id="#caption-"+index;const d=Math.min(.15,Math.max(.07,(cue.end-cue.start)*.1));tl.set(id,{visibility:"visible"},cue.start);tl.fromTo(id,{opacity:0,y:8},{opacity:1,y:0,duration:d,ease:"power1.out"},cue.start);tl.to(id,{opacity:0,y:-4,duration:d,ease:"power1.in"},Math.max(cue.start+d,cue.end-d));tl.set(id,{visibility:"hidden"},cue.end)});tl.to(".progress-fill",{scaleX:1,duration:data.duration,ease:"none"},0);window.__timelines=window.__timelines||{};window.__timelines["${timeline.episode.id}"]=tl;
</script></div></body></html>`;
}

function articleMarkdown(episode, timeline) {
  const sections = timeline.scenes.map((s, i) => `## ${String(i + 1).padStart(2, "0")}｜${s.title}\n\n${s.summary}\n\n${s.narration}\n\n> 工程证据：${s.evidence}`).join("\n\n");
  return `# ${episode.title}\n\n> ${episode.chapter}｜视频目标时长 ${episode.durationTarget}｜实际旁白 ${Math.round(timeline.duration)} 秒\n\n${sections}\n\n## 实验清单\n\n- 固定 Kind 节点镜像与 kubectl 版本。\n- 同时记录对象 YAML、Conditions、Events 与组件日志。\n- 保存失败前、失败中、恢复后三个时间点。\n\n## 源码阅读提示\n\n本集只定位模块职责、处理流程和关键数据结构，不展开函数级调用链；源码专题后续独立制作。\n`;
}

function prepareEpisode(episode) {
  const dir = path.join(SERIES, episode.id);
  const audio = path.join(dir, "assets/audio");
  const dataDir = path.join(dir, "assets/data");
  fs.mkdirSync(audio, { recursive: true }); fs.mkdirSync(dataDir, { recursive: true });
  const silence = path.join(audio, "silence.wav");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(GAP), silence]);
  const captions = []; const scenes = []; const concat = []; let cursor = 0;
  episode.scenes.forEach((scene, index) => {
    const id = String(index).padStart(2, "0");
    const textFile = path.join(audio, `scene-${id}.txt`); const mp3 = path.join(audio, `scene-${id}.mp3`); const srt = path.join(audio, `scene-${id}.srt`); const wav = path.join(audio, `scene-${id}.wav`);
    const next = `${scene.narration}\n`; const changed = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== next;
    fs.writeFileSync(textFile, next);
    if (changed || !fs.existsSync(mp3) || !fs.existsSync(srt)) { edgeTts(textFile, mp3, srt); sleep(1600); }
    if (changed || !fs.existsSync(wav)) run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
    const duration = durationOf(wav); captions.push(...parseSrt(srt, cursor).map((cue) => ({ ...cue, lines: captionLines(cue.text) })));
    scenes.push({ ...scene, index, start: +cursor.toFixed(3), end: +(cursor + duration).toFixed(3), duration: +duration.toFixed(3) });
    concat.push(`file '${wav.replaceAll("'", "'\\''")}'`); cursor += duration;
    if (index < episode.scenes.length - 1) { concat.push(`file '${silence.replaceAll("'", "'\\''")}'`); cursor += GAP; }
  });
  const concatFile = path.join(audio, "concat.txt"); const narration = path.join(audio, "narration.wav");
  fs.writeFileSync(concatFile, `${concat.join("\n")}\n`); run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", concatFile, "-c", "copy", narration]);
  const timeline = { episode: { id: episode.id, title: episode.title, shortTitle: episode.shortTitle, chapter: episode.chapter, accent: episode.accent }, scenes, captions, duration: +durationOf(narration).toFixed(3), voice: { name: VOICE, rate: RATE, pitch: PITCH } };
  fs.writeFileSync(path.join(dataDir, "timeline.json"), JSON.stringify(timeline, null, 2)); fs.writeFileSync(path.join(dir, "index.html"), buildHtml(timeline)); fs.writeFileSync(path.join(dir, "script.md"), articleMarkdown(episode, timeline));
  fs.writeFileSync(path.join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" } }, null, 2));
  fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify({ id: episode.id, name: `Kubernetes进阶-${episode.id}` }, null, 2));
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: `kubernetes-advanced-${episode.id}`, private: true, type: "module", scripts: { check: "npx --yes hyperframes@0.7.54 check", render: "npx --yes hyperframes@0.7.54 render" } }, null, 2));
  console.log(`${episode.id}: ${timeline.duration.toFixed(2)}s · ${scenes.length} scenes · ${captions.length} captions`);
}

fs.mkdirSync(SERIES, { recursive: true });
const selected = requested.size ? episodes.filter((episode) => requested.has(episode.id)) : episodes;
if (!selected.length) throw new Error(`Unknown episode: ${[...requested].join(", ")}`);
selected.forEach(prepareEpisode);

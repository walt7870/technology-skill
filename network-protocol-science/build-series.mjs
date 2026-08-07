import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { episodes } from "./series-data.mjs";

const ROOT = process.cwd();
const SERIES = path.join(ROOT, "series");
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-14%";
const PITCH = "-12Hz";
const GAP = 0.18;
const only = process.argv[2];

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: "inherit", ...options });
  if (result.status !== 0) throw new Error(`${command} failed with ${result.status}`);
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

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
    const timingIndex = lines.findIndex((line) => line.includes(" --> "));
    if (timingIndex < 0) return null;
    const [start, end] = lines[timingIndex].split(" --> ").map(parseClock);
    return {
      start: Number((offset + start).toFixed(3)),
      end: Number((offset + end).toFixed(3)),
      text: lines.slice(timingIndex + 1).join(" ").replace(/<[^>]+>/g, "").trim(),
    };
  }).filter((cue) => cue?.text);
}

function captionLines(value, limit = 36) {
  const chars = [...String(value).trim()];
  const lines = [];
  while (chars.length > limit) {
    let splitAt = -1;
    for (let index = limit - 1; index >= Math.floor(limit * 0.55); index -= 1) {
      if (/[，。！？；：、,;: ]/.test(chars[index])) {
        splitAt = index + 1;
        break;
      }
    }
    if (splitAt < 0) splitAt = limit;
    lines.push(chars.splice(0, splitAt).join("").trim());
    while (chars[0] === " ") chars.shift();
  }
  if (chars.length) lines.push(chars.join("").trim());
  return lines;
}

function edgeTts(textFile, mp3, srt) {
  let lastStatus = 1;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const result = spawnSync("edge-tts", ["--file", textFile, "--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`, "--write-media", mp3, "--write-subtitles", srt], { stdio: "inherit" });
    lastStatus = result.status;
    if (result.status === 0 && fs.existsSync(mp3) && fs.existsSync(srt)) return;
    if (attempt < 3) sleep(5000 * attempt);
  }
  throw new Error(`edge-tts failed with ${lastStatus}`);
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function richText(value) {
  const tokens = ["Server Reflexive Candidate", "Dynamic ARP Inspection", "Fragmentation Needed", "Sec-WebSocket-Accept", "Sec-WebSocket-Key", "Connection ID", "Path Validation", "Last-Event-ID", "WINDOW_UPDATE", "Packet Too Big", "WebTransport", "WebSocket", "HTTP/3", "HTTP/2", "HTTPS", "HTTP", "TLS 1.3", "TLS", "QUIC", "gRPC", "Protobuf", "WebRTC", "MQTT", "CoAP", "STUN", "TURN", "DTLS", "SRTP", "RTP", "RTCP", "SSE", "ALPN", "HPACK", "Socket", "SYN-ACK", "SYN", "ACK", "DNS", "ARP", "IPv6", "IPv4", "ICMPv6", "ICMP", "IP", "MAC", "NAT", "MSS", "SACK", "TTL", "ESTABLISHED", "SYN-SENT", "SYN-RECEIVED", "CLOSED", "LISTEN", "accept", "connect", "send", "tcpdump", "Wireshark"];
  const sorted = tokens.sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${sorted.map((token) => token.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&")).join("|")})`, "g");
  return String(value).split(pattern).map((part) => sorted.includes(part) ? `<em>${escapeHtml(part)}</em>` : escapeHtml(part)).join("");
}

function renderFlow(visual) {
  const nodes = visual.nodes.map((node, index) => `<div class="flow-node ${index === visual.active ? "active" : ""} ${visual.alert && index === visual.active ? "alert" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><b>${escapeHtml(node)}</b></div>`).join('<div class="flow-link"><i></i></div>');
  return `<div class="flow nodes-${visual.nodes.length}">${nodes}</div>${visual.note ? `<div class="visual-note">${escapeHtml(visual.note)}</div>` : ""}`;
}

function renderStack(visual) {
  return `<div class="stack">${visual.layers.map(([name, value], index) => `<div class="stack-layer ${index === visual.active ? "active" : ""}"><strong>${escapeHtml(name)}</strong><span>${escapeHtml(value)}</span></div>`).join("")}</div>`;
}

function renderPacket(visual) {
  return `<div class="packet"><div class="packet-title">${escapeHtml(visual.title)}</div><div class="packet-grid">${visual.fields.map(([key, value]) => `<div class="packet-field"><small>${escapeHtml(key)}</small><strong>${escapeHtml(value)}</strong></div>`).join("")}</div>${visual.state ? `<div class="state-change">${escapeHtml(visual.state)}</div>` : ""}</div>`;
}

function renderSequence(visual) {
  const actors = visual.actors.map((actor) => `<div class="actor"><b>${escapeHtml(actor)}</b><i></i></div>`).join("");
  const positions = visual.actors.map((_, index) => ((index + 0.5) / visual.actors.length) * 100);
  const messages = visual.messages.map((message, index) => {
    const [from, to, label, mode] = message;
    const left = Math.min(positions[from], positions[to]);
    const width = Math.abs(positions[to] - positions[from]);
    const direction = to > from ? "right" : "left";
    return `<div class="seq-row ${index === visual.focus ? "focus" : ""} ${mode === "drop" ? "drop" : ""}"><span class="seq-label" style="left:${left}%;width:${width}%">${escapeHtml(label)}</span><i class="seq-arrow ${direction}" style="left:${left}%;width:${width}%"></i></div>`;
  }).join("");
  return `<div class="sequence"><div class="actors">${actors}</div><div class="messages">${messages}</div></div>`;
}

function renderRouting(visual) {
  return `<div class="routing"><div class="route-head"><span>目的前缀</span><span>下一跳 / 接口</span><span>类型</span></div>${visual.rows.map((row) => `<div class="route-row">${row.map((cell) => `<span>${escapeHtml(cell)}</span>`).join("")}</div>`).join("")}<div class="route-decision">${escapeHtml(visual.decision)}</div></div>`;
}

function renderTimeline(visual) {
  return `<div class="timing"><div class="timing-bar">${visual.segments.map(([name, size], index) => `<div class="timing-segment c${index}" style="flex:${size}"><b>${escapeHtml(name)}</b><span>${size}%</span></div>`).join("")}</div><div class="timing-axis"><span>请求开始</span><span>收到完整响应</span></div></div>`;
}

function renderCompare(visual) {
  return `<div class="compare"><div class="compare-col bad"><h3>机制一</h3>${visual.left.map((item) => `<p>${escapeHtml(item)}</p>`).join("")}</div><div class="compare-col good"><h3>机制二</h3>${visual.right.map((item) => `<p>${escapeHtml(item)}</p>`).join("")}</div></div>`;
}

function renderQueues(visual) {
  const pills = (items) => items.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
  return `<div class="queues"><div class="queue-stage"><small>到达监听端口</small><div>${pills(visual.incoming)}</div></div><i class="queue-arrow"></i><div class="queue-stage half"><small>半连接状态</small><div>${pills(visual.half)}</div></div><i class="queue-arrow"></i><div class="queue-stage complete"><small>完成队列</small><div>${pills(visual.complete)}</div></div><i class="queue-arrow"></i><div class="app-box">${escapeHtml(visual.app)}</div></div>`;
}

function renderCards(visual) {
  return `<div class="detail-cards">${visual.items.map((item, index) => `<div class="detail-card ${index === visual.active ? "active" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(item[0])}</strong><p>${escapeHtml(item[1])}</p></div>`).join("")}</div>${visual.note ? `<div class="visual-note">${escapeHtml(visual.note)}</div>` : ""}`;
}

function renderFormula(visual) {
  return `<div class="formula"><small>${escapeHtml(visual.label)}</small><strong>${escapeHtml(visual.expression)}</strong><div>${visual.factors.map(([name, value]) => `<p><span>${escapeHtml(name)}</span><b>${escapeHtml(value)}</b></p>`).join("")}</div></div>`;
}

function renderVisual(visual) {
  if (visual.type === "flow") return renderFlow(visual);
  if (visual.type === "stack") return renderStack(visual);
  if (visual.type === "packet") return renderPacket(visual);
  if (visual.type === "sequence") return renderSequence(visual);
  if (visual.type === "routing") return renderRouting(visual);
  if (visual.type === "timeline") return renderTimeline(visual);
  if (visual.type === "compare") return renderCompare(visual);
  if (visual.type === "queues") return renderQueues(visual);
  if (visual.type === "cards") return renderCards(visual);
  if (visual.type === "formula") return renderFormula(visual);
  throw new Error(`Unknown visual type: ${visual.type}`);
}

function scriptMarkdown(episode) {
  return `# 第${String(episode.number).padStart(2, "0")}集｜${episode.title}\n\n${episode.subtitle}\n\n` + episode.scenes.map((scene, index) => `## ${String(index + 1).padStart(2, "0")}｜${scene.heading}\n\n${scene.text}\n${scene.code ? `\n\`\`\`bash\n${scene.code}\n\`\`\`\n` : ""}`).join("\n");
}

function sceneMarkup(scene, timeline) {
  const nav = timeline.scenes.map((item, index) => `<li class="${index === scene.index ? "active" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><b>${escapeHtml(item.kicker)}</b></li>`).join("");
  return `<section class="scene" id="scene-${scene.index}">
    <aside>
      <div class="brand"><span>NETWORK PROTOCOLS</span><strong>计算机网络全链路</strong><small>第 ${String(timeline.episode.number).padStart(2, "0")} 集</small></div>
      <ol>${nav}</ol>
      <div class="scene-count"><b>${String(scene.index + 1).padStart(2, "0")}</b><span>/ ${timeline.scenes.length}</span></div>
    </aside>
    <main>
      <div class="main-inner">
        <header><div class="kicker">${escapeHtml(scene.kicker)}</div><h1>${escapeHtml(scene.heading)}</h1><p>${escapeHtml(scene.summary)}</p></header>
        <div class="visual-box"><div class="diagram-core">${renderVisual(scene.visual)}</div>${scene.code ? `<pre><code>${escapeHtml(scene.code)}</code></pre>` : ""}</div>
      </div>
    </main>
  </section>`;
}

function buildHtml(timeline) {
  const scenes = timeline.scenes.map((scene) => sceneMarkup(scene, timeline)).join("\n");
  const captions = timeline.captions.map((cue, index) => `<div class="caption lines-${cue.lines?.length ?? 1}" id="caption-${index}">${(cue.lines ?? captionLines(cue.text)).map((line) => richText(line)).join("<br>")}</div>`).join("\n");
  const payload = JSON.stringify(timeline);
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080"><title>${escapeHtml(timeline.episode.title)}</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><style>
  @font-face{font-family:"PingFang SC";src:local("PingFang SC")}@font-face{font-family:"Noto Sans CJK SC";src:local("Noto Sans CJK SC")}@font-face{font-family:"SFMono";src:local("SF Mono")}*{box-sizing:border-box}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#101820;font-family:"PingFang SC","Noto Sans CJK SC",sans-serif}.video{position:relative;width:1920px;height:1080px;overflow:hidden;background:#101820;color:#f3f7f6}.scene{position:absolute;inset:0;display:grid;grid-template-columns:430px 1fr;opacity:0}aside{position:relative;padding:40px 30px 45px;background:#111d25;border-right:1px solid rgba(85,199,179,.32)}.brand{display:grid;grid-template-columns:1fr auto;gap:7px 12px;padding-bottom:24px;border-bottom:1px solid rgba(170,185,188,.2)}.brand span{grid-column:1/-1;color:#55c7b3;font:15px SFMono,monospace;letter-spacing:2px}.brand strong{font-size:30px;letter-spacing:0}.brand small{align-self:end;color:#f2c14e;font:17px SFMono,monospace}ol{display:grid;gap:5px;margin:24px 0 0;padding:0;list-style:none}ol li{display:grid;grid-template-columns:38px 1fr;align-items:center;min-height:58px;padding:7px 11px;border:1px solid transparent;border-radius:5px;color:#839397}ol li span{font:15px SFMono,monospace;color:#5d777c}ol li b{font-size:19px;font-weight:560;letter-spacing:0}ol li.active{border-color:rgba(242,193,78,.62);background:#1d3038;color:#fff}ol li.active span{color:#f2c14e}.scene-count{position:absolute;left:34px;bottom:38px}.scene-count b{color:#f2c14e;font:56px SFMono,monospace}.scene-count span{margin-left:10px;color:#8da0a4;font:18px SFMono,monospace}main{position:relative;overflow:hidden;background:radial-gradient(circle at 88% 8%,rgba(78,143,204,.14),transparent 33%),linear-gradient(145deg,#16232d,#101820)}.main-inner{display:flex;flex-direction:column;width:100%;height:100%;padding:48px 64px 205px;gap:30px}header{flex:none}.kicker{display:inline-flex;padding:8px 13px;border-left:5px solid #55c7b3;background:#1b3038;color:#72d8c5;font-size:21px;font-weight:700}h1{max-width:1240px;margin:16px 0 8px;font-size:51px;line-height:1.16;letter-spacing:0}header p{margin:0;max-width:1260px;color:#aab9bc;font-size:25px;line-height:1.45}.visual-box{display:grid;grid-template-rows:minmax(0,1fr) auto;flex:1;min-height:0;padding:34px 38px;border:1px solid rgba(85,199,179,.38);border-radius:8px;background:rgba(17,29,37,.82);box-shadow:0 22px 54px rgba(0,0,0,.2)}.diagram-core{display:flex;flex-direction:column;justify-content:center;min-width:0;min-height:0}.visual-note{margin:28px auto 0;padding:12px 20px;border-left:4px solid #f2c14e;background:#22333b;color:#f3f7f6;font:21px SFMono,monospace}.flow{display:flex;align-items:center;justify-content:center;gap:0}.flow-node{display:grid;place-items:center;align-content:center;width:178px;min-height:132px;padding:15px;border:1px solid #51727a;border-radius:6px;background:#182832;text-align:center}.flow-node span{color:#66848a;font:14px SFMono,monospace}.flow-node b{max-width:100%;margin-top:9px;overflow-wrap:anywhere;font-size:21px;line-height:1.25}.flow-node.active{border:2px solid #f2c14e;background:#26363b;box-shadow:0 0 0 5px rgba(242,193,78,.09)}.flow-node.alert{border-color:#ee6c5d}.flow-link{position:relative;width:42px;height:2px;background:#52747a}.flow-link:after{content:"";position:absolute;right:-1px;top:-5px;border-left:10px solid #55c7b3;border-top:6px solid transparent;border-bottom:6px solid transparent}.stack{display:grid;gap:10px;width:min(930px,100%);margin:auto}.stack-layer{display:grid;grid-template-columns:220px 1fr;align-items:center;min-height:72px;border:1px solid #49676e;background:#192a33}.stack-layer strong{padding:0 25px;color:#55c7b3;font-size:23px}.stack-layer span{height:100%;display:flex;align-items:center;padding:0 28px;border-left:1px solid #49676e;color:#eaf2f1;font:22px SFMono,monospace}.stack-layer.active{border-color:#f2c14e;background:#26363b}.stack-layer.active strong{color:#f2c14e}.packet{width:min(960px,100%);margin:auto;border:1px solid #5f7d83;background:#13242c}.packet-title{padding:18px 25px;border-bottom:1px solid #5f7d83;color:#55c7b3;font:23px SFMono,monospace}.packet-grid{display:grid;grid-template-columns:1fr 1fr}.packet-field{display:flex;flex-direction:column;min-height:116px;padding:22px 28px;border-right:1px solid #3f5c63;border-bottom:1px solid #3f5c63}.packet-field:nth-child(2n){border-right:0}.packet-field small{color:#83979b;font-size:18px}.packet-field strong{margin-top:8px;color:#f4f7f6;font:27px SFMono,monospace}.state-change{margin:20px 25px;padding:14px;border-left:4px solid #f2c14e;background:#1d3138;color:#f2c14e;text-align:center;font:24px SFMono,monospace}.sequence{position:relative;width:100%;height:100%;min-height:420px}.actors{display:grid;grid-template-columns:repeat(3,1fr);height:100%}.actor{position:relative;text-align:center}.actor b{display:inline-block;min-width:180px;padding:13px 18px;border:1px solid #55757c;background:#182a33;color:#f3f7f6;font-size:21px}.actor i{position:absolute;left:50%;top:58px;bottom:8px;border-left:2px dashed rgba(126,160,166,.45)}.messages{position:absolute;left:0;right:0;top:82px;bottom:10px;display:grid;grid-template-rows:repeat(auto-fit,minmax(70px,1fr))}.seq-row{position:relative;min-height:72px}.seq-arrow{position:absolute;top:43px;height:2px;background:#55c7b3;transform-origin:left}.seq-arrow.right:after{content:"";position:absolute;right:-2px;top:-6px;border-left:11px solid #55c7b3;border-top:7px solid transparent;border-bottom:7px solid transparent}.seq-arrow.left:before{content:"";position:absolute;left:-2px;top:-6px;border-right:11px solid #55c7b3;border-top:7px solid transparent;border-bottom:7px solid transparent}.seq-label{position:absolute;top:7px;text-align:center;color:#d8e4e3;font:19px SFMono,monospace}.seq-row.focus .seq-arrow{height:4px;background:#f2c14e;box-shadow:0 0 14px rgba(242,193,78,.3)}.seq-row.focus .seq-label{color:#f2c14e;font-weight:700}.seq-row.drop .seq-arrow{background:repeating-linear-gradient(90deg,#ee6c5d 0 14px,transparent 14px 24px)}.seq-row.drop .seq-label{color:#ee8d82}.routing{width:min(1040px,100%);margin:auto}.route-head,.route-row{display:grid;grid-template-columns:1.4fr 1.2fr .8fr}.route-head span{padding:14px 20px;color:#7ed7c7;font:17px SFMono,monospace}.route-row{border:1px solid #4c6a71;border-bottom:0;background:#192a33}.route-row span{padding:21px 20px;border-right:1px solid #4c6a71;color:#f3f7f6;font:22px SFMono,monospace}.route-row span:last-child{border-right:0}.route-decision{padding:20px;border:1px solid #f2c14e;background:#26363b;color:#f2c14e;text-align:center;font:23px SFMono,monospace}.timing{width:100%}.timing-bar{display:flex;height:178px;border:1px solid #4a686f}.timing-segment{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;color:#102028}.timing-segment b{font-size:21px}.timing-segment span{margin-top:7px;font:17px SFMono,monospace}.timing-segment.c0{background:#55c7b3}.timing-segment.c1{background:#4e8fcc;color:#f3f7f6}.timing-segment.c2{background:#f2c14e}.timing-segment.c3{background:#7dbe86}.timing-segment.c4{background:#ee6c5d;color:#fff}.timing-axis{display:flex;justify-content:space-between;margin-top:17px;color:#8fa2a6;font:17px SFMono,monospace}.compare{display:grid;grid-template-columns:1fr 1fr;gap:24px;width:min(1060px,100%);margin:auto}.compare-col{padding:28px;border:1px solid #5d7479;background:#182a33}.compare-col h3{margin:0 0 22px;font-size:28px}.compare-col p{margin:10px 0;padding:14px 16px;border-left:4px solid #668086;background:#20343c;font-size:21px}.compare-col.bad{border-color:#a65f59}.compare-col.bad h3{color:#ee6c5d}.compare-col.good{border-color:#9a8543}.compare-col.good h3{color:#f2c14e}.queues{display:flex;align-items:center;justify-content:center;gap:12px}.queue-stage{width:230px;min-height:190px;padding:20px;border:1px solid #56747a;background:#182a33}.queue-stage small{display:block;margin-bottom:18px;color:#8ca2a6;font-size:17px}.queue-stage div{display:grid;gap:9px}.queue-stage span{padding:10px;border:1px solid #416168;background:#20363e;color:#dce7e6;text-align:center;font:15px SFMono,monospace}.queue-stage.half{border-color:#ee6c5d}.queue-stage.complete{border-color:#f2c14e}.queue-arrow{width:34px;height:2px;background:#55c7b3}.app-box{padding:22px;border:2px solid #7dbe86;background:#20352f;color:#a8daa9;font:21px SFMono,monospace}pre{margin:22px 0 0;max-height:150px;overflow:hidden;padding:18px 22px;border-left:4px solid #4e8fcc;background:#0c151b;color:#c6e6e1;font:17px/1.45 SFMono,monospace;white-space:pre-wrap}.progress{position:absolute;z-index:50;left:430px;right:0;top:0;height:7px;background:rgba(255,255,255,.08)}.progress-fill{height:100%;transform-origin:left;background:linear-gradient(90deg,#55c7b3,#4e8fcc,#f2c14e)}.caption-stage{position:absolute;z-index:60;left:500px;right:80px;bottom:92px;min-height:124px;display:grid;place-items:center}.caption{position:absolute;max-width:1270px;padding:13px 28px;border:1px solid rgba(85,199,179,.42);border-radius:6px;background:rgba(8,15,20,.94);box-shadow:0 14px 38px rgba(0,0,0,.36);color:#f3f7f6;text-align:center;font-size:29px;line-height:1.36;font-weight:570;opacity:0}.caption.lines-3{font-size:26px}.caption em{color:#f2c14e;font-style:normal}.corner{position:absolute;z-index:70;right:38px;top:30px;color:#6b858a;font:15px SFMono,monospace;letter-spacing:1px}
  .flow.nodes-5 .flow-node{width:215px}.flow.nodes-5 .flow-node b{overflow-wrap:normal;font-size:20px;white-space:nowrap}.detail-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;width:min(1080px,100%);margin:auto}.detail-card{min-height:155px;padding:22px 24px;border:1px solid #4e6a71;background:#182a33}.detail-card span{color:#67868c;font:14px SFMono,monospace}.detail-card strong{display:block;margin-top:8px;color:#55c7b3;font-size:23px}.detail-card p{margin:9px 0 0;color:#cbd8d8;font-size:19px;line-height:1.42}.detail-card.active{border-color:#f2c14e;background:#26363b}.detail-card.active strong{color:#f2c14e}.formula{width:min(1040px,100%);margin:auto;padding:34px;border:1px solid #527078;background:#14262e}.formula>small{color:#72cdbc;font-size:20px}.formula>strong{display:block;margin:20px 0 28px;color:#f2c14e;font:32px/1.35 SFMono,monospace}.formula>div{display:grid;grid-template-columns:1fr 1fr;gap:12px}.formula p{display:flex;justify-content:space-between;margin:0;padding:16px 18px;border:1px solid #405d64;background:#1b3038}.formula p span{color:#aab9bc;font-size:18px}.formula p b{color:#f3f7f6;font:18px SFMono,monospace}
  </style></head><body><div class="video" data-composition-id="${timeline.episode.id}" data-width="1920" data-height="1080" data-start="0" data-duration="${timeline.duration.toFixed(3)}">${scenes}<div class="progress"><div class="progress-fill"></div></div><div class="caption-stage">${captions}</div><div class="corner">PACKET / STATE / EVIDENCE</div><audio id="narration" data-start="0" data-duration="${timeline.duration.toFixed(3)}" data-track-index="3" src="assets/audio/narration.wav" data-volume="1"></audio><script>
  const data=${payload};const tl=gsap.timeline({paused:true});gsap.set(".scene",{opacity:0});gsap.set(".caption",{opacity:0,y:7});gsap.set(".progress-fill",{scaleX:0});data.scenes.forEach((scene,index)=>{const id="#scene-"+index;tl.fromTo(id,{opacity:0},{opacity:1,duration:.45,ease:"power1.out"},scene.start);tl.fromTo(id+" .diagram-core",{opacity:0,y:12},{opacity:1,y:0,duration:.72,ease:"power2.out"},scene.start+.18);if(index<data.scenes.length-1)tl.to(id,{opacity:0,duration:.45,ease:"power1.in"},Math.max(scene.start,data.scenes[index+1].start-.45))});data.captions.forEach((cue,index)=>{const id="#caption-"+index;const fade=Math.min(.16,Math.max(.08,(cue.end-cue.start)*.12));tl.fromTo(id,{opacity:0,y:7},{opacity:1,y:0,duration:fade,ease:"power1.out"},cue.start);tl.to(id,{opacity:0,y:-4,duration:fade,ease:"power1.in"},Math.max(cue.start+fade,cue.end-fade))});tl.to(".progress-fill",{scaleX:1,duration:data.duration,ease:"none"},0);window.__timelines=window.__timelines||{};window.__timelines["${timeline.episode.id}"]=tl;
  </script></div></body></html>`;
}

function prepareEpisode(episode) {
  const dir = path.join(SERIES, episode.id);
  const audio = path.join(dir, "assets", "audio");
  const data = path.join(dir, "assets", "data");
  fs.mkdirSync(audio, { recursive: true });
  fs.mkdirSync(data, { recursive: true });
  const silence = path.join(audio, "silence.wav");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(GAP), silence]);
  const captions = [];
  const timedScenes = [];
  const concat = [];
  let cursor = 0;

  episode.scenes.forEach((scene, index) => {
    const id = String(index).padStart(2, "0");
    const textFile = path.join(audio, `scene-${id}.txt`);
    const mp3 = path.join(audio, `scene-${id}.mp3`);
    const srt = path.join(audio, `scene-${id}.srt`);
    const wav = path.join(audio, `scene-${id}.wav`);
    const nextText = `${scene.text}\n`;
    const changed = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== nextText;
    fs.writeFileSync(textFile, nextText);
    if (changed || !fs.existsSync(mp3) || !fs.existsSync(srt)) {
      edgeTts(textFile, mp3, srt);
      sleep(1800);
    }
    if (changed || !fs.existsSync(wav)) run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
    const duration = durationOf(wav);
    const sceneCaptions = parseSrt(srt, cursor);
    captions.push(...sceneCaptions.map((cue) => ({ ...cue, lines: captionLines(cue.text) })));
    timedScenes.push({ ...scene, index, start: Number(cursor.toFixed(3)), end: Number((cursor + duration).toFixed(3)), duration: Number(duration.toFixed(3)) });
    concat.push(`file '${wav.replaceAll("'", "'\\''")}'`);
    cursor += duration;
    if (index < episode.scenes.length - 1) {
      concat.push(`file '${silence.replaceAll("'", "'\\''")}'`);
      cursor += GAP;
    }
  });

  const concatFile = path.join(audio, "concat.txt");
  const narration = path.join(audio, "narration.wav");
  fs.writeFileSync(concatFile, `${concat.join("\n")}\n`);
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", concatFile, "-c", "copy", narration]);
  const timeline = {
    episode: { id: episode.id, number: episode.number, title: episode.title, subtitle: episode.subtitle },
    scenes: timedScenes,
    captions,
    duration: Number(durationOf(narration).toFixed(3)),
    voice: { name: VOICE, rate: RATE, pitch: PITCH },
  };
  fs.writeFileSync(path.join(data, "timeline.json"), JSON.stringify(timeline, null, 2));
  fs.writeFileSync(path.join(dir, "script.md"), scriptMarkdown(episode));
  fs.writeFileSync(path.join(dir, "index.html"), buildHtml(timeline));
  fs.writeFileSync(path.join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" } }, null, 2));
  fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify({ id: episode.id, name: `计算机网络全链路-${episode.id}` }, null, 2));
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: `network-protocol-${episode.id}`, private: true, type: "module", scripts: { check: "npx --yes hyperframes@0.7.54 check", render: "npx --yes hyperframes@0.7.54 render" } }, null, 2));
  console.log(`${episode.id}: ${timeline.duration.toFixed(2)}s, scenes=${timeline.scenes.length}, captions=${timeline.captions.length}`);
}

fs.mkdirSync(SERIES, { recursive: true });
const selected = only ? episodes.filter((episode) => episode.id === only) : episodes;
if (!selected.length) throw new Error(`Unknown episode ${only}`);
selected.forEach(prepareEpisode);

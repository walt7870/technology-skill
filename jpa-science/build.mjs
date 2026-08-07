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
const GAP = 0.24;

const chapters = ["规范与入口", "上下文与状态", "同步与查询", "边界与实践"];
const meta = [
  {
    chapter: 0,
    kicker: "熟悉的业务代码",
    title: "没有再次 save，数据库为什么仍然执行 UPDATE",
    type: "hook",
    points: ["业务方法只修改 Java 对象", "SQL 在事务同步阶段生成"],
  },
  {
    chapter: 0,
    kicker: "概念边界",
    title: "Jakarta Persistence 是规范，Hibernate 是实现",
    type: "position",
    points: ["Spring Data JPA 位于更上层", "规范接口与 Provider 必须分开"],
  },
  {
    chapter: 0,
    kicker: "核心地图",
    title: "一次持久化会经过上下文、Provider 与 JDBC",
    type: "pipeline",
    points: ["EntityManager 操作工作单元", "Provider 最终仍通过 JDBC"],
  },
  {
    chapter: 0,
    kicker: "映射元数据",
    title: "实体注解描述对象与关系结构怎样对应",
    type: "config",
    points: ["实体不是普通 DTO", "注解提供映射而不是数据库本身"],
  },
  {
    chapter: 1,
    kicker: "身份一致性",
    title: "同一类型和主键只对应一个托管实例",
    type: "proxy",
    points: ["重复 find 可返回同一个对象", "一级缓存也是工作单元的一部分"],
  },
  {
    chapter: 1,
    kicker: "生命周期",
    title: "实体会在 new、managed、detached、removed 间迁移",
    type: "params",
    points: ["状态决定操作语义", "detach 与 clear 会停止自动同步"],
  },
  {
    chapter: 1,
    kicker: "方法语义",
    title: "persist 管理新对象，merge 复制游离状态",
    type: "executor",
    points: ["merge 返回托管实例", "传入对象不等于返回对象"],
  },
  {
    chapter: 2,
    kicker: "变化检测",
    title: "脏检查在 flush 时把字段变化翻译成 DML",
    type: "result",
    points: ["可比较加载快照与当前状态", "字节码增强可记录属性变化"],
  },
  {
    chapter: 2,
    kicker: "同步时机",
    title: "flush 执行 SQL，但 commit 才提交事务",
    type: "session",
    points: ["AUTO 可能在查询前同步", "SQL 执行后仍可以回滚"],
  },
  {
    chapter: 2,
    kicker: "关联加载",
    title: "懒加载不是 N+1，循环触发查询才是风险",
    type: "cache",
    points: ["观察真实 SQL 次数", "fetch join 与 EntityGraph 要按场景使用"],
  },
  {
    chapter: 3,
    kicker: "生产边界",
    title: "长事务、跨线程共享和并发覆盖都需要治理",
    type: "risks",
    points: ["EntityManager 不应跨线程共享", "@Version 可检测并发更新冲突"],
  },
  {
    chapter: 3,
    kicker: "完整模型",
    title: "JPA 管理对象状态，但不替代数据库治理",
    type: "summary",
    points: ["规范 → Provider → 上下文 → SQL", "仍要分析 SQL、索引和事务"],
  },
];

fs.mkdirSync(AUDIO, { recursive: true });
fs.mkdirSync(DATA, { recursive: true });
fs.mkdirSync(OUTPUT, { recursive: true });

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    stdio: options.capture ? "pipe" : "inherit",
    encoding: options.capture ? "utf8" : undefined,
  });
  if (result.status !== 0) {
    throw new Error(`${command} failed (${result.status})${result.stderr ? `\n${result.stderr}` : ""}`);
  }
  return result.stdout;
}

function durationOf(file) {
  return Number(
    run(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file],
      { capture: true },
    ).trim(),
  );
}

function parseClock(value) {
  const [hh, mm, rest] = value.replace(",", ".").split(":");
  return Number(hh) * 3600 + Number(mm) * 60 + Number(rest);
}

function parseSrt(file, offset) {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r", "").trim();
  if (!raw) return [];
  return raw
    .split(/\n\n+/)
    .map((block) => {
      const lines = block.split("\n");
      const timingIndex = lines.findIndex((line) => line.includes(" --> "));
      if (timingIndex < 0) return null;
      const [start, end] = lines[timingIndex].split(" --> ").map(parseClock);
      const text = lines
        .slice(timingIndex + 1)
        .join(" ")
        .replace(/<[^>]+>/g, "")
        .trim();
      return {
        start: Number((offset + start).toFixed(3)),
        end: Number((offset + end).toFixed(3)),
        text,
        lines: [text],
      };
    })
    .filter(Boolean);
}

function parseScript() {
  const markdown = fs.readFileSync(path.join(ROOT, "script.md"), "utf8");
  return markdown
    .split(/^##\s+/m)
    .slice(1)
    .map((block, index) => {
      const [heading, ...body] = block.split("\n");
      return {
        index,
        heading: heading.replace(/^\d{2}｜/, "").trim(),
        text: body.join("\n").trim(),
        ...meta[index],
      };
    });
}

function prepareAudio(scenes) {
  const settings = JSON.stringify({ voice: VOICE, rate: RATE, pitch: PITCH }, null, 2) + "\n";
  const settingsFile = path.join(AUDIO, "voice-settings.json");
  const voiceChanged = !fs.existsSync(settingsFile) || fs.readFileSync(settingsFile, "utf8") !== settings;
  fs.writeFileSync(settingsFile, settings);

  const silence = path.join(AUDIO, "silence.wav");
  run("ffmpeg", [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-f",
    "lavfi",
    "-i",
    "anullsrc=r=48000:cl=stereo",
    "-t",
    String(GAP),
    silence,
  ]);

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
      run("edge-tts", [
        "--file",
        textFile,
        "--voice",
        VOICE,
        `--rate=${RATE}`,
        `--pitch=${PITCH}`,
        "--write-media",
        mp3,
        "--write-subtitles",
        srt,
      ]);
    }
    if (voiceChanged || textChanged || !fs.existsSync(wav)) {
      run("ffmpeg", [
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-i",
        mp3,
        "-ar",
        "48000",
        "-ac",
        "2",
        wav,
      ]);
    }

    const duration = durationOf(wav);
    timedScenes.push({
      ...scene,
      start: Number(cursor.toFixed(3)),
      end: Number((cursor + duration).toFixed(3)),
      duration: Number(duration.toFixed(3)),
    });
    captions.push(...parseSrt(srt, cursor));
    concat.push(`file '${wav.replaceAll("'", "'\\''")}'`);
    if (index < scenes.length - 1) {
      concat.push(`file '${silence.replaceAll("'", "'\\''")}'`);
      cursor += duration + GAP;
    } else {
      cursor += duration;
    }
  });

  const concatFile = path.join(AUDIO, "concat.txt");
  const narration = path.join(AUDIO, "narration.wav");
  fs.writeFileSync(concatFile, concat.join("\n") + "\n");
  run("ffmpeg", [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    concatFile,
    "-c",
    "copy",
    narration,
  ]);

  return {
    scenes: timedScenes,
    captions,
    duration: Number(durationOf(narration).toFixed(3)),
  };
}

const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const node = (label, cls = "") => `<div class="node ${cls} anim">${label}</div>`;

function diagram(type) {
  const diagrams = {
    hook: `
      <div class="hook-flow">
        <div class="code-card anim"><span>SPRING BOOT · @TRANSACTIONAL</span><code>User user = em.find(User.class, id);<br>user.setName("Grace");<br>} // 方法结束</code></div>
        <div class="flow-arrow anim">发生了什么</div>
        <div class="mystery anim"><b>?</b><span>状态跟踪</span></div>
        <div class="flow-arrow anim">事务提交</div>
        <div class="sql-card anim"><span>DATABASE</span><code>UPDATE users SET name = ? WHERE id = ?</code><i>7</i></div>
      </div>
      <div class="trace-strip anim"><span>查询实体</span><span>修改字段</span><span>方法返回</span><span>自动 UPDATE</span></div>`,
    position: `
      <div class="position-grid">
        <div class="compare-column jdbc anim">
          <h3>标准与实现</h3>
          <div class="step-list"><span>Jakarta Persistence · Specification</span><span>Hibernate · Provider</span><span>JDBC · Database Access</span></div>
        </div>
        <div class="compare-column mybatis anim">
          <h3>上层便利抽象</h3>
          <div class="compact-flow"><code>Repository</code><b>→</b><code>EntityManager</code><b>→</b><code>Provider</code></div>
          <div class="stamp">API ≠ PROVIDER ≠ REPOSITORY</div>
        </div>
      </div>`,
    pipeline: `
      <div class="pipeline-main">
        ${node("Repository<br><small>可选上层</small>", "mapper")}
        ${node("Entity<br><small>Manager</small>", "session-node")}
        ${node("Persistence<br><small>Context</small>", "executor-node")}
        ${node("Provider<br><small>Hibernate</small>", "statement")}
        ${node("JDBC", "jdbc-node")}
        ${node("Database", "database")}
      </div>
      <div class="handler-row">
        <div class="handler anim"><b>Mapping Metadata</b><span>实体属性 ↔ 表、列与关联</span></div>
        <div class="handler anim"><b>JPQL / Criteria</b><span>实体查询 → 数据库 SQL</span></div>
      </div>`,
    config: `
      <div class="config-flow">
        <div class="source-stack anim"><div>@Entity · User</div><div>@Id · id</div><div>@ManyToOne · team</div></div>
        <div class="wide-arrow anim">描述 →</div>
        <div class="configuration anim"><b>Mapping Metadata</b><span>identity</span><span>attributes</span><span>associations</span></div>
        <div class="wide-arrow anim">映射 →</div>
        <div class="mapped-stack anim"><div><b>users</b><small>id · name · team_id</small></div><div><b>teams</b><small>id · title</small></div></div>
      </div>
      <div class="index-key anim"><span>IDENTITY</span><code>User.class + primary key</code></div>`,
    proxy: `
      <div class="proxy-route">
        <div class="method-card anim"><span>FIRST FIND</span><code>em.find(User.class, 7L)</code></div>
        <div class="route-arrow anim">SELECT</div>
        <div class="proxy-box anim"><b>Persistence Context</b><span>User · 7</span><span>managed instance</span></div>
        <div class="route-arrow anim">same identity</div>
        <div class="statement-id anim"><span>SECOND FIND</span><code>em.find(User.class, 7L)</code></div>
      </div>
      <div class="delegate-bar anim"><b>user1 == user2</b><span>同一工作单元内保持对象身份一致</span></div>`,
    params: `
      <div class="sql-assembly">
        <div class="sql-template anim"><span>NEW</span><code>User user = new User();<br>no persistence identity</code></div>
        <div class="bound-sql anim"><span>MANAGED</span><code>persist(user)<br>find(User.class, 7L)</code><div class="token">tracked</div></div>
        <div class="prepared anim"><span>DETACHED / REMOVED</span><div class="bind-row"><code>detach · clear · close</code><b>remove → DELETE</b></div></div>
      </div>
      <div class="parameter-rules"><div class="safe anim"><b>managed</b><span>字段变化可被自动检测</span></div><div class="danger anim"><b>detached</b><span>字段变化不会自动写回</span></div></div>`,
    executor: `
      <div class="executor-strategies">
        <div class="strategy anim"><b>PERSIST</b><span>传入新对象成为 managed</span></div>
        <div class="strategy anim"><b>MERGE</b><span>复制状态并返回 managed</span></div>
        <div class="strategy anim"><b>RETURN</b><span>必须使用 merge 返回值</span></div>
      </div>
      <div class="execution-line">
        ${node("Detached<br><small>input</small>", "statement")}
        ${node("merge", "phase")}
        ${node("copy state", "phase yellow")}
        ${node("Managed<br><small>returned</small>", "session-node")}
        ${node("flush later", "database")}
      </div>
      <div class="driver-label anim">INPUT OBJECT ≠ RETURNED MANAGED INSTANCE</div>`,
    result: `
      <div class="result-flow">
        <div class="result-table anim"><div class="tr head"><span>attribute</span><span>loaded</span><span>current</span></div><div class="tr"><span>id</span><span>7</span><span>7</span></div><div class="tr"><span>name</span><span>Ada</span><span>Grace</span></div></div>
        <div class="mapping-rules anim"><b>Dirty Check</b><span>snapshot diff</span><span>enhanced tracking</span><span>action queue</span></div>
        <div class="object-card anim"><span>GENERATED DML</span><code>UPDATE users<br>SET name = ?<br>WHERE id = ?</code></div>
      </div>
      <div class="result-note anim"><b>flush</b><span>把受管对象的内存变化同步为 INSERT、UPDATE 或 DELETE</span></div>`,
    session: `
      <div class="session-lanes">
        <div class="lane anim"><b>PERSISTENCE CONTEXT</b><div class="tx"><span>CHANGE</span><strong>flush → SQL</strong><span>COMMIT</span></div></div>
        <div class="lane anim"><b>AUTO QUERY PATH</b><div class="tx"><span>CHANGE</span><strong>flush → SELECT</strong><span>RESULT</span></div></div>
      </div>
      <div class="session-choice">
        <div class="wrong anim"><b>SQL 已执行</b><span>NOT COMMITTED</span></div>
        <div class="right anim"><b>ROLLBACK</b><span>事务仍可撤销数据库中的未提交变化</span></div>
      </div>`,
    cache: `
      <div class="cache-stack">
        <div class="cache-layer local anim"><div><span>MAIN QUERY</span><b>Order × 20</b></div><code>select o from Order o</code><i>1 SQL</i></div>
        <div class="cache-layer namespace anim"><div><span>LAZY ACCESS</span><b>customer</b></div><code>for each order → getCustomer()</code><i>+20 SQL</i></div>
      </div>
      <div class="cache-events">
        <div class="event hit anim"><b>JOIN</b><span>fetch join</span></div>
        <div class="event flush anim"><b>GRAPH</b><span>EntityGraph / batch</span></div>
        <div class="event boundary anim"><b>DTO</b><span>只查询当前用到的数据</span></div>
      </div>`,
    risks: `
      <div class="risk-board">
        <div class="risk-card injection anim"><b>THREADS</b><span>共享 EntityManager</span><strong>NOT THREAD SAFE</strong></div>
        <div class="risk-card nplus anim"><b>10K</b><span>托管实体持续累积</span><strong>DIRTY CHECK COST ↑</strong></div>
        <div class="risk-card rows anim"><b>@Version</b><span>检测并发更新覆盖</span><strong>OPTIMISTIC LOCK</strong></div>
        <div class="risk-card plan anim"><b>FLUSH</b><span>批量任务分段同步并 clear</span><strong>MEMORY BOUNDARY</strong></div>
      </div>
      <div class="diagnostic-strip anim"><span>短事务</span><span>单线程访问</span><span>版本检测</span><span>flush + clear</span></div>`,
    summary: `
      <div class="summary-chain">
        ${node("Jakarta<br><small>Persistence</small>", "mapper")}
        ${node("Entity<br><small>Manager</small>", "statement")}
        ${node("Persistence<br><small>Context</small>", "yellow")}
        ${node("Provider<br><small>flush</small>", "jdbc-node")}
        ${node("JDBC<br><small>Database</small>", "session-node")}
      </div>
      <div class="summary-boundaries">
        <div class="fit anim"><b>适合</b><span>对象化领域模型、工作单元与关系映射</span></div>
        <div class="not-fit anim"><b>不负责</b><span>自动优化 SQL、替代索引设计与数据库治理</span></div>
      </div>`,
  };
  return diagrams[type];
}

function sceneHtml(scene) {
  const chapterList = chapters
    .map(
      (chapter, index) =>
        `<li class="${index === scene.chapter ? "active" : ""} anim"><span>0${index + 1}</span>${chapter}</li>`,
    )
    .join("");
  return `<section class="scene" id="scene-${scene.index}">
    <div class="grid-drift" data-layout-ignore data-layout-allow-overflow></div>
    <div class="watermark anim" data-layout-allow-occlusion data-layout-allow-overlap>${scene.type === "session" ? "FLUSH ≠ COMMIT" : scene.type.toUpperCase()}</div>
    <div class="registration top-left anim">JPA / TRACE ${String(scene.index + 1).padStart(2, "0")}</div>
    <div class="registration bottom-right anim">1920 × 1080 · PERSISTENCE CONTEXT</div>
    <div class="ambient-dot dot-a"></div><div class="ambient-dot dot-b"></div>
    <aside class="rail">
      <div class="brand anim"><i></i><div><b>JPA / 状态链</b><small>对象如何同步为 SQL</small></div></div>
      <ol>${chapterList}</ol>
      <div class="count anim">${String(scene.index + 1).padStart(2, "0")}<span>/ ${meta.length}</span></div>
    </aside>
    <main class="stage">
      <header class="anim"><div class="kicker">${esc(scene.kicker)}</div><h2>${esc(scene.title)}</h2></header>
      <div class="visual-shell ${scene.type}">${diagram(scene.type)}</div>
      <ul class="points"><li class="anim">${esc(scene.points[0])}</li><li class="anim">${esc(scene.points[1])}</li></ul>
    </main>
  </section>`;
}

function buildHtml(timeline) {
  const scenes = timeline.scenes.map(sceneHtml).join("\n");
  const captions = timeline.captions
    .map((cue, index) => `<div class="caption" id="caption-${index}">${esc(cue.text)}</div>`)
    .join("\n");

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=1920,height=1080">
  <title>JPA 为什么改个对象就能自动更新数据库？</title>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
  <style>
    @font-face{font-family:PF;src:local("PingFang SC")}
    @font-face{font-family:Mono;src:local("SF Mono")}
    @font-face{font-family:"Microsoft YaHei";src:local("Microsoft YaHei")}
    *{box-sizing:border-box}
    html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#17212B;font-family:PF,"Microsoft YaHei",sans-serif;color:#17212B}
    #jpa-video{position:relative;width:1920px;height:1080px;overflow:hidden;background:#F3F1EB}
    .scene{position:absolute;inset:0;display:grid;grid-template-columns:330px 1fr;overflow:hidden;background-color:#F3F1EB;opacity:0}
    #scene-0{opacity:1}
    .grid-drift{position:absolute;inset:-80px;background-image:linear-gradient(rgba(46,125,110,.16) 2px,rgba(46,125,110,0) 2px),linear-gradient(90deg,rgba(46,125,110,.16) 2px,rgba(46,125,110,0) 2px);background-size:54px 54px;opacity:.48}
    .watermark{position:absolute;z-index:0;right:28px;top:130px;width:1320px;color:#2E7D6E;font:900 150px/1 Mono,monospace;letter-spacing:-.06em;text-align:right;opacity:.12;white-space:nowrap}
    .registration{position:absolute;z-index:2;color:#2E7D6E;font:800 20px Mono,monospace;letter-spacing:.06em}
    .registration.top-left{left:368px;top:28px}.registration.bottom-right{right:136px;top:28px}
    .ambient-dot{position:absolute;z-index:1;width:18px;height:18px;border:4px solid #6653A6;transform:rotate(45deg)}
    .dot-a{right:68px;top:72px}.dot-b{right:116px;top:72px;border-color:#D89B38}
    .rail{position:relative;z-index:5;padding:58px 38px;background:#17212B;color:#F3F1EB;border-right:2px solid #365056}
    .brand{display:flex;gap:16px;align-items:center;margin-bottom:70px}
    .brand i{width:20px;height:20px;background:#6653A6;transform:rotate(45deg);border-radius:2px}
    .brand b{font-size:24px;letter-spacing:-.02em}.brand small{display:block;margin-top:8px;color:#9EC8C4;font-size:17px}
    .rail ol{list-style:none;margin:0;padding:0;display:grid;gap:18px}
    .rail li{display:flex;align-items:center;gap:18px;min-height:64px;padding:0 16px;border-left:4px solid rgba(40,126,121,0);color:#B7C3C4;font-size:24px}
    .rail li span{font:18px Mono,monospace;color:#7FA2A2}
    .rail li.active{background:#263B43;border-left-color:#D89B38;color:#F3F1EB}
    .rail li.active span{color:#D89B38}
    .count{position:absolute;left:50px;bottom:66px;color:#D89B38;font:900 54px Mono,monospace;font-variant-numeric:tabular-nums}
    .count span{font-size:19px;color:#AAB8B9}
    .stage{position:relative;z-index:4;padding:58px 76px 214px;overflow:hidden}
    .stage header{height:172px}.kicker{color:#2E7D6E;font-size:24px;font-weight:800}
    .stage h2{max-width:1320px;margin:15px 0 0;font-size:50px;line-height:1.18;letter-spacing:-.035em}
    .visual-shell{position:relative;height:500px;padding:38px 44px;border:2px solid #91A39F;border-radius:7px;background:rgba(248,247,242,.96);overflow:hidden;box-shadow:0 14px 0 rgba(23,33,43,.08)}
    .points{position:absolute;left:76px;right:76px;bottom:176px;display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:0;padding:0;list-style:none}
    .points li{position:relative;min-height:66px;padding:17px 22px 17px 50px;background:#1D3038;border-left:5px solid #D89B38;color:#F3F1EB;font-size:22px;line-height:1.4}
    .points li:before{content:"";position:absolute;left:22px;top:27px;width:10px;height:10px;border-radius:50%;background:#D89B38}
    .node{position:relative;display:grid;place-items:center;min-width:160px;min-height:96px;padding:13px;border:2px solid #688580;border-radius:7px;background:#EEF3EF;text-align:center;font-size:25px;font-weight:900;line-height:1.2}
    .node small{font-size:17px;font-weight:500;color:#5C6E6C}.node.mapper{border-color:#6653A6;background:#EEEAF8}.node.jdbc-node{border-color:#4A73A7;background:#EAF0F8}.node.yellow{border-color:#D89B38;background:#FFF5DF}.node.database{background:#17212B;color:#F3F1EB}.node.database small{color:#F3F1EB}
    code{font-family:Mono,monospace;font-variant-ligatures:none}
    .caption-band{position:absolute;z-index:30;left:330px;right:0;bottom:0;height:146px;background:#17212B;border-top:3px solid #385653}
    .caption-stage{position:absolute;z-index:31;left:410px;right:80px;bottom:25px;height:92px;display:grid;place-items:center}
    .caption{position:absolute;max-width:1360px;padding:15px 32px;border:2px solid #52706E;border-radius:7px;background:#22343C;color:#F7F4ED;text-align:center;font-size:34px;line-height:1.38;font-weight:650;opacity:0;visibility:hidden}
    .progress{position:absolute;z-index:40;left:330px;right:0;top:0;height:8px;background:#C7CCC8}.progress i{display:block;width:100%;height:100%;background:linear-gradient(90deg,#6653A6,#D89B38,#2E7D6E,#4A73A7);transform-origin:left;transform:scaleX(0)}
    .hook-flow{height:310px;display:grid;grid-template-columns:1.45fr 100px .65fr 100px 1.65fr;align-items:center;gap:16px}
    .code-card,.sql-card{position:relative;min-height:170px;padding:28px;border:2px solid #688580;background:#17212B;color:#F3F1EB}
    .code-card span,.sql-card span,.sql-template span,.bound-sql>span,.prepared>span,.method-card span,.statement-id span,.object-card>span{display:block;margin-bottom:24px;color:#9EC8C4;font:700 18px Mono,monospace;letter-spacing:.08em}
    .code-card code,.sql-card code{font-size:24px;line-height:1.55}.sql-card{border-color:#4A73A7}.sql-card i{position:absolute;right:24px;bottom:-24px;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:#D89B38;color:#17212B;font:900 28px Mono,monospace}
    .flow-arrow,.route-arrow{color:#6653A6;text-align:center;font:800 19px Mono,monospace}.flow-arrow:after,.route-arrow:after{content:"→";display:block;margin-top:10px;font-size:38px}
    .mystery{display:grid;place-items:center;gap:8px}.mystery b{display:grid;place-items:center;width:110px;height:110px;border:4px dashed #6653A6;border-radius:50%;color:#6653A6;font:900 58px Mono,monospace}.mystery span{font-size:20px;font-weight:800}
    .trace-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:34px}.trace-strip span{padding:17px;border-top:4px solid #2E7D6E;background:#E7ECE8;text-align:center;font:700 18px Mono,monospace}
    .position-grid{height:100%;display:grid;grid-template-columns:1fr 1fr;gap:34px}.compare-column{padding:26px 32px;border:2px solid #78908C;background:#F9F8F3}.compare-column h3{margin:0 0 25px;font-size:30px}.compare-column.jdbc h3{color:#4A73A7}.compare-column.mybatis{border-color:#6653A6}.compare-column.mybatis h3{color:#6653A6}
    .step-list{display:grid;gap:10px}.step-list span{position:relative;padding:13px 18px;background:#E7ECE8;font-size:21px}.step-list span:not(:last-child):after{content:"↓";position:absolute;right:20px;color:#4A73A7}
    .compact-flow{display:grid;grid-template-columns:1fr 44px 1fr 44px 1fr;align-items:center;gap:8px;margin-top:54px}.compact-flow code{padding:28px 12px;border:2px solid #688580;background:#EEF3EF;text-align:center;font-size:21px}.compact-flow b{text-align:center;color:#6653A6;font-size:30px}.stamp{margin:55px auto 0;width:88%;padding:18px;border:4px double #6653A6;color:#6653A6;text-align:center;font:900 21px Mono,monospace;transform:rotate(-2deg)}
    .pipeline-main,.execution-line,.summary-chain{display:flex;align-items:center;justify-content:space-between;gap:18px}.pipeline-main{height:250px}.pipeline-main .node{flex:1}.pipeline-main .node:not(:last-child):after,.execution-line .node:not(:last-child):after,.summary-chain .node:not(:last-child):after{content:"→";position:absolute;right:-29px;z-index:3;color:#6653A6;font-size:29px}
    .handler-row{display:grid;grid-template-columns:1fr 1fr;gap:28px}.handler{display:flex;align-items:center;justify-content:space-between;padding:22px 28px;border:2px solid #2E7D6E;background:#E8F0ED}.handler b{font:800 21px Mono,monospace}.handler span{font-size:20px}
    .config-flow{height:330px;display:grid;grid-template-columns:1.15fr 110px 1.2fr 110px 1.25fr;align-items:center;gap:12px}.source-stack,.mapped-stack{display:grid;gap:13px}.source-stack div,.mapped-stack div{padding:18px;border:2px solid #78908C;background:#FFF;font:700 19px Mono,monospace}.source-stack div:nth-child(2){transform:translateX(20px);border-color:#6653A6}.source-stack div:nth-child(3){transform:translateX(40px)}
    .wide-arrow{color:#6653A6;text-align:center;font:800 22px Mono,monospace}.configuration{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:28px;border:3px solid #2E7D6E;background:#E8F0ED}.configuration b{grid-column:1/-1;font-size:28px}.configuration span{padding:12px;background:#FFF;text-align:center;font:700 17px Mono,monospace}.mapped-stack div{border-color:#4A73A7}.mapped-stack b,.mapped-stack small{display:block}.mapped-stack small{margin-top:7px;color:#4A73A7;font-size:17px}.index-key{display:flex;align-items:center;gap:24px;padding:18px 24px;background:#17212B;color:#F3F1EB}.index-key span{color:#D89B38;font:800 18px Mono,monospace}.index-key code{font-size:22px}
    .proxy-route{height:315px;display:grid;grid-template-columns:1.35fr 100px .9fr 100px 1.65fr;align-items:center;gap:16px}.method-card,.statement-id{padding:28px;border:2px solid #688580;background:#17212B;color:#F3F1EB}.method-card code,.statement-id code{font-size:22px;line-height:1.5}.statement-id{border-color:#6653A6}.proxy-box{display:grid;gap:12px;padding:28px;border:3px solid #6653A6;background:#EEEAF8;text-align:center}.proxy-box b{font-size:27px}.proxy-box span{padding:10px;background:#FFF;font-size:18px}.delegate-bar{display:flex;align-items:center;justify-content:space-between;padding:21px 28px;background:#263B43;color:#F3F1EB}.delegate-bar b{font:800 22px Mono,monospace}.delegate-bar span{font-size:20px}
    .sql-assembly{height:325px;display:grid;grid-template-columns:1.05fr 1.15fr .9fr;gap:24px}.sql-template,.bound-sql,.prepared{position:relative;padding:25px;border:2px solid #78908C;background:#17212B;color:#F3F1EB}.sql-template code,.bound-sql code{font-size:20px;line-height:1.72}.bound-sql{border-color:#D89B38}.prepared{border-color:#4A73A7}.token{position:absolute;right:22px;bottom:20px;padding:10px 16px;background:#D89B38;color:#17212B;font:900 18px Mono,monospace}.bind-row{display:grid;gap:20px;margin-top:58px}.bind-row code{padding:18px;background:#EAF0F8;color:#17212B;font-size:21px}.bind-row b{color:#9EC8C4;font:800 20px Mono,monospace}.parameter-rules{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:24px}.parameter-rules>div{display:flex;align-items:center;gap:25px;padding:16px 22px;border:2px solid #2E7D6E;background:#E8F0ED}.parameter-rules b{font:900 23px Mono,monospace}.parameter-rules span{font-size:20px}.parameter-rules .danger{border-color:#C45145;background:#EEEAF8;color:#8F302A}
    .executor-strategies{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.strategy{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border:2px solid #78908C;background:#FFF}.strategy b{color:#6653A6;font:900 22px Mono,monospace}.strategy span{font-size:19px}.execution-line{height:265px}.execution-line .node{flex:1}.execution-line .phase{min-width:130px}.execution-line .yellow{border-color:#D89B38}.execution-line .blue{border-color:#4A73A7}.driver-label{padding:17px;background:#4A73A7;color:#FFF;text-align:center;font:800 20px Mono,monospace;letter-spacing:.05em}
    .result-flow{height:330px;display:grid;grid-template-columns:1.2fr .95fr 1fr;gap:24px}.result-table{align-self:center;border:2px solid #78908C;background:#FFF}.tr{display:grid;grid-template-columns:.8fr 1.2fr 1fr}.tr span{padding:16px;border-right:1px solid #AAB7B4;border-bottom:1px solid #AAB7B4;font:700 18px Mono,monospace}.tr.head{background:#263B43;color:#FFF}.mapping-rules{display:grid;align-content:center;gap:13px;padding:24px;border:2px solid #2E7D6E;background:#E8F0ED}.mapping-rules b{font-size:28px;color:#2E7D6E}.mapping-rules span{padding:12px;background:#FFF;font:700 18px Mono,monospace}.object-card{padding:26px;border:2px solid #6653A6;background:#17212B;color:#F3F1EB}.object-card code{font-size:20px;line-height:1.55}.result-note{display:flex;justify-content:space-between;align-items:center;padding:18px 24px;background:#263B43;color:#F3F1EB}.result-note b{color:#D89B38;font:900 21px Mono,monospace}.result-note span{font-size:20px}
    .session-lanes{display:grid;gap:22px}.lane{display:grid;grid-template-columns:280px 1fr;align-items:center;gap:24px}.lane>b{color:#4A73A7;font:800 18px Mono,monospace}.tx{display:grid;grid-template-columns:120px 1fr 140px;align-items:center;border:2px solid #2E7D6E;background:#E8F0ED}.tx span,.tx strong{padding:20px;text-align:center}.tx span{background:#263B43;color:#FFF;font:800 18px Mono,monospace}.tx strong{font-size:23px}.session-choice{display:grid;grid-template-columns:1fr 1.25fr;gap:24px;margin-top:42px}.session-choice>div{display:flex;align-items:center;justify-content:space-between;min-height:104px;padding:24px 28px}.wrong{border:3px solid #C45145;background:#EEEAF8}.wrong span{padding:10px;background:#C45145;color:#FFF;font:900 17px Mono,monospace}.right{border:3px solid #2E7D6E;background:#E8F0ED}.right span{font-size:20px}.session-choice b{font-size:24px}
    .cache-stack{display:grid;gap:22px}.cache-layer{display:grid;grid-template-columns:260px 1fr 180px;align-items:center;min-height:110px;padding:20px 26px;border:3px solid #2E7D6E;background:#E8F0ED}.cache-layer.namespace{margin-left:80px;border-color:#6653A6;background:#EEEAF8}.cache-layer div span,.cache-layer div b{display:block}.cache-layer div span{font:800 16px Mono,monospace}.cache-layer div b{margin-top:8px;font-size:26px}.cache-layer code{font-size:19px}.cache-layer i{padding:12px;background:#17212B;color:#FFF;text-align:center;font:700 17px Mono,monospace}.cache-events{display:grid;grid-template-columns:.75fr 1.15fr 1.45fr;gap:18px;margin-top:30px}.event{display:flex;align-items:center;gap:18px;padding:18px;border:2px solid #78908C;background:#FFF}.event b{color:#6653A6;font:900 20px Mono,monospace}.event span{font-size:18px}.event.flush b{color:#C45145}.event.boundary b{color:#2E7D6E}
    .risk-board{height:335px;display:grid;grid-template-columns:1fr 1.2fr 1fr;grid-template-rows:1fr 1fr;gap:18px}.risk-card{display:grid;grid-template-columns:130px 1fr;align-items:center;padding:22px;border:2px solid #78908C;background:#FFF}.risk-card b{color:#C45145;font:900 28px Mono,monospace}.risk-card span{font-size:20px}.risk-card strong{grid-column:1/-1;margin-top:12px;padding-top:12px;border-top:2px solid #D4D9D5;color:#697977;font:800 17px Mono,monospace}.risk-card.injection{grid-row:1/3;border-color:#C45145;background:#EEEAF8}.risk-card.nplus{grid-column:2}.risk-card.rows{grid-column:2}.risk-card.plan{grid-column:3;grid-row:1/3;border-color:#4A73A7;background:#EAF0F8}.diagnostic-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:28px}.diagnostic-strip span{padding:16px;background:#263B43;color:#FFF;text-align:center;font-size:20px}
    .summary-chain{height:265px}.summary-chain .node{flex:1}.summary-boundaries{display:grid;grid-template-columns:1fr 1fr;gap:26px}.summary-boundaries>div{display:grid;grid-template-columns:110px 1fr;align-items:center;min-height:112px;padding:22px 26px;border:3px solid #2E7D6E;background:#E8F0ED}.summary-boundaries .not-fit{border-color:#C45145;background:#EEEAF8}.summary-boundaries b{font-size:26px}.summary-boundaries span{font-size:21px;line-height:1.4}
  </style>
</head>
<body>
  <div id="jpa-video" data-composition-id="jpa-video" data-width="1920" data-height="1080" data-start="0" data-duration="${timeline.duration.toFixed(3)}">
    ${scenes}
    <div class="progress"><i></i></div>
    <div class="caption-band"></div>
    <div class="caption-stage">${captions}</div>
    <audio class="clip" id="narration" data-start="0" data-duration="${timeline.duration.toFixed(3)}" data-track-index="3" src="assets/audio/narration.wav"></audio>
  </div>
  <script>
    const data=${JSON.stringify(timeline)};
    const tl=gsap.timeline({paused:true});
    const entrancePatterns=[
      {x:-24,y:0,scale:1,opacity:0,ease:"power3.out",duration:.58},
      {x:22,y:0,scale:1,opacity:0,ease:"expo.out",duration:.52},
      {x:0,y:18,scale:.98,opacity:0,ease:"back.out(1.25)",duration:.62},
      {x:0,y:-14,scale:1,opacity:0,ease:"sine.out",duration:.48}
    ];
    data.scenes.forEach((scene,index)=>{
      const sceneEl=document.querySelector("#scene-"+index);
      const start=index===0?.18:scene.start+.08;
      const anims=[...sceneEl.querySelectorAll(".anim")];
      anims.forEach((el,itemIndex)=>{
        const p=entrancePatterns[itemIndex%entrancePatterns.length];
        tl.fromTo(el,{x:p.x,y:p.y,scale:p.scale,opacity:0},{x:0,y:0,scale:1,opacity:1,duration:p.duration,ease:p.ease,immediateRender:false},start+Math.min(itemIndex*.035,.42));
      });
      const grid=sceneEl.querySelector(".grid-drift");
      const dotA=sceneEl.querySelector(".dot-a");
      const dotB=sceneEl.querySelector(".dot-b");
      const cycles=Math.max(1,Math.ceil(scene.duration/3.2)-1);
      tl.fromTo(grid,{x:0,y:0},{x:22,y:14,duration:3.2,ease:"sine.inOut",repeat:cycles,yoyo:true,immediateRender:false},scene.start);
      tl.fromTo(dotA,{rotation:45,scale:1},{rotation:135,scale:1.18,duration:2.4,ease:"sine.inOut",repeat:Math.max(1,Math.ceil(scene.duration/2.4)-1),yoyo:true,immediateRender:false},scene.start);
      tl.fromTo(dotB,{y:0},{y:12,duration:2.8,ease:"sine.inOut",repeat:Math.max(1,Math.ceil(scene.duration/2.8)-1),yoyo:true,immediateRender:false},scene.start);
      if(index<data.scenes.length-1){
        const next=document.querySelector("#scene-"+(index+1));
        const transitionStart=Math.max(scene.end, data.scenes[index+1].start-.28);
        tl.to(sceneEl,{opacity:0,duration:.55,ease:"power2.inOut",overwrite:"auto"},transitionStart);
        tl.fromTo(next,{opacity:0},{opacity:1,duration:.55,ease:"power2.inOut",overwrite:"auto",immediateRender:false},transitionStart);
      }
    });
    data.captions.forEach((cue,index)=>{
      const el="#caption-"+index;
      tl.fromTo(el,{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:.12,ease:"power3.out",immediateRender:false},cue.start);
      tl.to(el,{autoAlpha:0,y:-4,duration:.12,ease:"power2.in"},Math.max(cue.start,cue.end-.12));
      tl.set(el,{autoAlpha:0,visibility:"hidden"},cue.end);
    });
    tl.to(".progress i",{scaleX:1,duration:data.duration,ease:"none"},0);
    const lastScene=document.querySelector("#scene-"+(data.scenes.length-1));
    tl.to(lastScene,{opacity:0,duration:.8,ease:"power1.in"},Math.max(0,data.duration-.8));
    window.__timelines=window.__timelines||{};
    window.__timelines["jpa-video"]=tl;
  </script>
</body>
</html>`;
}

const scenes = parseScript();
if (scenes.length !== meta.length) {
  throw new Error(`script scenes ${scenes.length} != metadata ${meta.length}`);
}
const timeline = prepareAudio(scenes);
fs.writeFileSync(path.join(DATA, "timeline.json"), JSON.stringify(timeline, null, 2) + "\n");
fs.writeFileSync(path.join(ROOT, "index.html"), buildHtml(timeline));
console.log(
  `Built ${timeline.scenes.length} scenes, ${timeline.captions.length} semantic captions, ${timeline.duration.toFixed(2)}s`,
);

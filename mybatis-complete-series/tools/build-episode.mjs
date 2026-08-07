// Shared renderer for the complete MyBatis explainer series.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const AUDIO = path.join(ROOT, "assets", "audio");
const DATA = path.join(ROOT, "assets", "data");
const OUTPUT = path.join(ROOT, "output");
const PROJECT_CONFIG_FILE = path.join(ROOT, "project-config.json");
const project = fs.existsSync(PROJECT_CONFIG_FILE)
  ? JSON.parse(fs.readFileSync(PROJECT_CONFIG_FILE, "utf8"))
  : {};
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-8%";
const PITCH = "-12Hz";
const GAP = 0.24;

const chapters = project.chapters ?? ["入口与定位", "映射与执行", "会话与缓存", "边界与实践"];
const defaultMeta = [
  {
    chapter: 0,
    kicker: "真实调用",
    title: "接口没有实现类，为什么数据库仍会执行 SQL",
    type: "hook",
    points: ["方法调用被代理接管", "参数最终进入预编译 SQL"],
  },
  {
    chapter: 0,
    kicker: "框架定位",
    title: "MyBatis 保留 SQL 控制，减少 JDBC 样板代码",
    type: "position",
    points: ["SQL 仍由开发者设计", "映射、执行与资源管理被统一"],
  },
  {
    chapter: 0,
    kicker: "核心地图",
    title: "一条查询会经过代理、会话、执行器与 JDBC",
    type: "pipeline",
    points: ["入口是 Mapper 动态代理", "出口仍是 JDBC 与数据库"],
  },
  {
    chapter: 1,
    kicker: "启动阶段",
    title: "配置先被整理成可快速查找的 MappedStatement",
    type: "config",
    points: ["XML 与注解在启动期解析", "namespace + id 成为语句索引"],
  },
  {
    chapter: 1,
    kicker: "方法路由",
    title: "MapperProxy 把接口方法转换成语句标识",
    type: "proxy",
    points: ["全限定接口名加方法名", "代理再委托 SqlSession 执行"],
  },
  {
    chapter: 1,
    kicker: "SQL 装配",
    title: "井号绑定参数，美元符号直接拼接文本",
    type: "params",
    points: ["#{id} 生成 ? 占位符", "${order} 必须限制输入范围"],
  },
  {
    chapter: 1,
    kicker: "真实执行",
    title: "Executor 选择策略，StatementHandler 驱动 JDBC",
    type: "executor",
    points: ["SIMPLE、REUSE、BATCH 各有语义", "prepare、bind、execute 仍由 JDBC 完成"],
  },
  {
    chapter: 1,
    kicker: "结果映射",
    title: "ResultSet 经 ResultMap 与 TypeHandler 变成对象",
    type: "result",
    points: ["列名映射到属性", "复杂关联需要显式控制查询方式"],
  },
  {
    chapter: 2,
    kicker: "生命周期",
    title: "DefaultSqlSession 不能跨线程共享",
    type: "session",
    points: ["会话应限制在请求或事务范围", "Spring 模板绑定当前事务会话"],
  },
  {
    chapter: 2,
    kicker: "缓存边界",
    title: "一级缓存属于会话，二级缓存属于 namespace",
    type: "cache",
    points: ["本地缓存默认作用于整个 SqlSession", "二级缓存显式启用并服从事务"],
  },
  {
    chapter: 3,
    kicker: "生产风险",
    title: "慢 SQL、N+1 与文本拼接不会被框架自动消除",
    type: "risks",
    points: ["同时观察 SQL 次数、行数和执行计划", "事务范围决定一致性与资源占用"],
  },
  {
    chapter: 3,
    kicker: "完整模型",
    title: "MyBatis 管理映射链路，但不替代数据库设计",
    type: "summary",
    points: ["接口 → 映射 → 参数 → JDBC → 对象", "适合需要精细控制 SQL 的系统"],
  },
];
const meta = project.scenes ?? defaultMeta;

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
    definition: `
      <div class="definition-layout">
        <div class="definition-side java anim"><span>JAVA APPLICATION</span><b>业务对象</b><code>User · Order · Product</code></div>
        <div class="definition-core anim"><i>MYBATIS</i><h3>持久层框架</h3><div><span>参数绑定</span><span>语句执行</span><span>结果映射</span><span>会话协作</span></div></div>
        <div class="definition-side db anim"><span>RELATIONAL DATABASE</span><b>表、行与 SQL</b><code>SELECT · INSERT · UPDATE</code></div>
      </div>
      <div class="definition-rule anim"><b>开发者控制 SQL</b><span>MyBatis 集中管理 SQL 与 Java 代码之间的转换</span></div>`,
    layers: `
      <div class="layer-stack">
        <div class="layer request anim"><span>WEB</span><b>Controller</b><small>接收请求</small></div>
        <div class="layer service anim"><span>BUSINESS</span><b>Service</b><small>编排业务</small></div>
        <div class="layer mapper-layer anim"><span>DATA ACCESS</span><b>Mapper</b><small>Java 方法入口</small></div>
        <div class="layer mybatis-layer anim"><span>PERSISTENCE</span><b>MyBatis</b><small>映射与执行</small></div>
        <div class="layer jdbc-layer anim"><span>DRIVER</span><b>JDBC</b><small>连接与语句</small></div>
        <div class="layer db-layer anim"><span>DATABASE</span><b>RDBMS</b><small>计划、索引、事务</small></div>
      </div>
      <div class="layer-boundary anim"><span>向上接收 Java 方法和参数</span><b>MYBATIS POSITION</b><span>向下调用 JDBC 与数据库</span></div>`,
    components: `
      <div class="component-map">
        <div class="component mapper-c anim"><b>Mapper</b><span>调用入口</span></div>
        <div class="component sql-c anim"><b>XML / 注解 / DSL</b><span>SQL 描述</span></div>
        <div class="component config-c anim"><b>Configuration</b><span>设置与映射注册表</span></div>
        <div class="component session-c anim"><b>SqlSession</b><span>执行与事务入口</span></div>
        <div class="component executor-c anim"><b>Executor</b><span>查询与更新策略</span></div>
        <div class="component handlers-c anim"><b>Handlers</b><span>语句 · 参数 · 结果</span></div>
        <div class="component type-c anim"><b>TypeHandler</b><span>Java ↔ JDBC 类型</span></div>
      </div>
      <div class="component-spine anim"><span>配置期</span><i></i><span>运行期</span></div>`,
    operations: `
      <div class="operation-board">
        <div class="crud-ring anim"><div><b>SELECT</b><span>查询</span></div><div><b>INSERT</b><span>插入</span></div><div><b>UPDATE</b><span>更新</span></div><div><b>DELETE</b><span>删除</span></div></div>
        <div class="operation-extended">
          <div class="op anim"><b>CALL</b><span>存储过程</span></div>
          <div class="op anim"><b>KEY</b><span>生成主键</span></div>
          <div class="op anim"><b>BATCH</b><span>批量更新</span></div>
          <div class="op anim"><b>CURSOR</b><span>流式读取</span></div>
        </div>
      </div>
      <div class="mapping-range anim"><span>基础类型 / Map / 普通对象</span><i>→</i><span>一对一 / 一对多 / 多层对象</span></div>`,
    authoring: `
      <div class="authoring-sources">
        <div class="author-source xml anim"><b>Mapper XML</b><code>&lt;select id="find"&gt;</code></div>
        <div class="author-source annotation anim"><b>Annotation</b><code>@Select("...")</code></div>
        <div class="author-source provider anim"><b>Provider</b><code>@SelectProvider</code></div>
        <div class="author-source builder anim"><b>SQL Builder</b><code>new SQL()...</code></div>
        <div class="author-source dsl anim"><b>Dynamic SQL</b><code>select(...).from(...)</code></div>
        <div class="author-target anim"><span data-layout-allow-overflow>RUNTIME OUTPUT</span><b>SQL 文本</b><i>+</i><b>参数列表</b></div>
      </div>
      <div class="dynamic-tags anim"><span>if</span><span>choose</span><span>where</span><span>set</span><span>foreach</span></div>`,
    overview_flow: `
      <div class="overview-flow">
        <div class="overview-node anim"><span>01</span><b>Mapper 方法</b><small>Java 调用</small></div>
        <div class="overview-node proxy-o anim"><span>02</span><b>动态代理</b><small>定位映射语句</small></div>
        <div class="overview-node bound-o anim"><span>03</span><b>BoundSql</b><small>SQL + 参数</small></div>
        <div class="overview-node jdbc-o anim"><span>04</span><b>JDBC</b><small>绑定并执行</small></div>
        <div class="overview-node db-o anim"><span>05</span><b>Database</b><small>返回结果集</small></div>
        <div class="overview-node object-o anim"><span>06</span><b>Java Object</b><small>ResultMap 创建</small></div>
      </div>
      <div class="overview-handlers anim"><span>ParameterHandler</span><i>TypeHandler</i><span>ResultSetHandler</span></div>`,
    mapping_scope: `
      <div class="mapping-scope">
        <div class="source-table anim"><div class="thead"><span>user_id</span><span>user_name</span><span>role_id</span></div><div><span>7</span><span>Ada</span><span>2</span></div><div><span>8</span><span>Linus</span><span>1</span></div></div>
        <div class="mapping-engine anim"><b>ResultMap</b><span>自动匹配</span><span>构造器</span><span>association</span><span>collection</span><span>discriminator</span></div>
        <div class="object-tree anim"><b>User</b><ul><li>id: 7</li><li>name: Ada</li><li>role: Role</li><li>orders: List</li></ul></div>
      </div>
      <div class="mapping-footer anim"><span>数据库：行与列</span><i>结构转换</i><span>Java：对象与集合</span></div>`,
    runtime: `
      <div class="runtime-layout">
        <div class="runtime-core anim"><span>RUNTIME</span><b>SqlSession</b><i>事务范围内的执行上下文</i></div>
        <div class="runtime-item cache-r anim"><b>L1 / L2 CACHE</b><span>会话级与 namespace 级</span></div>
        <div class="runtime-item executor-r anim"><b>EXECUTOR</b><span>SIMPLE · REUSE · BATCH</span></div>
        <div class="runtime-item plugin-r anim"><b>PLUGIN</b><span>拦截核心执行点</span></div>
        <div class="runtime-item log-r anim"><b>LOGGING</b><span>语句 · 参数 · 结果数量</span></div>
      </div>
      <div class="runtime-warning anim"><b>一致性边界</b><span>缓存、批处理和插件都必须服从事务语义</span></div>`,
    spring: `
      <div class="spring-map">
        <div class="spring-container anim"><span>SPRING CONTAINER</span><div><b>DataSource</b><b>TransactionManager</b><b>Mapper Bean</b></div></div>
        <div class="spring-factory anim"><b>SqlSessionFactory</b><span>由 MyBatis-Spring 创建</span></div>
        <div class="spring-template anim"><b>SqlSessionTemplate</b><span>线程安全 · 绑定当前事务</span></div>
        <div class="spring-mapper anim"><b>UserMapper</b><span>注入 Service</span></div>
      </div>
      <div class="boot-strip anim"><b>Spring Boot Starter</b><span>识别 DataSource</span><span>扫描 Mapper</span><span>装配常用组件</span></div>`,
    ecosystem: `
      <div class="ecosystem-map">
        <div class="ecosystem-core anim"><span>CORE</span><b>MyBatis 3</b><small>映射与执行内核</small></div>
        <div class="ecosystem-arm spring-e anim"><b>MyBatis-Spring</b><span>事务与容器集成</span></div>
        <div class="ecosystem-arm boot-e anim"><b>Boot Starter</b><span>自动装配</span></div>
        <div class="ecosystem-arm generator-e anim"><b>Generator</b><span>生成模型与基础 CRUD</span></div>
        <div class="ecosystem-arm dynamic-e anim"><b>Dynamic SQL</b><span>Java / Kotlin 类型安全 DSL</span></div>
      </div>
      <div class="ecosystem-rule anim"><span>核心框架</span><i>≠</i><span>Spring 集成</span><i>≠</i><span>代码生成与 DSL 工具</span></div>`,
    boundaries: `
      <div class="boundary-layout">
        <div class="inside anim"><span>MYBATIS 负责</span><b>SQL 映射</b><b>参数绑定</b><b>语句执行</b><b>结果转换</b></div>
        <div class="boundary-line anim"><i></i><b>责任边界</b><i></i></div>
        <div class="outside">
          <div class="outside-item anim"><b>INDEX</b><span>索引与执行计划</span></div>
          <div class="outside-item anim"><b>TX MODEL</b><span>事务边界设计</span></div>
          <div class="outside-item anim"><b>SECURITY</b><span>输入约束与注入防护</span></div>
          <div class="outside-item anim"><b>OBSERVE</b><span>容量、慢 SQL 与监控</span></div>
        </div>
      </div>
      <div class="boundary-risk anim"><span>全表扫描</span><span>SQL 注入</span><span>N + 1</span><span>长事务</span></div>`,
    roadmap: `
      <div class="roadmap-track">
        <div class="roadmap-stage basics anim"><span>01</span><b>配置与语句</b><small>参数 · 动态 SQL</small></div>
        <div class="roadmap-stage mapping-rm anim"><span>02</span><b>结果映射</b><small>关联 · 集合 · 游标</small></div>
        <div class="roadmap-stage kernel-rm anim"><span>03</span><b>执行内核</b><small>代理 · BoundSql · Handler</small></div>
        <div class="roadmap-stage engineering-rm anim"><span>04</span><b>工程实践</b><small>缓存 · 插件 · Spring · 生态</small></div>
      </div>
      <div class="roadmap-count anim"><b>28</b><span>集完整学习路线</span><i>从会用，到理解，再到生产落地</i></div>`,
    hook: `
      <div class="hook-flow">
        <div class="code-card anim"><span>JAVA</span><code>userMapper.findById(7)</code></div>
        <div class="flow-arrow anim">调用</div>
        <div class="mystery anim"><b>?</b><span>接口代理</span></div>
        <div class="flow-arrow anim">执行</div>
        <div class="sql-card anim"><span>DATABASE</span><code>SELECT * FROM user WHERE id = ?</code><i>7</i></div>
      </div>
      <div class="trace-strip anim"><span>method call</span><span>statement id</span><span>prepared SQL</span><span>result object</span></div>`,
    position: `
      <div class="position-grid">
        <div class="compare-column jdbc anim">
          <h3>直接 JDBC</h3>
          <div class="step-list"><span>获取连接</span><span>创建语句</span><span>绑定参数</span><span>遍历 ResultSet</span><span>释放资源</span></div>
        </div>
        <div class="compare-column mybatis anim">
          <h3>MyBatis</h3>
          <div class="compact-flow"><code>Mapper 方法</code><b>→</b><code>SQL 映射</code><b>→</b><code>Java 对象</code></div>
          <div class="stamp">SQL CONTROL STAYS WITH YOU</div>
        </div>
      </div>`,
    pipeline: `
      <div class="pipeline-main">
        ${node("Mapper<br><small>动态代理</small>", "mapper")}
        ${node("SqlSession", "session-node")}
        ${node("Executor", "executor-node")}
        ${node("Statement<br><small>Handler</small>", "statement")}
        ${node("JDBC", "jdbc-node")}
        ${node("Database", "database")}
      </div>
      <div class="handler-row">
        <div class="handler anim"><b>ParameterHandler</b><span>Java 值 → JDBC 参数</span></div>
        <div class="handler anim"><b>ResultSetHandler</b><span>结果集 → Java 对象</span></div>
      </div>`,
    config: `
      <div class="config-flow">
        <div class="source-stack anim"><div>mybatis-config.xml</div><div>UserMapper.xml</div><div>@Select / @Results</div></div>
        <div class="wide-arrow anim">解析 →</div>
        <div class="configuration anim"><b>Configuration</b><span>settings</span><span>typeHandlers</span><span>mappers</span></div>
        <div class="wide-arrow anim">登记 →</div>
        <div class="mapped-stack anim"><div><b>MappedStatement</b><small>selectUser</small></div><div><b>MappedStatement</b><small>updateUser</small></div></div>
      </div>
      <div class="index-key anim"><span>KEY</span><code>com.demo.UserMapper.findById</code></div>`,
    proxy: `
      <div class="proxy-route">
        <div class="method-card anim"><span>INTERFACE METHOD</span><code>User findById(long id)</code></div>
        <div class="route-arrow anim">intercept</div>
        <div class="proxy-box anim"><b>MapperProxy</b><span>方法缓存</span><span>参数整理</span></div>
        <div class="route-arrow anim">lookup</div>
        <div class="statement-id anim"><span>STATEMENT ID</span><code>com.demo.UserMapper.findById</code></div>
      </div>
      <div class="delegate-bar anim"><b>SqlSession.selectOne</b><span>MappedStatement + parameter</span></div>`,
    params: `
      <div class="sql-assembly">
        <div class="sql-template anim"><span>DYNAMIC SQL</span><code>SELECT * FROM user<br>WHERE id = #{id}<br>ORDER BY \${order}</code></div>
        <div class="bound-sql anim"><span>BOUND SQL</span><code>SELECT * FROM user<br>WHERE id = ?<br>ORDER BY created_at</code><div class="token">id = 7</div></div>
        <div class="prepared anim"><span>PREPARED STATEMENT</span><div class="bind-row"><code>setLong(1, 7)</code><b>TypeHandler</b></div></div>
      </div>
      <div class="parameter-rules"><div class="safe anim"><b>#{id}</b><span>占位符 + 参数绑定</span></div><div class="danger anim"><b>\${order}</b><span>文本替换，输入必须受控</span></div></div>`,
    executor: `
      <div class="executor-strategies">
        <div class="strategy anim"><b>SIMPLE</b><span>每次新建语句</span></div>
        <div class="strategy anim"><b>REUSE</b><span>复用 PreparedStatement</span></div>
        <div class="strategy anim"><b>BATCH</b><span>批量累积更新</span></div>
      </div>
      <div class="execution-line">
        ${node("Executor", "executor-node")}
        ${node("prepare", "phase")}
        ${node("bind", "phase yellow")}
        ${node("execute", "phase blue")}
        ${node("Database", "database")}
      </div>
      <div class="driver-label anim">JDBC DRIVER · CONNECTION · PREPARED STATEMENT</div>`,
    result: `
      <div class="result-flow">
        <div class="result-table anim"><div class="tr head"><span>user_id</span><span>user_name</span><span>status</span></div><div class="tr"><span>7</span><span>Ada</span><span>ACTIVE</span></div><div class="tr"><span>8</span><span>Linus</span><span>LOCKED</span></div></div>
        <div class="mapping-rules anim"><b>ResultMap</b><span>user_id → userId</span><span>user_name → userName</span><span>status → UserStatus</span></div>
        <div class="object-card anim"><span>JAVA OBJECT</span><code>User {<br>&nbsp;userId: 7,<br>&nbsp;userName: "Ada",<br>&nbsp;status: ACTIVE<br>}</code></div>
      </div>
      <div class="result-note anim"><b>TypeHandler</b><span>负责 JDBC 类型与 Java 类型之间的读取和转换</span></div>`,
    session: `
      <div class="session-lanes">
        <div class="lane anim"><b>REQUEST A / THREAD 17</b><div class="tx"><span>BEGIN</span><strong>SqlSession A</strong><span>COMMIT</span></div></div>
        <div class="lane anim"><b>REQUEST B / THREAD 24</b><div class="tx"><span>BEGIN</span><strong>SqlSession B</strong><span>ROLLBACK</span></div></div>
      </div>
      <div class="session-choice">
        <div class="wrong anim"><b>DefaultSqlSession 单例共享</b><span>NOT THREAD SAFE</span></div>
        <div class="right anim"><b>SqlSessionTemplate</b><span>按当前 Spring 事务选择真实会话</span></div>
      </div>`,
    cache: `
      <div class="cache-stack">
        <div class="cache-layer local anim"><div><span>L1 / LOCAL CACHE</span><b>SqlSession</b></div><code>statement + parameter + rowBounds</code><i>SESSION scope</i></div>
        <div class="cache-layer namespace anim"><div><span>L2 / NAMESPACE CACHE</span><b>UserMapper</b></div><code>&lt;cache/&gt; explicit opt-in</code><i>transactional</i></div>
      </div>
      <div class="cache-events">
        <div class="event hit anim"><b>HIT</b><span>相同语句与参数</span></div>
        <div class="event flush anim"><b>FLUSH</b><span>update / commit / rollback / close</span></div>
        <div class="event boundary anim"><b>BOUNDARY</b><span>不要把缓存当成数据库一致性替代品</span></div>
      </div>`,
    risks: `
      <div class="risk-board">
        <div class="risk-card injection anim"><b>\${text}</b><span>外部文本直接拼接</span><strong>SQL INJECTION</strong></div>
        <div class="risk-card nplus anim"><b>1 + N</b><span>关联对象逐条查询</span><strong>QUERY COUNT ↑</strong></div>
        <div class="risk-card rows anim"><b>500K ROWS</b><span>结果集过大</span><strong>MEMORY / NETWORK</strong></div>
        <div class="risk-card plan anim"><b>EXPLAIN</b><span>框架日志之外仍要看执行计划</span><strong>DATABASE EVIDENCE</strong></div>
      </div>
      <div class="diagnostic-strip anim"><span>SQL 次数</span><span>返回行数</span><span>索引与计划</span><span>事务范围</span></div>`,
    summary: `
      <div class="summary-chain">
        ${node("Mapper<br><small>接口调用</small>", "mapper")}
        ${node("Mapped<br><small>Statement</small>", "statement")}
        ${node("BoundSql<br><small>参数列表</small>", "yellow")}
        ${node("Executor<br><small>JDBC 执行</small>", "jdbc-node")}
        ${node("ResultMap<br><small>对象映射</small>", "session-node")}
      </div>
      <div class="summary-boundaries">
        <div class="fit anim"><b>适合</b><span>SQL 复杂、需要精细控制、重视可观测性</span></div>
        <div class="not-fit anim"><b>不负责</b><span>自动优化 SQL、替代索引设计、消除事务复杂度</span></div>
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
    <div class="watermark anim" data-layout-ignore data-layout-allow-occlusion data-layout-allow-overlap>${scene.type === "params" ? "BOUND SQL" : scene.type.toUpperCase()}</div>
    <div class="registration top-left anim">${esc(project.registrationLeft ?? "MYBATIS / TRACE")} ${String(scene.index + 1).padStart(2, "0")}</div>
    <div class="registration bottom-right anim">${esc(project.registrationRight ?? "1920 × 1080 · SQL MAPPING")}</div>
    <div class="ambient-dot dot-a"></div><div class="ambient-dot dot-b"></div>
    <aside class="rail">
      <div class="brand anim"><i></i><div><b>${esc(project.brandTitle ?? "MYBATIS / 调用链")}</b><small>${esc(project.brandSubtitle ?? "接口如何变成 SQL")}</small></div></div>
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
  <title>${esc(project.title ?? "MyBatis 是怎么把一个接口变成 SQL 的？")}</title>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
  <style>
    @font-face{font-family:PF;src:local("PingFang SC")}
    @font-face{font-family:Mono;src:local("SF Mono")}
    @font-face{font-family:"Microsoft YaHei";src:local("Microsoft YaHei")}
    *{box-sizing:border-box}
    html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#172126;font-family:PF,"Microsoft YaHei",sans-serif;color:#172126}
    #mybatis-video{position:relative;width:1920px;height:1080px;overflow:hidden;background:#F2F0EA}
    .scene{position:absolute;inset:0;display:grid;grid-template-columns:330px 1fr;overflow:hidden;background-color:#F2F0EA;opacity:0}
    #scene-0{opacity:1}
    .grid-drift{position:absolute;inset:-80px;background-image:linear-gradient(rgba(40,126,121,.16) 2px,rgba(40,126,121,0) 2px),linear-gradient(90deg,rgba(40,126,121,.16) 2px,rgba(40,126,121,0) 2px);background-size:54px 54px;opacity:.48}
    .watermark{position:absolute;z-index:0;right:28px;top:130px;width:1320px;color:#287E79;font:900 150px/1 Mono,monospace;letter-spacing:-.06em;text-align:right;opacity:.12;white-space:nowrap}
    .registration{position:absolute;z-index:2;color:#287E79;font:800 20px Mono,monospace;letter-spacing:.06em}
    .registration.top-left{left:368px;top:28px}.registration.bottom-right{right:136px;top:28px}
    .ambient-dot{position:absolute;z-index:1;width:18px;height:18px;border:4px solid #B84A3A;transform:rotate(45deg)}
    .dot-a{right:68px;top:72px}.dot-b{right:116px;top:72px;border-color:#E7B64D}
    .rail{position:relative;z-index:5;padding:58px 38px;background:#172126;color:#F2F0EA;border-right:2px solid #365056}
    .brand{display:flex;gap:16px;align-items:center;margin-bottom:70px}
    .brand i{width:20px;height:20px;background:#B84A3A;transform:rotate(45deg);border-radius:2px}
    .brand b{font-size:24px;letter-spacing:-.02em}.brand small{display:block;margin-top:8px;color:#9EC8C4;font-size:17px}
    .rail ol{list-style:none;margin:0;padding:0;display:grid;gap:18px}
    .rail li{display:flex;align-items:center;gap:18px;min-height:64px;padding:0 16px;border-left:4px solid rgba(40,126,121,0);color:#B7C3C4;font-size:24px}
    .rail li span{font:18px Mono,monospace;color:#7FA2A2}
    .rail li.active{background:#263B3E;border-left-color:#E7B64D;color:#F2F0EA}
    .rail li.active span{color:#E7B64D}
    .count{position:absolute;left:50px;bottom:66px;color:#E7B64D;font:900 54px Mono,monospace;font-variant-numeric:tabular-nums}
    .count span{font-size:19px;color:#AAB8B9}
    .stage{position:relative;z-index:4;padding:58px 76px 214px;overflow:hidden}
    .stage header{height:172px}.kicker{color:#287E79;font-size:24px;font-weight:800}
    .stage h2{max-width:1320px;margin:15px 0 0;font-size:50px;line-height:1.18;letter-spacing:-.035em}
    .visual-shell{position:relative;height:500px;padding:38px 44px;border:2px solid #91A39F;border-radius:7px;background:rgba(248,247,242,.96);overflow:hidden;box-shadow:0 14px 0 rgba(23,33,38,.08)}
    .points{position:absolute;left:76px;right:76px;bottom:176px;display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:0;padding:0;list-style:none}
    .points li{position:relative;min-height:66px;padding:17px 22px 17px 50px;background:#1D3033;border-left:5px solid #E7B64D;color:#F2F0EA;font-size:22px;line-height:1.4}
    .points li:before{content:"";position:absolute;left:22px;top:27px;width:10px;height:10px;border-radius:50%;background:#E7B64D}
    .node{position:relative;display:grid;place-items:center;min-width:160px;min-height:96px;padding:13px;border:2px solid #688580;border-radius:7px;background:#EEF3EF;text-align:center;font-size:25px;font-weight:900;line-height:1.2}
    .node small{font-size:17px;font-weight:500;color:#5D706E}.node.mapper{border-color:#B84A3A;background:#FFF0EA}.node.jdbc-node{border-color:#4D72A8;background:#EAF0F8}.node.yellow{border-color:#E7B64D;background:#FFF7D9}.node.database{background:#172126;color:#F2F0EA}.node.database small{color:#F2F0EA}
    code{font-family:Mono,monospace;font-variant-ligatures:none}
    .caption-band{position:absolute;z-index:30;left:330px;right:0;bottom:0;height:146px;background:#172126;border-top:3px solid #385653}
    .caption-stage{position:absolute;z-index:31;left:410px;right:80px;bottom:25px;height:92px;display:grid;place-items:center}
    .caption{position:absolute;max-width:1360px;padding:15px 32px;border:2px solid #52706E;border-radius:7px;background:#223338;color:#F7F4ED;text-align:center;font-size:34px;line-height:1.38;font-weight:650;opacity:0;visibility:hidden}
    .progress{position:absolute;z-index:40;left:330px;right:0;top:0;height:8px;background:#C7CCC8}.progress i{display:block;width:100%;height:100%;background:linear-gradient(90deg,#B84A3A,#E7B64D,#287E79,#4D72A8);transform-origin:left;transform:scaleX(0)}
    .hook-flow{height:310px;display:grid;grid-template-columns:1.45fr 100px .65fr 100px 1.65fr;align-items:center;gap:16px}
    .code-card,.sql-card{position:relative;min-height:170px;padding:28px;border:2px solid #688580;background:#172126;color:#F2F0EA}
    .code-card span,.sql-card span,.sql-template span,.bound-sql>span,.prepared>span,.method-card span,.statement-id span,.object-card>span{display:block;margin-bottom:24px;color:#9EC8C4;font:700 18px Mono,monospace;letter-spacing:.08em}
    .code-card code,.sql-card code{font-size:24px;line-height:1.55}.sql-card{border-color:#4D72A8}.sql-card i{position:absolute;right:24px;bottom:-24px;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:#E7B64D;color:#172126;font:900 28px Mono,monospace}
    .flow-arrow,.route-arrow{color:#B84A3A;text-align:center;font:800 19px Mono,monospace}.flow-arrow:after,.route-arrow:after{content:"→";display:block;margin-top:10px;font-size:38px}
    .mystery{display:grid;place-items:center;gap:8px}.mystery b{display:grid;place-items:center;width:110px;height:110px;border:4px dashed #B84A3A;border-radius:50%;color:#B84A3A;font:900 58px Mono,monospace}.mystery span{font-size:20px;font-weight:800}
    .trace-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:34px}.trace-strip span{padding:17px;border-top:4px solid #287E79;background:#E7ECE8;text-align:center;font:700 18px Mono,monospace}
    .position-grid{height:100%;display:grid;grid-template-columns:1fr 1fr;gap:34px}.compare-column{padding:26px 32px;border:2px solid #78908C;background:#F9F8F3}.compare-column h3{margin:0 0 25px;font-size:30px}.compare-column.jdbc h3{color:#4D72A8}.compare-column.mybatis{border-color:#B84A3A}.compare-column.mybatis h3{color:#B84A3A}
    .step-list{display:grid;gap:10px}.step-list span{position:relative;padding:13px 18px;background:#E7ECE8;font-size:21px}.step-list span:not(:last-child):after{content:"↓";position:absolute;right:20px;color:#4D72A8}
    .compact-flow{display:grid;grid-template-columns:1fr 44px 1fr 44px 1fr;align-items:center;gap:8px;margin-top:54px}.compact-flow code{padding:28px 12px;border:2px solid #688580;background:#EEF3EF;text-align:center;font-size:21px}.compact-flow b{text-align:center;color:#B84A3A;font-size:30px}.stamp{margin:55px auto 0;width:88%;padding:18px;border:4px double #B84A3A;color:#B84A3A;text-align:center;font:900 21px Mono,monospace;transform:rotate(-2deg)}
    .pipeline-main,.execution-line,.summary-chain{display:flex;align-items:center;justify-content:space-between;gap:18px}.pipeline-main{height:250px}.pipeline-main .node{flex:1}.pipeline-main .node:not(:last-child):after,.execution-line .node:not(:last-child):after,.summary-chain .node:not(:last-child):after{content:"→";position:absolute;right:-29px;z-index:3;color:#B84A3A;font-size:29px}
    .handler-row{display:grid;grid-template-columns:1fr 1fr;gap:28px}.handler{display:flex;align-items:center;justify-content:space-between;padding:22px 28px;border:2px solid #287E79;background:#E8F0ED}.handler b{font:800 21px Mono,monospace}.handler span{font-size:20px}
    .config-flow{height:330px;display:grid;grid-template-columns:1.15fr 110px 1.2fr 110px 1.25fr;align-items:center;gap:12px}.source-stack,.mapped-stack{display:grid;gap:13px}.source-stack div,.mapped-stack div{padding:18px;border:2px solid #78908C;background:#FFF;font:700 19px Mono,monospace}.source-stack div:nth-child(2){transform:translateX(20px);border-color:#B84A3A}.source-stack div:nth-child(3){transform:translateX(40px)}
    .wide-arrow{color:#B84A3A;text-align:center;font:800 22px Mono,monospace}.configuration{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:28px;border:3px solid #287E79;background:#E8F0ED}.configuration b{grid-column:1/-1;font-size:28px}.configuration span{padding:12px;background:#FFF;text-align:center;font:700 17px Mono,monospace}.mapped-stack div{border-color:#4D72A8}.mapped-stack b,.mapped-stack small{display:block}.mapped-stack small{margin-top:7px;color:#4D72A8;font-size:17px}.index-key{display:flex;align-items:center;gap:24px;padding:18px 24px;background:#172126;color:#F2F0EA}.index-key span{color:#E7B64D;font:800 18px Mono,monospace}.index-key code{font-size:22px}
    .proxy-route{height:315px;display:grid;grid-template-columns:1.35fr 100px .9fr 100px 1.65fr;align-items:center;gap:16px}.method-card,.statement-id{padding:28px;border:2px solid #688580;background:#172126;color:#F2F0EA}.method-card code,.statement-id code{font-size:22px;line-height:1.5}.statement-id{border-color:#B84A3A}.proxy-box{display:grid;gap:12px;padding:28px;border:3px solid #B84A3A;background:#FFF0EA;text-align:center}.proxy-box b{font-size:27px}.proxy-box span{padding:10px;background:#FFF;font-size:18px}.delegate-bar{display:flex;align-items:center;justify-content:space-between;padding:21px 28px;background:#263B3E;color:#F2F0EA}.delegate-bar b{font:800 22px Mono,monospace}.delegate-bar span{font-size:20px}
    .sql-assembly{height:325px;display:grid;grid-template-columns:1.05fr 1.15fr .9fr;gap:24px}.sql-template,.bound-sql,.prepared{position:relative;padding:25px;border:2px solid #78908C;background:#172126;color:#F2F0EA}.sql-template code,.bound-sql code{font-size:20px;line-height:1.72}.bound-sql{border-color:#E7B64D}.prepared{border-color:#4D72A8}.token{position:absolute;right:22px;bottom:20px;padding:10px 16px;background:#E7B64D;color:#172126;font:900 18px Mono,monospace}.bind-row{display:grid;gap:20px;margin-top:58px}.bind-row code{padding:18px;background:#EAF0F8;color:#172126;font-size:21px}.bind-row b{color:#9EC8C4;font:800 20px Mono,monospace}.parameter-rules{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:24px}.parameter-rules>div{display:flex;align-items:center;gap:25px;padding:16px 22px;border:2px solid #287E79;background:#E8F0ED}.parameter-rules b{font:900 23px Mono,monospace}.parameter-rules span{font-size:20px}.parameter-rules .danger{border-color:#B7463E;background:#FFF0EA;color:#8F302A}
    .executor-strategies{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.strategy{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border:2px solid #78908C;background:#FFF}.strategy b{color:#B84A3A;font:900 22px Mono,monospace}.strategy span{font-size:19px}.execution-line{height:265px}.execution-line .node{flex:1}.execution-line .phase{min-width:130px}.execution-line .yellow{border-color:#E7B64D}.execution-line .blue{border-color:#4D72A8}.driver-label{padding:17px;background:#4D72A8;color:#FFF;text-align:center;font:800 20px Mono,monospace;letter-spacing:.05em}
    .result-flow{height:330px;display:grid;grid-template-columns:1.2fr .95fr 1fr;gap:24px}.result-table{align-self:center;border:2px solid #78908C;background:#FFF}.tr{display:grid;grid-template-columns:.8fr 1.2fr 1fr}.tr span{padding:16px;border-right:1px solid #AAB7B4;border-bottom:1px solid #AAB7B4;font:700 18px Mono,monospace}.tr.head{background:#263B3E;color:#FFF}.mapping-rules{display:grid;align-content:center;gap:13px;padding:24px;border:2px solid #287E79;background:#E8F0ED}.mapping-rules b{font-size:28px;color:#287E79}.mapping-rules span{padding:12px;background:#FFF;font:700 18px Mono,monospace}.object-card{padding:26px;border:2px solid #B84A3A;background:#172126;color:#F2F0EA}.object-card code{font-size:20px;line-height:1.55}.result-note{display:flex;justify-content:space-between;align-items:center;padding:18px 24px;background:#263B3E;color:#F2F0EA}.result-note b{color:#E7B64D;font:900 21px Mono,monospace}.result-note span{font-size:20px}
    .session-lanes{display:grid;gap:22px}.lane{display:grid;grid-template-columns:280px 1fr;align-items:center;gap:24px}.lane>b{color:#4D72A8;font:800 18px Mono,monospace}.tx{display:grid;grid-template-columns:120px 1fr 140px;align-items:center;border:2px solid #287E79;background:#E8F0ED}.tx span,.tx strong{padding:20px;text-align:center}.tx span{background:#263B3E;color:#FFF;font:800 18px Mono,monospace}.tx strong{font-size:23px}.session-choice{display:grid;grid-template-columns:1fr 1.25fr;gap:24px;margin-top:42px}.session-choice>div{display:flex;align-items:center;justify-content:space-between;min-height:104px;padding:24px 28px}.wrong{border:3px solid #B7463E;background:#FFF0EA}.wrong span{padding:10px;background:#B7463E;color:#FFF;font:900 17px Mono,monospace}.right{border:3px solid #287E79;background:#E8F0ED}.right span{font-size:20px}.session-choice b{font-size:24px}
    .cache-stack{display:grid;gap:22px}.cache-layer{display:grid;grid-template-columns:260px 1fr 180px;align-items:center;min-height:110px;padding:20px 26px;border:3px solid #287E79;background:#E8F0ED}.cache-layer.namespace{margin-left:80px;border-color:#B84A3A;background:#FFF0EA}.cache-layer div span,.cache-layer div b{display:block}.cache-layer div span{font:800 16px Mono,monospace}.cache-layer div b{margin-top:8px;font-size:26px}.cache-layer code{font-size:19px}.cache-layer i{padding:12px;background:#172126;color:#FFF;text-align:center;font:700 17px Mono,monospace}.cache-events{display:grid;grid-template-columns:.75fr 1.15fr 1.45fr;gap:18px;margin-top:30px}.event{display:flex;align-items:center;gap:18px;padding:18px;border:2px solid #78908C;background:#FFF}.event b{color:#B84A3A;font:900 20px Mono,monospace}.event span{font-size:18px}.event.flush b{color:#B7463E}.event.boundary b{color:#287E79}
    .risk-board{height:335px;display:grid;grid-template-columns:1fr 1.2fr 1fr;grid-template-rows:1fr 1fr;gap:18px}.risk-card{display:grid;grid-template-columns:130px 1fr;align-items:center;padding:22px;border:2px solid #78908C;background:#FFF}.risk-card b{color:#B7463E;font:900 28px Mono,monospace}.risk-card span{font-size:20px}.risk-card strong{grid-column:1/-1;margin-top:12px;padding-top:12px;border-top:2px solid #D4D9D5;color:#697977;font:800 17px Mono,monospace}.risk-card.injection{grid-row:1/3;border-color:#B7463E;background:#FFF0EA}.risk-card.nplus{grid-column:2}.risk-card.rows{grid-column:2}.risk-card.plan{grid-column:3;grid-row:1/3;border-color:#4D72A8;background:#EAF0F8}.diagnostic-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:28px}.diagnostic-strip span{padding:16px;background:#263B3E;color:#FFF;text-align:center;font-size:20px}
    .summary-chain{height:265px}.summary-chain .node{flex:1}.summary-boundaries{display:grid;grid-template-columns:1fr 1fr;gap:26px}.summary-boundaries>div{display:grid;grid-template-columns:110px 1fr;align-items:center;min-height:112px;padding:22px 26px;border:3px solid #287E79;background:#E8F0ED}.summary-boundaries .not-fit{border-color:#B7463E;background:#FFF0EA}.summary-boundaries b{font-size:26px}.summary-boundaries span{font-size:21px;line-height:1.4}
    .definition-layout{height:330px;display:grid;grid-template-columns:1fr 1.12fr 1fr;align-items:center;gap:28px}.definition-side{min-height:210px;padding:28px;border:2px solid #78908C;background:#FFF}.definition-side span{color:#4B6EA3;font:800 17px Mono,monospace}.definition-side b{display:block;margin:30px 0 22px;font-size:31px}.definition-side code{font-size:18px}.definition-side.db{border-color:#4D72A8;background:#EAF0F8}.definition-core{min-height:280px;padding:28px;border:4px solid #B84A3A;background:#172126;color:#FFF;text-align:center}.definition-core i{color:#E7B64D;font:800 17px Mono,monospace}.definition-core h3{margin:20px 0 24px;font-size:36px}.definition-core div{display:grid;grid-template-columns:1fr 1fr;gap:12px}.definition-core span{padding:12px;background:#263B3E;font-size:18px}.definition-rule{display:flex;justify-content:space-between;align-items:center;padding:20px 28px;background:#E8F0ED;border-left:5px solid #287E79}.definition-rule b{font-size:23px;color:#B84A3A}.definition-rule span{font-size:20px}
    .layer-stack{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;height:325px;align-items:center}.layer{position:relative;min-height:190px;padding:23px 16px;border:2px solid #78908C;background:#FFF;text-align:center}.layer:not(:last-child):after{content:"→";position:absolute;right:-23px;top:76px;z-index:3;color:#B84A3A;font-size:30px}.layer span{font:800 15px Mono,monospace;color:#6A817D}.layer b{display:block;margin:27px 0 18px;font-size:25px}.layer small{font-size:17px}.layer.mybatis-layer{min-height:250px;border:4px solid #B84A3A;background:#FFF0EA}.layer.jdbc-layer{border-color:#4D72A8;background:#EAF0F8}.layer.db-layer{background:#172126;color:#FFF}.layer-boundary{display:grid;grid-template-columns:1fr 260px 1fr;align-items:center;padding:18px;background:#263B3E;color:#FFF;text-align:center}.layer-boundary b{color:#E7B64D;font:900 18px Mono,monospace}.layer-boundary span{font-size:19px}
    .component-map{height:370px;display:grid;grid-template-columns:1fr 1.1fr 1fr;grid-template-rows:1fr 1fr 1fr;gap:16px}.component{display:flex;align-items:center;justify-content:space-between;padding:20px 24px;border:2px solid #78908C;background:#FFF}.component b{font:800 21px Mono,monospace}.component span{font-size:17px}.config-c{grid-column:2;grid-row:1/3;display:grid;align-content:center;text-align:center;border:4px solid #287E79;background:#E8F0ED}.config-c b{font-size:28px}.session-c{grid-column:2;grid-row:3;border-color:#B84A3A;background:#FFF0EA}.executor-c{grid-column:3;grid-row:1}.handlers-c{grid-column:3;grid-row:2}.type-c{grid-column:3;grid-row:3}.component-spine{display:flex;align-items:center;gap:18px;margin-top:22px;color:#6A817D}.component-spine i{height:3px;flex:1;background:linear-gradient(90deg,#287E79,#B84A3A,#4D72A8)}.component-spine span{font:800 18px Mono,monospace}
    .operation-board{height:350px;display:grid;grid-template-columns:1.15fr 1fr;gap:35px}.crud-ring{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:22px;border:4px solid #B84A3A;background:#FFF0EA}.crud-ring div,.op{display:flex;align-items:center;justify-content:space-between;padding:22px;background:#FFF;border:2px solid #78908C}.crud-ring b,.op b{font:900 21px Mono,monospace;color:#B84A3A}.crud-ring span,.op span{font-size:19px}.operation-extended{display:grid;grid-template-columns:1fr 1fr;gap:16px}.op{border-color:#4D72A8;background:#EAF0F8}.op b{color:#4D72A8}.mapping-range{display:grid;grid-template-columns:1fr 70px 1fr;align-items:center;margin-top:26px;padding:17px;background:#263B3E;color:#FFF;text-align:center;font-size:20px}.mapping-range i{color:#E7B64D;font-size:30px}
    .authoring-sources{height:360px;display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:16px}.author-source{padding:20px;border:2px solid #78908C;background:#FFF}.author-source b{display:block;margin-bottom:20px;font-size:21px}.author-source code{font-size:17px;color:#287E79}.author-target{grid-column:3;grid-row:1/3;display:grid;align-content:center;gap:18px;padding:30px;border:4px solid #B84A3A;background:#172126;color:#FFF;text-align:center}.author-target span{color:#E7B64D;font:800 17px Mono,monospace}.author-target b{padding:17px;background:#263B3E;font-size:26px}.author-target i{font-size:26px;color:#E7B64D}.dynamic-tags{display:flex;justify-content:center;gap:18px;margin-top:25px}.dynamic-tags span{padding:11px 24px;background:#E8F0ED;border:2px solid #287E79;font:800 18px Mono,monospace}
    .overview-flow{height:330px;display:flex;align-items:center;justify-content:space-between;gap:14px}.overview-node{position:relative;flex:1;min-height:180px;padding:24px 15px;border:2px solid #78908C;background:#FFF;text-align:center}.overview-node:not(:last-child):after{content:"→";position:absolute;right:-23px;top:72px;z-index:3;color:#B84A3A;font-size:30px}.overview-node span{display:grid;place-items:center;margin:auto;width:42px;height:42px;border-radius:50%;background:#172126;color:#FFF;font:800 17px Mono,monospace}.overview-node b{display:block;margin:25px 0 16px;font-size:22px}.overview-node small{font-size:17px}.proxy-o,.bound-o{border-color:#B84A3A;background:#FFF0EA}.jdbc-o,.db-o{border-color:#4D72A8;background:#EAF0F8}.object-o{border-color:#287E79;background:#E8F0ED}.overview-handlers{display:flex;justify-content:center;align-items:center;gap:25px;padding:18px;background:#263B3E;color:#FFF}.overview-handlers span{font:800 19px Mono,monospace}.overview-handlers i{color:#E7B64D;font-size:19px}
    .mapping-scope{height:345px;display:grid;grid-template-columns:1.15fr .95fr .9fr;gap:25px}.source-table{align-self:center;border:2px solid #78908C;background:#FFF}.source-table>div{display:grid;grid-template-columns:1fr 1.3fr 1fr}.source-table span{padding:16px;border-right:1px solid #BCC6C2;border-bottom:1px solid #BCC6C2;font:700 17px Mono,monospace}.source-table .thead{background:#263B3E;color:#FFF}.mapping-engine{display:grid;align-content:center;gap:10px;padding:22px;border:4px solid #287E79;background:#E8F0ED}.mapping-engine b{font-size:29px;color:#287E79}.mapping-engine span{padding:10px;background:#FFF;font-size:17px}.object-tree{padding:25px;border:2px solid #B84A3A;background:#172126;color:#FFF}.object-tree b{color:#E7B64D;font:900 26px Mono,monospace}.object-tree ul{margin:23px 0 0;padding-left:24px;font:19px/1.7 Mono,monospace}.mapping-footer{display:grid;grid-template-columns:1fr 160px 1fr;align-items:center;margin-top:25px;padding:18px;background:#263B3E;color:#FFF;text-align:center;font-size:20px}.mapping-footer i{color:#E7B64D}
    .runtime-layout{height:355px;display:grid;grid-template-columns:1.15fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:18px}.runtime-core{grid-row:1/3;display:grid;align-content:center;padding:32px;border:4px solid #B84A3A;background:#172126;color:#FFF}.runtime-core span{color:#E7B64D;font:800 18px Mono,monospace}.runtime-core b{margin:28px 0;font-size:36px}.runtime-core i{font-size:19px;line-height:1.5}.runtime-item{padding:24px;border:2px solid #78908C;background:#FFF}.runtime-item b{display:block;margin-bottom:24px;color:#287E79;font:900 20px Mono,monospace}.runtime-item span{font-size:19px}.executor-r{border-color:#4D72A8;background:#EAF0F8}.plugin-r{border-color:#B84A3A;background:#FFF0EA}.runtime-warning{display:flex;justify-content:space-between;align-items:center;margin-top:24px;padding:18px 26px;background:#263B3E;color:#FFF}.runtime-warning b{color:#E7B64D;font-size:22px}.runtime-warning span{font-size:20px}
    .spring-map{height:350px;display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:18px}.spring-container{grid-row:1/3;padding:26px;border:4px solid #287E79;background:#E8F0ED}.spring-container>span{font:800 18px Mono,monospace;color:#267873}.spring-container div{display:grid;gap:15px;margin-top:30px}.spring-container b{padding:18px;background:#FFF;text-align:center;font-size:20px}.spring-factory,.spring-template,.spring-mapper{display:grid;align-content:center;padding:24px;border:2px solid #78908C;background:#FFF}.spring-factory b,.spring-template b,.spring-mapper b{margin-bottom:16px;font:800 22px Mono,monospace}.spring-template{border-color:#B84A3A;background:#FFF0EA}.spring-mapper{grid-column:3;grid-row:1/3;border-color:#4D72A8;background:#EAF0F8}.boot-strip{display:flex;align-items:center;gap:30px;margin-top:25px;padding:18px 24px;background:#172126;color:#FFF}.boot-strip b{color:#E7B64D;font:800 20px Mono,monospace}.boot-strip span{padding-left:25px;border-left:2px solid #52696A;font-size:19px}
    .ecosystem-map{height:355px;position:relative}.ecosystem-core{position:absolute;left:50%;top:50%;width:280px;height:190px;transform:translate(-50%,-50%);display:grid;place-items:center;align-content:center;border:4px solid #B84A3A;background:#172126;color:#FFF;z-index:2}.ecosystem-core span{color:#E7B64D;font:800 17px Mono,monospace}.ecosystem-core b{margin:18px 0;font-size:31px}.ecosystem-core small{font-size:17px}.ecosystem-arm{position:absolute;width:300px;padding:22px;border:2px solid #78908C;background:#FFF}.ecosystem-arm b{display:block;margin-bottom:15px;font:800 20px Mono,monospace}.ecosystem-arm span{font-size:18px}.spring-e{left:90px;top:28px}.boot-e{right:90px;top:28px}.generator-e{left:90px;bottom:28px}.dynamic-e{right:90px;bottom:28px}.ecosystem-rule{display:flex;justify-content:center;gap:22px;padding:18px;background:#263B3E;color:#FFF;font-size:20px}.ecosystem-rule i{color:#E7B64D;font-size:23px}
    .boundary-layout{height:350px;display:grid;grid-template-columns:1fr 120px 1.25fr;gap:22px}.inside{display:grid;align-content:center;grid-template-columns:1fr 1fr;gap:14px;padding:25px;border:4px solid #B84A3A;background:#FFF0EA}.inside span{grid-column:1/-1;color:#B84A3A;font:900 18px Mono,monospace}.inside b{padding:18px;background:#FFF;text-align:center;font-size:19px}.boundary-line{display:grid;place-items:center;grid-template-rows:1fr auto 1fr;color:#B7463E}.boundary-line i{width:3px;height:100%;background:#B7463E}.boundary-line b{writing-mode:vertical-rl;font-size:20px}.outside{display:grid;grid-template-columns:1fr 1fr;gap:16px}.outside-item{padding:22px;border:2px solid #78908C;background:#FFF}.outside-item b{display:block;margin-bottom:20px;color:#4D72A8;font:900 20px Mono,monospace}.outside-item span{font-size:18px}.boundary-risk{display:flex;justify-content:center;gap:16px;margin-top:24px}.boundary-risk span{padding:12px 25px;background:#B7463E;color:#FFF;font:800 18px Mono,monospace}
    .roadmap-track{height:310px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;align-items:center}.roadmap-stage{position:relative;min-height:220px;padding:28px 20px;border:2px solid #78908C;background:#FFF;text-align:center}.roadmap-stage:not(:last-child):after{content:"→";position:absolute;right:-26px;top:90px;color:#B84A3A;font-size:32px;z-index:3}.roadmap-stage span{font:900 18px Mono,monospace;color:#B74A3A}.roadmap-stage b{display:block;margin:28px 0 20px;font-size:25px}.roadmap-stage small{font-size:18px;line-height:1.5}.mapping-rm{border-color:#287E79;background:#E8F0ED}.kernel-rm{border-color:#4D72A8;background:#EAF0F8}.engineering-rm{border-color:#B84A3A;background:#FFF0EA}.roadmap-count{display:grid;grid-template-columns:110px 240px 1fr;align-items:center;margin-top:24px;padding:16px 25px;background:#172126;color:#FFF}.roadmap-count b{color:#E7B64D;font:900 42px Mono,monospace}.roadmap-count span{font-size:22px}.roadmap-count i{text-align:right;color:#9EC8C4;font-size:19px}
  </style>
</head>
<body>
  <div id="mybatis-video" data-composition-id="mybatis-video" data-width="1920" data-height="1080" data-start="0" data-duration="${timeline.duration.toFixed(3)}">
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
    window.__timelines["mybatis-video"]=tl;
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

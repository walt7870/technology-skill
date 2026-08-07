import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const blogPublicDir = "/Users/niu/project/blog/docs/public/python/concurrency";
const projectFigureDir = path.join(root, "assets/figures");
const articleDir = path.join(root, "articles");

const figures = [
  {
    ep: "01",
    file: "01-find-the-bottleneck-before-concurrency.md",
    slug: "ep01-bottleneck-evidence-chain",
    alt: "并发选型前的瓶颈证据链",
    title: "并发选型前的瓶颈证据链",
    subtitle: "先让慢可复现，再定位阶段、采集资源指标，最后把证据翻译成并发模型。",
    type: "flow",
    nodes: [
      { title: "baseline", lines: ["固定输入和参数", "记录总耗时 / 成功率", "形成可复现实验"] },
      { title: "stage probe", lines: ["拆扫描 / 转码 / API", "记录每阶段耗时", "定位最慢段"] },
      { title: "system metrics", lines: ["top / iostat / nvidia-smi", "CPU、磁盘、GPU、内存", "找最先到上限的资源"] },
      { title: "profiler & logs", lines: ["py-spy / cProfile", "API 429 / timeout", "stderr / 队列长度"] },
      { title: "模型选择", lines: ["I/O → 线程池/asyncio", "CPU → 进程池/原生库", "API/GPU → 限流和队列"] },
    ],
    controls: ["time.perf_counter", "py-spy", "cProfile", "iostat", "nvidia-smi", "p95 / error_rate"],
  },
  {
    ep: "02",
    file: "02-concurrency-parallelism-async-pipeline.md",
    slug: "ep02-four-concepts-map",
    alt: "并发、并行、异步和流水线的关系图",
    title: "四个概念回答四类问题",
    subtitle: "并发讲任务组织，并行讲算力，异步讲等待让出，流水线讲阶段协作。",
    type: "matrix",
    nodes: [
      { title: "并发", lines: ["多个任务交错推进", "重点：调度和等待", "例：同时处理多个文件"] },
      { title: "并行", lines: ["多个核心真正同时算", "重点：CPU/GPU 资源", "例：多进程特征提取"] },
      { title: "异步", lines: ["等待时让出控制权", "重点：事件循环", "例：高并发 API 请求"] },
      { title: "流水线", lines: ["多阶段分工协作", "重点：队列和背压", "例：采集→VAD→ASR"] },
    ],
    controls: ["问题不同", "工具不同", "指标不同", "不要混用词"],
  },
  {
    ep: "03",
    file: "03-python-concurrency-tool-map.md",
    slug: "ep03-tool-selection-map",
    alt: "Python 并发工具选型地图",
    title: "Python 并发工具选型地图",
    subtitle: "工具不是性能排行榜，而是资源瓶颈到工程控制的映射。",
    type: "hub",
    nodes: [
      { title: "ThreadPoolExecutor", lines: ["阻塞 I/O", "文件 / 网络 / 命令等待"] },
      { title: "asyncio", lines: ["高并发网络", "连接、超时、取消"] },
      { title: "ProcessPoolExecutor", lines: ["CPU 密集", "绕开默认 GIL 限制"] },
      { title: "Queue / Pipeline", lines: ["多阶段任务", "背压、状态、恢复"] },
      { title: "外部命令池", lines: ["ffmpeg / 压缩", "退出码和临时文件"] },
    ],
    controls: ["先诊断", "再选型", "后限流", "最后压测"],
  },
  {
    ep: "04",
    file: "04-threadpool-practice.md",
    slug: "ep04-threadpool-lifecycle",
    alt: "线程池任务生命周期",
    title: "线程池任务生命周期",
    subtitle: "线程池能叠等待时间，但必须控制提交、异常和结果收敛。",
    type: "flow",
    nodes: [
      { title: "提交任务", lines: ["明确输入列表", "限制 max_workers", "避免无限 submit"] },
      { title: "等待 I/O", lines: ["请求 / 文件 / 命令", "线程在等待中释放主流程"] },
      { title: "收集结果", lines: ["as_completed", "逐个处理完成状态", "不要只等全部结束"] },
      { title: "异常归档", lines: ["记录失败输入", "保留 traceback", "支持重试"] },
      { title: "指标复盘", lines: ["吞吐、错误率", "CPU/内存/连接数", "调整并发上限"] },
    ],
    controls: ["max_workers", "timeout", "as_completed", "future.exception", "retry list"],
  },
  {
    ep: "05",
    file: "05-thread-safety-shared-state.md",
    slug: "ep05-shared-state-strategies",
    alt: "线程安全共享状态策略图",
    title: "线程安全：先减少共享，再谈加锁",
    subtitle: "结果写错通常不是任务没完成，而是共享状态没有边界。",
    type: "matrix",
    nodes: [
      { title: "无共享", lines: ["每个任务返回结果", "主线程统一合并", "最容易验证"] },
      { title: "单写入者", lines: ["worker 只产生日志/结果", "writer 负责落盘", "天然避免写冲突"] },
      { title: "锁保护", lines: ["只保护临界区", "锁粒度要小", "关注死锁和性能"] },
      { title: "不可变数据", lines: ["配置只读", "输入对象不修改", "减少状态推理成本"] },
    ],
    controls: ["Queue", "Lock", "dataclass(frozen)", "single writer"],
  },
  {
    ep: "06",
    file: "06-asyncio-event-loop-model.md",
    slug: "ep06-event-loop-model",
    alt: "asyncio 事件循环模型图",
    title: "asyncio 速度来自等待时让出控制权",
    subtitle: "事件循环不是让 CPU 变快，而是在 I/O 等待期间调度其他协程继续推进。",
    type: "cycle",
    nodes: [
      { title: "创建 Task", lines: ["任务进入事件循环", "等待调度"] },
      { title: "运行到 await", lines: ["发起 I/O", "主动让出控制权"] },
      { title: "等待事件", lines: ["socket / timer / subprocess", "期间不阻塞循环"] },
      { title: "恢复执行", lines: ["I/O 就绪", "继续处理结果"] },
      { title: "完成或异常", lines: ["返回值 / timeout", "状态被收束"] },
    ],
    controls: ["await", "Task", "timeout", "gather", "Semaphore"],
  },
  {
    ep: "07",
    file: "07-async-task-orchestration.md",
    slug: "ep07-async-task-state-machine",
    alt: "异步任务编排状态机",
    title: "异步任务编排状态机",
    subtitle: "真正难的不是启动任务，而是成功、失败、超时和取消都能被收束。",
    type: "state",
    nodes: [
      { title: "PENDING", lines: ["等待调度", "可取消"] },
      { title: "RUNNING", lines: ["请求进行中", "受 timeout 约束"] },
      { title: "SUCCESS", lines: ["结果落盘", "更新状态表"] },
      { title: "FAILED", lines: ["错误分类", "进入重试策略"] },
      { title: "CANCELLED", lines: ["释放资源", "记录原因"] },
    ],
    controls: ["TaskGroup", "wait_for", "gather", "retry budget", "status table"],
  },
  {
    ep: "08",
    file: "08-sync-blocking-in-async-system.md",
    slug: "ep08-sync-blocking-boundary",
    alt: "同步阻塞函数进入异步系统的隔离边界",
    title: "同步阻塞函数必须隔离在边界外",
    subtitle: "写了 async 不代表系统异步，关键看阻塞代码有没有占住事件循环。",
    type: "split",
    nodes: [
      { title: "异步主流程", lines: ["连接、超时、取消", "保持事件循环可调度"] },
      { title: "阻塞 I/O", lines: ["同步 SDK / 文件调用", "to_thread 隔离等待"] },
      { title: "CPU 计算", lines: ["长时间不让出控制权", "进程池或原生库"] },
      { title: "模型推理", lines: ["GPU/显存排队", "有界队列 + batch"] },
    ],
    controls: ["asyncio.to_thread", "run_in_executor", "ProcessPoolExecutor", "Queue"],
  },
  {
    ep: "09",
    file: "09-processpool-cpu-bound-work.md",
    slug: "ep09-processpool-cost-model",
    alt: "进程池成本模型图",
    title: "进程池适合 CPU 密集，但成本要算清",
    subtitle: "多进程能绕开默认 GIL 的限制，也会带来启动、序列化和内存放大的成本。",
    type: "balance",
    nodes: [
      { title: "收益", lines: ["多核并行计算", "隔离 GIL 影响", "适合大粒度任务"] },
      { title: "成本", lines: ["进程启动", "参数序列化", "模型/缓存重复加载"] },
      { title: "适合", lines: ["音频特征提取", "纯计算批任务", "可拆分大任务"] },
      { title: "谨慎", lines: ["小任务高频提交", "共享大对象", "GPU 模型多份加载"] },
    ],
    controls: ["chunksize", "initializer", "max_workers", "RSS", "CPU util"],
  },
  {
    ep: "10",
    file: "10-producer-consumer-task-queue.md",
    slug: "ep10-bounded-pipeline",
    alt: "有界队列流水线结构图",
    title: "有界队列让多阶段任务稳定推进",
    subtitle: "队列既是阶段边界，也是压力信号；下游慢时，背压会传回上游。",
    type: "flow",
    nodes: [
      { title: "扫描", lines: ["发现文件", "分批提交", "不一次性读全量"] },
      { title: "转码队列", lines: ["maxsize 限制", "CPU/磁盘边界"] },
      { title: "ASR 队列", lines: ["API 配额", "timeout / retry"] },
      { title: "写入队列", lines: ["单写入者", "幂等落盘"] },
      { title: "状态表", lines: ["成功 / 失败 / 重试", "checkpoint 恢复"] },
    ],
    controls: ["Queue(maxsize)", "sentinel", "qsize", "backpressure", "checkpoint"],
  },
  {
    ep: "11",
    file: "11-rate-limit-backpressure-retry.md",
    slug: "ep11-control-layer",
    alt: "限流背压重试控制层图",
    title: "限流、背压、重试是三层控制",
    subtitle: "稳定推进不是压低速度，而是把配额、容量和失败恢复变成规则。",
    type: "layer",
    nodes: [
      { title: "限流", lines: ["控制 in-flight / QPS", "Semaphore / token bucket"] },
      { title: "背压", lines: ["下游慢，上游停", "有界 Queue 传递压力"] },
      { title: "重试", lines: ["只处理可恢复错误", "backoff + retry budget"] },
      { title: "幂等", lines: ["避免重复副作用", "idempotency_key / cache"] },
    ],
    controls: ["429", "timeout", "qsize", "retry_count", "duplicate"],
  },
  {
    ep: "12",
    file: "12-file-batch-checkpoint.md",
    slug: "ep12-file-checkpoint-state",
    alt: "批量文件处理 checkpoint 状态图",
    title: "批量文件处理要能恢复、跳过、定位",
    subtitle: "长任务的核心不是跑得快一次，而是中断后能接着跑，坏文件不会拖垮全局。",
    type: "state",
    nodes: [
      { title: "DISCOVERED", lines: ["扫描得到文件", "记录路径和摘要"] },
      { title: "PROCESSING", lines: ["分批处理", "限制内存和并发"] },
      { title: "DONE", lines: ["结果落盘", "写 checkpoint"] },
      { title: "FAILED", lines: ["错误归档", "隔离坏文件"] },
      { title: "SKIPPED", lines: ["已处理跳过", "支持恢复运行"] },
    ],
    controls: ["manifest", "checkpoint", "failed_rate", "RSS", "last_checkpoint"],
  },
  {
    ep: "13",
    file: "13-audio-transcode-preprocess.md",
    slug: "ep13-ffmpeg-command-pool",
    alt: "ffmpeg 有界命令池转码流程图",
    title: "ffmpeg 有界命令池先把音频标准化",
    subtitle: "语音并发前先统一采样率、声道和响度，并保留退出码与 stderr。",
    type: "flow",
    nodes: [
      { title: "输入校验", lines: ["文件存在 / 时长", "ffprobe 读取元数据"] },
      { title: "命令模板", lines: ["16kHz / mono", "响度和格式固定"] },
      { title: "有界命令池", lines: ["限制进程数", "保护 CPU 和磁盘"] },
      { title: "结果检查", lines: ["returncode / stderr", "输出大小 / duration"] },
      { title: "状态归档", lines: ["成功进入 ASR", "失败进入重试或隔离"] },
    ],
    controls: ["ffprobe", "ffmpeg", "returncode", "stderr", "tmpdir waterline"],
  },
  {
    ep: "14",
    file: "14-asr-tts-api-concurrency.md",
    slug: "ep14-api-quota-ledger",
    alt: "ASR/TTS API 并发配额账本图",
    title: "ASR/TTS 并发要把服务端配额当系统边界",
    subtitle: "客户端继续加压会放大 429、超时和费用，必须用状态表和账本收束。",
    type: "flow",
    nodes: [
      { title: "请求入口", lines: ["任务去重", "idempotency_key"] },
      { title: "并发窗口", lines: ["Semaphore", "QPS / in-flight"] },
      { title: "API 调用", lines: ["timeout", "错误分类"] },
      { title: "恢复策略", lines: ["backoff", "retry budget"] },
      { title: "费用账本", lines: ["charged_failed", "cost_total"] },
    ],
    controls: ["429", "timeout", "success_rate", "duplicate", "budget"],
  },
  {
    ep: "15",
    file: "15-local-model-gpu-inference.md",
    slug: "ep15-gpu-batch-queue",
    alt: "GPU 推理 batch 队列图",
    title: "GPU 推理并发管理的是 batch、显存和等待",
    subtitle: "多开 worker 不一定提高吞吐，可能只是复制模型和放大显存。",
    type: "flow",
    nodes: [
      { title: "请求入口", lines: ["有界队列", "拒绝无限排队"] },
      { title: "batcher", lines: ["batch_size", "max_wait_ms"] },
      { title: "模型推理", lines: ["复用模型", "控制显存水位"] },
      { title: "结果返回", lines: ["记录 queue_wait", "输出延迟指标"] },
      { title: "调参反馈", lines: ["gpu_util / memory", "P95 / throughput"] },
    ],
    controls: ["nvidia-smi", "reserved", "allocated", "queue_wait", "OOM"],
  },
  {
    ep: "16",
    file: "16-realtime-audio-pipeline.md",
    slug: "ep16-realtime-latency-budget",
    alt: "实时语音流水线延迟预算图",
    title: "实时语音要按每一段延迟预算设计",
    subtitle: "总耗时不是唯一问题，每片音频都要及时经过采集、VAD、上传、识别和回写。",
    type: "flow",
    nodes: [
      { title: "采集", lines: ["音频帧", "线程保护实时性"] },
      { title: "VAD", lines: ["speech start/end", "减少无效上传"] },
      { title: "上传", lines: ["async stream", "网络 timeout"] },
      { title: "识别", lines: ["ASR 或本地模型", "队列等待受控"] },
      { title: "回写", lines: ["partial / final", "体验延迟"] },
    ],
    controls: ["E2E p95", "drop_count", "queue_wait", "partial_delay", "latency budget"],
  },
  {
    ep: "17",
    file: "17-observability-benchmark.md",
    slug: "ep17-benchmark-evidence-loop",
    alt: "并发压测证据闭环图",
    title: "并发优化必须用证据闭环",
    subtitle: "平均耗时变好不等于系统变好，吞吐、尾延迟、错误率和成本要一起看。",
    type: "cycle",
    nodes: [
      { title: "建立 baseline", lines: ["固定数据集", "固定参数"] },
      { title: "单变量实验", lines: ["只改一个旋钮", "max_workers / timeout"] },
      { title: "采集指标", lines: ["throughput", "p95/p99 / error_rate"] },
      { title: "资源观察", lines: ["CPU / RSS / GPU", "queue length"] },
      { title: "保留结论", lines: ["记录配置", "可回滚和复现"] },
    ],
    controls: ["histogram", "p95/p99", "error_rate", "qsize", "resource util"],
  },
  {
    ep: "18",
    file: "18-gil-free-threading-future.md",
    slug: "ep18-runtime-selection-future",
    alt: "GIL 与 free-threading 选型顺序图",
    title: "运行时会变，工程判断顺序不会变",
    subtitle: "free-threading 提高一部分上限，但不能替代瓶颈诊断、压力控制和小范围验证。",
    type: "flow",
    nodes: [
      { title: "确认瓶颈", lines: ["I/O / CPU / GPU / API", "不要先押运行时"] },
      { title: "选择模型", lines: ["asyncio / 线程池", "进程池 / batch queue"] },
      { title: "小范围验证", lines: ["baseline", "canary / fallback"] },
      { title: "兼容检查", lines: ["依赖库 / C 扩展", "线程安全边界"] },
      { title: "渐进迁移", lines: ["指标达标再扩大", "保留回退路径"] },
    ],
    controls: ["Python 3.13+", "free-threaded", "compat", "canary", "fallback"],
  },
];

const palette = ["#06b6d4", "#6366f1", "#fb923c", "#22c55e", "#ec4899"];

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function textLines(lines, x, y, cls = "b", gap = 28) {
  return lines.map((line, i) => `<text class="${cls}" x="${x}" y="${y + i * gap}">${esc(line)}</text>`).join("\n");
}

function card(node, x, y, w, h, color, idx) {
  return `<rect class="card" style="stroke:${color};fill:${idx % 2 === 0 ? "#ffffff" : "#f8fbff"}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>
  <text class="tag" x="${x + 26}" y="${y + 34}">STEP ${String(idx + 1).padStart(2, "0")}</text>
  <text class="h" x="${x + 26}" y="${y + 70}">${esc(node.title)}</text>
  ${textLines(node.lines, x + 26, y + 106, "b", 28)}`;
}

function baseDefs(title, subtitle) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">${esc(subtitle)}</desc>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#334155"/></marker>
    <marker id="blueArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#2563eb"/></marker>
    <style>
      .bg{fill:#f8fafc}.title{font:800 32px Arial,'PingFang SC','Microsoft YaHei',sans-serif;fill:#0f172a}.sub{font:15px Arial,'PingFang SC','Microsoft YaHei',sans-serif;fill:#475569}
      .tag{font:800 12px Arial,'PingFang SC','Microsoft YaHei',sans-serif;fill:#64748b}.h{font:800 18px Arial,'PingFang SC','Microsoft YaHei',sans-serif;fill:#0f172a}.b{font:14px Arial,'PingFang SC','Microsoft YaHei',sans-serif;fill:#475569}
      .small{font:12px Arial,'PingFang SC','Microsoft YaHei',sans-serif;fill:#64748b}.card{stroke-width:2.2}.hub{fill:#1e293b;stroke:#0f172a;stroke-width:2.4}.hubText{font:800 22px Arial,'PingFang SC','Microsoft YaHei',sans-serif;fill:#fff}
      .line{stroke:#334155;stroke-width:2.2;fill:none;marker-end:url(#arrow)}.blueLine{stroke:#2563eb;stroke-width:2.6;fill:none;marker-end:url(#blueArrow)}.dash{stroke:#64748b;stroke-width:2;stroke-dasharray:8 8;fill:none;marker-end:url(#arrow)}
      .chip{fill:#e2e8f0;rx:10}.chipText{font:700 12px Arial,'PingFang SC','Microsoft YaHei',sans-serif;fill:#334155}
    </style>
  </defs>
  <rect class="bg" width="1280" height="720" rx="26"/>
  <text class="title" x="56" y="58">${esc(title)}</text>
  <text class="sub" x="56" y="86">${esc(subtitle)}</text>`;
}

function chips(items) {
  const startX = 56;
  return items.slice(0, 6).map((item, i) => {
    const x = startX + i * 190;
    return `<rect class="chip" x="${x}" y="642" width="168" height="36"/><text class="chipText" x="${x + 18}" y="665">${esc(item)}</text>`;
  }).join("\n");
}

function flow(fig) {
  const xs = [56, 300, 544, 788, 1032];
  const w = 192;
  const y = 170;
  const h = 230;
  const cards = fig.nodes.map((n, i) => card(n, xs[i], y, w, h, palette[i], i)).join("\n");
  const lines = xs.slice(0, -1).map((x, i) => `<path class="blueLine" d="M${x + w} ${y + 112} H${xs[i + 1]}"/>`).join("\n");
  const controlY = 490;
  const controls = fig.controls.slice(0, 5).map((c, i) => {
    const x = 92 + i * 226;
    return `<rect class="card" style="stroke:#94a3b8;fill:#fff" x="${x}" y="${controlY}" width="168" height="62" rx="14"/><text class="h" x="${x + 84}" y="${controlY + 39}" text-anchor="middle">${esc(c)}</text>`;
  }).join("\n");
  const down = fig.nodes.slice(0, 5).map((_, i) => `<path class="line" d="M${xs[i] + w / 2} ${y + h} V${controlY}"/>`).join("\n");
  return `${baseDefs(fig.title, fig.subtitle)}${cards}${lines}<text class="tag" x="56" y="462">关键工具 / 指标</text>${down}${controls}</svg>`;
}

function matrix(fig) {
  const positions = [[72, 170], [684, 170], [72, 410], [684, 410]];
  const cards = fig.nodes.map((n, i) => card(n, positions[i][0], positions[i][1], 524, 168, palette[i], i)).join("\n");
  const center = `<rect class="hub" x="510" y="318" width="260" height="86" rx="22"/><text class="hubText" x="640" y="354" text-anchor="middle">不要混成一个词</text><text class="small" x="640" y="382" text-anchor="middle" fill="#cbd5e1">问题、工具、指标分别判断</text>`;
  const guides = `<path class="dash" d="M640 150 V598"/><path class="dash" d="M50 360 H1230"/>`;
  return `${baseDefs(fig.title, fig.subtitle)}${guides}${cards}${center}${chips(fig.controls)}</svg>`;
}

function hub(fig) {
  const center = `<rect class="hub" x="500" y="282" width="280" height="120" rx="24"/><text class="hubText" x="640" y="328" text-anchor="middle">资源瓶颈</text><text class="small" x="640" y="358" text-anchor="middle" fill="#cbd5e1">决定并发工具</text>`;
  const positions = [[70, 164], [430, 128], [820, 164], [220, 452], [790, 452]];
  const cards = fig.nodes.map((n, i) => card(n, positions[i][0], positions[i][1], 280, 132, palette[i], i)).join("\n");
  const anchors = [
    { from: [350, 230], to: [500, 318] },
    { from: [570, 260], to: [600, 282] },
    { from: [820, 230], to: [780, 318] },
    { from: [500, 506], to: [560, 402] },
    { from: [790, 506], to: [720, 402] },
  ];
  const lines = anchors.map(({ from, to }) => `<path class="line" d="M${from[0]} ${from[1]} L${to[0]} ${to[1]}"/>`).join("\n");
  return `${baseDefs(fig.title, fig.subtitle)}${lines}${center}${cards}${chips(fig.controls)}</svg>`;
}

function cycle(fig) {
  const positions = [[505, 132], [830, 252], [700, 500], [316, 500], [180, 252]];
  const cards = fig.nodes.map((n, i) => card(n, positions[i][0], positions[i][1], 250, 132, palette[i], i)).join("\n");
  const lines = [
    "M755 214 C818 222 858 238 895 275",
    "M955 384 C940 456 900 502 812 540",
    "M700 574 H566",
    "M316 540 C238 505 200 456 182 384",
    "M305 275 C360 220 424 202 505 198",
  ].map((d) => `<path class="line" d="${d}"/>`).join("\n");
  const center = `<rect class="hub" x="505" y="320" width="270" height="92" rx="22"/><text class="hubText" x="640" y="358" text-anchor="middle">证据闭环</text><text class="small" x="640" y="386" text-anchor="middle" fill="#cbd5e1">指标驱动下一轮调整</text>`;
  return `${baseDefs(fig.title, fig.subtitle)}${lines}${cards}${center}${chips(fig.controls)}</svg>`;
}

function state(fig) {
  const positions = [[70, 180], [315, 180], [560, 180], [805, 180], [1050, 180]];
  const cards = fig.nodes.map((n, i) => card(n, positions[i][0], positions[i][1], 178, 178, palette[i], i)).join("\n");
  const lines = positions.slice(0, -1).map(([x, y], i) => `<path class="blueLine" d="M${x + 178} ${y + 86} H${positions[i + 1][0]}"/>`).join("\n");
  const recover = `<path class="dash" d="M1139 358 V474 Q1139 502 1110 502 H392 Q364 502 364 358"/><text class="small" x="538" y="488">失败或中断：回到状态表，根据原因重试、跳过或人工处理</text>`;
  return `${baseDefs(fig.title, fig.subtitle)}${cards}${lines}${recover}${chips(fig.controls)}</svg>`;
}

function split(fig) {
  const left = card(fig.nodes[0], 70, 190, 280, 300, palette[0], 0);
  const others = fig.nodes.slice(1).map((n, i) => card(n, 460 + i * 270, 170 + i * 42, 230, 156, palette[i + 1], i + 1)).join("\n");
  const lines = fig.nodes.slice(1).map((_, i) => `<path class="line" d="M350 ${300 + i * 34} H${460 + i * 270}"/>`).join("\n");
  return `${baseDefs(fig.title, fig.subtitle)}${left}${others}${lines}${chips(fig.controls)}</svg>`;
}

function balance(fig) {
  const cards = [
    card(fig.nodes[0], 80, 170, 500, 170, "#22c55e", 0),
    card(fig.nodes[1], 700, 170, 500, 170, "#fb923c", 1),
    card(fig.nodes[2], 80, 420, 500, 170, "#06b6d4", 2),
    card(fig.nodes[3], 700, 420, 500, 170, "#ec4899", 3),
  ].join("\n");
  const middle = `<rect class="hub" x="545" y="330" width="190" height="100" rx="24"/><text class="hubText" x="640" y="370" text-anchor="middle">收益 - 成本</text><text class="small" x="640" y="398" text-anchor="middle" fill="#cbd5e1">先算清再多开</text>`;
  return `${baseDefs(fig.title, fig.subtitle)}${cards}${middle}${chips(fig.controls)}</svg>`;
}

function layer(fig) {
  const ys = [160, 272, 384, 496];
  const cards = fig.nodes.map((n, i) => card(n, 120, ys[i], 1040, 82, palette[i], i)).join("\n");
  const lines = ys.slice(0, -1).map((y) => `<path class="blueLine" d="M640 ${y + 82} V${y + 112}"/>`).join("\n");
  return `${baseDefs(fig.title, fig.subtitle)}${cards}${lines}${chips(fig.controls)}</svg>`;
}

function render(fig) {
  if (fig.type === "matrix") return matrix(fig);
  if (fig.type === "hub") return hub(fig);
  if (fig.type === "cycle") return cycle(fig);
  if (fig.type === "state") return state(fig);
  if (fig.type === "split") return split(fig);
  if (fig.type === "balance") return balance(fig);
  if (fig.type === "layer") return layer(fig);
  return flow(fig);
}

function insertFigure(fig) {
  const articlePath = path.join(articleDir, fig.file);
  let content = fs.readFileSync(articlePath, "utf8");
  const marker = `![${fig.alt}](/python/concurrency/${fig.slug}.svg)`;
  if (content.includes(marker)) return false;
  const imageBlock = `\n${marker}\n\n这张图把本集的简要说明展开成工程视角：问题先落到可观察证据，再进入工具选择、控制机制和验证指标。\n`;
  const firstHeading = content.indexOf("\n## ");
  if (firstHeading === -1) {
    content += imageBlock;
  } else {
    content = `${content.slice(0, firstHeading)}${imageBlock}${content.slice(firstHeading)}`;
  }
  fs.writeFileSync(articlePath, content);
  return true;
}

fs.mkdirSync(blogPublicDir, { recursive: true });
fs.mkdirSync(projectFigureDir, { recursive: true });

let inserted = 0;
for (const fig of figures) {
  const svg = render(fig);
  const filename = `${fig.slug}.svg`;
  fs.writeFileSync(path.join(blogPublicDir, filename), svg);
  fs.writeFileSync(path.join(projectFigureDir, filename), svg);
  if (insertFigure(fig)) inserted += 1;
}

console.log(`Generated ${figures.length} figures; inserted ${inserted} article references.`);

export default {
  id: "ep01",
  no: "EP01",
  title: "先判断瓶颈",
  subtitle: "I/O、CPU、API、GPU、内存",
  scenes: [
    {
      id: "intro",
      chapter: "整体定位",
      title: "并发选型之前，先建立诊断证据链",
      visual: "close",
      nodes: ["阶段计时", "系统指标", "Python profiler", "API 日志", "模型选择"],
      evidence: "这一期保留瓶颈分类，但重点是把分类落到工具、证据和排查顺序上。",
      detail: ["讲什么：瓶颈诊断", "为什么需要：避免凭感觉加并发", "从语音处理任务进入"],
      narration: [
        "这一期讲并发实战里的第一步：判断瓶颈。",
        "理论上，我们要区分 I/O、CPU、API、GPU 和内存；实战里，还要知道怎么把这些判断变成证据。",
        "所以这一期不是只讲分类，而是给一条诊断链路：先按阶段计时，再看系统指标，再用 Python profiler，最后结合 API 日志、队列长度和 GPU 指标决定模型。",
        "这样再讨论线程池、asyncio、进程池或队列，才不是凭感觉选工具。"
      ]
    },
    {
      id: "incident",
      chapter: "示例引入",
      title: "同一条语音流水线可能同时出现多个红灯",
      visual: "metrics",
      nodes: ["CPU 20%", "iowait 抖动", "HTTP 429", "RSS 上涨", "GPU 排队"],
      evidence: "继续加并发数，可能只是把瓶颈推到下游。",
      detail: ["固定输入数据", "冻结并发参数", "先复现再排查"],
      narration: [
        "假设同一批音频文件正在处理：CPU 只有百分之二十，磁盘读写开始抖动，ASR 接口返回 429，进程内存还在慢慢涨。",
        "这时候继续增加并发数，很可能只是把瓶颈从一个地方推到另一个地方。",
        "第一步不是调参数，而是固定输入数据、固定并发参数、固定运行环境，让问题可以稳定复现。",
        "然后把这些信号放回扫描、读取、转码、ASR、写入这些阶段里。"
      ]
    },
    {
      id: "chain",
      chapter: "排查链路",
      title: "五步诊断：基线、探针、系统、剖析、实验",
      visual: "pipeline",
      nodes: ["baseline", "stage probe", "system metrics", "profile", "one-change test"],
      evidence: "工具不是越多越好，顺序错了会得到互相矛盾的结论。",
      detail: ["先有顺序版本", "每段都能计时", "每次只改一个参数"],
      narration: [
        "实战里可以按五步走。",
        "第一，跑顺序版本和低并发版本，拿到 baseline。第二，在业务阶段上加探针，记录耗时、错误和任务数。",
        "第三，同时看系统资源，确认 CPU、内存、磁盘、网络和 GPU 有没有到上限。第四，再用 profiler 进入函数级别。",
        "第五，只改变一个并发参数，观察吞吐、P95、错误率和资源曲线，确认瓶颈有没有转移。"
      ]
    },
    {
      id: "stage-probe",
      chapter: "阶段探针",
      title: "只看总耗时太粗，要先把阶段耗时打出来",
      visual: "code",
      code: [
        "with probe('read'):",
        "    data = read_audio(path)",
        "",
        "with probe('transcode'):",
        "    wav = run_ffmpeg(data)",
        "",
        "with probe('asr'):",
        "    text = call_asr(wav)"
      ],
      evidence: "perf_counter、错误计数、状态码和 RSS，先把问题定位到阶段。",
      detail: ["耗时：perf_counter", "内存：RSS/tracemalloc", "错误：status code"],
      narration: [
        "一个 Python 程序变慢，表面上都叫耗时长，但总耗时只能告诉你慢了，不能告诉你为什么慢。",
        "所以先把任务拆成阶段：扫描、读取、转码、识别、写入。",
        "每个阶段用 perf_counter 记录耗时，同时记录错误类型、HTTP 状态码、重试次数和 RSS 内存水位。",
        "这一步的目标不是做完整监控，而是先定位：慢发生在哪一段，失败集中在哪一段，内存是不是随着任务数持续上涨。"
      ]
    },
    {
      id: "ledger",
      chapter: "资源账本",
      title: "资源账本让选型从猜测变成证据",
      visual: "table",
      headers: ["阶段", "资源", "工具/指标"],
      rows: [
        ["扫描目录", "磁盘", "iostat/耗时"],
        ["转码切片", "CPU", "cProfile/P95"],
        ["ASR 调用", "API", "429/Retry-After"],
        ["结果写入", "内存", "RSS/qsize"]
      ],
      evidence: "阶段、资源、指标、怀疑方向，四列先写清楚。",
      detail: ["阶段：业务动作", "资源：主要瓶颈", "工具：证据来源"],
      narration: [
        "接着做一张资源账本。",
        "第一列写任务阶段，第二列写主要资源，第三列写具体指标和工具，第四列写初步怀疑方向。",
        "比如扫描目录看文件数、目录深度、阶段耗时和 iostat；转码切片看 CPU、外部命令耗时、cProfile 热点和 P95。",
        "ASR 调用看状态码、Retry-After、超时率和重试次数；结果写入看 RSS、队列长度和 checkpoint 写入耗时。"
      ]
    },
    {
      id: "system-tools",
      chapter: "系统工具",
      title: "先看资源上限，再看 Python 函数",
      visual: "table",
      headers: ["怀疑对象", "常用工具", "看什么"],
      rows: [
        ["CPU", "top/htop", "核心占用"],
        ["磁盘", "iostat/dstat", "等待和吞吐"],
        ["内存", "ps/vmstat", "RSS 增长"],
        ["GPU", "nvidia-smi", "显存/利用率"]
      ],
      evidence: "Python 层很慢，不一定是 Python 函数本身慢；先看系统资源。",
      detail: ["CPU 高：再 profiler", "磁盘抖：先降并发", "内存涨：查队列"],
      narration: [
        "系统工具的作用，是判断资源是不是已经到上限。",
        "CPU 可以先看 top 或 htop，磁盘可以看 iostat 或 dstat，内存可以看 ps、vmstat 或活动监视器，GPU 可以看 nvidia-smi。",
        "如果 CPU 很低但请求耗时很长，问题更像 I/O 等待或外部服务。如果某些 CPU 核心被打满，再进入函数级 profiler。",
        "如果磁盘等待明显上升，盲目增加文件并发会更慢；如果 RSS 持续上涨，要优先检查队列和一次性加载。"
      ]
    },
    {
      id: "io-cpu",
      chapter: "I/O 与 CPU",
      title: "等待型任务和计算型任务不要混用模型",
      visual: "pool",
      nodes: ["网络 I/O", "磁盘 I/O", "纯 Python CPU", "外部命令/原生库"],
      evidence: "线程池适合很多等待型任务，但不自动解决纯 Python 计算。",
      detail: ["I/O：等资源返回", "CPU：核心正在计算", "模型要和瓶颈对齐"],
      narration: [
        "有了阶段和系统指标，再回到理论分类就更清楚了。",
        "网络 I/O 的典型表现是 CPU 不高，大量时间在等服务端返回。磁盘 I/O 则可能在并发数上去以后，吞吐不再增长，甚至更抖。",
        "这些等待型任务，用线程池或 asyncio 都可能有效，具体取决于库是否支持异步。",
        "但纯 Python CPU 计算不一样。默认 CPython 里，线程池不一定让计算更快，这类任务通常要看进程池、外部命令，或者会释放 GIL 的原生库。"
      ]
    },
    {
      id: "python-profiler",
      chapter: "Python 剖析",
      title: "CPU 高时，再用 profiler 找函数级证据",
      visual: "code",
      code: [
        "python -m cProfile -o out.prof job.py",
        "python -m pstats out.prof",
        "",
        "py-spy top --pid <PID>",
        "py-spy record -o flame.svg --pid <PID>",
        "",
        "python -X tracemalloc job.py"
      ],
      evidence: "cProfile 看函数耗时，py-spy 看运行中进程，tracemalloc 看对象分配。",
      detail: ["离线脚本：cProfile", "线上进程：py-spy", "内存分配：tracemalloc"],
      narration: [
        "如果系统指标显示 CPU 是主要瓶颈，再进入 Python profiler。",
        "离线脚本可以用 cProfile 生成 out.prof，再用 pstats 看累计耗时、单次耗时和调用次数。",
        "运行中的长任务，可以用 py-spy top 看当前热点，或者 py-spy record 生成火焰图。",
        "如果怀疑内存持续增长，用 tracemalloc 看对象分配来源；这比单看总内存更容易找到是哪类对象越积越多。"
      ]
    },
    {
      id: "api-gpu-memory",
      chapter: "API/GPU/内存",
      title: "限流、GPU 和内存不是靠猛加 worker 解决",
      visual: "backpressure",
      nodes: ["429", "Retry-After", "qsize", "batch size", "GPU memory", "RSS"],
      evidence: "下游容量有限时，上游必须感知压力。",
      detail: ["API 要限流和退避", "GPU 要 batch 和水位", "内存要有界队列"],
      narration: [
        "生产环境里更容易出问题的，是 API、GPU 和内存。",
        "API 限流不能只看平均耗时，要把成功请求、超时请求、429 请求和重试请求分开统计；如果响应里有 Retry-After，要把它当成容量边界。",
        "本地模型任务里，要同时看 batch 耗时、GPU 利用率和显存水位。",
        "多阶段任务还要看 qsize 和 RSS：队列持续上涨说明下游处理不过来，内存持续上涨说明任务对象或中间结果正在堆积。"
      ]
    },
    {
      id: "decision",
      chapter: "证据到选型",
      title: "看到什么证据，再决定用什么模型",
      visual: "table",
      headers: ["证据", "判断", "动作"],
      rows: [
        ["CPU 低/等待高", "I/O 等待", "线程池或 asyncio"],
        ["CPU 核心满", "计算瓶颈", "进程池/原生库"],
        ["429 增加", "API 限流", "限流和退避"],
        ["队列/RSS 上涨", "下游堆积", "有界队列"]
      ],
      evidence: "选型应该来自证据，而不是来自工具偏好。",
      detail: ["每次只改一个参数", "看吞吐和 P95", "看瓶颈是否转移"],
      narration: [
        "最后把证据翻译成选型。",
        "CPU 低、等待高，优先考虑线程池或 asyncio。CPU 核心被打满，优先考虑进程池、外部命令或释放 GIL 的原生库。",
        "429 随并发升高，优先做限流、退避和幂等。队列长度和 RSS 持续上涨，优先做有界队列、批处理和 checkpoint。",
        "调参时每次只改一个变量，然后同时看吞吐、P95、错误率和资源曲线，确认瓶颈有没有转移。"
      ]
    },
    {
      id: "close",
      chapter: "收束",
      title: "线程数不是第一个该调的旋钮",
      visual: "close",
      nodes: ["baseline", "probe", "system", "profile", "experiment"],
      evidence: "下一期拆开并发、并行、异步和流水线，避免概念混用。",
      detail: ["不要先选工具", "不要只看平均耗时", "不要跳过证据链"],
      narration: [
        "回到开头那批文件，线程数不是第一个该调的旋钮。",
        "先跑 baseline，再加阶段探针，再看系统资源，再用 profiler 或 API 日志拿证据，最后做小步并发实验。",
        "这条链路跑完，线程池、asyncio、进程池和队列才有选择依据。",
        "下一期再把并发、并行、异步和流水线几个容易混用的词拆开。"
      ]
    }
  ]
};

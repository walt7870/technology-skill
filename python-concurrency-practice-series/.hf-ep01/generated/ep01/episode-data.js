window.PY_EPISODE = {
  "id": "ep01",
  "no": "EP01",
  "title": "先判断瓶颈",
  "subtitle": "I/O、CPU、API、GPU、内存",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "并发选型之前，先建立诊断证据链",
      "visual": "close",
      "nodes": [
        "阶段计时",
        "系统指标",
        "Python profiler",
        "API 日志",
        "模型选择"
      ],
      "evidence": "这一期保留瓶颈分类，但重点是把分类落到工具、证据和排查顺序上。",
      "detail": [
        "讲什么：瓶颈诊断",
        "为什么需要：避免凭感觉加并发",
        "从语音处理任务进入"
      ],
      "narration": [
        "这一期讲并发实战里的第一步：判断瓶颈。",
        "理论上，我们要区分 I/O、CPU、API、GPU 和内存；实战里，还要知道怎么把这些判断变成证据。",
        "所以这一期不是只讲分类，而是给一条诊断链路：先按阶段计时，再看系统指标，再用 Python profiler，最后结合 API 日志、队列长度和 GPU 指标决定模型。",
        "这样再讨论线程池、asyncio、进程池或队列，才不是凭感觉选工具。"
      ]
    },
    {
      "id": "incident",
      "chapter": "示例引入",
      "title": "同一条语音流水线可能同时出现多个红灯",
      "visual": "metrics",
      "nodes": [
        "CPU 20%",
        "iowait 抖动",
        "HTTP 429",
        "RSS 上涨",
        "GPU 排队"
      ],
      "evidence": "继续加并发数，可能只是把瓶颈推到下游。",
      "detail": [
        "固定输入数据",
        "冻结并发参数",
        "先复现再排查"
      ],
      "narration": [
        "假设同一批音频文件正在处理：CPU 只有百分之二十，磁盘读写开始抖动，ASR 接口返回 429，进程内存还在慢慢涨。",
        "这时候继续增加并发数，很可能只是把瓶颈从一个地方推到另一个地方。",
        "第一步不是调参数，而是固定输入数据、固定并发参数、固定运行环境，让问题可以稳定复现。",
        "然后把这些信号放回扫描、读取、转码、ASR、写入这些阶段里。"
      ]
    },
    {
      "id": "chain",
      "chapter": "排查链路",
      "title": "五步诊断：基线、探针、系统、剖析、实验",
      "visual": "pipeline",
      "nodes": [
        "baseline",
        "stage probe",
        "system metrics",
        "profile",
        "one-change test"
      ],
      "evidence": "工具不是越多越好，顺序错了会得到互相矛盾的结论。",
      "detail": [
        "先有顺序版本",
        "每段都能计时",
        "每次只改一个参数"
      ],
      "narration": [
        "实战里可以按五步走。",
        "第一，跑顺序版本和低并发版本，拿到 baseline。第二，在业务阶段上加探针，记录耗时、错误和任务数。",
        "第三，同时看系统资源，确认 CPU、内存、磁盘、网络和 GPU 有没有到上限。第四，再用 profiler 进入函数级别。",
        "第五，只改变一个并发参数，观察吞吐、P95、错误率和资源曲线，确认瓶颈有没有转移。"
      ]
    },
    {
      "id": "stage-probe",
      "chapter": "阶段探针",
      "title": "只看总耗时太粗，要先把阶段耗时打出来",
      "visual": "code",
      "code": [
        "with probe('read'):",
        "    data = read_audio(path)",
        "",
        "with probe('transcode'):",
        "    wav = run_ffmpeg(data)",
        "",
        "with probe('asr'):",
        "    text = call_asr(wav)"
      ],
      "evidence": "perf_counter、错误计数、状态码和 RSS，先把问题定位到阶段。",
      "detail": [
        "耗时：perf_counter",
        "内存：RSS/tracemalloc",
        "错误：status code"
      ],
      "narration": [
        "一个 Python 程序变慢，表面上都叫耗时长，但总耗时只能告诉你慢了，不能告诉你为什么慢。",
        "所以先把任务拆成阶段：扫描、读取、转码、识别、写入。",
        "每个阶段用 perf_counter 记录耗时，同时记录错误类型、HTTP 状态码、重试次数和 RSS 内存水位。",
        "这一步的目标不是做完整监控，而是先定位：慢发生在哪一段，失败集中在哪一段，内存是不是随着任务数持续上涨。"
      ]
    },
    {
      "id": "ledger",
      "chapter": "资源账本",
      "title": "资源账本让选型从猜测变成证据",
      "visual": "table",
      "headers": [
        "阶段",
        "资源",
        "工具/指标"
      ],
      "rows": [
        [
          "扫描目录",
          "磁盘",
          "iostat/耗时"
        ],
        [
          "转码切片",
          "CPU",
          "cProfile/P95"
        ],
        [
          "ASR 调用",
          "API",
          "429/Retry-After"
        ],
        [
          "结果写入",
          "内存",
          "RSS/qsize"
        ]
      ],
      "evidence": "阶段、资源、指标、怀疑方向，四列先写清楚。",
      "detail": [
        "阶段：业务动作",
        "资源：主要瓶颈",
        "工具：证据来源"
      ],
      "narration": [
        "接着做一张资源账本。",
        "第一列写任务阶段，第二列写主要资源，第三列写具体指标和工具，第四列写初步怀疑方向。",
        "比如扫描目录看文件数、目录深度、阶段耗时和 iostat；转码切片看 CPU、外部命令耗时、cProfile 热点和 P95。",
        "ASR 调用看状态码、Retry-After、超时率和重试次数；结果写入看 RSS、队列长度和 checkpoint 写入耗时。"
      ]
    },
    {
      "id": "system-tools",
      "chapter": "系统工具",
      "title": "先看资源上限，再看 Python 函数",
      "visual": "table",
      "headers": [
        "怀疑对象",
        "常用工具",
        "看什么"
      ],
      "rows": [
        [
          "CPU",
          "top/htop",
          "核心占用"
        ],
        [
          "磁盘",
          "iostat/dstat",
          "等待和吞吐"
        ],
        [
          "内存",
          "ps/vmstat",
          "RSS 增长"
        ],
        [
          "GPU",
          "nvidia-smi",
          "显存/利用率"
        ]
      ],
      "evidence": "Python 层很慢，不一定是 Python 函数本身慢；先看系统资源。",
      "detail": [
        "CPU 高：再 profiler",
        "磁盘抖：先降并发",
        "内存涨：查队列"
      ],
      "narration": [
        "系统工具的作用，是判断资源是不是已经到上限。",
        "CPU 可以先看 top 或 htop，磁盘可以看 iostat 或 dstat，内存可以看 ps、vmstat 或活动监视器，GPU 可以看 nvidia-smi。",
        "如果 CPU 很低但请求耗时很长，问题更像 I/O 等待或外部服务。如果某些 CPU 核心被打满，再进入函数级 profiler。",
        "如果磁盘等待明显上升，盲目增加文件并发会更慢；如果 RSS 持续上涨，要优先检查队列和一次性加载。"
      ]
    },
    {
      "id": "io-cpu",
      "chapter": "I/O 与 CPU",
      "title": "等待型任务和计算型任务不要混用模型",
      "visual": "pool",
      "nodes": [
        "网络 I/O",
        "磁盘 I/O",
        "纯 Python CPU",
        "外部命令/原生库"
      ],
      "evidence": "线程池适合很多等待型任务，但不自动解决纯 Python 计算。",
      "detail": [
        "I/O：等资源返回",
        "CPU：核心正在计算",
        "模型要和瓶颈对齐"
      ],
      "narration": [
        "有了阶段和系统指标，再回到理论分类就更清楚了。",
        "网络 I/O 的典型表现是 CPU 不高，大量时间在等服务端返回。磁盘 I/O 则可能在并发数上去以后，吞吐不再增长，甚至更抖。",
        "这些等待型任务，用线程池或 asyncio 都可能有效，具体取决于库是否支持异步。",
        "但纯 Python CPU 计算不一样。默认 CPython 里，线程池不一定让计算更快，这类任务通常要看进程池、外部命令，或者会释放 GIL 的原生库。"
      ]
    },
    {
      "id": "python-profiler",
      "chapter": "Python 剖析",
      "title": "CPU 高时，再用 profiler 找函数级证据",
      "visual": "code",
      "code": [
        "python -m cProfile -o out.prof job.py",
        "python -m pstats out.prof",
        "",
        "py-spy top --pid <PID>",
        "py-spy record -o flame.svg --pid <PID>",
        "",
        "python -X tracemalloc job.py"
      ],
      "evidence": "cProfile 看函数耗时，py-spy 看运行中进程，tracemalloc 看对象分配。",
      "detail": [
        "离线脚本：cProfile",
        "线上进程：py-spy",
        "内存分配：tracemalloc"
      ],
      "narration": [
        "如果系统指标显示 CPU 是主要瓶颈，再进入 Python profiler。",
        "离线脚本可以用 cProfile 生成 out.prof，再用 pstats 看累计耗时、单次耗时和调用次数。",
        "运行中的长任务，可以用 py-spy top 看当前热点，或者 py-spy record 生成火焰图。",
        "如果怀疑内存持续增长，用 tracemalloc 看对象分配来源；这比单看总内存更容易找到是哪类对象越积越多。"
      ]
    },
    {
      "id": "api-gpu-memory",
      "chapter": "API/GPU/内存",
      "title": "限流、GPU 和内存不是靠猛加 worker 解决",
      "visual": "backpressure",
      "nodes": [
        "429",
        "Retry-After",
        "qsize",
        "batch size",
        "GPU memory",
        "RSS"
      ],
      "evidence": "下游容量有限时，上游必须感知压力。",
      "detail": [
        "API 要限流和退避",
        "GPU 要 batch 和水位",
        "内存要有界队列"
      ],
      "narration": [
        "生产环境里更容易出问题的，是 API、GPU 和内存。",
        "API 限流不能只看平均耗时，要把成功请求、超时请求、429 请求和重试请求分开统计；如果响应里有 Retry-After，要把它当成容量边界。",
        "本地模型任务里，要同时看 batch 耗时、GPU 利用率和显存水位。",
        "多阶段任务还要看 qsize 和 RSS：队列持续上涨说明下游处理不过来，内存持续上涨说明任务对象或中间结果正在堆积。"
      ]
    },
    {
      "id": "decision",
      "chapter": "证据到选型",
      "title": "看到什么证据，再决定用什么模型",
      "visual": "table",
      "headers": [
        "证据",
        "判断",
        "动作"
      ],
      "rows": [
        [
          "CPU 低/等待高",
          "I/O 等待",
          "线程池或 asyncio"
        ],
        [
          "CPU 核心满",
          "计算瓶颈",
          "进程池/原生库"
        ],
        [
          "429 增加",
          "API 限流",
          "限流和退避"
        ],
        [
          "队列/RSS 上涨",
          "下游堆积",
          "有界队列"
        ]
      ],
      "evidence": "选型应该来自证据，而不是来自工具偏好。",
      "detail": [
        "每次只改一个参数",
        "看吞吐和 P95",
        "看瓶颈是否转移"
      ],
      "narration": [
        "最后把证据翻译成选型。",
        "CPU 低、等待高，优先考虑线程池或 asyncio。CPU 核心被打满，优先考虑进程池、外部命令或释放 GIL 的原生库。",
        "429 随并发升高，优先做限流、退避和幂等。队列长度和 RSS 持续上涨，优先做有界队列、批处理和 checkpoint。",
        "调参时每次只改一个变量，然后同时看吞吐、P95、错误率和资源曲线，确认瓶颈有没有转移。"
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "线程数不是第一个该调的旋钮",
      "visual": "close",
      "nodes": [
        "baseline",
        "probe",
        "system",
        "profile",
        "experiment"
      ],
      "evidence": "下一期拆开并发、并行、异步和流水线，避免概念混用。",
      "detail": [
        "不要先选工具",
        "不要只看平均耗时",
        "不要跳过证据链"
      ],
      "narration": [
        "回到开头那批文件，线程数不是第一个该调的旋钮。",
        "先跑 baseline，再加阶段探针，再看系统资源，再用 profiler 或 API 日志拿证据，最后做小步并发实验。",
        "这条链路跑完，线程池、asyncio、进程池和队列才有选择依据。",
        "下一期再把并发、并行、异步和流水线几个容易混用的词拆开。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 392.524,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 36.178,
      "duration": 36.178,
      "audioDuration": 35.928
    },
    {
      "id": "incident",
      "sceneIndex": 1,
      "start": 36.178,
      "end": 71.228,
      "duration": 35.05,
      "audioDuration": 34.8
    },
    {
      "id": "chain",
      "sceneIndex": 2,
      "start": 71.228,
      "end": 107.454,
      "duration": 36.226,
      "audioDuration": 35.976
    },
    {
      "id": "stage-probe",
      "sceneIndex": 3,
      "start": 107.454,
      "end": 144.472,
      "duration": 37.018,
      "audioDuration": 36.768
    },
    {
      "id": "ledger",
      "sceneIndex": 4,
      "start": 144.472,
      "end": 177.722,
      "duration": 33.25,
      "audioDuration": 33
    },
    {
      "id": "system-tools",
      "sceneIndex": 5,
      "start": 177.722,
      "end": 216.324,
      "duration": 38.602,
      "audioDuration": 38.352
    },
    {
      "id": "io-cpu",
      "sceneIndex": 6,
      "start": 216.324,
      "end": 256.198,
      "duration": 39.874,
      "audioDuration": 39.624
    },
    {
      "id": "python-profiler",
      "sceneIndex": 7,
      "start": 256.198,
      "end": 289.16,
      "duration": 32.962,
      "audioDuration": 32.712
    },
    {
      "id": "api-gpu-memory",
      "sceneIndex": 8,
      "start": 289.16,
      "end": 326.25,
      "duration": 37.09,
      "audioDuration": 36.84
    },
    {
      "id": "decision",
      "sceneIndex": 9,
      "start": 326.25,
      "end": 363.1,
      "duration": 36.85,
      "audioDuration": 36.6
    },
    {
      "id": "close",
      "sceneIndex": 10,
      "start": 363.1,
      "end": 392.524,
      "duration": 29.424,
      "audioDuration": 29.424
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.257,
      "text": "这一期讲并发实战里的第一步："
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 3.257,
      "end": 4.402,
      "text": "判断瓶颈。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 4.402,
      "end": 5.187,
      "text": "理论上，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 5.187,
      "end": 9.895,
      "text": "我们要区分 I/O、CPU、API、GPU 和内"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 9.895,
      "end": 10.287,
      "text": "存；"
    },
    {
      "id": "intro_1_3",
      "sceneIndex": 0,
      "start": 10.287,
      "end": 11.072,
      "text": "实战里，"
    },
    {
      "id": "intro_1_4",
      "sceneIndex": 0,
      "start": 11.072,
      "end": 14.211,
      "text": "还要知道怎么把这些判断变成证据。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 14.211,
      "end": 16.294,
      "text": "所以这一期不是只讲分类，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 16.294,
      "end": 18.029,
      "text": "而是给一条诊断链路："
    },
    {
      "id": "intro_2_2",
      "sceneIndex": 0,
      "start": 18.029,
      "end": 19.244,
      "text": "先按阶段计时，"
    },
    {
      "id": "intro_2_3",
      "sceneIndex": 0,
      "start": 19.244,
      "end": 20.459,
      "text": "再看系统指标，"
    },
    {
      "id": "intro_2_4",
      "sceneIndex": 0,
      "start": 20.459,
      "end": 23.757,
      "text": "再用 Python profiler，"
    },
    {
      "id": "intro_2_5",
      "sceneIndex": 0,
      "start": 23.757,
      "end": 27.922,
      "text": "最后结合 API 日志、队列长度和 GPU 指标"
    },
    {
      "id": "intro_2_6",
      "sceneIndex": 0,
      "start": 27.922,
      "end": 28.79,
      "text": "决定模型。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 28.79,
      "end": 33.777,
      "text": "这样再讨论线程池、asyncio、进程池或队列，"
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 33.777,
      "end": 35.855,
      "text": "才不是凭感觉选工具。"
    },
    {
      "id": "incident_0_0",
      "sceneIndex": 1,
      "start": 36.228,
      "end": 39.066,
      "text": "假设同一批音频文件正在处理："
    },
    {
      "id": "incident_0_1",
      "sceneIndex": 1,
      "start": 39.066,
      "end": 41.498,
      "text": "CPU 只有百分之二十，"
    },
    {
      "id": "incident_0_2",
      "sceneIndex": 1,
      "start": 41.498,
      "end": 43.323,
      "text": "磁盘读写开始抖动，"
    },
    {
      "id": "incident_0_3",
      "sceneIndex": 1,
      "start": 43.323,
      "end": 45.958,
      "text": "ASR 接口返回 429，"
    },
    {
      "id": "incident_0_4",
      "sceneIndex": 1,
      "start": 45.958,
      "end": 47.985,
      "text": "进程内存还在慢慢涨。"
    },
    {
      "id": "incident_1_0",
      "sceneIndex": 1,
      "start": 47.985,
      "end": 50.236,
      "text": "这时候继续增加并发数，"
    },
    {
      "id": "incident_1_1",
      "sceneIndex": 1,
      "start": 50.236,
      "end": 54.533,
      "text": "很可能只是把瓶颈从一个地方推到另一个地方。"
    },
    {
      "id": "incident_2_0",
      "sceneIndex": 1,
      "start": 54.533,
      "end": 56.458,
      "text": "第一步不是调参数，"
    },
    {
      "id": "incident_2_1",
      "sceneIndex": 1,
      "start": 56.458,
      "end": 61.376,
      "text": "而是固定输入数据、固定并发参数、固定运行环境，"
    },
    {
      "id": "incident_2_2",
      "sceneIndex": 1,
      "start": 61.376,
      "end": 63.514,
      "text": "让问题可以稳定复现。"
    },
    {
      "id": "incident_3_0",
      "sceneIndex": 1,
      "start": 63.514,
      "end": 69.428,
      "text": "然后把这些信号放回扫描、读取、转码、ASR、写入"
    },
    {
      "id": "incident_3_1",
      "sceneIndex": 1,
      "start": 69.428,
      "end": 70.906,
      "text": "这些阶段里。"
    },
    {
      "id": "chain_0_0",
      "sceneIndex": 2,
      "start": 71.278,
      "end": 73.768,
      "text": "实战里可以按五步走。"
    },
    {
      "id": "chain_1_0",
      "sceneIndex": 2,
      "start": 73.768,
      "end": 74.315,
      "text": "第一，"
    },
    {
      "id": "chain_1_1",
      "sceneIndex": 2,
      "start": 74.315,
      "end": 76.501,
      "text": "跑顺序版本和低并发版本，"
    },
    {
      "id": "chain_1_2",
      "sceneIndex": 2,
      "start": 76.501,
      "end": 78.687,
      "text": "拿到 baseline。"
    },
    {
      "id": "chain_2_0",
      "sceneIndex": 2,
      "start": 78.687,
      "end": 79.406,
      "text": "第二，"
    },
    {
      "id": "chain_2_1",
      "sceneIndex": 2,
      "start": 79.406,
      "end": 81.803,
      "text": "在业务阶段上加探针，"
    },
    {
      "id": "chain_2_2",
      "sceneIndex": 2,
      "start": 81.803,
      "end": 84.679,
      "text": "记录耗时、错误和任务数。"
    },
    {
      "id": "chain_3_0",
      "sceneIndex": 2,
      "start": 84.679,
      "end": 85.341,
      "text": "第三，"
    },
    {
      "id": "chain_3_1",
      "sceneIndex": 2,
      "start": 85.341,
      "end": 87.105,
      "text": "同时看系统资源，"
    },
    {
      "id": "chain_3_2",
      "sceneIndex": 2,
      "start": 87.105,
      "end": 92.397,
      "text": "确认 CPU、内存、磁盘、网络和 GPU 有没有"
    },
    {
      "id": "chain_3_3",
      "sceneIndex": 2,
      "start": 92.397,
      "end": 93.279,
      "text": "到上限。"
    },
    {
      "id": "chain_4_0",
      "sceneIndex": 2,
      "start": 93.279,
      "end": 93.824,
      "text": "第四，"
    },
    {
      "id": "chain_4_1",
      "sceneIndex": 2,
      "start": 93.824,
      "end": 97.274,
      "text": "再用 profiler 进入函数级别。"
    },
    {
      "id": "chain_5_0",
      "sceneIndex": 2,
      "start": 97.274,
      "end": 97.996,
      "text": "第五，"
    },
    {
      "id": "chain_5_1",
      "sceneIndex": 2,
      "start": 97.996,
      "end": 100.402,
      "text": "只改变一个并发参数，"
    },
    {
      "id": "chain_5_2",
      "sceneIndex": 2,
      "start": 100.402,
      "end": 104.732,
      "text": "观察吞吐、P95、错误率和资源曲线，"
    },
    {
      "id": "chain_5_3",
      "sceneIndex": 2,
      "start": 104.732,
      "end": 107.138,
      "text": "确认瓶颈有没有转移。"
    },
    {
      "id": "stage-probe_0_0",
      "sceneIndex": 3,
      "start": 107.504,
      "end": 110.372,
      "text": "一个 Python 程序变慢，"
    },
    {
      "id": "stage-probe_0_1",
      "sceneIndex": 3,
      "start": 110.372,
      "end": 112.093,
      "text": "表面上都叫耗时长，"
    },
    {
      "id": "stage-probe_0_2",
      "sceneIndex": 3,
      "start": 112.093,
      "end": 114.387,
      "text": "但总耗时只能告诉你慢了，"
    },
    {
      "id": "stage-probe_0_3",
      "sceneIndex": 3,
      "start": 114.387,
      "end": 116.299,
      "text": "不能告诉你为什么慢。"
    },
    {
      "id": "stage-probe_1_0",
      "sceneIndex": 3,
      "start": 116.299,
      "end": 119,
      "text": "所以先把任务拆成阶段："
    },
    {
      "id": "stage-probe_1_1",
      "sceneIndex": 3,
      "start": 119,
      "end": 122.684,
      "text": "扫描、读取、转码、识别、写入。"
    },
    {
      "id": "stage-probe_2_0",
      "sceneIndex": 3,
      "start": 122.684,
      "end": 126.929,
      "text": "每个阶段用 perf_counter 记录耗时，"
    },
    {
      "id": "stage-probe_2_1",
      "sceneIndex": 3,
      "start": 126.929,
      "end": 131.174,
      "text": "同时记录错误类型、HTTP 状态码、重试次数和 "
    },
    {
      "id": "stage-probe_2_2",
      "sceneIndex": 3,
      "start": 131.174,
      "end": 132.766,
      "text": "RSS 内存水位。"
    },
    {
      "id": "stage-probe_3_0",
      "sceneIndex": 3,
      "start": 132.766,
      "end": 135.831,
      "text": "这一步的目标不是做完整监控，"
    },
    {
      "id": "stage-probe_3_1",
      "sceneIndex": 3,
      "start": 135.831,
      "end": 137.145,
      "text": "而是先定位："
    },
    {
      "id": "stage-probe_3_2",
      "sceneIndex": 3,
      "start": 137.145,
      "end": 138.897,
      "text": "慢发生在哪一段，"
    },
    {
      "id": "stage-probe_3_3",
      "sceneIndex": 3,
      "start": 138.897,
      "end": 140.868,
      "text": "失败集中在哪一段，"
    },
    {
      "id": "stage-probe_3_4",
      "sceneIndex": 3,
      "start": 140.868,
      "end": 144.152,
      "text": "内存是不是随着任务数持续上涨。"
    },
    {
      "id": "ledger_0_0",
      "sceneIndex": 4,
      "start": 144.522,
      "end": 147.053,
      "text": "接着做一张资源账本。"
    },
    {
      "id": "ledger_1_0",
      "sceneIndex": 4,
      "start": 147.053,
      "end": 148.959,
      "text": "第一列写任务阶段，"
    },
    {
      "id": "ledger_1_1",
      "sceneIndex": 4,
      "start": 148.959,
      "end": 150.865,
      "text": "第二列写主要资源，"
    },
    {
      "id": "ledger_1_2",
      "sceneIndex": 4,
      "start": 150.865,
      "end": 153.406,
      "text": "第三列写具体指标和工具，"
    },
    {
      "id": "ledger_1_3",
      "sceneIndex": 4,
      "start": 153.406,
      "end": 155.735,
      "text": "第四列写初步怀疑方向。"
    },
    {
      "id": "ledger_2_0",
      "sceneIndex": 4,
      "start": 155.735,
      "end": 159.943,
      "text": "比如扫描目录看文件数、目录深度、阶段耗时和 io"
    },
    {
      "id": "ledger_2_1",
      "sceneIndex": 4,
      "start": 159.943,
      "end": 160.82,
      "text": "stat；"
    },
    {
      "id": "ledger_2_2",
      "sceneIndex": 4,
      "start": 160.82,
      "end": 165.028,
      "text": "转码切片看 CPU、外部命令耗时、cProfil"
    },
    {
      "id": "ledger_2_3",
      "sceneIndex": 4,
      "start": 165.028,
      "end": 166.781,
      "text": "e 热点和 P95。"
    },
    {
      "id": "ledger_3_0",
      "sceneIndex": 4,
      "start": 166.781,
      "end": 170.765,
      "text": "ASR 调用看状态码、Retry-After、超"
    },
    {
      "id": "ledger_3_1",
      "sceneIndex": 4,
      "start": 170.765,
      "end": 172.093,
      "text": "时率和重试次数；"
    },
    {
      "id": "ledger_3_2",
      "sceneIndex": 4,
      "start": 172.093,
      "end": 176.078,
      "text": "结果写入看 RSS、队列长度和 checkpoi"
    },
    {
      "id": "ledger_3_3",
      "sceneIndex": 4,
      "start": 176.078,
      "end": 177.406,
      "text": "nt 写入耗时。"
    },
    {
      "id": "system-tools_0_0",
      "sceneIndex": 5,
      "start": 177.772,
      "end": 179.483,
      "text": "系统工具的作用，"
    },
    {
      "id": "system-tools_0_1",
      "sceneIndex": 5,
      "start": 179.483,
      "end": 182.477,
      "text": "是判断资源是不是已经到上限。"
    },
    {
      "id": "system-tools_1_0",
      "sceneIndex": 5,
      "start": 182.477,
      "end": 184.998,
      "text": "CPU 可以先看 top 或 htop，"
    },
    {
      "id": "system-tools_1_1",
      "sceneIndex": 5,
      "start": 184.998,
      "end": 187.645,
      "text": "磁盘可以看 iostat 或 dstat，"
    },
    {
      "id": "system-tools_1_2",
      "sceneIndex": 5,
      "start": 187.645,
      "end": 190.544,
      "text": "内存可以看 ps、vmstat 或活动监视器，"
    },
    {
      "id": "system-tools_1_3",
      "sceneIndex": 5,
      "start": 190.544,
      "end": 192.939,
      "text": "GPU 可以看 nvidia-smi。"
    },
    {
      "id": "system-tools_2_0",
      "sceneIndex": 5,
      "start": 192.939,
      "end": 196.465,
      "text": "如果 CPU 很低但请求耗时很长，"
    },
    {
      "id": "system-tools_2_1",
      "sceneIndex": 5,
      "start": 196.465,
      "end": 199.991,
      "text": "问题更像 I/O 等待或外部服务。"
    },
    {
      "id": "system-tools_3_0",
      "sceneIndex": 5,
      "start": 199.991,
      "end": 202.574,
      "text": "如果某些 CPU 核心被打满，"
    },
    {
      "id": "system-tools_3_1",
      "sceneIndex": 5,
      "start": 202.574,
      "end": 205.33,
      "text": "再进入函数级 profiler。"
    },
    {
      "id": "system-tools_4_0",
      "sceneIndex": 5,
      "start": 205.33,
      "end": 207.728,
      "text": "如果磁盘等待明显上升，"
    },
    {
      "id": "system-tools_4_1",
      "sceneIndex": 5,
      "start": 207.728,
      "end": 210.343,
      "text": "盲目增加文件并发会更慢；"
    },
    {
      "id": "system-tools_4_2",
      "sceneIndex": 5,
      "start": 210.343,
      "end": 212.959,
      "text": "如果 RSS 持续上涨，"
    },
    {
      "id": "system-tools_4_3",
      "sceneIndex": 5,
      "start": 212.959,
      "end": 216.01,
      "text": "要优先检查队列和一次性加载。"
    },
    {
      "id": "io-cpu_0_0",
      "sceneIndex": 6,
      "start": 216.374,
      "end": 218.691,
      "text": "有了阶段和系统指标，"
    },
    {
      "id": "io-cpu_0_1",
      "sceneIndex": 6,
      "start": 218.691,
      "end": 221.704,
      "text": "再回到理论分类就更清楚了。"
    },
    {
      "id": "io-cpu_1_0",
      "sceneIndex": 6,
      "start": 221.704,
      "end": 225.439,
      "text": "网络 I/O 的典型表现是 CPU 不高，"
    },
    {
      "id": "io-cpu_1_1",
      "sceneIndex": 6,
      "start": 225.439,
      "end": 227.574,
      "text": "大量时间在等服务端返回。"
    },
    {
      "id": "io-cpu_2_0",
      "sceneIndex": 6,
      "start": 227.574,
      "end": 231.354,
      "text": "磁盘 I/O 则可能在并发数上去以后，"
    },
    {
      "id": "io-cpu_2_1",
      "sceneIndex": 6,
      "start": 231.354,
      "end": 232.747,
      "text": "吞吐不再增长，"
    },
    {
      "id": "io-cpu_2_2",
      "sceneIndex": 6,
      "start": 232.747,
      "end": 233.742,
      "text": "甚至更抖。"
    },
    {
      "id": "io-cpu_3_0",
      "sceneIndex": 6,
      "start": 233.742,
      "end": 235.322,
      "text": "这些等待型任务，"
    },
    {
      "id": "io-cpu_3_1",
      "sceneIndex": 6,
      "start": 235.322,
      "end": 239.272,
      "text": "用线程池或 asyncio 都可能有效，"
    },
    {
      "id": "io-cpu_3_2",
      "sceneIndex": 6,
      "start": 239.272,
      "end": 241.84,
      "text": "具体取决于库是否支持异步。"
    },
    {
      "id": "io-cpu_4_0",
      "sceneIndex": 6,
      "start": 241.84,
      "end": 244.747,
      "text": "但纯 Python CPU 计算不一样。"
    },
    {
      "id": "io-cpu_5_0",
      "sceneIndex": 6,
      "start": 244.747,
      "end": 247.279,
      "text": "默认 CPython 里，"
    },
    {
      "id": "io-cpu_5_1",
      "sceneIndex": 6,
      "start": 247.279,
      "end": 249.616,
      "text": "线程池不一定让计算更快，"
    },
    {
      "id": "io-cpu_5_2",
      "sceneIndex": 6,
      "start": 249.616,
      "end": 252.927,
      "text": "这类任务通常要看进程池、外部命令，"
    },
    {
      "id": "io-cpu_5_3",
      "sceneIndex": 6,
      "start": 252.927,
      "end": 255.848,
      "text": "或者会释放 GIL 的原生库。"
    },
    {
      "id": "python-profiler_0_0",
      "sceneIndex": 7,
      "start": 256.248,
      "end": 259.076,
      "text": "如果系统指标显示 CPU 是主要瓶颈，"
    },
    {
      "id": "python-profiler_0_1",
      "sceneIndex": 7,
      "start": 259.076,
      "end": 262.053,
      "text": "再进入 Python profiler。"
    },
    {
      "id": "python-profiler_1_0",
      "sceneIndex": 7,
      "start": 262.053,
      "end": 265.907,
      "text": "离线脚本可以用 cProfile 生成 out."
    },
    {
      "id": "python-profiler_1_1",
      "sceneIndex": 7,
      "start": 265.907,
      "end": 266.71,
      "text": "prof，"
    },
    {
      "id": "python-profiler_1_2",
      "sceneIndex": 7,
      "start": 266.71,
      "end": 270.564,
      "text": "再用 pstats 看累计耗时、单次耗时和调用次"
    },
    {
      "id": "python-profiler_1_3",
      "sceneIndex": 7,
      "start": 270.564,
      "end": 270.885,
      "text": "数。"
    },
    {
      "id": "python-profiler_2_0",
      "sceneIndex": 7,
      "start": 270.885,
      "end": 272.043,
      "text": "运行中的长任务，"
    },
    {
      "id": "python-profiler_2_1",
      "sceneIndex": 7,
      "start": 272.043,
      "end": 275.083,
      "text": "可以用 py-spy top 看当前热点，"
    },
    {
      "id": "python-profiler_2_2",
      "sceneIndex": 7,
      "start": 275.083,
      "end": 278.412,
      "text": "或者 py-spy record 生成火焰图。"
    },
    {
      "id": "python-profiler_3_0",
      "sceneIndex": 7,
      "start": 278.412,
      "end": 280.499,
      "text": "如果怀疑内存持续增长，"
    },
    {
      "id": "python-profiler_3_1",
      "sceneIndex": 7,
      "start": 280.499,
      "end": 284.673,
      "text": "用 tracemalloc 看对象分配来源；"
    },
    {
      "id": "python-profiler_3_2",
      "sceneIndex": 7,
      "start": 284.673,
      "end": 288.847,
      "text": "这比单看总内存更容易找到是哪类对象越积越多。"
    },
    {
      "id": "api-gpu-memory_0_0",
      "sceneIndex": 8,
      "start": 289.21,
      "end": 291.94,
      "text": "生产环境里更容易出问题的，"
    },
    {
      "id": "api-gpu-memory_0_1",
      "sceneIndex": 8,
      "start": 291.94,
      "end": 294.88,
      "text": "是 API、GPU 和内存。"
    },
    {
      "id": "api-gpu-memory_1_0",
      "sceneIndex": 8,
      "start": 294.88,
      "end": 297.577,
      "text": "API 限流不能只看平均耗时，"
    },
    {
      "id": "api-gpu-memory_1_1",
      "sceneIndex": 8,
      "start": 297.577,
      "end": 301.893,
      "text": "要把成功请求、超时请求、429 请求和重试请求分"
    },
    {
      "id": "api-gpu-memory_1_2",
      "sceneIndex": 8,
      "start": 301.893,
      "end": 302.613,
      "text": "开统计；"
    },
    {
      "id": "api-gpu-memory_1_3",
      "sceneIndex": 8,
      "start": 302.613,
      "end": 306.03,
      "text": "如果响应里有 Retry-After，"
    },
    {
      "id": "api-gpu-memory_1_4",
      "sceneIndex": 8,
      "start": 306.03,
      "end": 307.828,
      "text": "要把它当成容量边界。"
    },
    {
      "id": "api-gpu-memory_2_0",
      "sceneIndex": 8,
      "start": 307.828,
      "end": 309.297,
      "text": "本地模型任务里，"
    },
    {
      "id": "api-gpu-memory_2_1",
      "sceneIndex": 8,
      "start": 309.297,
      "end": 313.704,
      "text": "要同时看 batch 耗时、GPU 利用率和显存"
    },
    {
      "id": "api-gpu-memory_2_2",
      "sceneIndex": 8,
      "start": 313.704,
      "end": 314.255,
      "text": "水位。"
    },
    {
      "id": "api-gpu-memory_3_0",
      "sceneIndex": 8,
      "start": 314.255,
      "end": 318.409,
      "text": "多阶段任务还要看 qsize 和 RSS："
    },
    {
      "id": "api-gpu-memory_3_1",
      "sceneIndex": 8,
      "start": 318.409,
      "end": 321.574,
      "text": "队列持续上涨说明下游处理不过来，"
    },
    {
      "id": "api-gpu-memory_3_2",
      "sceneIndex": 8,
      "start": 321.574,
      "end": 325.926,
      "text": "内存持续上涨说明任务对象或中间结果正在堆积。"
    },
    {
      "id": "decision_0_0",
      "sceneIndex": 9,
      "start": 326.3,
      "end": 329.198,
      "text": "最后把证据翻译成选型。"
    },
    {
      "id": "decision_1_0",
      "sceneIndex": 9,
      "start": 329.198,
      "end": 330.994,
      "text": "CPU 低、等待高，"
    },
    {
      "id": "decision_1_1",
      "sceneIndex": 9,
      "start": 330.994,
      "end": 334.048,
      "text": "优先考虑线程池或 asyncio。"
    },
    {
      "id": "decision_2_0",
      "sceneIndex": 9,
      "start": 334.048,
      "end": 336.016,
      "text": "CPU 核心被打满，"
    },
    {
      "id": "decision_2_1",
      "sceneIndex": 9,
      "start": 336.016,
      "end": 340.74,
      "text": "优先考虑进程池、外部命令或释放 GIL 的原生库"
    },
    {
      "id": "decision_2_2",
      "sceneIndex": 9,
      "start": 340.74,
      "end": 340.937,
      "text": "。"
    },
    {
      "id": "decision_3_0",
      "sceneIndex": 9,
      "start": 340.937,
      "end": 343.302,
      "text": "429 随并发升高，"
    },
    {
      "id": "decision_3_1",
      "sceneIndex": 9,
      "start": 343.302,
      "end": 346.141,
      "text": "优先做限流、退避和幂等。"
    },
    {
      "id": "decision_4_0",
      "sceneIndex": 9,
      "start": 346.141,
      "end": 348.649,
      "text": "队列长度和 RSS 持续上涨，"
    },
    {
      "id": "decision_4_1",
      "sceneIndex": 9,
      "start": 348.649,
      "end": 352.663,
      "text": "优先做有界队列、批处理和 checkpoint。"
    },
    {
      "id": "decision_5_0",
      "sceneIndex": 9,
      "start": 352.663,
      "end": 355.484,
      "text": "调参时每次只改一个变量，"
    },
    {
      "id": "decision_5_1",
      "sceneIndex": 9,
      "start": 355.484,
      "end": 360.42,
      "text": "然后同时看吞吐、P95、错误率和资源曲线，"
    },
    {
      "id": "decision_5_2",
      "sceneIndex": 9,
      "start": 360.42,
      "end": 362.771,
      "text": "确认瓶颈有没有转移。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 10,
      "start": 363.15,
      "end": 365.182,
      "text": "回到开头那批文件，"
    },
    {
      "id": "close_0_1",
      "sceneIndex": 10,
      "start": 365.182,
      "end": 368.344,
      "text": "线程数不是第一个该调的旋钮。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 10,
      "start": 368.344,
      "end": 370.341,
      "text": "先跑 baseline，"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 10,
      "start": 370.341,
      "end": 371.506,
      "text": "再加阶段探针，"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 10,
      "start": 371.506,
      "end": 372.671,
      "text": "再看系统资源，"
    },
    {
      "id": "close_1_3",
      "sceneIndex": 10,
      "start": 372.671,
      "end": 376.666,
      "text": "再用 profiler 或 API 日志拿证据，"
    },
    {
      "id": "close_1_4",
      "sceneIndex": 10,
      "start": 376.666,
      "end": 378.33,
      "text": "最后做小步并发实验。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 10,
      "start": 378.33,
      "end": 379.766,
      "text": "这条链路跑完，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 10,
      "start": 379.766,
      "end": 384.688,
      "text": "线程池、asyncio、进程池和队列才有选择依据"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 10,
      "start": 384.688,
      "end": 384.893,
      "text": "。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 10,
      "start": 384.893,
      "end": 391.38,
      "text": "下一期再把并发、并行、异步和流水线几个容易混用的"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 10,
      "start": 391.38,
      "end": 392.461,
      "text": "词拆开。"
    }
  ]
};

window.PY_EPISODE = {
  "id": "ep03",
  "no": "EP03",
  "title": "Python 并发工具地图",
  "subtitle": "先诊断瓶颈，再选择工具",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "工具不是排行榜，而是一张诊断地图",
      "visual": "close",
      "nodes": [
        "threading",
        "ThreadPool",
        "asyncio",
        "ProcessPool",
        "Queue"
      ],
      "evidence": "这一集讲 Python 并发工具怎么选：不是先背 API，而是先判断瓶颈和失败模型。",
      "detail": [
        "讲什么：工具地图",
        "为什么需要：避免盲目换工具",
        "从 ASR 语音批处理任务进入"
      ],
      "supports": [
        {
          "title": "线程池",
          "body": "适合等待型阻塞任务，控制 worker 数量",
          "keywords": [
            "线程池",
            "ThreadPool"
          ]
        },
        {
          "title": "asyncio",
          "body": "适合大量非阻塞 I/O，需要异步库配合",
          "keywords": [
            "asyncio",
            "异步"
          ]
        },
        {
          "title": "进程池",
          "body": "适合 CPU 密集任务，但有启动、序列化和内存成本",
          "keywords": [
            "进程池",
            "CPU"
          ]
        },
        {
          "title": "队列",
          "body": "表达阶段边界、背压和恢复状态",
          "keywords": [
            "队列",
            "背压"
          ]
        }
      ],
      "narration": [
        "这一期不急着比较 threading、ThreadPoolExecutor、asyncio 和进程池谁更快。",
        "我们先换一个角度：Python 并发工具不是性能排行榜，而是一张诊断地图。",
        "同样是批量处理语音文件，有的慢在下载，有的慢在转码，有的卡在 ASR 配额，还有的卡在结果落盘和恢复。",
        "瓶颈不同，失败方式不同，工具就不应该相同。"
      ]
    },
    {
      "id": "diagnose-first",
      "chapter": "诊断入口",
      "title": "选工具之前，先把瓶颈说清楚",
      "visual": "metrics",
      "nodes": [
        "CPU 与耗时",
        "qsize 与 RSS",
        "API 429 超时",
        "GPU 利用率"
      ],
      "evidence": "如果没有诊断信号，换并发模型通常只是换一种不确定性。",
      "detail": [
        "perf_counter 看耗时",
        "top/py-spy 看 CPU",
        "qsize/RSS 看堆积",
        "API 重试看失败",
        "线程池/进程池初判"
      ],
      "supports": [
        {
          "title": "耗时",
          "body": "用 time.perf_counter 拆分扫描、转码、请求、写入",
          "keywords": [
            "perf_counter",
            "耗时"
          ]
        },
        {
          "title": "CPU",
          "body": "top、Activity Monitor、py-spy 判断是在算还是在等",
          "keywords": [
            "CPU",
            "py-spy"
          ]
        },
        {
          "title": "队列",
          "body": "qsize 持续上涨，说明上下游速度不匹配",
          "keywords": [
            "qsize",
            "队列"
          ]
        },
        {
          "title": "内存",
          "body": "RSS 或 tracemalloc 上涨，说明任务堆积或对象没有释放",
          "keywords": [
            "RSS",
            "tracemalloc"
          ]
        }
      ],
      "narration": [
        "真正的第一步，是先把瓶颈说清楚。",
        "你至少要知道：CPU 有没有打满，wall time 花在哪一段，队列 qsize 有没有持续上涨，RSS 内存是不是越来越高。",
        "如果调用外部 API，还要看 429、timeout 和重试次数；如果跑本地模型，还要看 GPU 利用率和显存。",
        "没有这些信号，直接把同步代码改成 async，或者把线程池换成进程池，通常只是换一种不确定性。"
      ]
    },
    {
      "id": "threadpool",
      "chapter": "线程池",
      "title": "线程池解决等待，不负责制造算力",
      "visual": "queues",
      "nodes": [
        "submit",
        "Future",
        "as_completed",
        "max_workers"
      ],
      "evidence": "线程池适合等待型阻塞任务：网络、磁盘、小文件、外部命令返回。",
      "detail": [
        "等待时间可重叠",
        "异常要从 Future 取出",
        "worker 是资源上限"
      ],
      "supports": [
        {
          "title": "适合",
          "body": "requests、批量读文件、等待 ffmpeg 进程返回",
          "keywords": [
            "requests",
            "文件",
            "ffmpeg"
          ]
        },
        {
          "title": "证据",
          "body": "CPU 不高，单任务大部分时间在等待",
          "keywords": [
            "CPU",
            "等待"
          ]
        },
        {
          "title": "风险",
          "body": "Future 异常没人读取，结果可能悄悄缺块",
          "keywords": [
            "Future",
            "异常"
          ]
        },
        {
          "title": "边界",
          "body": "纯 Python CPU 密集任务不会自动多核提速",
          "keywords": [
            "CPU",
            "多核"
          ]
        }
      ],
      "narration": [
        "线程池的核心价值，是把等待时间叠起来。",
        "比如批量请求接口、读取很多小文件、等待外部命令完成，一个线程在等，另一个线程可以继续推进任务。",
        "实战里要优先看 Future 的结果和异常，不要只看程序有没有跑完。",
        "但线程池不负责制造算力。纯 Python CPU 密集计算放进线程池，通常不会因为 worker 变多就得到多核提速。"
      ]
    },
    {
      "id": "asyncio",
      "chapter": "asyncio",
      "title": "asyncio 适合大量非阻塞 I/O",
      "visual": "code",
      "code": [
        "async with limit:",
        "    request_id = await upload(audio)",
        "    result = await poll_result(request_id)",
        "    return result",
        "",
        "# await 等待时，事件循环推进别的 Task"
      ],
      "evidence": "asyncio 的前提是库真的非阻塞；同步阻塞函数会把事件循环拖住。",
      "detail": [
        "await 让出控制权",
        "Semaphore 做限流",
        "debug 找阻塞点",
        "ASR 异步客户端"
      ],
      "supports": [
        {
          "title": "适合",
          "body": "大量 HTTP、WebSocket、数据库或流式请求",
          "keywords": [
            "HTTP",
            "WebSocket",
            "数据库"
          ]
        },
        {
          "title": "限流",
          "body": "Semaphore 控制同时请求数，避免 API 配额被打穿",
          "keywords": [
            "Semaphore",
            "配额"
          ]
        },
        {
          "title": "诊断",
          "body": "asyncio debug、慢回调日志、超时统计",
          "keywords": [
            "debug",
            "超时"
          ]
        },
        {
          "title": "边界",
          "body": "同步 requests、time.sleep、CPU 计算会堵住事件循环",
          "keywords": [
            "requests",
            "time.sleep",
            "CPU"
          ]
        }
      ],
      "narration": [
        "asyncio 适合大量非阻塞 I/O。",
        "它不是把代码变快的咒语，而是在 await 等待网络、定时器或流式数据时，把控制权交回事件循环。",
        "如果 ASR 服务提供异步客户端，你可以用 Semaphore 控制同时请求数，再用超时和取消保护任务边界。",
        "但同步 requests、time.sleep 或 CPU 计算如果混进事件循环，就会让所有协程一起等。"
      ]
    },
    {
      "id": "processpool",
      "chapter": "进程池",
      "title": "进程池给 CPU 密集任务一次多核机会",
      "visual": "pool",
      "nodes": [
        "process A",
        "process B",
        "pickle",
        "chunksize",
        "RSS",
        "CPU 核心"
      ],
      "evidence": "进程池适合计算密集，但要为启动、序列化、通信和内存付费。",
      "detail": [
        "先确认 CPU 打满",
        "任务粒度要够大",
        "注意参数和结果序列化",
        "GIL 与线程池边界"
      ],
      "supports": [
        {
          "title": "适合",
          "body": "纯 Python 计算、特征提取、压缩、局部 CPU 预处理",
          "keywords": [
            "Python",
            "计算",
            "压缩"
          ]
        },
        {
          "title": "证据",
          "body": "单进程 CPU 高，多个核心还有空余",
          "keywords": [
            "CPU",
            "核心",
            "GIL",
            "线程池"
          ]
        },
        {
          "title": "成本",
          "body": "pickle、进程启动、结果传输都会吃时间",
          "keywords": [
            "pickle",
            "启动"
          ]
        },
        {
          "title": "内存",
          "body": "每个进程有独立地址空间，RSS 可能放大",
          "keywords": [
            "RSS",
            "内存"
          ]
        }
      ],
      "narration": [
        "进程池更适合 CPU 密集任务，尤其是纯 Python 计算需要绕开默认 CPython GIL 影响时。",
        "但进程池不是线程池的加强版。它需要启动进程、序列化参数、传输结果，还可能放大内存占用。",
        "所以判断顺序应该是：先确认 CPU 是主要瓶颈，再确认任务粒度足够大，最后再考虑进程池。",
        "如果每个任务只有几毫秒，进程池的成本可能比收益还高。"
      ]
    },
    {
      "id": "queue-pipeline",
      "chapter": "队列与流水线",
      "title": "队列不是配角，它表达压力边界",
      "visual": "pipeline",
      "nodes": [
        "扫描",
        "转码",
        "切片",
        "ASR",
        "后处理",
        "落盘"
      ],
      "evidence": "多阶段任务不要只选一个池，要按阶段拆并发上限，用队列连接。",
      "detail": [
        "有界队列",
        "背压",
        "checkpoint",
        "不是一个线程池包全场"
      ],
      "supports": [
        {
          "title": "阶段",
          "body": "扫描、转码、ASR、落盘的瓶颈不同",
          "keywords": [
            "扫描",
            "转码",
            "ASR"
          ]
        },
        {
          "title": "背压",
          "body": "下游慢时，有界队列让压力传回上游",
          "keywords": [
            "背压",
            "有界队列"
          ]
        },
        {
          "title": "恢复",
          "body": "任务状态表和 checkpoint 让失败后可以续跑",
          "keywords": [
            "checkpoint",
            "续跑"
          ]
        },
        {
          "title": "观测",
          "body": "qsize、等待时间、失败率比 worker 数更重要",
          "keywords": [
            "qsize",
            "worker"
          ]
        }
      ],
      "narration": [
        "队列经常被当成线程池或协程的附属品，但在工程里它更像压力边界。",
        "语音批处理不是一个动作，而是扫描、转码、切片、ASR、后处理和落盘多个阶段。",
        "每个阶段的瓶颈不同，就应该有不同的并发上限，中间用有界队列连接。",
        "这样下游慢的时候，压力会传回上游；失败后，也可以靠任务状态表和 checkpoint 恢复。"
      ]
    },
    {
      "id": "wrong-map",
      "chapter": "常见误判",
      "title": "把工具用反，通常是因为没看失败信号",
      "visual": "table",
      "headers": [
        "现象",
        "误判",
        "更可能的修正"
      ],
      "rows": [
        [
          "CPU 低但很慢",
          "换进程池",
          "先看网络/磁盘等待"
        ],
        [
          "429 变多",
          "继续加 worker",
          "限流、退避、配额保护"
        ],
        [
          "RSS 上涨",
          "加大线程数",
          "检查队列堆积和对象生命周期"
        ],
        [
          "qsize 只涨不降",
          "扩大全局池",
          "拆阶段并给下游限速"
        ]
      ],
      "evidence": "工具选择要服务于证据，不要让工具名字替代诊断。",
      "detail": [
        "先看资源信号",
        "再看失败模式",
        "最后改工具"
      ],
      "supports": [
        {
          "title": "CPU 低",
          "body": "更像等待问题，线程池或 async 才有讨论价值",
          "keywords": [
            "CPU",
            "等待"
          ]
        },
        {
          "title": "429",
          "body": "服务端已经在拒绝，继续并发只会放大失败",
          "keywords": [
            "429",
            "限流"
          ]
        },
        {
          "title": "RSS",
          "body": "内存增长常来自堆积，不是 worker 太少",
          "keywords": [
            "RSS",
            "worker"
          ]
        },
        {
          "title": "qsize",
          "body": "队列持续上涨，说明某个阶段吞吐不足",
          "keywords": [
            "qsize",
            "阶段"
          ]
        }
      ],
      "narration": [
        "很多并发问题看起来像工具选错，实际上是失败信号没有被看见。",
        "CPU 很低但任务很慢，先不要换进程池，应该先看网络、磁盘和外部服务等待。",
        "429 变多时继续加 worker，只是在更快地制造失败；RSS 上涨时继续加线程，也可能只是让队列堆得更快。",
        "工具选择要服务于证据，不要让工具名字替代诊断。"
      ]
    },
    {
      "id": "selection",
      "chapter": "选型路径",
      "title": "按问题层面选工具，而不是按熟悉程度选",
      "visual": "table",
      "headers": [
        "问题层面",
        "优先证据",
        "工具方向"
      ],
      "rows": [
        [
          "等待型阻塞 I/O",
          "CPU 低，耗时在外部等待",
          "ThreadPoolExecutor"
        ],
        [
          "大量非阻塞 I/O",
          "库支持 async，连接数多",
          "asyncio + 限流"
        ],
        [
          "CPU 密集计算",
          "CPU 核心打满，任务粒度大",
          "ProcessPool/原生库"
        ],
        [
          "多阶段链路",
          "qsize/RSS/失败率分段变化",
          "Queue + 流水线"
        ]
      ],
      "evidence": "这张表不是最终答案，而是初判顺序：先证据，再工具，再压测。",
      "detail": [
        "等待看线程或协程",
        "计算看进程或原生库",
        "多阶段看队列",
        "worker、背压、重试一起设计"
      ],
      "supports": [
        {
          "title": "线程池",
          "body": "同步阻塞库仍要用时，线程池是常见第一站",
          "keywords": [
            "线程池",
            "同步"
          ]
        },
        {
          "title": "asyncio",
          "body": "异步客户端成熟时，用更少线程管理大量连接",
          "keywords": [
            "asyncio",
            "连接"
          ]
        },
        {
          "title": "进程池",
          "body": "CPU 证据充分时，再付进程成本",
          "keywords": [
            "进程池",
            "CPU"
          ]
        },
        {
          "title": "流水线",
          "body": "阶段瓶颈不同，队列比单个池更重要",
          "keywords": [
            "流水线",
            "队列"
          ]
        }
      ],
      "narration": [
        "可以把选型压成一张表。",
        "等待型阻塞 I/O，先看 ThreadPoolExecutor；大量非阻塞 I/O，先看 asyncio 和限流。",
        "CPU 密集计算，先确认核心真的打满，再看进程池、原生库或外部命令。",
        "只要任务有多个阶段，就不要只问用几个 worker，而要问队列、背压、重试和恢复怎么设计。"
      ]
    },
    {
      "id": "minimal-kit",
      "chapter": "实战工具包",
      "title": "最小诊断工具包：先够用，再深入",
      "visual": "table",
      "headers": [
        "目标",
        "工具",
        "看什么"
      ],
      "rows": [
        [
          "拆耗时",
          "perf_counter + 日志",
          "每阶段耗时和 P95"
        ],
        [
          "看 CPU",
          "top/py-spy",
          "是在算还是在等"
        ],
        [
          "看内存",
          "RSS/tracemalloc",
          "是否持续上涨"
        ],
        [
          "看压力",
          "qsize/失败率/重试",
          "是否出现背压和雪崩"
        ]
      ],
      "evidence": "初学实战不需要一开始就上复杂平台，但必须养成留证据的习惯。",
      "detail": [
        "每段打点",
        "记录输入规模",
        "并发数和错误率一起看"
      ],
      "supports": [
        {
          "title": "耗时",
          "body": "不要只记录总耗时，至少分扫描、处理、请求、写入",
          "keywords": [
            "耗时",
            "扫描"
          ]
        },
        {
          "title": "CPU",
          "body": "py-spy 可以帮助确认线程是否在 Python 代码里忙",
          "keywords": [
            "py-spy",
            "Python"
          ]
        },
        {
          "title": "内存",
          "body": "RSS 持续上涨通常比瞬时峰值更危险",
          "keywords": [
            "RSS",
            "内存"
          ]
        },
        {
          "title": "压力",
          "body": "qsize、429、timeout、重试次数要和并发数一起看",
          "keywords": [
            "qsize",
            "429"
          ]
        }
      ],
      "narration": [
        "这张地图要落地，至少需要一个最小诊断工具包。",
        "用 perf_counter 和日志拆每个阶段的耗时，用 top 或 py-spy 看 CPU 到底是在算还是在等。",
        "用 RSS 或 tracemalloc 看内存是不是持续上涨，用 qsize、429、timeout 和重试次数看压力有没有失控。",
        "初学实战不需要一开始就上复杂平台，但必须养成留证据的习惯。"
      ]
    },
    {
      "id": "close",
      "chapter": "总结",
      "title": "工具地图站稳后，后面的实战才不会跑偏",
      "visual": "close",
      "nodes": [
        "先诊断",
        "再选型",
        "再压测",
        "再收敛"
      ],
      "evidence": "本集把 Python 并发工具放回同一张地图：线程池、asyncio、进程池和队列，各自解决不同问题。",
      "detail": [
        "线程池：等待型阻塞",
        "asyncio：非阻塞 I/O",
        "进程池：CPU 密集",
        "队列：阶段、背压和压力"
      ],
      "supports": [
        {
          "title": "先诊断",
          "body": "CPU、wall time、qsize、RSS、429 先给出方向",
          "keywords": [
            "CPU",
            "qsize",
            "RSS"
          ]
        },
        {
          "title": "再选型",
          "body": "工具服务于瓶颈和失败模型",
          "keywords": [
            "选型",
            "瓶颈"
          ]
        },
        {
          "title": "再压测",
          "body": "改变 worker 或并发数后，要重新看证据",
          "keywords": [
            "worker",
            "压测"
          ]
        },
        {
          "title": "下集承接",
          "body": "下一集进入线程池，验证它能加速什么，又会在哪些地方失效",
          "keywords": [
            "线程池",
            "下集"
          ]
        }
      ],
      "narration": [
        "这一集我们把 Python 并发工具放回同一张地图里。",
        "线程池主要解决等待型阻塞任务，asyncio 解决大量非阻塞 I/O，进程池给 CPU 密集任务一次多核机会，队列负责阶段边界、背压和恢复。",
        "但真正的顺序永远是：先诊断，再选型，再压测，再收敛。",
        "下一集进入线程池实战，看它到底能加速什么，又会在哪些地方失效。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 314.13,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 29.818,
      "duration": 29.818,
      "audioDuration": 29.568
    },
    {
      "id": "diagnose-first",
      "sceneIndex": 1,
      "start": 29.818,
      "end": 64.052,
      "duration": 34.234,
      "audioDuration": 33.984
    },
    {
      "id": "threadpool",
      "sceneIndex": 2,
      "start": 64.052,
      "end": 95.79,
      "duration": 31.738,
      "audioDuration": 31.488
    },
    {
      "id": "asyncio",
      "sceneIndex": 3,
      "start": 95.79,
      "end": 127.336,
      "duration": 31.546,
      "audioDuration": 31.296
    },
    {
      "id": "processpool",
      "sceneIndex": 4,
      "start": 127.336,
      "end": 160.97,
      "duration": 33.634,
      "audioDuration": 33.384
    },
    {
      "id": "queue-pipeline",
      "sceneIndex": 5,
      "start": 160.97,
      "end": 192.516,
      "duration": 31.546,
      "audioDuration": 31.296
    },
    {
      "id": "wrong-map",
      "sceneIndex": 6,
      "start": 192.516,
      "end": 224.182,
      "duration": 31.666,
      "audioDuration": 31.416
    },
    {
      "id": "selection",
      "sceneIndex": 7,
      "start": 224.182,
      "end": 251.696,
      "duration": 27.514,
      "audioDuration": 27.264
    },
    {
      "id": "minimal-kit",
      "sceneIndex": 8,
      "start": 251.696,
      "end": 282.618,
      "duration": 30.922,
      "audioDuration": 30.672
    },
    {
      "id": "close",
      "sceneIndex": 9,
      "start": 282.618,
      "end": 314.13,
      "duration": 31.512,
      "audioDuration": 31.512
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 2.518,
      "text": "这一期不急着比较 threading、"
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 2.518,
      "end": 4.986,
      "text": "ThreadPoolExecutor、"
    },
    {
      "id": "intro_0_2",
      "sceneIndex": 0,
      "start": 4.986,
      "end": 7.065,
      "text": "asyncio 和进程池谁更快。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 7.065,
      "end": 8.754,
      "text": "我们先换一个角度："
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 8.754,
      "end": 12.319,
      "text": "Python 并发工具不是性能排行榜，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 12.319,
      "end": 14.008,
      "text": "而是一张诊断地图。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 14.008,
      "end": 16.447,
      "text": "同样是批量处理语音文件，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 16.447,
      "end": 17.87,
      "text": "有的慢在下载，"
    },
    {
      "id": "intro_2_2",
      "sceneIndex": 0,
      "start": 17.87,
      "end": 19.293,
      "text": "有的慢在转码，"
    },
    {
      "id": "intro_2_3",
      "sceneIndex": 0,
      "start": 19.293,
      "end": 21.732,
      "text": "有的卡在 ASR 配额，"
    },
    {
      "id": "intro_2_4",
      "sceneIndex": 0,
      "start": 21.732,
      "end": 24.375,
      "text": "还有的卡在结果落盘和恢复。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 24.375,
      "end": 25.595,
      "text": "瓶颈不同，"
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 25.595,
      "end": 27.302,
      "text": "失败方式不同，"
    },
    {
      "id": "intro_3_2",
      "sceneIndex": 0,
      "start": 27.302,
      "end": 29.497,
      "text": "工具就不应该相同。"
    },
    {
      "id": "diagnose-first_0_0",
      "sceneIndex": 1,
      "start": 29.868,
      "end": 31.469,
      "text": "真正的第一步，"
    },
    {
      "id": "diagnose-first_0_1",
      "sceneIndex": 1,
      "start": 31.469,
      "end": 33.527,
      "text": "是先把瓶颈说清楚。"
    },
    {
      "id": "diagnose-first_1_0",
      "sceneIndex": 1,
      "start": 33.527,
      "end": 34.594,
      "text": "你至少要知道："
    },
    {
      "id": "diagnose-first_1_1",
      "sceneIndex": 1,
      "start": 34.594,
      "end": 36.118,
      "text": "CPU 有没有打满，"
    },
    {
      "id": "diagnose-first_1_2",
      "sceneIndex": 1,
      "start": 36.118,
      "end": 38.557,
      "text": "wall time 花在哪一段，"
    },
    {
      "id": "diagnose-first_1_3",
      "sceneIndex": 1,
      "start": 38.557,
      "end": 41.148,
      "text": "队列 qsize 有没有持续上涨，"
    },
    {
      "id": "diagnose-first_1_4",
      "sceneIndex": 1,
      "start": 41.148,
      "end": 43.282,
      "text": "RSS 内存是不是越来越高。"
    },
    {
      "id": "diagnose-first_2_0",
      "sceneIndex": 1,
      "start": 43.282,
      "end": 45.321,
      "text": "如果调用外部 API，"
    },
    {
      "id": "diagnose-first_2_1",
      "sceneIndex": 1,
      "start": 45.321,
      "end": 49.399,
      "text": "还要看 429、timeout 和重试次数；"
    },
    {
      "id": "diagnose-first_2_2",
      "sceneIndex": 1,
      "start": 49.399,
      "end": 50.882,
      "text": "如果跑本地模型，"
    },
    {
      "id": "diagnose-first_2_3",
      "sceneIndex": 1,
      "start": 50.882,
      "end": 53.663,
      "text": "还要看 GPU 利用率和显存。"
    },
    {
      "id": "diagnose-first_3_0",
      "sceneIndex": 1,
      "start": 53.663,
      "end": 55.162,
      "text": "没有这些信号，"
    },
    {
      "id": "diagnose-first_3_1",
      "sceneIndex": 1,
      "start": 55.162,
      "end": 58.59,
      "text": "直接把同步代码改成 async，"
    },
    {
      "id": "diagnose-first_3_2",
      "sceneIndex": 1,
      "start": 58.59,
      "end": 61.16,
      "text": "或者把线程池换成进程池，"
    },
    {
      "id": "diagnose-first_3_3",
      "sceneIndex": 1,
      "start": 61.16,
      "end": 63.731,
      "text": "通常只是换一种不确定性。"
    },
    {
      "id": "threadpool_0_0",
      "sceneIndex": 2,
      "start": 64.102,
      "end": 66.125,
      "text": "线程池的核心价值，"
    },
    {
      "id": "threadpool_0_1",
      "sceneIndex": 2,
      "start": 66.125,
      "end": 68.372,
      "text": "是把等待时间叠起来。"
    },
    {
      "id": "threadpool_1_0",
      "sceneIndex": 2,
      "start": 68.372,
      "end": 73.631,
      "text": "比如批量请求接口、读取很多小文件、等待外部命令完"
    },
    {
      "id": "threadpool_1_1",
      "sceneIndex": 2,
      "start": 73.631,
      "end": 74.069,
      "text": "成，"
    },
    {
      "id": "threadpool_1_2",
      "sceneIndex": 2,
      "start": 74.069,
      "end": 75.603,
      "text": "一个线程在等，"
    },
    {
      "id": "threadpool_1_3",
      "sceneIndex": 2,
      "start": 75.603,
      "end": 78.671,
      "text": "另一个线程可以继续推进任务。"
    },
    {
      "id": "threadpool_2_0",
      "sceneIndex": 2,
      "start": 78.671,
      "end": 82.698,
      "text": "实战里要优先看 Future 的结果和异常，"
    },
    {
      "id": "threadpool_2_1",
      "sceneIndex": 2,
      "start": 82.698,
      "end": 84.894,
      "text": "不要只看程序有没有跑完。"
    },
    {
      "id": "threadpool_3_0",
      "sceneIndex": 2,
      "start": 84.894,
      "end": 87.91,
      "text": "但线程池不负责制造算力。"
    },
    {
      "id": "threadpool_4_0",
      "sceneIndex": 2,
      "start": 87.91,
      "end": 91.613,
      "text": "纯 Python CPU 密集计算放进线程池，"
    },
    {
      "id": "threadpool_4_1",
      "sceneIndex": 2,
      "start": 91.613,
      "end": 95.478,
      "text": "通常不会因为 worker 变多就得到多核提速。"
    },
    {
      "id": "asyncio_0_0",
      "sceneIndex": 3,
      "start": 95.84,
      "end": 98.982,
      "text": "asyncio 适合大量非阻塞 I/O。"
    },
    {
      "id": "asyncio_1_0",
      "sceneIndex": 3,
      "start": 98.982,
      "end": 101.526,
      "text": "它不是把代码变快的咒语，"
    },
    {
      "id": "asyncio_1_1",
      "sceneIndex": 3,
      "start": 101.526,
      "end": 106.615,
      "text": "而是在 await 等待网络、定时器或流式数据时"
    },
    {
      "id": "asyncio_1_2",
      "sceneIndex": 3,
      "start": 106.615,
      "end": 106.827,
      "text": "，"
    },
    {
      "id": "asyncio_1_3",
      "sceneIndex": 3,
      "start": 106.827,
      "end": 109.159,
      "text": "把控制权交回事件循环。"
    },
    {
      "id": "asyncio_2_0",
      "sceneIndex": 3,
      "start": 109.159,
      "end": 112.2,
      "text": "如果 ASR 服务提供异步客户端，"
    },
    {
      "id": "asyncio_2_1",
      "sceneIndex": 3,
      "start": 112.2,
      "end": 116.315,
      "text": "你可以用 Semaphore 控制同时请求数，"
    },
    {
      "id": "asyncio_2_2",
      "sceneIndex": 3,
      "start": 116.315,
      "end": 118.819,
      "text": "再用超时和取消保护任务边界。"
    },
    {
      "id": "asyncio_3_0",
      "sceneIndex": 3,
      "start": 118.819,
      "end": 122.52,
      "text": "但同步 requests、time.sleep"
    },
    {
      "id": "asyncio_3_1",
      "sceneIndex": 3,
      "start": 122.52,
      "end": 125.256,
      "text": "或 CPU 计算如果混进事件循环，"
    },
    {
      "id": "asyncio_3_2",
      "sceneIndex": 3,
      "start": 125.256,
      "end": 127.026,
      "text": "就会让所有协程一起等。"
    },
    {
      "id": "processpool_0_0",
      "sceneIndex": 4,
      "start": 127.386,
      "end": 129.824,
      "text": "进程池更适合 CPU 密集任务，"
    },
    {
      "id": "processpool_0_1",
      "sceneIndex": 4,
      "start": 129.824,
      "end": 132.873,
      "text": "尤其是纯 Python 计算需要绕开默认"
    },
    {
      "id": "processpool_0_2",
      "sceneIndex": 4,
      "start": 132.873,
      "end": 135.311,
      "text": "CPython GIL 影响时。"
    },
    {
      "id": "processpool_1_0",
      "sceneIndex": 4,
      "start": 135.311,
      "end": 138.586,
      "text": "但进程池不是线程池的加强版。"
    },
    {
      "id": "processpool_2_0",
      "sceneIndex": 4,
      "start": 138.586,
      "end": 142.912,
      "text": "它需要启动进程、序列化参数、传输结果，"
    },
    {
      "id": "processpool_2_1",
      "sceneIndex": 4,
      "start": 142.912,
      "end": 145.189,
      "text": "还可能放大内存占用。"
    },
    {
      "id": "processpool_3_0",
      "sceneIndex": 4,
      "start": 145.189,
      "end": 147.351,
      "text": "所以判断顺序应该是："
    },
    {
      "id": "processpool_3_1",
      "sceneIndex": 4,
      "start": 147.351,
      "end": 150.377,
      "text": "先确认 CPU 是主要瓶颈，"
    },
    {
      "id": "processpool_3_2",
      "sceneIndex": 4,
      "start": 150.377,
      "end": 152.755,
      "text": "再确认任务粒度足够大，"
    },
    {
      "id": "processpool_3_3",
      "sceneIndex": 4,
      "start": 152.755,
      "end": 154.7,
      "text": "最后再考虑进程池。"
    },
    {
      "id": "processpool_4_0",
      "sceneIndex": 4,
      "start": 154.7,
      "end": 157.447,
      "text": "如果每个任务只有几毫秒，"
    },
    {
      "id": "processpool_4_1",
      "sceneIndex": 4,
      "start": 157.447,
      "end": 160.651,
      "text": "进程池的成本可能比收益还高。"
    },
    {
      "id": "queue-pipeline_0_0",
      "sceneIndex": 5,
      "start": 161.02,
      "end": 165.116,
      "text": "队列经常被当成线程池或协程的附属品，"
    },
    {
      "id": "queue-pipeline_0_1",
      "sceneIndex": 5,
      "start": 165.116,
      "end": 168.075,
      "text": "但在工程里它更像压力边界。"
    },
    {
      "id": "queue-pipeline_1_0",
      "sceneIndex": 5,
      "start": 168.075,
      "end": 170.83,
      "text": "语音批处理不是一个动作，"
    },
    {
      "id": "queue-pipeline_1_1",
      "sceneIndex": 5,
      "start": 170.83,
      "end": 176.339,
      "text": "而是扫描、转码、切片、ASR、后处理和落盘多个阶"
    },
    {
      "id": "queue-pipeline_1_2",
      "sceneIndex": 5,
      "start": 176.339,
      "end": 176.798,
      "text": "段。"
    },
    {
      "id": "queue-pipeline_2_0",
      "sceneIndex": 5,
      "start": 176.798,
      "end": 178.879,
      "text": "每个阶段的瓶颈不同，"
    },
    {
      "id": "queue-pipeline_2_1",
      "sceneIndex": 5,
      "start": 178.879,
      "end": 181.375,
      "text": "就应该有不同的并发上限，"
    },
    {
      "id": "queue-pipeline_2_2",
      "sceneIndex": 5,
      "start": 181.375,
      "end": 183.456,
      "text": "中间用有界队列连接。"
    },
    {
      "id": "queue-pipeline_3_0",
      "sceneIndex": 5,
      "start": 183.456,
      "end": 185.163,
      "text": "这样下游慢的时候，"
    },
    {
      "id": "queue-pipeline_3_1",
      "sceneIndex": 5,
      "start": 185.163,
      "end": 186.68,
      "text": "压力会传回上游；"
    },
    {
      "id": "queue-pipeline_3_2",
      "sceneIndex": 5,
      "start": 186.68,
      "end": 187.438,
      "text": "失败后，"
    },
    {
      "id": "queue-pipeline_3_3",
      "sceneIndex": 5,
      "start": 187.438,
      "end": 191.989,
      "text": "也可以靠任务状态表和 checkpoint 恢复"
    },
    {
      "id": "queue-pipeline_3_4",
      "sceneIndex": 5,
      "start": 191.989,
      "end": 192.179,
      "text": "。"
    },
    {
      "id": "wrong-map_0_0",
      "sceneIndex": 6,
      "start": 192.566,
      "end": 195.997,
      "text": "很多并发问题看起来像工具选错，"
    },
    {
      "id": "wrong-map_0_1",
      "sceneIndex": 6,
      "start": 195.997,
      "end": 199.2,
      "text": "实际上是失败信号没有被看见。"
    },
    {
      "id": "wrong-map_1_0",
      "sceneIndex": 6,
      "start": 199.2,
      "end": 201.778,
      "text": "CPU 很低但任务很慢，"
    },
    {
      "id": "wrong-map_1_1",
      "sceneIndex": 6,
      "start": 201.778,
      "end": 203.497,
      "text": "先不要换进程池，"
    },
    {
      "id": "wrong-map_1_2",
      "sceneIndex": 6,
      "start": 203.497,
      "end": 207.149,
      "text": "应该先看网络、磁盘和外部服务等待。"
    },
    {
      "id": "wrong-map_2_0",
      "sceneIndex": 6,
      "start": 207.149,
      "end": 210.751,
      "text": "429 变多时继续加 worker，"
    },
    {
      "id": "wrong-map_2_1",
      "sceneIndex": 6,
      "start": 210.751,
      "end": 212.952,
      "text": "只是在更快地制造失败；"
    },
    {
      "id": "wrong-map_2_2",
      "sceneIndex": 6,
      "start": 212.952,
      "end": 215.553,
      "text": "RSS 上涨时继续加线程，"
    },
    {
      "id": "wrong-map_2_3",
      "sceneIndex": 6,
      "start": 215.553,
      "end": 218.154,
      "text": "也可能只是让队列堆得更快。"
    },
    {
      "id": "wrong-map_3_0",
      "sceneIndex": 6,
      "start": 218.154,
      "end": 220.883,
      "text": "工具选择要服务于证据，"
    },
    {
      "id": "wrong-map_3_1",
      "sceneIndex": 6,
      "start": 220.883,
      "end": 223.861,
      "text": "不要让工具名字替代诊断。"
    },
    {
      "id": "selection_0_0",
      "sceneIndex": 7,
      "start": 224.232,
      "end": 226.668,
      "text": "可以把选型压成一张表。"
    },
    {
      "id": "selection_1_0",
      "sceneIndex": 7,
      "start": 226.668,
      "end": 228.124,
      "text": "等待型阻塞 I/O，"
    },
    {
      "id": "selection_1_1",
      "sceneIndex": 7,
      "start": 228.124,
      "end": 231.329,
      "text": "先看 ThreadPoolExecutor；"
    },
    {
      "id": "selection_1_2",
      "sceneIndex": 7,
      "start": 231.329,
      "end": 232.785,
      "text": "大量非阻塞 I/O，"
    },
    {
      "id": "selection_1_3",
      "sceneIndex": 7,
      "start": 232.785,
      "end": 234.97,
      "text": "先看 asyncio 和限流。"
    },
    {
      "id": "selection_2_0",
      "sceneIndex": 7,
      "start": 234.97,
      "end": 236.908,
      "text": "CPU 密集计算，"
    },
    {
      "id": "selection_2_1",
      "sceneIndex": 7,
      "start": 236.908,
      "end": 239.062,
      "text": "先确认核心真的打满，"
    },
    {
      "id": "selection_2_2",
      "sceneIndex": 7,
      "start": 239.062,
      "end": 242.293,
      "text": "再看进程池、原生库或外部命令。"
    },
    {
      "id": "selection_3_0",
      "sceneIndex": 7,
      "start": 242.293,
      "end": 244.31,
      "text": "只要任务有多个阶段，"
    },
    {
      "id": "selection_3_1",
      "sceneIndex": 7,
      "start": 244.31,
      "end": 247.537,
      "text": "就不要只问用几个 worker，"
    },
    {
      "id": "selection_3_2",
      "sceneIndex": 7,
      "start": 247.537,
      "end": 251.369,
      "text": "而要问队列、背压、重试和恢复怎么设计。"
    },
    {
      "id": "minimal-kit_0_0",
      "sceneIndex": 8,
      "start": 251.746,
      "end": 253.59,
      "text": "这张地图要落地，"
    },
    {
      "id": "minimal-kit_0_1",
      "sceneIndex": 8,
      "start": 253.59,
      "end": 256.818,
      "text": "至少需要一个最小诊断工具包。"
    },
    {
      "id": "minimal-kit_1_0",
      "sceneIndex": 8,
      "start": 256.818,
      "end": 260.478,
      "text": "用 perf_counter 和日志拆每个阶段的"
    },
    {
      "id": "minimal-kit_1_1",
      "sceneIndex": 8,
      "start": 260.478,
      "end": 260.935,
      "text": "耗时，"
    },
    {
      "id": "minimal-kit_1_2",
      "sceneIndex": 8,
      "start": 260.935,
      "end": 264.595,
      "text": "用 top 或 py-spy 看 CPU 到底是"
    },
    {
      "id": "minimal-kit_1_3",
      "sceneIndex": 8,
      "start": 264.595,
      "end": 265.663,
      "text": "在算还是在等。"
    },
    {
      "id": "minimal-kit_2_0",
      "sceneIndex": 8,
      "start": 265.663,
      "end": 269.325,
      "text": "用 RSS 或 tracemalloc 看内存是"
    },
    {
      "id": "minimal-kit_2_1",
      "sceneIndex": 8,
      "start": 269.325,
      "end": 270.393,
      "text": "不是持续上涨，"
    },
    {
      "id": "minimal-kit_2_2",
      "sceneIndex": 8,
      "start": 270.393,
      "end": 274.055,
      "text": "用 qsize、429、timeout 和重试次"
    },
    {
      "id": "minimal-kit_2_3",
      "sceneIndex": 8,
      "start": 274.055,
      "end": 275.581,
      "text": "数看压力有没有失控。"
    },
    {
      "id": "minimal-kit_3_0",
      "sceneIndex": 8,
      "start": 275.581,
      "end": 279.524,
      "text": "初学实战不需要一开始就上复杂平台，"
    },
    {
      "id": "minimal-kit_3_1",
      "sceneIndex": 8,
      "start": 279.524,
      "end": 282.307,
      "text": "但必须养成留证据的习惯。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 9,
      "start": 282.668,
      "end": 286.874,
      "text": "这一集我们把 Python 并发工具放回同一张地"
    },
    {
      "id": "close_0_1",
      "sceneIndex": 9,
      "start": 286.874,
      "end": 287.4,
      "text": "图里。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 9,
      "start": 287.4,
      "end": 290.14,
      "text": "线程池主要解决等待型阻塞任务，"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 9,
      "start": 290.14,
      "end": 293.793,
      "text": "asyncio 解决大量非阻塞 I/O，"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 9,
      "start": 293.793,
      "end": 297.445,
      "text": "进程池给 CPU 密集任务一次多核机会，"
    },
    {
      "id": "close_1_3",
      "sceneIndex": 9,
      "start": 297.445,
      "end": 300.185,
      "text": "队列负责阶段边界、背压和恢复。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 9,
      "start": 300.185,
      "end": 302.762,
      "text": "但真正的顺序永远是："
    },
    {
      "id": "close_2_1",
      "sceneIndex": 9,
      "start": 302.762,
      "end": 303.792,
      "text": "先诊断，"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 9,
      "start": 303.792,
      "end": 304.823,
      "text": "再选型，"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 9,
      "start": 304.823,
      "end": 305.853,
      "text": "再压测，"
    },
    {
      "id": "close_2_4",
      "sceneIndex": 9,
      "start": 305.853,
      "end": 306.884,
      "text": "再收敛。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 9,
      "start": 306.884,
      "end": 309.434,
      "text": "下一集进入线程池实战，"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 9,
      "start": 309.434,
      "end": 311.753,
      "text": "看它到底能加速什么，"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 9,
      "start": 311.753,
      "end": 314.071,
      "text": "又会在哪些地方失效。"
    }
  ]
};

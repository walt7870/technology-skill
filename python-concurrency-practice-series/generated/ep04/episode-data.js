window.PY_EPISODE = {
  "id": "ep04",
  "no": "EP04",
  "title": "线程与线程池实战",
  "subtitle": "线程池能叠等待，不能制造算力",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "线程池为什么常是 Python 并发第一站",
      "visual": "close",
      "nodes": [
        "等待网络",
        "等待磁盘",
        "等待外部命令",
        "收集结果"
      ],
      "evidence": "这一集讲线程池：它解决的不是所有慢，而是大量任务在等待时怎样一起推进。",
      "detail": [
        "讲什么：ThreadPoolExecutor",
        "为什么需要：先处理最常见等待瓶颈",
        "从批量接口请求进入"
      ],
      "supports": [
        {
          "title": "适合",
          "body": "同步阻塞库仍要使用，且任务大部分时间在等",
          "keywords": [
            "同步",
            "等待"
          ]
        },
        {
          "title": "核心 API",
          "body": "submit、Future、as_completed、map",
          "keywords": [
            "submit",
            "Future",
            "as_completed"
          ]
        },
        {
          "title": "核心参数",
          "body": "max_workers 是资源上限，不是越大越好",
          "keywords": [
            "max_workers",
            "worker"
          ]
        },
        {
          "title": "诊断重点",
          "body": "耗时、错误率、CPU、连接数、队列堆积一起看",
          "keywords": [
            "耗时",
            "CPU",
            "错误率"
          ]
        }
      ],
      "narration": [
        "这一期进入线程和线程池实战。",
        "线程池之所以常是 Python 并发的第一站，不是因为它最高级，而是因为很多工程脚本慢在等待。",
        "批量请求接口、读取小文件、等待外部命令返回，这些任务在等待时，线程池可以让别的任务继续推进。",
        "但这集也会反复强调：线程池能叠等待，不能凭空制造计算能力。"
      ]
    },
    {
      "id": "wait-model",
      "chapter": "有效场景",
      "title": "线程池有效时，CPU 通常不是主角",
      "visual": "metrics",
      "nodes": [
        "CPU 低",
        "wall time 高",
        "I/O 等待",
        "外部响应慢"
      ],
      "evidence": "如果单任务大部分时间在等，线程池才有机会把总耗时压下来。",
      "detail": [
        "先跑顺序 baseline",
        "perf_counter 记录每阶段耗时",
        "看 CPU 是否长期很低"
      ],
      "supports": [
        {
          "title": "网络",
          "body": "requests 请求外部 API，大量时间在等响应",
          "keywords": [
            "requests",
            "API"
          ]
        },
        {
          "title": "磁盘",
          "body": "读取很多小文件，系统调用和磁盘等待明显",
          "keywords": [
            "文件",
            "磁盘"
          ]
        },
        {
          "title": "外部命令",
          "body": "等待 ffmpeg、压缩工具或系统命令结束",
          "keywords": [
            "ffmpeg",
            "命令"
          ]
        },
        {
          "title": "证据",
          "body": "CPU 不满，wall time 主要花在等待",
          "keywords": [
            "CPU",
            "wall time"
          ]
        }
      ],
      "narration": [
        "线程池有效时，CPU 通常不是主角。",
        "你先跑一个顺序 baseline，用 perf_counter 记录每个阶段耗时，再看 CPU 是否长期很低。",
        "如果单个任务大部分时间在等网络、等磁盘、等外部命令返回，线程池就有机会把这些等待重叠起来。",
        "反过来，如果 CPU 已经打满，线程池通常不是第一选择。"
      ]
    },
    {
      "id": "basic-code",
      "chapter": "基本写法",
      "title": "实战里优先用 ThreadPoolExecutor",
      "visual": "code",
      "code": [
        "from concurrent.futures import ThreadPoolExecutor, as_completed",
        "",
        "with ThreadPoolExecutor(max_workers=16) as pool:",
        "    futures = [pool.submit(fetch_one, item) for item in items]",
        "    for future in as_completed(futures):",
        "        result = future.result()",
        "        save(result)"
      ],
      "evidence": "线程池帮你控制线程数量、提交任务、返回 Future，并在上下文退出时关闭资源。",
      "detail": [
        "submit 提交任务",
        "as_completed 谁先好先处理",
        "future.result 读取结果和异常"
      ],
      "supports": [
        {
          "title": "with",
          "body": "上下文结束时关闭线程池，避免线程泄漏",
          "keywords": [
            "with",
            "关闭"
          ]
        },
        {
          "title": "submit",
          "body": "逐个提交任务，返回 Future 对象",
          "keywords": [
            "submit",
            "Future"
          ]
        },
        {
          "title": "as_completed",
          "body": "谁先完成就先处理谁，适合流式收集结果",
          "keywords": [
            "as_completed"
          ]
        },
        {
          "title": "result",
          "body": "future.result 会重新抛出 worker 里的异常",
          "keywords": [
            "result",
            "异常"
          ]
        }
      ],
      "narration": [
        "实战里，优先用 ThreadPoolExecutor，而不是手动创建一堆 Thread。",
        "线程池帮你控制线程数量，submit 负责提交任务，返回的 Future 代表任务的结果。",
        "as_completed 适合谁先完成就先处理谁，特别适合批量接口请求和批量文件处理。",
        "最关键的一点是：future.result 必须被读取，因为 worker 里的异常会在这里重新抛出来。"
      ]
    },
    {
      "id": "exception",
      "chapter": "异常收集",
      "title": "Future 不取结果，异常就可能被你错过",
      "visual": "table",
      "headers": [
        "写法",
        "表面现象",
        "真实风险"
      ],
      "rows": [
        [
          "只 submit 不 result",
          "程序跑完",
          "失败任务无人发现"
        ],
        [
          "map 不处理异常",
          "中途停止",
          "定位不到是哪条输入"
        ],
        [
          "as_completed + result",
          "逐个收集",
          "异常能绑定到任务"
        ],
        [
          "记录 item_id",
          "日志可追踪",
          "失败可重试"
        ]
      ],
      "evidence": "线程池不是只看完成数量，结果和异常都要进入收集链路。",
      "detail": [
        "给 Future 绑定输入",
        "异常写日志",
        "失败任务进入重试表"
      ],
      "supports": [
        {
          "title": "绑定输入",
          "body": "用 future_to_item 保存 Future 和原始任务的关系",
          "keywords": [
            "Future",
            "item"
          ]
        },
        {
          "title": "读异常",
          "body": "future.result 抛出的异常要记录到日志",
          "keywords": [
            "result",
            "异常"
          ]
        },
        {
          "title": "可重试",
          "body": "失败任务写入状态表，不要只打印一行",
          "keywords": [
            "重试",
            "状态表"
          ]
        },
        {
          "title": "可核对",
          "body": "成功数、失败数、跳过数要能对上总输入",
          "keywords": [
            "成功",
            "失败"
          ]
        }
      ],
      "narration": [
        "线程池最容易被低估的问题，是异常收集。",
        "如果只 submit 任务，却从不读取 Future 的结果，程序可能表面跑完，但失败任务已经被你错过了。",
        "更稳的写法是保存 future_to_item，future 完成后读取 result，异常发生时能知道是哪条输入失败。",
        "工程里还要把失败任务写入日志或状态表，后面才有重试和恢复的基础。"
      ]
    },
    {
      "id": "max-workers",
      "chapter": "并发上限",
      "title": "max_workers 是资源上限，不是加速按钮",
      "visual": "table",
      "headers": [
        "资源",
        "并发过高的信号",
        "调参方向"
      ],
      "rows": [
        [
          "外部 API",
          "429、timeout、重试增加",
          "限流和退避"
        ],
        [
          "磁盘",
          "吞吐抖动、等待升高",
          "降低 worker 或分批"
        ],
        [
          "外部命令",
          "CPU、临时文件、进程数打满",
          "按核心数限速"
        ],
        [
          "本机内存",
          "RSS 持续上涨",
          "缩小队列和批量"
        ]
      ],
      "evidence": "并发数应该和资源瓶颈匹配，盲目加 worker 会把等待变成失败。",
      "detail": [
        "观察吞吐曲线",
        "错误率一起看",
        "找到收益拐点"
      ],
      "supports": [
        {
          "title": "吞吐",
          "body": "worker 增加后，吞吐不再提升就是拐点",
          "keywords": [
            "worker",
            "吞吐"
          ]
        },
        {
          "title": "错误率",
          "body": "429 和 timeout 上升，说明外部服务已到边界",
          "keywords": [
            "429",
            "timeout"
          ]
        },
        {
          "title": "内存",
          "body": "RSS 上涨说明排队或结果堆积",
          "keywords": [
            "RSS",
            "排队"
          ]
        },
        {
          "title": "退避",
          "body": "对外部 API 要做限流、超时和指数退避",
          "keywords": [
            "限流",
            "退避"
          ]
        }
      ],
      "narration": [
        "max_workers 是资源上限，不是加速按钮。",
        "网络请求可以把并发调高一些，但要看 429、timeout 和重试次数有没有一起上升。",
        "磁盘任务、外部命令和本机内存都有自己的边界，worker 太多会让系统抖动，甚至让失败率上升。",
        "实战调参应该画一条吞吐曲线：并发增加、吞吐提升、错误率可控，直到收益开始变平。"
      ]
    },
    {
      "id": "bounded-submit",
      "chapter": "任务提交",
      "title": "不要一次性把所有任务都塞进线程池",
      "visual": "queues",
      "nodes": [
        "输入流",
        "有界提交",
        "ThreadPool",
        "结果落盘"
      ],
      "evidence": "任务很多时，一次性创建全部 Future 会放大内存和失败恢复成本。",
      "detail": [
        "控制 pending 数",
        "边完成边 submit",
        "结果及时落盘"
      ],
      "supports": [
        {
          "title": "pending",
          "body": "限制未完成 Future 数量，避免内存堆积",
          "keywords": [
            "pending",
            "Future"
          ]
        },
        {
          "title": "流式",
          "body": "完成一批、提交一批，适合大文件列表",
          "keywords": [
            "提交",
            "文件"
          ]
        },
        {
          "title": "落盘",
          "body": "结果不要全部攒在内存里，尽早写入",
          "keywords": [
            "落盘",
            "内存"
          ]
        },
        {
          "title": "恢复",
          "body": "任务状态表能记录 done、failed、skipped",
          "keywords": [
            "状态表",
            "failed"
          ]
        }
      ],
      "narration": [
        "任务很多时，不要一次性把所有任务都 submit 进线程池。",
        "十万条输入会变成十万个 Future，内存会涨，失败恢复也会变复杂。",
        "更稳的做法是控制 pending 数量，边完成边补充，结果尽早落盘。",
        "这其实已经接近生产者消费者模型：线程池负责执行，有界提交负责压力边界。"
      ]
    },
    {
      "id": "shared-state",
      "chapter": "共享状态",
      "title": "线程池里，完成不等于结果一定正确",
      "visual": "table",
      "headers": [
        "共享对象",
        "常见问题",
        "更稳做法"
      ],
      "rows": [
        [
          "list/dict",
          "并发写入顺序混乱",
          "单线程汇总结果"
        ],
        [
          "计数器",
          "读改写竞争",
          "Lock 或队列汇总"
        ],
        [
          "文件句柄",
          "交错写入",
          "每任务独立文件或集中写"
        ],
        [
          "数据库连接",
          "连接复用混乱",
          "连接池或线程内创建"
        ]
      ],
      "evidence": "线程池能让任务完成，但共享状态会决定结果是否可信。",
      "detail": [
        "减少共享写",
        "主线程收集",
        "必要时加 Lock"
      ],
      "supports": [
        {
          "title": "结果列表",
          "body": "优先让 worker 返回结果，由主线程汇总",
          "keywords": [
            "返回结果",
            "主线程"
          ]
        },
        {
          "title": "计数器",
          "body": "读改写不是一个原子动作，需要保护",
          "keywords": [
            "计数器",
            "Lock"
          ]
        },
        {
          "title": "文件",
          "body": "多个线程写同一文件要集中写或加锁",
          "keywords": [
            "文件",
            "加锁"
          ]
        },
        {
          "title": "下集承接",
          "body": "线程安全会单独展开，不在本集硬塞完",
          "keywords": [
            "线程安全",
            "下集"
          ]
        }
      ],
      "narration": [
        "线程池里还有一个隐藏问题：任务都完成了，结果不一定正确。",
        "多个线程同时写 list、dict、计数器、文件句柄或数据库连接，可能出现顺序混乱、覆盖写入或连接复用错误。",
        "一个实用原则是：worker 尽量返回结果，主线程集中汇总；必须共享写入时，再考虑 Lock 或线程安全的数据结构。",
        "线程安全会在下一集单独展开，这里先把风险标出来。"
      ]
    },
    {
      "id": "cpu-boundary",
      "chapter": "边界",
      "title": "CPU 密集任务，不要期待线程池自动多核",
      "visual": "pool",
      "nodes": [
        "纯 Python 循环",
        "GIL",
        "单核忙",
        "进程池候选"
      ],
      "evidence": "默认 CPython 下，线程池不适合把纯 Python CPU 密集代码变成多核并行。",
      "detail": [
        "先用 py-spy 确认",
        "看 CPU 核心利用",
        "考虑进程池或原生库"
      ],
      "supports": [
        {
          "title": "CPU 证据",
          "body": "py-spy、top、Activity Monitor 先确认线程在忙算",
          "keywords": [
            "py-spy",
            "CPU"
          ]
        },
        {
          "title": "GIL",
          "body": "纯 Python 字节码受默认 CPython GIL 影响",
          "keywords": [
            "GIL",
            "CPython"
          ]
        },
        {
          "title": "例外",
          "body": "部分 C 扩展、I/O 或外部命令可能释放等待",
          "keywords": [
            "C 扩展",
            "I/O"
          ]
        },
        {
          "title": "工具方向",
          "body": "CPU 密集更常看进程池、原生库或外部命令",
          "keywords": [
            "进程池",
            "原生库"
          ]
        }
      ],
      "narration": [
        "线程池的边界，最典型就是 CPU 密集任务。",
        "默认 CPython 下，多个线程通常不能让纯 Python 字节码同时跑满多个 CPU 核。",
        "所以不要看到任务慢就先加线程，先用 py-spy 或系统监控确认它是不是在忙算。",
        "如果证据指向 CPU 密集，再考虑进程池、会释放 GIL 的原生库，或者外部命令。"
      ]
    },
    {
      "id": "diagnostic-loop",
      "chapter": "排查链路",
      "title": "线程池优化要一边调参，一边留证据",
      "visual": "pipeline",
      "nodes": [
        "baseline",
        "低并发",
        "观察指标",
        "调整 worker",
        "复测"
      ],
      "evidence": "线程池不是一次调到位；每次只改一个变量，观察吞吐、延迟、错误率和资源占用。",
      "detail": [
        "固定输入",
        "只改一个参数",
        "保留对比结果"
      ],
      "supports": [
        {
          "title": "baseline",
          "body": "先记录顺序版本耗时和阶段分布",
          "keywords": [
            "baseline",
            "耗时"
          ]
        },
        {
          "title": "低并发",
          "body": "从小 worker 开始，确认收益方向",
          "keywords": [
            "worker",
            "收益"
          ]
        },
        {
          "title": "指标",
          "body": "吞吐、P95、错误率、CPU、RSS 一起看",
          "keywords": [
            "P95",
            "RSS"
          ]
        },
        {
          "title": "收敛",
          "body": "收益变平或错误升高时停止加并发",
          "keywords": [
            "错误",
            "并发"
          ]
        }
      ],
      "narration": [
        "线程池优化要一边调参，一边留证据。",
        "固定同一批输入，先跑顺序版本，再从低并发开始，每次只改一个参数。",
        "你要同时记录吞吐、P95 延迟、错误率、CPU、RSS 和外部服务状态。",
        "当吞吐不再提升，或者错误率和资源占用开始明显上升，就不要继续加 worker。"
      ]
    },
    {
      "id": "close",
      "chapter": "总结",
      "title": "线程池的正确姿势：叠等待，控上限，收异常",
      "visual": "close",
      "nodes": [
        "叠等待",
        "控 worker",
        "收 Future",
        "少共享"
      ],
      "evidence": "本集总结：线程池适合等待型阻塞任务，但必须处理异常、并发上限、任务堆积和共享状态。",
      "detail": [
        "能加速：等待型 I/O",
        "易失效：CPU 密集",
        "易出错：异常和共享状态"
      ],
      "supports": [
        {
          "title": "叠等待",
          "body": "网络、磁盘、外部命令等待可以重叠",
          "keywords": [
            "等待",
            "网络"
          ]
        },
        {
          "title": "控上限",
          "body": "max_workers 要服从 API、磁盘、CPU 和内存边界",
          "keywords": [
            "max_workers",
            "CPU"
          ]
        },
        {
          "title": "收异常",
          "body": "Future result 必须读取，失败任务要能追踪",
          "keywords": [
            "Future",
            "失败"
          ]
        },
        {
          "title": "下集承接",
          "body": "下一集深入线程安全和共享状态",
          "keywords": [
            "线程安全",
            "共享状态"
          ]
        }
      ],
      "narration": [
        "这一集我们把线程池从 API 名字拉回到工程用法。",
        "它擅长叠等待：网络、磁盘和外部命令都可能受益；它不擅长制造算力，CPU 密集任务要谨慎。",
        "实战里要控制 max_workers，读取 Future 里的结果和异常，避免一次性提交过多任务，并减少共享状态。",
        "下一集继续往下走，专门处理线程池里最容易被低估的问题：线程安全和共享状态。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 304.122,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 29.506,
      "duration": 29.506,
      "audioDuration": 29.256
    },
    {
      "id": "wait-model",
      "sceneIndex": 1,
      "start": 29.506,
      "end": 57.908,
      "duration": 28.402,
      "audioDuration": 28.152
    },
    {
      "id": "basic-code",
      "sceneIndex": 2,
      "start": 57.908,
      "end": 88.734,
      "duration": 30.826,
      "audioDuration": 30.576
    },
    {
      "id": "exception",
      "sceneIndex": 3,
      "start": 88.734,
      "end": 120.424,
      "duration": 31.69,
      "audioDuration": 31.44
    },
    {
      "id": "max-workers",
      "sceneIndex": 4,
      "start": 120.424,
      "end": 152.714,
      "duration": 32.29,
      "audioDuration": 32.04
    },
    {
      "id": "bounded-submit",
      "sceneIndex": 5,
      "start": 152.714,
      "end": 179.988,
      "duration": 27.274,
      "audioDuration": 27.024
    },
    {
      "id": "shared-state",
      "sceneIndex": 6,
      "start": 179.988,
      "end": 214.414,
      "duration": 34.426,
      "audioDuration": 34.176
    },
    {
      "id": "cpu-boundary",
      "sceneIndex": 7,
      "start": 214.414,
      "end": 243.08,
      "duration": 28.666,
      "audioDuration": 28.416
    },
    {
      "id": "diagnostic-loop",
      "sceneIndex": 8,
      "start": 243.08,
      "end": 270.354,
      "duration": 27.274,
      "audioDuration": 27.024
    },
    {
      "id": "close",
      "sceneIndex": 9,
      "start": 270.354,
      "end": 304.122,
      "duration": 33.768,
      "audioDuration": 33.768
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.437,
      "text": "这一期进入线程和线程池实战。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 3.437,
      "end": 7.739,
      "text": "线程池之所以常是 Python 并发的第一站，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 7.739,
      "end": 9.422,
      "text": "不是因为它最高级，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 9.422,
      "end": 12.228,
      "text": "而是因为很多工程脚本慢在等待。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 12.228,
      "end": 16.991,
      "text": "批量请求接口、读取小文件、等待外部命令返回，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 16.991,
      "end": 18.939,
      "text": "这些任务在等待时，"
    },
    {
      "id": "intro_2_2",
      "sceneIndex": 0,
      "start": 18.939,
      "end": 22.187,
      "text": "线程池可以让别的任务继续推进。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 22.187,
      "end": 24.595,
      "text": "但这集也会反复强调："
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 24.595,
      "end": 26.522,
      "text": "线程池能叠等待，"
    },
    {
      "id": "intro_3_2",
      "sceneIndex": 0,
      "start": 26.522,
      "end": 29.171,
      "text": "不能凭空制造计算能力。"
    },
    {
      "id": "wait-model_0_0",
      "sceneIndex": 1,
      "start": 29.556,
      "end": 31.132,
      "text": "线程池有效时，"
    },
    {
      "id": "wait-model_0_1",
      "sceneIndex": 1,
      "start": 31.132,
      "end": 33.609,
      "text": "CPU 通常不是主角。"
    },
    {
      "id": "wait-model_1_0",
      "sceneIndex": 1,
      "start": 33.609,
      "end": 36.301,
      "text": "你先跑一个顺序 baseline，"
    },
    {
      "id": "wait-model_1_1",
      "sceneIndex": 1,
      "start": 36.301,
      "end": 40.101,
      "text": "用 perf_counter 记录每个阶段耗时，"
    },
    {
      "id": "wait-model_1_2",
      "sceneIndex": 1,
      "start": 40.101,
      "end": 42.318,
      "text": "再看 CPU 是否长期很低。"
    },
    {
      "id": "wait-model_2_0",
      "sceneIndex": 1,
      "start": 42.318,
      "end": 47.427,
      "text": "如果单个任务大部分时间在等网络、等磁盘、等外部命"
    },
    {
      "id": "wait-model_2_1",
      "sceneIndex": 1,
      "start": 47.427,
      "end": 48.278,
      "text": "令返回，"
    },
    {
      "id": "wait-model_2_2",
      "sceneIndex": 1,
      "start": 48.278,
      "end": 51.897,
      "text": "线程池就有机会把这些等待重叠起来。"
    },
    {
      "id": "wait-model_3_0",
      "sceneIndex": 1,
      "start": 51.897,
      "end": 52.712,
      "text": "反过来，"
    },
    {
      "id": "wait-model_3_1",
      "sceneIndex": 1,
      "start": 52.712,
      "end": 55.158,
      "text": "如果 CPU 已经打满，"
    },
    {
      "id": "wait-model_3_2",
      "sceneIndex": 1,
      "start": 55.158,
      "end": 57.603,
      "text": "线程池通常不是第一选择。"
    },
    {
      "id": "basic-code_0_0",
      "sceneIndex": 2,
      "start": 57.958,
      "end": 58.499,
      "text": "实战里，"
    },
    {
      "id": "basic-code_0_1",
      "sceneIndex": 2,
      "start": 58.499,
      "end": 61.612,
      "text": "优先用 ThreadPoolExecutor，"
    },
    {
      "id": "basic-code_0_2",
      "sceneIndex": 2,
      "start": 61.612,
      "end": 63.913,
      "text": "而不是手动创建一堆 Thread。"
    },
    {
      "id": "basic-code_1_0",
      "sceneIndex": 2,
      "start": 63.913,
      "end": 65.956,
      "text": "线程池帮你控制线程数量，"
    },
    {
      "id": "basic-code_1_1",
      "sceneIndex": 2,
      "start": 65.956,
      "end": 68.341,
      "text": "submit 负责提交任务，"
    },
    {
      "id": "basic-code_1_2",
      "sceneIndex": 2,
      "start": 68.341,
      "end": 71.576,
      "text": "返回的 Future 代表任务的结果。"
    },
    {
      "id": "basic-code_2_0",
      "sceneIndex": 2,
      "start": 71.576,
      "end": 76.172,
      "text": "as_completed 适合谁先完成就先处理谁"
    },
    {
      "id": "basic-code_2_1",
      "sceneIndex": 2,
      "start": 76.172,
      "end": 76.363,
      "text": "，"
    },
    {
      "id": "basic-code_2_2",
      "sceneIndex": 2,
      "start": 76.363,
      "end": 79.81,
      "text": "特别适合批量接口请求和批量文件处理。"
    },
    {
      "id": "basic-code_3_0",
      "sceneIndex": 2,
      "start": 79.81,
      "end": 81.133,
      "text": "最关键的一点是："
    },
    {
      "id": "basic-code_3_1",
      "sceneIndex": 2,
      "start": 81.133,
      "end": 84.441,
      "text": "future.result 必须被读取，"
    },
    {
      "id": "basic-code_3_2",
      "sceneIndex": 2,
      "start": 84.441,
      "end": 88.41,
      "text": "因为 worker 里的异常会在这里重新抛出来。"
    },
    {
      "id": "exception_0_0",
      "sceneIndex": 3,
      "start": 88.784,
      "end": 91.882,
      "text": "线程池最容易被低估的问题，"
    },
    {
      "id": "exception_0_1",
      "sceneIndex": 3,
      "start": 91.882,
      "end": 93.312,
      "text": "是异常收集。"
    },
    {
      "id": "exception_1_0",
      "sceneIndex": 3,
      "start": 93.312,
      "end": 95.72,
      "text": "如果只 submit 任务，"
    },
    {
      "id": "exception_1_1",
      "sceneIndex": 3,
      "start": 95.72,
      "end": 98.645,
      "text": "却从不读取 Future 的结果，"
    },
    {
      "id": "exception_1_2",
      "sceneIndex": 3,
      "start": 98.645,
      "end": 100.193,
      "text": "程序可能表面跑完，"
    },
    {
      "id": "exception_1_3",
      "sceneIndex": 3,
      "start": 100.193,
      "end": 102.429,
      "text": "但失败任务已经被你错过了。"
    },
    {
      "id": "exception_2_0",
      "sceneIndex": 3,
      "start": 102.429,
      "end": 106.429,
      "text": "更稳的写法是保存 future_to_item，"
    },
    {
      "id": "exception_2_1",
      "sceneIndex": 3,
      "start": 106.429,
      "end": 109.762,
      "text": "future 完成后读取 result，"
    },
    {
      "id": "exception_2_2",
      "sceneIndex": 3,
      "start": 109.762,
      "end": 112.429,
      "text": "异常发生时能知道是哪条输入失败。"
    },
    {
      "id": "exception_3_0",
      "sceneIndex": 3,
      "start": 112.429,
      "end": 116.979,
      "text": "工程里还要把失败任务写入日志或状态表，"
    },
    {
      "id": "exception_3_1",
      "sceneIndex": 3,
      "start": 116.979,
      "end": 120.092,
      "text": "后面才有重试和恢复的基础。"
    },
    {
      "id": "max-workers_0_0",
      "sceneIndex": 4,
      "start": 120.474,
      "end": 123.872,
      "text": "max_workers 是资源上限，"
    },
    {
      "id": "max-workers_0_1",
      "sceneIndex": 4,
      "start": 123.872,
      "end": 125.193,
      "text": "不是加速按钮。"
    },
    {
      "id": "max-workers_1_0",
      "sceneIndex": 4,
      "start": 125.193,
      "end": 127.781,
      "text": "网络请求可以把并发调高一些，"
    },
    {
      "id": "max-workers_1_1",
      "sceneIndex": 4,
      "start": 127.781,
      "end": 132.217,
      "text": "但要看 429、timeout 和重试次数有没有"
    },
    {
      "id": "max-workers_1_2",
      "sceneIndex": 4,
      "start": 132.217,
      "end": 133.141,
      "text": "一起上升。"
    },
    {
      "id": "max-workers_2_0",
      "sceneIndex": 4,
      "start": 133.141,
      "end": 137.714,
      "text": "磁盘任务、外部命令和本机内存都有自己的边界，"
    },
    {
      "id": "max-workers_2_1",
      "sceneIndex": 4,
      "start": 137.714,
      "end": 141.039,
      "text": "worker 太多会让系统抖动，"
    },
    {
      "id": "max-workers_2_2",
      "sceneIndex": 4,
      "start": 141.039,
      "end": 142.91,
      "text": "甚至让失败率上升。"
    },
    {
      "id": "max-workers_3_0",
      "sceneIndex": 4,
      "start": 142.91,
      "end": 146.319,
      "text": "实战调参应该画一条吞吐曲线："
    },
    {
      "id": "max-workers_3_1",
      "sceneIndex": 4,
      "start": 146.319,
      "end": 150.215,
      "text": "并发增加、吞吐提升、错误率可控，"
    },
    {
      "id": "max-workers_3_2",
      "sceneIndex": 4,
      "start": 150.215,
      "end": 152.407,
      "text": "直到收益开始变平。"
    },
    {
      "id": "bounded-submit_0_0",
      "sceneIndex": 5,
      "start": 152.764,
      "end": 153.816,
      "text": "任务很多时，"
    },
    {
      "id": "bounded-submit_0_1",
      "sceneIndex": 5,
      "start": 153.816,
      "end": 158.026,
      "text": "不要一次性把所有任务都 submit 进线程池。"
    },
    {
      "id": "bounded-submit_1_0",
      "sceneIndex": 5,
      "start": 158.026,
      "end": 162.118,
      "text": "十万条输入会变成十万个 Future，"
    },
    {
      "id": "bounded-submit_1_1",
      "sceneIndex": 5,
      "start": 162.118,
      "end": 163.195,
      "text": "内存会涨，"
    },
    {
      "id": "bounded-submit_1_2",
      "sceneIndex": 5,
      "start": 163.195,
      "end": 165.349,
      "text": "失败恢复也会变复杂。"
    },
    {
      "id": "bounded-submit_2_0",
      "sceneIndex": 5,
      "start": 165.349,
      "end": 169.17,
      "text": "更稳的做法是控制 pending 数量，"
    },
    {
      "id": "bounded-submit_2_1",
      "sceneIndex": 5,
      "start": 169.17,
      "end": 170.507,
      "text": "边完成边补充，"
    },
    {
      "id": "bounded-submit_2_2",
      "sceneIndex": 5,
      "start": 170.507,
      "end": 171.844,
      "text": "结果尽早落盘。"
    },
    {
      "id": "bounded-submit_3_0",
      "sceneIndex": 5,
      "start": 171.844,
      "end": 175.422,
      "text": "这其实已经接近生产者消费者模型："
    },
    {
      "id": "bounded-submit_3_1",
      "sceneIndex": 5,
      "start": 175.422,
      "end": 177.21,
      "text": "线程池负责执行，"
    },
    {
      "id": "bounded-submit_3_2",
      "sceneIndex": 5,
      "start": 177.21,
      "end": 179.67,
      "text": "有界提交负责压力边界。"
    },
    {
      "id": "shared-state_0_0",
      "sceneIndex": 6,
      "start": 180.038,
      "end": 182.948,
      "text": "线程池里还有一个隐藏问题："
    },
    {
      "id": "shared-state_0_1",
      "sceneIndex": 6,
      "start": 182.948,
      "end": 184.514,
      "text": "任务都完成了，"
    },
    {
      "id": "shared-state_0_2",
      "sceneIndex": 6,
      "start": 184.514,
      "end": 186.305,
      "text": "结果不一定正确。"
    },
    {
      "id": "shared-state_1_0",
      "sceneIndex": 6,
      "start": 186.305,
      "end": 191.118,
      "text": "多个线程同时写 list、dict、计数器、文件"
    },
    {
      "id": "shared-state_1_1",
      "sceneIndex": 6,
      "start": 191.118,
      "end": 192.923,
      "text": "句柄或数据库连接，"
    },
    {
      "id": "shared-state_1_2",
      "sceneIndex": 6,
      "start": 192.923,
      "end": 197.134,
      "text": "可能出现顺序混乱、覆盖写入或连接复用错误。"
    },
    {
      "id": "shared-state_2_0",
      "sceneIndex": 6,
      "start": 197.134,
      "end": 198.676,
      "text": "一个实用原则是："
    },
    {
      "id": "shared-state_2_1",
      "sceneIndex": 6,
      "start": 198.676,
      "end": 201.375,
      "text": "worker 尽量返回结果，"
    },
    {
      "id": "shared-state_2_2",
      "sceneIndex": 6,
      "start": 201.375,
      "end": 202.918,
      "text": "主线程集中汇总；"
    },
    {
      "id": "shared-state_2_3",
      "sceneIndex": 6,
      "start": 202.918,
      "end": 204.46,
      "text": "必须共享写入时，"
    },
    {
      "id": "shared-state_2_4",
      "sceneIndex": 6,
      "start": 204.46,
      "end": 208.316,
      "text": "再考虑 Lock 或线程安全的数据结构。"
    },
    {
      "id": "shared-state_3_0",
      "sceneIndex": 6,
      "start": 208.316,
      "end": 211.685,
      "text": "线程安全会在下一集单独展开，"
    },
    {
      "id": "shared-state_3_1",
      "sceneIndex": 6,
      "start": 211.685,
      "end": 214.091,
      "text": "这里先把风险标出来。"
    },
    {
      "id": "cpu-boundary_0_0",
      "sceneIndex": 7,
      "start": 214.464,
      "end": 215.935,
      "text": "线程池的边界，"
    },
    {
      "id": "cpu-boundary_0_1",
      "sceneIndex": 7,
      "start": 215.935,
      "end": 219.087,
      "text": "最典型就是 CPU 密集任务。"
    },
    {
      "id": "cpu-boundary_1_0",
      "sceneIndex": 7,
      "start": 219.087,
      "end": 221.248,
      "text": "默认 CPython 下，"
    },
    {
      "id": "cpu-boundary_1_1",
      "sceneIndex": 7,
      "start": 221.248,
      "end": 225.238,
      "text": "多个线程通常不能让纯 Python 字节码同时跑"
    },
    {
      "id": "cpu-boundary_1_2",
      "sceneIndex": 7,
      "start": 225.238,
      "end": 226.9,
      "text": "满多个 CPU 核。"
    },
    {
      "id": "cpu-boundary_2_0",
      "sceneIndex": 7,
      "start": 226.9,
      "end": 229.707,
      "text": "所以不要看到任务慢就先加线程，"
    },
    {
      "id": "cpu-boundary_2_1",
      "sceneIndex": 7,
      "start": 229.707,
      "end": 234.199,
      "text": "先用 py-spy 或系统监控确认它是不是在忙算"
    },
    {
      "id": "cpu-boundary_2_2",
      "sceneIndex": 7,
      "start": 234.199,
      "end": 234.386,
      "text": "。"
    },
    {
      "id": "cpu-boundary_3_0",
      "sceneIndex": 7,
      "start": 234.386,
      "end": 237.248,
      "text": "如果证据指向 CPU 密集，"
    },
    {
      "id": "cpu-boundary_3_1",
      "sceneIndex": 7,
      "start": 237.248,
      "end": 241.338,
      "text": "再考虑进程池、会释放 GIL 的原生库，"
    },
    {
      "id": "cpu-boundary_3_2",
      "sceneIndex": 7,
      "start": 241.338,
      "end": 242.769,
      "text": "或者外部命令。"
    },
    {
      "id": "diagnostic-loop_0_0",
      "sceneIndex": 8,
      "start": 243.13,
      "end": 245.779,
      "text": "线程池优化要一边调参，"
    },
    {
      "id": "diagnostic-loop_0_1",
      "sceneIndex": 8,
      "start": 245.779,
      "end": 247.224,
      "text": "一边留证据。"
    },
    {
      "id": "diagnostic-loop_1_0",
      "sceneIndex": 8,
      "start": 247.224,
      "end": 249.01,
      "text": "固定同一批输入，"
    },
    {
      "id": "diagnostic-loop_1_1",
      "sceneIndex": 8,
      "start": 249.01,
      "end": 250.574,
      "text": "先跑顺序版本，"
    },
    {
      "id": "diagnostic-loop_1_2",
      "sceneIndex": 8,
      "start": 250.574,
      "end": 252.36,
      "text": "再从低并发开始，"
    },
    {
      "id": "diagnostic-loop_1_3",
      "sceneIndex": 8,
      "start": 252.36,
      "end": 254.37,
      "text": "每次只改一个参数。"
    },
    {
      "id": "diagnostic-loop_2_0",
      "sceneIndex": 8,
      "start": 254.37,
      "end": 259.515,
      "text": "你要同时记录吞吐、P95 延迟、错误率、CPU、"
    },
    {
      "id": "diagnostic-loop_2_1",
      "sceneIndex": 8,
      "start": 259.515,
      "end": 262.088,
      "text": "RSS 和外部服务状态。"
    },
    {
      "id": "diagnostic-loop_3_0",
      "sceneIndex": 8,
      "start": 262.088,
      "end": 263.715,
      "text": "当吞吐不再提升，"
    },
    {
      "id": "diagnostic-loop_3_1",
      "sceneIndex": 8,
      "start": 263.715,
      "end": 267.174,
      "text": "或者错误率和资源占用开始明显上升，"
    },
    {
      "id": "diagnostic-loop_3_2",
      "sceneIndex": 8,
      "start": 267.174,
      "end": 270.022,
      "text": "就不要继续加 worker。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 9,
      "start": 270.404,
      "end": 275.26,
      "text": "这一集我们把线程池从 API 名字拉回到工程用法"
    },
    {
      "id": "close_0_1",
      "sceneIndex": 9,
      "start": 275.26,
      "end": 275.462,
      "text": "。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 9,
      "start": 275.462,
      "end": 276.943,
      "text": "它擅长叠等待："
    },
    {
      "id": "close_1_1",
      "sceneIndex": 9,
      "start": 276.943,
      "end": 280.327,
      "text": "网络、磁盘和外部命令都可能受益；"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 9,
      "start": 280.327,
      "end": 282.231,
      "text": "它不擅长制造算力，"
    },
    {
      "id": "close_1_3",
      "sceneIndex": 9,
      "start": 282.231,
      "end": 284.769,
      "text": "CPU 密集任务要谨慎。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 9,
      "start": 284.769,
      "end": 288.202,
      "text": "实战里要控制 max_workers，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 9,
      "start": 288.202,
      "end": 291.454,
      "text": "读取 Future 里的结果和异常，"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 9,
      "start": 291.454,
      "end": 293.623,
      "text": "避免一次性提交过多任务，"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 9,
      "start": 293.623,
      "end": 295.068,
      "text": "并减少共享状态。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 9,
      "start": 295.068,
      "end": 297.253,
      "text": "下一集继续往下走，"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 9,
      "start": 297.253,
      "end": 301.622,
      "text": "专门处理线程池里最容易被低估的问题："
    },
    {
      "id": "close_3_2",
      "sceneIndex": 9,
      "start": 301.622,
      "end": 304.049,
      "text": "线程安全和共享状态。"
    }
  ]
};

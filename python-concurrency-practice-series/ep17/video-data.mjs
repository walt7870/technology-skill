export default {
  "id": "ep17",
  "no": "EP17",
  "title": "性能观测与压测",
  "subtitle": "别只看平均耗时，用证据证明并发真的变好",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "并发优化必须用指标证明",
      "visual": "close",
      "evidence": "平均耗时下降，不代表系统变稳。",
      "detail": [
        "讲什么：观测和压测",
        "为什么需要：避免只优化好看的数字",
        "工具：benchmark / 指标面板"
      ],
      "narration": [
        "这一集讲性能观测与压测。",
        "它解决的是验证问题：并发改造以后，哪里真的变快，哪里只是把压力挪走了。",
        "核心工具是 benchmark、吞吐、P95、错误率、队列长度和资源水位。"
      ],
      "nodes": [
        "throughput",
        "P95",
        "error_rate",
        "resource"
      ],
      "supports": [
        {
          "title": "throughput",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "throughput"
          ]
        },
        {
          "title": "P95",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "P95"
          ]
        },
        {
          "title": "error_rate",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "error_rate"
          ]
        },
        {
          "title": "resource",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "resource"
          ]
        }
      ]
    },
    {
      "id": "bad-metric",
      "chapter": "常见误判",
      "title": "平均耗时下降，P95 和错误率可能变差",
      "visual": "table",
      "evidence": "单一指标会隐藏尾部延迟、失败和资源占用。",
      "detail": [
        "avg",
        "P95",
        "errors",
        "CPU/RSS"
      ],
      "narration": [
        "改成并发后，平均耗时可能下降。",
        "但如果 P95 变差、错误率上升、内存持续上涨，这次优化就没有完成。",
        "并发验证不能只看一个好看的数字。"
      ],
      "headers": [
        "只看",
        "可能漏掉",
        "补充指标"
      ],
      "rows": [
        [
          "avg",
          "尾部延迟",
          "P95/P99"
        ],
        [
          "throughput",
          "错误率",
          "error_rate"
        ],
        [
          "成功数",
          "重试成本",
          "retry_count"
        ],
        [
          "耗时",
          "资源上限",
          "CPU/RSS/GPU"
        ]
      ],
      "supports": [
        {
          "title": "avg",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "avg"
          ]
        },
        {
          "title": "P95",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "P95"
          ]
        },
        {
          "title": "errors",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "errors"
          ]
        },
        {
          "title": "CPU/RSS",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "CPU",
            "RSS"
          ]
        }
      ]
    },
    {
      "id": "benchmark",
      "chapter": "Benchmark 模板",
      "title": "压测要有对照组、固定输入和重复运行",
      "visual": "code",
      "evidence": "benchmark 解决的是可比较，而不是跑一次感觉快。",
      "detail": [
        "baseline",
        "variant",
        "repeat"
      ],
      "narration": [
        "压测要先有基线。",
        "固定输入数据、并发参数和运行环境，再对比串行、线程池、asyncio、进程池或队列版本。",
        "每组要重复运行，记录分布，不只记录一次耗时。"
      ],
      "code": [
        "def run_case(name, worker_count):",
        "    started = time.perf_counter()",
        "    results = execute(worker_count)",
        "    elapsed = time.perf_counter() - started",
        "    return {",
        "        'name': name,",
        "        'throughput': len(results) / elapsed,",
        "        'p95': percentile([r.latency for r in results], 95),",
        "        'errors': sum(r.failed for r in results),",
        "    }"
      ],
      "supports": [
        {
          "title": "baseline",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "baseline"
          ]
        },
        {
          "title": "variant",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "variant"
          ]
        },
        {
          "title": "repeat",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "repeat"
          ]
        },
        {
          "title": "Benchmark 模板",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "Benchmark",
            "模板"
          ]
        }
      ]
    },
    {
      "id": "metrics",
      "chapter": "指标口径",
      "title": "吞吐、尾延迟、错误率要一起看",
      "visual": "table",
      "evidence": "指标口径解决的是判断标准：快、稳、省资源必须同时成立。",
      "detail": [
        "吞吐",
        "P95/P99",
        "错误率",
        "队列长度"
      ],
      "narration": [
        "并发验证至少有四组指标。",
        "吞吐看单位时间完成多少任务，P95 和 P99 看尾部体验，错误率看稳定性，队列长度和资源水位看压力是否被转移。",
        "这些指标要一起看。"
      ],
      "headers": [
        "指标",
        "回答的问题",
        "工具"
      ],
      "rows": [
        [
          "throughput",
          "完成速度",
          "计数/时间"
        ],
        [
          "P95/P99",
          "尾部延迟",
          "latency list"
        ],
        [
          "error_rate",
          "稳定性",
          "错误分类"
        ],
        [
          "qsize",
          "压力位置",
          "队列监控"
        ]
      ],
      "supports": [
        {
          "title": "吞吐",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "吞吐"
          ]
        },
        {
          "title": "P95/P99",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "P95",
            "P99"
          ]
        },
        {
          "title": "错误率",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "错误率"
          ]
        },
        {
          "title": "队列长度",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "队列长度"
          ]
        }
      ]
    },
    {
      "id": "resource",
      "chapter": "资源观测",
      "title": "系统资源告诉你瓶颈有没有被转移",
      "visual": "table",
      "evidence": "资源观测解决的是并发优化有没有把压力推到别处。",
      "detail": [
        "CPU",
        "RSS",
        "disk I/O",
        "network",
        "GPU"
      ],
      "narration": [
        "如果吞吐变高，但内存持续上涨，优化可能只是延后崩溃。",
        "如果 CPU 很低但队列很长，可能卡在 I/O、API 或锁。",
        "资源观测要和业务指标放在同一张表里。"
      ],
      "headers": [
        "资源",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "CPU",
          "低且慢",
          "查 I/O/锁/API"
        ],
        [
          "RSS",
          "持续上涨",
          "查队列/缓存"
        ],
        [
          "disk",
          "等待升高",
          "降文件并发"
        ],
        [
          "GPU",
          "利用率波动",
          "调 batch"
        ]
      ],
      "supports": [
        {
          "title": "CPU",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "CPU"
          ]
        },
        {
          "title": "RSS",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "RSS"
          ]
        },
        {
          "title": "disk I/O",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "disk",
            "I",
            "O"
          ]
        },
        {
          "title": "network",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "network"
          ]
        }
      ]
    },
    {
      "id": "experiment",
      "chapter": "对照实验",
      "title": "每次只改一个关键参数",
      "visual": "table",
      "evidence": "对照实验解决的是因果判断，避免同时改太多无法解释。",
      "detail": [
        "max_workers",
        "queue_size",
        "timeout",
        "batch_size"
      ],
      "narration": [
        "调参时一次只改一个关键参数。",
        "例如固定输入和下游服务，分别调整 max_workers、queue_size、timeout 或 batch_size。",
        "如果同时改很多东西，即使结果变好，也很难知道原因。"
      ],
      "headers": [
        "参数",
        "观察指标",
        "判断"
      ],
      "rows": [
        [
          "max_workers",
          "吞吐/P95",
          "是否过载"
        ],
        [
          "queue_size",
          "qsize/RSS",
          "是否积压"
        ],
        [
          "timeout",
          "错误率/P95",
          "边界是否合适"
        ],
        [
          "batch_size",
          "吞吐/延迟",
          "GPU 策略"
        ]
      ],
      "supports": [
        {
          "title": "max_workers",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "max_workers"
          ]
        },
        {
          "title": "queue_size",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "queue_size"
          ]
        },
        {
          "title": "timeout",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "timeout"
          ]
        },
        {
          "title": "batch_size",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "batch_size"
          ]
        }
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "压测结果要能指向下一步动作",
      "visual": "table",
      "evidence": "指标不是摆设，它应该告诉你该降并发、分阶段、限流还是扩容。",
      "detail": [
        "avg down",
        "P95 up",
        "errors up",
        "RSS up"
      ],
      "narration": [
        "看压测结果时，把现象翻译成动作。",
        "平均下降但 P95 上升，说明尾部更差；吞吐上升但错误率上升，说明下游过载；RSS 上升，说明队列或结果缓存没有边界。",
        "每个指标都要能指向下一步。"
      ],
      "headers": [
        "现象",
        "含义",
        "下一步"
      ],
      "rows": [
        [
          "avg 降 P95 升",
          "尾部恶化",
          "限流/拆阶段"
        ],
        [
          "吞吐升错误升",
          "下游过载",
          "降并发/退避"
        ],
        [
          "RSS 升",
          "积压失控",
          "有界队列"
        ],
        [
          "CPU 低 qsize 高",
          "下游慢",
          "定位阶段"
        ]
      ],
      "supports": [
        {
          "title": "avg down",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "avg",
            "down"
          ]
        },
        {
          "title": "P95 up",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "P95",
            "up"
          ]
        },
        {
          "title": "errors up",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "errors",
            "up"
          ]
        },
        {
          "title": "RSS up",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "RSS",
            "up"
          ]
        }
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "并发优化要用证据闭环",
      "visual": "close",
      "evidence": "本集总结：没有观测的并发优化，很容易只优化了平均值。",
      "detail": [
        "先建立基线",
        "再做对照",
        "最后用指标决定动作"
      ],
      "narration": [
        "最后把这一集收回来。",
        "并发优化不是改完代码就结束，而是用证据证明系统更快、更稳。",
        "先建立 baseline，再固定输入做对照实验；同时看 throughput、P95/P99、error_rate、qsize、CPU、RSS、磁盘、网络和 GPU。",
        "结果必须能指向动作：降并发、加背压、拆阶段、调 batch，或者承认瓶颈在外部服务。"
      ],
      "nodes": [
        "基线",
        "指标",
        "对照",
        "动作"
      ],
      "supports": [
        {
          "title": "基线",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "基线"
          ]
        },
        {
          "title": "指标",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "指标"
          ]
        },
        {
          "title": "对照",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "对照"
          ]
        },
        {
          "title": "动作",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "动作"
          ]
        }
      ]
    }
  ]
};

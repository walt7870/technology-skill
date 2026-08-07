window.PY_EPISODE = {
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
window.PY_EPISODE_TIMELINE = {
  "duration": 157.222,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 18.97,
      "duration": 18.97,
      "audioDuration": 18.72
    },
    {
      "id": "bad-metric",
      "sceneIndex": 1,
      "start": 18.97,
      "end": 34.124,
      "duration": 15.154,
      "audioDuration": 14.904
    },
    {
      "id": "benchmark",
      "sceneIndex": 2,
      "start": 34.124,
      "end": 51.318,
      "duration": 17.194,
      "audioDuration": 16.944
    },
    {
      "id": "metrics",
      "sceneIndex": 3,
      "start": 51.318,
      "end": 68.896,
      "duration": 17.578,
      "audioDuration": 17.328
    },
    {
      "id": "resource",
      "sceneIndex": 4,
      "start": 68.896,
      "end": 85.874,
      "duration": 16.978,
      "audioDuration": 16.728
    },
    {
      "id": "experiment",
      "sceneIndex": 5,
      "start": 85.874,
      "end": 105.228,
      "duration": 19.354,
      "audioDuration": 19.104
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 105.228,
      "end": 125.638,
      "duration": 20.41,
      "audioDuration": 20.16
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 125.638,
      "end": 157.222,
      "duration": 31.584,
      "audioDuration": 31.584
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.111,
      "text": "这一集讲性能观测与压测。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 3.111,
      "end": 5.281,
      "text": "它解决的是验证问题："
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 5.281,
      "end": 6.8,
      "text": "并发改造以后，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 6.8,
      "end": 8.319,
      "text": "哪里真的变快，"
    },
    {
      "id": "intro_1_3",
      "sceneIndex": 0,
      "start": 8.319,
      "end": 10.706,
      "text": "哪里只是把压力挪走了。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 10.706,
      "end": 15.861,
      "text": "核心工具是 benchmark、吞吐、P95、错"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 15.861,
      "end": 18.654,
      "text": "误率、队列长度和资源水位。"
    },
    {
      "id": "bad-metric_0_0",
      "sceneIndex": 1,
      "start": 19.02,
      "end": 20.456,
      "text": "改成并发后，"
    },
    {
      "id": "bad-metric_0_1",
      "sceneIndex": 1,
      "start": 20.456,
      "end": 22.611,
      "text": "平均耗时可能下降。"
    },
    {
      "id": "bad-metric_1_0",
      "sceneIndex": 1,
      "start": 22.611,
      "end": 27.656,
      "text": "但如果 P95 变差、错误率上升、内存持续上涨，"
    },
    {
      "id": "bad-metric_1_1",
      "sceneIndex": 1,
      "start": 27.656,
      "end": 29.758,
      "text": "这次优化就没有完成。"
    },
    {
      "id": "bad-metric_2_0",
      "sceneIndex": 1,
      "start": 29.758,
      "end": 33.82,
      "text": "并发验证不能只看一个好看的数字。"
    },
    {
      "id": "benchmark_0_0",
      "sceneIndex": 2,
      "start": 34.174,
      "end": 36.447,
      "text": "压测要先有基线。"
    },
    {
      "id": "benchmark_1_0",
      "sceneIndex": 2,
      "start": 36.447,
      "end": 40.006,
      "text": "固定输入数据、并发参数和运行环境，"
    },
    {
      "id": "benchmark_1_1",
      "sceneIndex": 2,
      "start": 40.006,
      "end": 45.031,
      "text": "再对比串行、线程池、asyncio、进程池或队列"
    },
    {
      "id": "benchmark_1_2",
      "sceneIndex": 2,
      "start": 45.031,
      "end": 45.659,
      "text": "版本。"
    },
    {
      "id": "benchmark_2_0",
      "sceneIndex": 2,
      "start": 45.659,
      "end": 47.601,
      "text": "每组要重复运行，"
    },
    {
      "id": "benchmark_2_1",
      "sceneIndex": 2,
      "start": 47.601,
      "end": 48.814,
      "text": "记录分布，"
    },
    {
      "id": "benchmark_2_2",
      "sceneIndex": 2,
      "start": 48.814,
      "end": 50.999,
      "text": "不只记录一次耗时。"
    },
    {
      "id": "metrics_0_0",
      "sceneIndex": 3,
      "start": 51.368,
      "end": 54.524,
      "text": "并发验证至少有四组指标。"
    },
    {
      "id": "metrics_1_0",
      "sceneIndex": 3,
      "start": 54.524,
      "end": 57.367,
      "text": "吞吐看单位时间完成多少任务，"
    },
    {
      "id": "metrics_1_1",
      "sceneIndex": 3,
      "start": 57.367,
      "end": 60.616,
      "text": "P95 和 P99 看尾部体验，"
    },
    {
      "id": "metrics_1_2",
      "sceneIndex": 3,
      "start": 60.616,
      "end": 62.241,
      "text": "错误率看稳定性，"
    },
    {
      "id": "metrics_1_3",
      "sceneIndex": 3,
      "start": 62.241,
      "end": 65.896,
      "text": "队列长度和资源水位看压力是否被转移。"
    },
    {
      "id": "metrics_2_0",
      "sceneIndex": 3,
      "start": 65.896,
      "end": 68.573,
      "text": "这些指标要一起看。"
    },
    {
      "id": "resource_0_0",
      "sceneIndex": 4,
      "start": 68.946,
      "end": 70.557,
      "text": "如果吞吐变高，"
    },
    {
      "id": "resource_0_1",
      "sceneIndex": 4,
      "start": 70.557,
      "end": 72.397,
      "text": "但内存持续上涨，"
    },
    {
      "id": "resource_0_2",
      "sceneIndex": 4,
      "start": 72.397,
      "end": 74.928,
      "text": "优化可能只是延后崩溃。"
    },
    {
      "id": "resource_1_0",
      "sceneIndex": 4,
      "start": 74.928,
      "end": 77.781,
      "text": "如果 CPU 很低但队列很长，"
    },
    {
      "id": "resource_1_1",
      "sceneIndex": 4,
      "start": 77.781,
      "end": 80.825,
      "text": "可能卡在 I/O、API 或锁。"
    },
    {
      "id": "resource_2_0",
      "sceneIndex": 4,
      "start": 80.825,
      "end": 85.553,
      "text": "资源观测要和业务指标放在同一张表里。"
    },
    {
      "id": "experiment_0_0",
      "sceneIndex": 5,
      "start": 85.924,
      "end": 89.447,
      "text": "调参时一次只改一个关键参数。"
    },
    {
      "id": "experiment_1_0",
      "sceneIndex": 5,
      "start": 89.447,
      "end": 91.336,
      "text": "例如固定输入和下游服务，"
    },
    {
      "id": "experiment_1_1",
      "sceneIndex": 5,
      "start": 91.336,
      "end": 94.011,
      "text": "分别调整 max_workers、"
    },
    {
      "id": "experiment_1_2",
      "sceneIndex": 5,
      "start": 94.011,
      "end": 97.159,
      "text": "queue_size、timeout 或"
    },
    {
      "id": "experiment_1_3",
      "sceneIndex": 5,
      "start": 97.159,
      "end": 98.89,
      "text": "batch_size。"
    },
    {
      "id": "experiment_2_0",
      "sceneIndex": 5,
      "start": 98.89,
      "end": 101.298,
      "text": "如果同时改很多东西，"
    },
    {
      "id": "experiment_2_1",
      "sceneIndex": 5,
      "start": 101.298,
      "end": 102.983,
      "text": "即使结果变好，"
    },
    {
      "id": "experiment_2_2",
      "sceneIndex": 5,
      "start": 102.983,
      "end": 104.909,
      "text": "也很难知道原因。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 105.278,
      "end": 107.003,
      "text": "看压测结果时，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 107.003,
      "end": 109.222,
      "text": "把现象翻译成动作。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 109.222,
      "end": 112.024,
      "text": "平均下降但 P95 上升，"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 112.024,
      "end": 113.533,
      "text": "说明尾部更差；"
    },
    {
      "id": "diagnose_1_2",
      "sceneIndex": 6,
      "start": 113.533,
      "end": 115.904,
      "text": "吞吐上升但错误率上升，"
    },
    {
      "id": "diagnose_1_3",
      "sceneIndex": 6,
      "start": 115.904,
      "end": 117.413,
      "text": "说明下游过载；"
    },
    {
      "id": "diagnose_1_4",
      "sceneIndex": 6,
      "start": 117.413,
      "end": 118.921,
      "text": "RSS 上升，"
    },
    {
      "id": "diagnose_1_5",
      "sceneIndex": 6,
      "start": 118.921,
      "end": 121.939,
      "text": "说明队列或结果缓存没有边界。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 121.939,
      "end": 125.309,
      "text": "每个指标都要能指向下一步。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 7,
      "start": 125.688,
      "end": 127.988,
      "text": "最后把这一集收回来。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 7,
      "start": 127.988,
      "end": 131.379,
      "text": "并发优化不是改完代码就结束，"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 7,
      "start": 131.379,
      "end": 135.013,
      "text": "而是用证据证明系统更快、更稳。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 7,
      "start": 135.013,
      "end": 137.052,
      "text": "先建立 baseline，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 7,
      "start": 137.052,
      "end": 138.777,
      "text": "再固定输入做对照实验；"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 7,
      "start": 138.777,
      "end": 142.384,
      "text": "同时看 throughput、P95/P99、"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 7,
      "start": 142.384,
      "end": 146.147,
      "text": "error_rate、qsize、CPU、RSS"
    },
    {
      "id": "close_2_4",
      "sceneIndex": 7,
      "start": 146.147,
      "end": 148.029,
      "text": "、磁盘、网络和 GPU。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 7,
      "start": 148.029,
      "end": 150.203,
      "text": "结果必须能指向动作："
    },
    {
      "id": "close_3_1",
      "sceneIndex": 7,
      "start": 150.203,
      "end": 154.55,
      "text": "降并发、加背压、拆阶段、调 batch，"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 7,
      "start": 154.55,
      "end": 157.159,
      "text": "或者承认瓶颈在外部服务。"
    }
  ]
};

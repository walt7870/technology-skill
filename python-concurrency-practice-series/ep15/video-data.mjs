export default {
  "id": "ep15",
  "no": "EP15",
  "title": "本地模型/GPU 推理并发",
  "subtitle": "管理 batch、显存和等待队列，而不是盲目多开 worker",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "GPU 并发不是把请求直接扔给显卡",
      "visual": "close",
      "evidence": "本地模型推理要调度 batch、显存和等待时间。",
      "detail": [
        "讲什么：GPU 推理并发",
        "为什么需要：显存和延迟冲突",
        "工具：有界队列 + batcher"
      ],
      "narration": [
        "这一集讲本地模型和 GPU 推理并发。",
        "它解决的是资源调度：GPU 利用率、显存水位、batch 大小和请求等待时间之间的平衡。",
        "核心工具是有界请求队列、batcher、显存监控和延迟预算。"
      ],
      "nodes": [
        "请求队列",
        "batch",
        "显存水位",
        "延迟预算"
      ],
      "supports": [
        {
          "title": "请求队列",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "请求队列"
          ]
        },
        {
          "title": "batch",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "batch"
          ]
        },
        {
          "title": "显存水位",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "显存水位"
          ]
        },
        {
          "title": "延迟预算",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "延迟预算"
          ]
        }
      ]
    },
    {
      "id": "incident",
      "chapter": "问题现场",
      "title": "GPU 利用率不稳，显存却接近满载",
      "visual": "table",
      "evidence": "多开 worker 不一定提高吞吐，可能只是复制模型和放大显存。",
      "detail": [
        "显存满",
        "请求排队",
        "延迟上升"
      ],
      "narration": [
        "GPU 利用率忽高忽低，显存却接近满载。",
        "请求队列越来越长，单个请求延迟也在上升。",
        "如果直接多开 worker，可能每个 worker 都加载一份模型，显存先被复制成本打满。"
      ],
      "headers": [
        "现象",
        "根因",
        "解决工具"
      ],
      "rows": [
        [
          "GPU 空转",
          "batch 太小",
          "batcher"
        ],
        [
          "显存满",
          "模型复制",
          "单模型服务"
        ],
        [
          "延迟上升",
          "等待过久",
          "max_wait_ms"
        ],
        [
          "OOM",
          "batch 过大",
          "显存水位"
        ]
      ],
      "supports": [
        {
          "title": "显存满",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "显存满"
          ]
        },
        {
          "title": "请求排队",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "请求排队"
          ]
        },
        {
          "title": "延迟上升",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "延迟上升"
          ]
        },
        {
          "title": "问题现场",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "问题现场"
          ]
        }
      ]
    },
    {
      "id": "queue",
      "chapter": "请求队列",
      "title": "有界队列保护显存和延迟",
      "visual": "table",
      "evidence": "请求队列解决入口压力，batcher 解决 GPU 吞吐。",
      "detail": [
        "maxsize",
        "drop/slowdown",
        "priority"
      ],
      "narration": [
        "推理服务入口应该先进入有界队列。",
        "队列满时，可以拒绝、降级或让上游等待。",
        "这一步保护的是显存和延迟，而不是让请求无限排队。"
      ],
      "headers": [
        "策略",
        "适合场景",
        "工具"
      ],
      "rows": [
        [
          "等待",
          "离线批处理",
          "Queue(maxsize)"
        ],
        [
          "拒绝",
          "在线服务",
          "429/降级"
        ],
        [
          "优先级",
          "实时请求",
          "priority queue"
        ],
        [
          "超时",
          "延迟预算",
          "deadline"
        ]
      ],
      "supports": [
        {
          "title": "maxsize",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "maxsize"
          ]
        },
        {
          "title": "drop/slowdown",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "drop",
            "slowdown"
          ]
        },
        {
          "title": "priority",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "priority"
          ]
        },
        {
          "title": "请求队列",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "请求队列"
          ]
        }
      ]
    },
    {
      "id": "batch",
      "chapter": "Batch 策略",
      "title": "batch 提高吞吐，也会增加等待",
      "visual": "code",
      "evidence": "batcher 解决吞吐，但 max_wait_ms 决定延迟边界。",
      "detail": [
        "batch_size",
        "max_wait_ms",
        "flush"
      ],
      "narration": [
        "batch 不是越大越好。",
        "batch 太小，GPU 利用率低；batch 太大，请求等待时间上升，显存也更容易触顶。",
        "常见做法是同时限制 batch_size 和 max_wait_ms。"
      ],
      "code": [
        "async def batcher(queue):",
        "    while True:",
        "        first = await queue.get()",
        "        batch = [first]",
        "        deadline = now_ms() + 25",
        "        while len(batch) < 16 and now_ms() < deadline:",
        "            item = await try_get(queue, timeout=deadline)",
        "            if item: batch.append(item)",
        "        await run_model(batch)"
      ],
      "supports": [
        {
          "title": "batch_size",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "batch_size"
          ]
        },
        {
          "title": "max_wait_ms",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "max_wait_ms"
          ]
        },
        {
          "title": "flush",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "flush"
          ]
        },
        {
          "title": "Batch 策略",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "Batch",
            "策略"
          ]
        }
      ]
    },
    {
      "id": "memory",
      "chapter": "显存水位",
      "title": "显存决定 batch 上限，也决定是否能多模型共存",
      "visual": "table",
      "evidence": "显存监控解决 OOM 风险和模型加载成本判断。",
      "detail": [
        "nvidia-smi",
        "reserved",
        "allocated"
      ],
      "narration": [
        "显存是 GPU 并发里最直接的边界。",
        "要区分模型常驻显存、batch 临时显存和框架缓存。",
        "如果显存水位已经很高，继续增大 batch 或多开进程，风险就是 OOM。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "used_memory",
          "接近上限",
          "降 batch"
        ],
        [
          "allocated",
          "持续上涨",
          "查缓存/泄漏"
        ],
        [
          "model_load",
          "启动很慢",
          "常驻模型"
        ],
        [
          "OOM",
          "突然失败",
          "降并发/降 batch"
        ]
      ],
      "supports": [
        {
          "title": "nvidia-smi",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "nvidia-smi"
          ]
        },
        {
          "title": "reserved",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "reserved"
          ]
        },
        {
          "title": "allocated",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "allocated"
          ]
        },
        {
          "title": "显存水位",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "显存水位"
          ]
        }
      ]
    },
    {
      "id": "offline-online",
      "chapter": "离线与在线",
      "title": "离线追吞吐，在线守延迟",
      "visual": "table",
      "evidence": "目标不同，队列和 batch 策略也不同。",
      "detail": [
        "offline",
        "online",
        "deadline"
      ],
      "narration": [
        "离线批处理和在线服务的策略不同。",
        "离线可以排队，用更大的 batch 换吞吐。",
        "在线要守延迟预算，batch 要小一些，还要支持超时、取消和降级。"
      ],
      "headers": [
        "场景",
        "目标",
        "工具"
      ],
      "rows": [
        [
          "离线",
          "总吞吐",
          "大 batch / 队列"
        ],
        [
          "在线",
          "低延迟",
          "max_wait_ms"
        ],
        [
          "混合",
          "优先级",
          "优先队列"
        ],
        [
          "过载",
          "保核心请求",
          "降级/拒绝"
        ]
      ],
      "supports": [
        {
          "title": "offline",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "offline"
          ]
        },
        {
          "title": "online",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "online"
          ]
        },
        {
          "title": "deadline",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "deadline"
          ]
        },
        {
          "title": "离线与在线",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "离线与在线"
          ]
        }
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "GPU 并发要同时看利用率、显存和队列等待",
      "visual": "table",
      "evidence": "GPU 利用率高不等于系统健康，尾延迟和等待队列同样重要。",
      "detail": [
        "util",
        "memory",
        "queue_wait",
        "batch_size"
      ],
      "narration": [
        "排查 GPU 推理时，同时看 GPU 利用率、显存、batch_size、queue_wait_ms 和 P95 延迟。",
        "如果利用率低但队列长，可能是 batcher 或 CPU 预处理卡住。",
        "如果显存接近满载，先降 batch 或减少模型副本。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "gpu_util",
          "忽高忽低",
          "调 batcher"
        ],
        [
          "memory",
          "接近上限",
          "降 batch"
        ],
        [
          "queue_wait",
          "持续上涨",
          "限流/扩容"
        ],
        [
          "P95",
          "变差",
          "缩短 max_wait"
        ]
      ],
      "supports": [
        {
          "title": "util",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "util"
          ]
        },
        {
          "title": "memory",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "memory"
          ]
        },
        {
          "title": "queue_wait",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "queue_wait"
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
      "id": "close",
      "chapter": "收束",
      "title": "本地推理并发，是资源调度题",
      "visual": "close",
      "evidence": "本集总结：GPU 并发不是多开 worker，而是管理队列、batch、显存和延迟。",
      "detail": [
        "不要复制模型",
        "不要无限排队",
        "用指标调 batch"
      ],
      "narration": [
        "最后把这一集收回来。",
        "本地模型并发先要承认 GPU 和显存是硬边界。",
        "入口用有界队列保护系统，batcher 用 batch_size 和 max_wait_ms 平衡吞吐与延迟，显存水位决定能不能继续加 batch 或多开模型。",
        "排查时看 gpu_util、memory、queue_wait、batch_size 和 P95，才能知道问题在入口、预处理、batch 还是显存。"
      ],
      "nodes": [
        "队列控入口",
        "batch 控吞吐",
        "显存控上限",
        "指标控调参"
      ],
      "supports": [
        {
          "title": "队列控入口",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "队列控入口"
          ]
        },
        {
          "title": "batch 控吞吐",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "batch",
            "控吞吐"
          ]
        },
        {
          "title": "显存控上限",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "显存控上限"
          ]
        },
        {
          "title": "指标控调参",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "指标控调参"
          ]
        }
      ]
    }
  ]
};

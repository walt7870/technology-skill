window.PY_EPISODE = {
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
window.PY_EPISODE_TIMELINE = {
  "duration": 156.07,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 18.994,
      "duration": 18.994,
      "audioDuration": 18.744
    },
    {
      "id": "incident",
      "sceneIndex": 1,
      "start": 18.994,
      "end": 35.948,
      "duration": 16.954,
      "audioDuration": 16.704
    },
    {
      "id": "queue",
      "sceneIndex": 2,
      "start": 35.948,
      "end": 51.054,
      "duration": 15.106,
      "audioDuration": 14.856
    },
    {
      "id": "batch",
      "sceneIndex": 3,
      "start": 51.054,
      "end": 68.344,
      "duration": 17.29,
      "audioDuration": 17.04
    },
    {
      "id": "memory",
      "sceneIndex": 4,
      "start": 68.344,
      "end": 84.722,
      "duration": 16.378,
      "audioDuration": 16.128
    },
    {
      "id": "offline-online",
      "sceneIndex": 5,
      "start": 84.722,
      "end": 100.14,
      "duration": 15.418,
      "audioDuration": 15.168
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 100.14,
      "end": 122.35,
      "duration": 22.21,
      "audioDuration": 21.96
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 122.35,
      "end": 156.07,
      "duration": 33.72,
      "audioDuration": 33.72
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 4.089,
      "text": "这一集讲本地模型和 GPU 推理并发。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 4.089,
      "end": 5.96,
      "text": "它解决的是资源调度："
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 5.96,
      "end": 10.452,
      "text": "GPU 利用率、显存水位、batch 大小和请求"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 10.452,
      "end": 12.323,
      "text": "等待时间之间的平衡。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 12.323,
      "end": 17.399,
      "text": "核心工具是有界请求队列、batcher、显存监控"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 17.399,
      "end": 18.668,
      "text": "和延迟预算。"
    },
    {
      "id": "incident_0_0",
      "sceneIndex": 1,
      "start": 19.044,
      "end": 21.59,
      "text": "GPU 利用率忽高忽低，"
    },
    {
      "id": "incident_0_1",
      "sceneIndex": 1,
      "start": 21.59,
      "end": 23.287,
      "text": "显存却接近满载。"
    },
    {
      "id": "incident_1_0",
      "sceneIndex": 1,
      "start": 23.287,
      "end": 25.293,
      "text": "请求队列越来越长，"
    },
    {
      "id": "incident_1_1",
      "sceneIndex": 1,
      "start": 25.293,
      "end": 27.744,
      "text": "单个请求延迟也在上升。"
    },
    {
      "id": "incident_2_0",
      "sceneIndex": 1,
      "start": 27.744,
      "end": 30.2,
      "text": "如果直接多开 worker，"
    },
    {
      "id": "incident_2_1",
      "sceneIndex": 1,
      "start": 30.2,
      "end": 33.708,
      "text": "可能每个 worker 都加载一份模型，"
    },
    {
      "id": "incident_2_2",
      "sceneIndex": 1,
      "start": 33.708,
      "end": 35.638,
      "text": "显存先被复制成本打满。"
    },
    {
      "id": "queue_0_0",
      "sceneIndex": 2,
      "start": 35.998,
      "end": 39.616,
      "text": "推理服务入口应该先进入有界队列。"
    },
    {
      "id": "queue_1_0",
      "sceneIndex": 2,
      "start": 39.616,
      "end": 40.939,
      "text": "队列满时，"
    },
    {
      "id": "queue_1_1",
      "sceneIndex": 2,
      "start": 40.939,
      "end": 44.643,
      "text": "可以拒绝、降级或让上游等待。"
    },
    {
      "id": "queue_2_0",
      "sceneIndex": 2,
      "start": 44.643,
      "end": 47.948,
      "text": "这一步保护的是显存和延迟，"
    },
    {
      "id": "queue_2_1",
      "sceneIndex": 2,
      "start": 47.948,
      "end": 50.744,
      "text": "而不是让请求无限排队。"
    },
    {
      "id": "batch_0_0",
      "sceneIndex": 3,
      "start": 51.104,
      "end": 53.323,
      "text": "batch 不是越大越好。"
    },
    {
      "id": "batch_1_0",
      "sceneIndex": 3,
      "start": 53.323,
      "end": 54.817,
      "text": "batch 太小，"
    },
    {
      "id": "batch_1_1",
      "sceneIndex": 3,
      "start": 54.817,
      "end": 56.312,
      "text": "GPU 利用率低；"
    },
    {
      "id": "batch_1_2",
      "sceneIndex": 3,
      "start": 56.312,
      "end": 57.806,
      "text": "batch 太大，"
    },
    {
      "id": "batch_1_3",
      "sceneIndex": 3,
      "start": 57.806,
      "end": 59.301,
      "text": "请求等待时间上升，"
    },
    {
      "id": "batch_1_4",
      "sceneIndex": 3,
      "start": 59.301,
      "end": 60.795,
      "text": "显存也更容易触顶。"
    },
    {
      "id": "batch_2_0",
      "sceneIndex": 3,
      "start": 60.795,
      "end": 65.473,
      "text": "常见做法是同时限制 batch_size 和"
    },
    {
      "id": "batch_2_1",
      "sceneIndex": 3,
      "start": 65.473,
      "end": 68.024,
      "text": "max_wait_ms。"
    },
    {
      "id": "memory_0_0",
      "sceneIndex": 4,
      "start": 68.394,
      "end": 72.039,
      "text": "显存是 GPU 并发里最直接的边界。"
    },
    {
      "id": "memory_1_0",
      "sceneIndex": 4,
      "start": 72.039,
      "end": 77.319,
      "text": "要区分模型常驻显存、batch 临时显存和框架缓"
    },
    {
      "id": "memory_1_1",
      "sceneIndex": 4,
      "start": 77.319,
      "end": 77.759,
      "text": "存。"
    },
    {
      "id": "memory_2_0",
      "sceneIndex": 4,
      "start": 77.759,
      "end": 79.73,
      "text": "如果显存水位已经很高，"
    },
    {
      "id": "memory_2_1",
      "sceneIndex": 4,
      "start": 79.73,
      "end": 82.777,
      "text": "继续增大 batch 或多开进程，"
    },
    {
      "id": "memory_2_2",
      "sceneIndex": 4,
      "start": 82.777,
      "end": 84.39,
      "text": "风险就是 OOM。"
    },
    {
      "id": "offline-online_0_0",
      "sceneIndex": 5,
      "start": 84.772,
      "end": 88.594,
      "text": "离线批处理和在线服务的策略不同。"
    },
    {
      "id": "offline-online_1_0",
      "sceneIndex": 5,
      "start": 88.594,
      "end": 89.878,
      "text": "离线可以排队，"
    },
    {
      "id": "offline-online_1_1",
      "sceneIndex": 5,
      "start": 89.878,
      "end": 92.629,
      "text": "用更大的 batch 换吞吐。"
    },
    {
      "id": "offline-online_2_0",
      "sceneIndex": 5,
      "start": 92.629,
      "end": 94.589,
      "text": "在线要守延迟预算，"
    },
    {
      "id": "offline-online_2_1",
      "sceneIndex": 5,
      "start": 94.589,
      "end": 96.985,
      "text": "batch 要小一些，"
    },
    {
      "id": "offline-online_2_2",
      "sceneIndex": 5,
      "start": 96.985,
      "end": 99.817,
      "text": "还要支持超时、取消和降级。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 100.19,
      "end": 102.156,
      "text": "排查 GPU 推理时，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 102.156,
      "end": 104.838,
      "text": "同时看 GPU 利用率、显存、"
    },
    {
      "id": "diagnose_0_2",
      "sceneIndex": 6,
      "start": 104.838,
      "end": 109.128,
      "text": "batch_size、queue_wait_ms"
    },
    {
      "id": "diagnose_0_3",
      "sceneIndex": 6,
      "start": 109.128,
      "end": 110.737,
      "text": "和 P95 延迟。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 110.737,
      "end": 112.59,
      "text": "如果利用率低但队列长，"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 112.59,
      "end": 116.634,
      "text": "可能是 batcher 或 CPU 预处理卡住。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 116.634,
      "end": 118.501,
      "text": "如果显存接近满载，"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 6,
      "start": 118.501,
      "end": 122.028,
      "text": "先降 batch 或减少模型副本。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 7,
      "start": 122.4,
      "end": 124.7,
      "text": "最后把这一集收回来。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 7,
      "start": 124.7,
      "end": 129.279,
      "text": "本地模型并发先要承认 GPU 和显存是硬边界。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 7,
      "start": 129.279,
      "end": 131.403,
      "text": "入口用有界队列保护系统，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 7,
      "start": 131.403,
      "end": 135.296,
      "text": "batcher 用 batch_size 和"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 7,
      "start": 135.296,
      "end": 138.836,
      "text": "max_wait_ms 平衡吞吐与延迟，"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 7,
      "start": 138.836,
      "end": 143.083,
      "text": "显存水位决定能不能继续加 batch 或多开模型"
    },
    {
      "id": "close_2_4",
      "sceneIndex": 7,
      "start": 143.083,
      "end": 143.26,
      "text": "。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 7,
      "start": 143.26,
      "end": 146.926,
      "text": "排查时看 gpu_util、memory、"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 7,
      "start": 146.926,
      "end": 150.941,
      "text": "queue_wait、batch_size 和"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 7,
      "start": 150.941,
      "end": 151.64,
      "text": "P95，"
    },
    {
      "id": "close_3_3",
      "sceneIndex": 7,
      "start": 151.64,
      "end": 155.829,
      "text": "才能知道问题在入口、预处理、batch 还是显存"
    },
    {
      "id": "close_3_4",
      "sceneIndex": 7,
      "start": 155.829,
      "end": 156.004,
      "text": "。"
    }
  ]
};

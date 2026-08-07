export default {
  "id": "ep16",
  "no": "EP16",
  "title": "实时语音流水线",
  "subtitle": "把录音、VAD、上传、识别放进延迟预算",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "实时语音不是离线文件处理的缩短版",
      "visual": "close",
      "evidence": "实时系统要在延迟预算里协作，不能无限排队。",
      "detail": [
        "讲什么：低延迟流水线",
        "为什么需要：边录边处理",
        "工具：ring buffer / asyncio.Queue"
      ],
      "narration": [
        "这一集讲实时语音流水线。",
        "它解决的是低延迟协作：录音还在继续，VAD、上传、识别和界面回写已经在同时推进。",
        "核心工具是 ring buffer、VAD 分片、有界队列、延迟预算和积压降级。"
      ],
      "nodes": [
        "ring buffer",
        "VAD",
        "streaming ASR",
        "latency budget"
      ],
      "supports": [
        {
          "title": "ring buffer",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "ring",
            "buffer"
          ]
        },
        {
          "title": "VAD",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "VAD"
          ]
        },
        {
          "title": "streaming ASR",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "streaming",
            "ASR"
          ]
        },
        {
          "title": "latency budget",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "latency",
            "budget"
          ]
        }
      ]
    },
    {
      "id": "timeline",
      "chapter": "执行轨迹",
      "title": "每个阶段都只能占用一小段预算",
      "visual": "table",
      "evidence": "实时语音的问题不是总耗时，而是每一片音频能不能及时通过。",
      "detail": [
        "采集",
        "VAD",
        "上传",
        "识别",
        "回写"
      ],
      "narration": [
        "离线文件可以排队，实时语音不行。",
        "一段音频如果晚到太久，即使最终识别正确，体验也已经失败。",
        "所以每个阶段都要有预算：采集、VAD、上传、识别和回写。"
      ],
      "headers": [
        "阶段",
        "预算信号",
        "工具"
      ],
      "rows": [
        [
          "采集",
          "buffer_ms",
          "ring buffer"
        ],
        [
          "VAD",
          "chunk_ms",
          "短窗口"
        ],
        [
          "上传",
          "network_ms",
          "async stream"
        ],
        [
          "识别",
          "partial_delay",
          "streaming ASR"
        ],
        [
          "回写",
          "ui_delay",
          "增量结果"
        ]
      ],
      "supports": [
        {
          "title": "采集",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "采集"
          ]
        },
        {
          "title": "VAD",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "VAD"
          ]
        },
        {
          "title": "上传",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "上传"
          ]
        },
        {
          "title": "识别",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "识别"
          ]
        }
      ]
    },
    {
      "id": "buffer",
      "chapter": "Ring Buffer",
      "title": "采集线程只写入缓冲，不做重活",
      "visual": "code",
      "evidence": "ring buffer 解决采集稳定性，避免重处理阻塞录音。",
      "detail": [
        "append audio",
        "read chunk",
        "drop policy"
      ],
      "narration": [
        "采集阶段要尽量轻。",
        "录音线程只把音频帧写进 ring buffer，不做转码、网络或模型推理。",
        "后续阶段按时间片读取，避免重任务阻塞采集。"
      ],
      "code": [
        "class RingBuffer:",
        "    def push(self, frame):",
        "        self.frames.append(frame)",
        "        self.trim_to(max_ms=2000)",
        "",
        "async def capture_loop(buffer):",
        "    while recording:",
        "        frame = await mic.read(20)",
        "        buffer.push(frame)"
      ],
      "supports": [
        {
          "title": "append audio",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "append",
            "audio"
          ]
        },
        {
          "title": "read chunk",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "read",
            "chunk"
          ]
        },
        {
          "title": "drop policy",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "drop",
            "policy"
          ]
        },
        {
          "title": "Ring Buffer",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "Ring",
            "Buffer"
          ]
        }
      ]
    },
    {
      "id": "vad",
      "chapter": "VAD 分片",
      "title": "VAD 决定什么时候把声音变成任务",
      "visual": "table",
      "evidence": "VAD 解决的是减少无效上传和控制切片边界。",
      "detail": [
        "speech start",
        "speech end",
        "silence"
      ],
      "narration": [
        "VAD 的作用不是提高并发数，而是决定哪些音频值得进入后续链路。",
        "它把连续声音切成片段，同时过滤长静音。",
        "片段太短，上下文不足；片段太长，延迟会升高。"
      ],
      "headers": [
        "参数",
        "过小后果",
        "过大后果"
      ],
      "rows": [
        [
          "chunk_ms",
          "调用太频繁",
          "延迟升高"
        ],
        [
          "silence_ms",
          "切得太碎",
          "等待太久"
        ],
        [
          "max_segment",
          "上下文不足",
          "片段过长"
        ],
        [
          "energy_threshold",
          "误触发",
          "漏语音"
        ]
      ],
      "supports": [
        {
          "title": "speech start",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "speech",
            "start"
          ]
        },
        {
          "title": "speech end",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "speech",
            "end"
          ]
        },
        {
          "title": "silence",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "silence"
          ]
        },
        {
          "title": "VAD 分片",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "VAD",
            "分片"
          ]
        }
      ]
    },
    {
      "id": "queues",
      "chapter": "有界队列",
      "title": "实时队列满了，不能只等",
      "visual": "table",
      "evidence": "实时背压要有降级策略，因为无限等待本身就是失败。",
      "detail": [
        "drop old",
        "降采样",
        "暂停上传"
      ],
      "narration": [
        "实时系统里的背压和离线批处理不同。",
        "队列满了不能只等，因为等待会直接增加延迟。",
        "常见策略是丢弃过旧片段、降低质量、暂停非关键任务或提示上游降速。"
      ],
      "headers": [
        "积压位置",
        "问题",
        "处理动作"
      ],
      "rows": [
        [
          "VAD 后",
          "上传慢",
          "合并/丢旧片"
        ],
        [
          "ASR 前",
          "识别慢",
          "降级模型"
        ],
        [
          "回写前",
          "UI 慢",
          "只保留最新"
        ],
        [
          "全局",
          "预算超限",
          "停止非关键任务"
        ]
      ],
      "supports": [
        {
          "title": "drop old",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "drop",
            "old"
          ]
        },
        {
          "title": "降采样",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "降采样"
          ]
        },
        {
          "title": "暂停上传",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "暂停上传"
          ]
        },
        {
          "title": "有界队列",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "有界队列"
          ]
        }
      ]
    },
    {
      "id": "mixed",
      "chapter": "混合模型",
      "title": "实时语音通常混合线程、协程和队列",
      "visual": "table",
      "evidence": "不同阶段选不同工具，目标是延迟预算稳定。",
      "detail": [
        "线程采集",
        "async 上传",
        "模型队列"
      ],
      "narration": [
        "实时语音不是只用一种并发模型。",
        "采集可能在独立线程，上传适合 asyncio，本地模型可能用 GPU batch 队列，回写还要考虑 UI 线程。",
        "关键是阶段边界清楚，数据和状态沿队列流动。"
      ],
      "headers": [
        "阶段",
        "适合工具",
        "原因"
      ],
      "rows": [
        [
          "采集",
          "线程/ring buffer",
          "稳定读音频"
        ],
        [
          "上传",
          "asyncio",
          "等待网络"
        ],
        [
          "本地模型",
          "batch queue",
          "管理 GPU"
        ],
        [
          "回写",
          "事件队列",
          "避免阻塞界面"
        ]
      ],
      "supports": [
        {
          "title": "线程采集",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "线程采集"
          ]
        },
        {
          "title": "async 上传",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "async",
            "上传"
          ]
        },
        {
          "title": "模型队列",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "模型队列"
          ]
        },
        {
          "title": "混合模型",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "混合模型"
          ]
        }
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "实时排查要看端到端延迟，也要看分段预算",
      "visual": "table",
      "evidence": "平均延迟没用，P95 和积压时间才暴露体验问题。",
      "detail": [
        "E2E latency",
        "chunk lag",
        "queue_wait",
        "drop_count"
      ],
      "narration": [
        "实时语音排查先看端到端延迟，再拆成采集延迟、VAD 延迟、上传延迟、识别延迟和回写延迟。",
        "同时看 queue_wait、drop_count 和 partial result delay。",
        "如果 P95 超预算，优先找最长阶段，而不是盲目增加并发。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "E2E P95",
          "超预算",
          "拆阶段"
        ],
        [
          "queue_wait",
          "持续上涨",
          "降级/丢旧"
        ],
        [
          "drop_count",
          "升高",
          "查下游"
        ],
        [
          "partial_delay",
          "变长",
          "调 ASR/网络"
        ]
      ],
      "supports": [
        {
          "title": "E2E latency",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "E2E",
            "latency"
          ]
        },
        {
          "title": "chunk lag",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "chunk",
            "lag"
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
          "title": "drop_count",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "drop_count"
          ]
        }
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "实时语音的目标，是在预算内持续流动",
      "visual": "close",
      "evidence": "本集总结：实时语音不能无限排队，要在延迟预算内协作。",
      "detail": [
        "离线追吞吐",
        "实时守延迟",
        "过载要降级"
      ],
      "narration": [
        "最后把这一集收回来。",
        "实时语音不是离线文件处理的加速版，而是多阶段在延迟预算内协作。",
        "采集线程保持轻量，ring buffer 保存短窗口；VAD 把声音变成片段；上传和识别通过有界队列推进；过载时要丢旧片、降级或暂停非关键任务。",
        "排查时看 E2E P95、queue_wait、drop_count 和 partial_delay，才能判断体验问题来自哪一段。"
      ],
      "nodes": [
        "采集轻量",
        "VAD 分片",
        "队列有界",
        "过载降级"
      ],
      "supports": [
        {
          "title": "采集轻量",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "采集轻量"
          ]
        },
        {
          "title": "VAD 分片",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "VAD",
            "分片"
          ]
        },
        {
          "title": "队列有界",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "队列有界"
          ]
        },
        {
          "title": "过载降级",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "过载降级"
          ]
        }
      ]
    }
  ]
};

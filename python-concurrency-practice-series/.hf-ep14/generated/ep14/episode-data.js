window.PY_EPISODE = {
  "id": "ep14",
  "no": "EP14",
  "title": "ASR/TTS API 并发实战",
  "subtitle": "把服务端配额当成系统的一部分",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "外部 API 并发，核心是尊重配额和恢复成本",
      "visual": "close",
      "evidence": "外部服务不是无限资源，客户端必须把限流、幂等和成本放进设计。",
      "detail": [
        "讲什么：ASR/TTS API",
        "为什么需要：429 和重复扣费",
        "工具：asyncio + 状态表"
      ],
      "narration": [
        "这一集讲 ASR 和 TTS API 的并发实战。",
        "它解决的是外部服务边界：配额、超时、重试、费用和重复调用。",
        "核心工具是 asyncio 并发窗口、超时、退避、任务状态表和费用账本。"
      ],
      "nodes": [
        "配额",
        "timeout",
        "retry",
        "费用账本"
      ],
      "supports": [
        {
          "title": "配额",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "配额"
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
          "title": "retry",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "retry"
          ]
        },
        {
          "title": "费用账本",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "费用账本"
          ]
        }
      ]
    },
    {
      "id": "incident",
      "chapter": "问题现场",
      "title": "错误率上升，可能是客户端没有控制节奏",
      "visual": "table",
      "evidence": "API 变慢时，客户端如果继续加压，错误会被自己放大。",
      "detail": [
        "timeout",
        "429",
        "重复生成"
      ],
      "narration": [
        "转写任务刚开始很快，几分钟后错误率上升，日志里出现 timeout 和 429。",
        "这时继续加并发，不一定能提高吞吐，反而会让重试和排队继续上升。",
        "客户端要先把服务配额当成系统容量。"
      ],
      "headers": [
        "现象",
        "根因",
        "解决工具"
      ],
      "rows": [
        [
          "429",
          "超过配额",
          "限流窗口"
        ],
        [
          "timeout",
          "尾延迟变长",
          "asyncio.timeout"
        ],
        [
          "重复扣费",
          "重复提交",
          "idempotency_key"
        ],
        [
          "成本失控",
          "无限重试",
          "费用账本"
        ]
      ],
      "supports": [
        {
          "title": "timeout",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "timeout"
          ]
        },
        {
          "title": "429",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "429"
          ]
        },
        {
          "title": "重复生成",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "重复生成"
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
      "id": "async-call",
      "chapter": "调用模板",
      "title": "每个请求都要有超时、状态和幂等键",
      "visual": "code",
      "evidence": "调用模板解决的是单次请求边界，状态表解决批量恢复。",
      "detail": [
        "client",
        "timeout",
        "item_id"
      ],
      "narration": [
        "API 调用模板里，每个任务都要带 item_id 和 idempotency_key。",
        "请求外面包 timeout，异常转成状态，而不是让一个任务拖垮整批。",
        "批量调用再通过 Semaphore 控制窗口。"
      ],
      "code": [
        "async def transcribe(item):",
        "    headers = {'Idempotency-Key': item.key}",
        "    async with sem:",
        "        async with asyncio.timeout(45):",
        "            data = await client.post('/asr', files=item.file, headers=headers)",
        "    return {'id': item.id, 'status': 'done', 'text': data['text']}"
      ],
      "supports": [
        {
          "title": "client",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "client"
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
          "title": "item_id",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "item_id"
          ]
        },
        {
          "title": "调用模板",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "调用模板"
          ]
        }
      ]
    },
    {
      "id": "state",
      "chapter": "状态表",
      "title": "状态表让部分失败可以继续恢复",
      "visual": "table",
      "evidence": "状态表解决的是断点恢复和重复调用防护。",
      "detail": [
        "pending",
        "running",
        "done",
        "failed",
        "charged"
      ],
      "narration": [
        "ASR 和 TTS 批处理不要只保存最终文本。",
        "任务表要记录 pending、running、done、failed、charged、attempt 和 cost。",
        "这样重启后能跳过已完成，定位已扣费但未落盘的任务。"
      ],
      "headers": [
        "字段",
        "作用",
        "排查价值"
      ],
      "rows": [
        [
          "status",
          "生命周期",
          "恢复入口"
        ],
        [
          "attempt",
          "重试次数",
          "防重试风暴"
        ],
        [
          "charged",
          "是否计费",
          "查重复扣费"
        ],
        [
          "cost",
          "成本",
          "预算控制"
        ]
      ],
      "supports": [
        {
          "title": "pending",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "pending"
          ]
        },
        {
          "title": "running",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "running"
          ]
        },
        {
          "title": "done",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "done"
          ]
        },
        {
          "title": "failed",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "failed"
          ]
        }
      ]
    },
    {
      "id": "retry",
      "chapter": "恢复策略",
      "title": "重试要按错误分类，不按情绪分类",
      "visual": "table",
      "evidence": "恢复策略解决的是哪些任务能再试，哪些任务必须人工处理。",
      "detail": [
        "429 backoff",
        "timeout retry",
        "bad audio failed"
      ],
      "narration": [
        "错误分类决定恢复方式。",
        "429 先退避，timeout 可以少量重试，坏音频和权限问题直接 failed。",
        "TTS 还要特别小心重复生成，幂等键和结果缓存要一起用。"
      ],
      "headers": [
        "错误",
        "处理",
        "工具"
      ],
      "rows": [
        [
          "429",
          "延迟重试",
          "exponential backoff"
        ],
        [
          "timeout",
          "有限重试",
          "retry budget"
        ],
        [
          "bad audio",
          "标记失败",
          "failed 状态"
        ],
        [
          "duplicate",
          "读缓存",
          "result cache"
        ]
      ],
      "supports": [
        {
          "title": "429 backoff",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "429",
            "backoff"
          ]
        },
        {
          "title": "timeout retry",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "timeout",
            "retry"
          ]
        },
        {
          "title": "bad audio failed",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "bad",
            "audio",
            "failed"
          ]
        },
        {
          "title": "恢复策略",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "恢复策略"
          ]
        }
      ]
    },
    {
      "id": "cost",
      "chapter": "成本控制",
      "title": "费用账本也是并发控制的一部分",
      "visual": "table",
      "evidence": "成本控制解决的是批量任务在失败和重试中继续可控。",
      "detail": [
        "预算",
        "token/seconds",
        "重复调用"
      ],
      "narration": [
        "外部 API 的成本也是资源。",
        "每个任务要记录音频时长、请求次数、返回状态和估算费用。",
        "当失败率升高或费用超过预算，系统应该暂停或降速，而不是继续自动重试。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "cost_total",
          "接近预算",
          "暂停新任务"
        ],
        [
          "charged_failed",
          "已计费未完成",
          "人工复核"
        ],
        [
          "audio_seconds",
          "异常偏大",
          "切片/过滤"
        ],
        [
          "retry_cost",
          "持续上涨",
          "收紧重试"
        ]
      ],
      "supports": [
        {
          "title": "预算",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "预算"
          ]
        },
        {
          "title": "token/seconds",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "token",
            "seconds"
          ]
        },
        {
          "title": "重复调用",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "重复调用"
          ]
        },
        {
          "title": "成本控制",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "成本控制"
          ]
        }
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "API 并发排查要同时看状态、费用和延迟",
      "visual": "table",
      "evidence": "只看成功率不够，还要看尾延迟、429、费用和重复任务。",
      "detail": [
        "P95",
        "429",
        "cost",
        "duplicate"
      ],
      "narration": [
        "排查 API 并发时，先看成功率和错误分类，再看 P95、P99 和 429。",
        "接着看 charged_failed、duplicate 和 cost_total。",
        "如果延迟和 429 同时上涨，优先降并发窗口和拉长退避。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "工具"
      ],
      "rows": [
        [
          "P95/P99",
          "尾延迟变坏",
          "timeout 调整"
        ],
        [
          "429_rate",
          "持续上涨",
          "Semaphore 降窗"
        ],
        [
          "duplicate",
          "重复任务",
          "幂等键"
        ],
        [
          "cost_total",
          "超过预算",
          "费用账本"
        ]
      ],
      "supports": [
        {
          "title": "P95",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "P95"
          ]
        },
        {
          "title": "429",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "429"
          ]
        },
        {
          "title": "cost",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "cost"
          ]
        },
        {
          "title": "duplicate",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "duplicate"
          ]
        }
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "API 并发的关键是配额、状态和成本一起管",
      "visual": "close",
      "evidence": "本集总结：外部服务配额是系统容量，不是异常情况。",
      "detail": [
        "先控窗口",
        "再控重试",
        "最后用账本证明"
      ],
      "narration": [
        "最后把这一集收回来。",
        "ASR/TTS API 并发不能只看请求数量。",
        "先用 Semaphore 和 timeout 控制请求边界，再用 backoff、retry budget 和错误分类控制恢复，接着用状态表、幂等键和缓存避免重复副作用。",
        "上线前要用成功率、429、P95、duplicate、charged_failed 和 cost_total 验证系统是否真的稳定。"
      ],
      "nodes": [
        "限流",
        "状态表",
        "幂等",
        "费用账本"
      ],
      "supports": [
        {
          "title": "限流",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "限流"
          ]
        },
        {
          "title": "状态表",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "状态表"
          ]
        },
        {
          "title": "幂等",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "幂等"
          ]
        },
        {
          "title": "费用账本",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "费用账本"
          ]
        }
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 159.982,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 19.402,
      "duration": 19.402,
      "audioDuration": 19.152
    },
    {
      "id": "incident",
      "sceneIndex": 1,
      "start": 19.402,
      "end": 38.492,
      "duration": 19.09,
      "audioDuration": 18.84
    },
    {
      "id": "async-call",
      "sceneIndex": 2,
      "start": 38.492,
      "end": 56.742,
      "duration": 18.25,
      "audioDuration": 18
    },
    {
      "id": "state",
      "sceneIndex": 3,
      "start": 56.742,
      "end": 74.92,
      "duration": 18.178,
      "audioDuration": 17.928
    },
    {
      "id": "retry",
      "sceneIndex": 4,
      "start": 74.92,
      "end": 91.442,
      "duration": 16.522,
      "audioDuration": 16.272
    },
    {
      "id": "cost",
      "sceneIndex": 5,
      "start": 91.442,
      "end": 109.26,
      "duration": 17.818,
      "audioDuration": 17.568
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 109.26,
      "end": 129.43,
      "duration": 20.17,
      "audioDuration": 19.92
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 129.43,
      "end": 159.982,
      "duration": 30.552,
      "audioDuration": 30.552
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 4.058,
      "text": "这一集讲 ASR 和 TTS API 的并发实战"
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 4.058,
      "end": 4.225,
      "text": "。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 4.225,
      "end": 7.216,
      "text": "它解决的是外部服务边界："
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 7.216,
      "end": 11.453,
      "text": "配额、超时、重试、费用和重复调用。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 11.453,
      "end": 16.535,
      "text": "核心工具是 asyncio 并发窗口、超时、退避"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 16.535,
      "end": 19.076,
      "text": "、任务状态表和费用账本。"
    },
    {
      "id": "incident_0_0",
      "sceneIndex": 1,
      "start": 19.452,
      "end": 21.352,
      "text": "转写任务刚开始很快，"
    },
    {
      "id": "incident_0_1",
      "sceneIndex": 1,
      "start": 21.352,
      "end": 23.252,
      "text": "几分钟后错误率上升，"
    },
    {
      "id": "incident_0_2",
      "sceneIndex": 1,
      "start": 23.252,
      "end": 27.051,
      "text": "日志里出现 timeout 和 429。"
    },
    {
      "id": "incident_1_0",
      "sceneIndex": 1,
      "start": 27.051,
      "end": 28.794,
      "text": "这时继续加并发，"
    },
    {
      "id": "incident_1_1",
      "sceneIndex": 1,
      "start": 28.794,
      "end": 30.754,
      "text": "不一定能提高吞吐，"
    },
    {
      "id": "incident_1_2",
      "sceneIndex": 1,
      "start": 30.754,
      "end": 33.804,
      "text": "反而会让重试和排队继续上升。"
    },
    {
      "id": "incident_2_0",
      "sceneIndex": 1,
      "start": 33.804,
      "end": 38.179,
      "text": "客户端要先把服务配额当成系统容量。"
    },
    {
      "id": "async-call_0_0",
      "sceneIndex": 2,
      "start": 38.542,
      "end": 40.224,
      "text": "API 调用模板里，"
    },
    {
      "id": "async-call_0_1",
      "sceneIndex": 2,
      "start": 40.224,
      "end": 43.083,
      "text": "每个任务都要带 item_id 和"
    },
    {
      "id": "async-call_0_2",
      "sceneIndex": 2,
      "start": 43.083,
      "end": 45.774,
      "text": "idempotency_key。"
    },
    {
      "id": "async-call_1_0",
      "sceneIndex": 2,
      "start": 45.774,
      "end": 48.432,
      "text": "请求外面包 timeout，"
    },
    {
      "id": "async-call_1_1",
      "sceneIndex": 2,
      "start": 48.432,
      "end": 49.76,
      "text": "异常转成状态，"
    },
    {
      "id": "async-call_1_2",
      "sceneIndex": 2,
      "start": 49.76,
      "end": 52.228,
      "text": "而不是让一个任务拖垮整批。"
    },
    {
      "id": "async-call_2_0",
      "sceneIndex": 2,
      "start": 52.228,
      "end": 56.426,
      "text": "批量调用再通过 Semaphore 控制窗口。"
    },
    {
      "id": "state_0_0",
      "sceneIndex": 3,
      "start": 56.792,
      "end": 61.171,
      "text": "ASR 和 TTS 批处理不要只保存最终文本。"
    },
    {
      "id": "state_1_0",
      "sceneIndex": 3,
      "start": 61.171,
      "end": 64.027,
      "text": "任务表要记录 pending、running、"
    },
    {
      "id": "state_1_1",
      "sceneIndex": 3,
      "start": 64.027,
      "end": 66.51,
      "text": "done、failed、charged、"
    },
    {
      "id": "state_1_2",
      "sceneIndex": 3,
      "start": 66.51,
      "end": 68.372,
      "text": "attempt 和 cost。"
    },
    {
      "id": "state_2_0",
      "sceneIndex": 3,
      "start": 68.372,
      "end": 71.359,
      "text": "这样重启后能跳过已完成，"
    },
    {
      "id": "state_2_1",
      "sceneIndex": 3,
      "start": 71.359,
      "end": 74.595,
      "text": "定位已扣费但未落盘的任务。"
    },
    {
      "id": "retry_0_0",
      "sceneIndex": 4,
      "start": 74.97,
      "end": 77.596,
      "text": "错误分类决定恢复方式。"
    },
    {
      "id": "retry_1_0",
      "sceneIndex": 4,
      "start": 77.596,
      "end": 78.988,
      "text": "429 先退避，"
    },
    {
      "id": "retry_1_1",
      "sceneIndex": 4,
      "start": 78.988,
      "end": 81.597,
      "text": "timeout 可以少量重试，"
    },
    {
      "id": "retry_1_2",
      "sceneIndex": 4,
      "start": 81.597,
      "end": 84.729,
      "text": "坏音频和权限问题直接 failed。"
    },
    {
      "id": "retry_2_0",
      "sceneIndex": 4,
      "start": 84.729,
      "end": 88.158,
      "text": "TTS 还要特别小心重复生成，"
    },
    {
      "id": "retry_2_1",
      "sceneIndex": 4,
      "start": 88.158,
      "end": 91.129,
      "text": "幂等键和结果缓存要一起用。"
    },
    {
      "id": "cost_0_0",
      "sceneIndex": 5,
      "start": 91.492,
      "end": 94.512,
      "text": "外部 API 的成本也是资源。"
    },
    {
      "id": "cost_1_0",
      "sceneIndex": 5,
      "start": 94.512,
      "end": 100.116,
      "text": "每个任务要记录音频时长、请求次数、返回状态和估算"
    },
    {
      "id": "cost_1_1",
      "sceneIndex": 5,
      "start": 100.116,
      "end": 100.817,
      "text": "费用。"
    },
    {
      "id": "cost_2_0",
      "sceneIndex": 5,
      "start": 100.817,
      "end": 104.163,
      "text": "当失败率升高或费用超过预算，"
    },
    {
      "id": "cost_2_1",
      "sceneIndex": 5,
      "start": 104.163,
      "end": 106.552,
      "text": "系统应该暂停或降速，"
    },
    {
      "id": "cost_2_2",
      "sceneIndex": 5,
      "start": 106.552,
      "end": 108.942,
      "text": "而不是继续自动重试。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 109.31,
      "end": 111.564,
      "text": "排查 API 并发时，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 111.564,
      "end": 113.819,
      "text": "先看成功率和错误分类，"
    },
    {
      "id": "diagnose_0_2",
      "sceneIndex": 6,
      "start": 113.819,
      "end": 117.303,
      "text": "再看 P95、P99 和 429。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 117.303,
      "end": 119.676,
      "text": "接着看 charged_failed、"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 119.676,
      "end": 122.548,
      "text": "duplicate 和 cost_total。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 122.548,
      "end": 126.071,
      "text": "如果延迟和 429 同时上涨，"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 6,
      "start": 126.071,
      "end": 129.124,
      "text": "优先降并发窗口和拉长退避。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 7,
      "start": 129.48,
      "end": 131.78,
      "text": "最后把这一集收回来。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 7,
      "start": 131.78,
      "end": 135.992,
      "text": "ASR/TTS API 并发不能只看请求数量。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 7,
      "start": 135.992,
      "end": 139.653,
      "text": "先用 Semaphore 和 timeout 控"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 7,
      "start": 139.653,
      "end": 140.568,
      "text": "制请求边界，"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 7,
      "start": 140.568,
      "end": 144.076,
      "text": "再用 backoff、retry budget"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 7,
      "start": 144.076,
      "end": 145.602,
      "text": "和错误分类控制恢复，"
    },
    {
      "id": "close_2_4",
      "sceneIndex": 7,
      "start": 145.602,
      "end": 148.805,
      "text": "接着用状态表、幂等键和缓存避免重复副作用。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 7,
      "start": 148.805,
      "end": 151.712,
      "text": "上线前要用成功率、429、P95、"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 7,
      "start": 151.712,
      "end": 155.815,
      "text": "duplicate、charged_failed"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 7,
      "start": 155.815,
      "end": 159.919,
      "text": "和 cost_total 验证系统是否真的稳定。"
    }
  ]
};

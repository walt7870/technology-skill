window.PY_EPISODE = {
  "id": "ep11",
  "no": "EP11",
  "title": "并发控制：限流、背压、重试",
  "subtitle": "让系统稳定推进，而不是瞬间冲垮下游",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "并发控制是在保护系统边界",
      "visual": "close",
      "evidence": "并发数不是越大越好，稳定推进比瞬时提交更重要。",
      "detail": [
        "讲什么：限流、背压、重试",
        "为什么需要：外部配额是系统边界",
        "示例：ASR API 批量调用"
      ],
      "narration": [
        "这一集讲并发控制：限流、背压和重试。",
        "它解决的不是怎么把请求发得更多，而是当下游有配额、延迟和失败时，客户端怎么不把系统推向雪崩。",
        "把它放进批量 ASR 调用里看，问题会很直观：请求窗口、队列长度、重试次数和幂等键，必须一起设计。"
      ],
      "nodes": [
        "并发窗口",
        "背压",
        "退避重试",
        "幂等键"
      ],
      "supports": [
        {
          "title": "并发窗口",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "并发窗口"
          ]
        },
        {
          "title": "背压",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "背压"
          ]
        },
        {
          "title": "退避重试",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "退避重试"
          ]
        },
        {
          "title": "幂等键",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "幂等键"
          ]
        }
      ]
    },
    {
      "id": "incident",
      "chapter": "问题现场",
      "title": "一秒提交五百个任务，配额只有每分钟六十个",
      "visual": "table",
      "evidence": "429、timeout 和重试风暴，常常来自客户端没有承认配额存在。",
      "detail": [
        "请求太快",
        "失败集中出现",
        "重试继续放大压力"
      ],
      "narration": [
        "ASR 接口每分钟只能处理六十个请求，程序却在一秒内提交了五百个任务。",
        "第一批请求返回 429，第二批开始超时，随后重试又占住新的并发名额。",
        "这不是接口突然变差，而是客户端把有限配额当成无限资源。"
      ],
      "headers": [
        "现象",
        "根因",
        "解决工具"
      ],
      "rows": [
        [
          "429 增多",
          "请求窗口过大",
          "Semaphore / token bucket"
        ],
        [
          "timeout 增多",
          "下游延迟拉长",
          "asyncio.timeout"
        ],
        [
          "重复扣费",
          "重试没有幂等",
          "idempotency_key"
        ],
        [
          "全局变慢",
          "重试风暴",
          "backoff + retry budget"
        ]
      ],
      "supports": [
        {
          "title": "请求太快",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "请求太快"
          ]
        },
        {
          "title": "失败集中出现",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "失败集中出现"
          ]
        },
        {
          "title": "重试继续放大压力",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "重试继续放大压力"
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
      "id": "limit-window",
      "chapter": "限流窗口",
      "title": "Semaphore 控制同时在路上的请求",
      "visual": "code",
      "evidence": "Semaphore 解决的是并发窗口，不是所有排队和失败问题。",
      "detail": [
        "限制 in-flight",
        "配合 timeout",
        "不要无限创建 Task"
      ],
      "narration": [
        "第一层工具是 Semaphore。",
        "它限制的是同时在路上的请求数量，让客户端不会把下游并发窗口打满。",
        "但是 Semaphore 只管入口，不负责判断失败能不能重试，也不能替你处理超时和幂等。"
      ],
      "code": [
        "sem = asyncio.Semaphore(8)",
        "async def call_one(item):",
        "    async with sem:",
        "        async with asyncio.timeout(30):",
        "            return await client.asr(item.path)",
        "",
        "tasks = [asyncio.create_task(call_one(x)) for x in batch]",
        "results = await asyncio.gather(*tasks, return_exceptions=True)"
      ],
      "supports": [
        {
          "title": "限制 in-flight",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "限制",
            "in-flight"
          ]
        },
        {
          "title": "配合 timeout",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "配合",
            "timeout"
          ]
        },
        {
          "title": "不要无限创建 Task",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "不要无限创建",
            "Task"
          ]
        },
        {
          "title": "限流窗口",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "限流窗口"
          ]
        }
      ]
    },
    {
      "id": "backpressure",
      "chapter": "背压",
      "title": "有界队列让上游知道下游已经慢了",
      "visual": "table",
      "evidence": "背压解决的是排队失控：队列满时，上游等待，而不是继续制造任务。",
      "detail": [
        "maxsize 是容量预算",
        "put 等待是保护",
        "qsize 是压力信号"
      ],
      "narration": [
        "第二层是背压。",
        "如果上游扫描文件很快，下游 API 很慢，无界队列会把问题藏成内存上涨。",
        "有界队列用 maxsize 表达容量预算；队列满时，生产者等待，压力就会向上游传回去。"
      ],
      "headers": [
        "问题",
        "表现",
        "解决工具"
      ],
      "rows": [
        [
          "下游慢",
          "qsize 持续上涨",
          "asyncio.Queue(maxsize)"
        ],
        [
          "上游太快",
          "内存上涨",
          "await queue.put"
        ],
        [
          "消费者不足",
          "尾延迟变差",
          "调整 worker 数"
        ],
        [
          "处理停住",
          "队列长期不动",
          "qsize + 阶段日志"
        ]
      ],
      "supports": [
        {
          "title": "maxsize 是容量预算",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "maxsize",
            "是容量预算"
          ]
        },
        {
          "title": "put 等待是保护",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "put",
            "等待是保护"
          ]
        },
        {
          "title": "qsize 是压力信号",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "qsize",
            "是压力信号"
          ]
        },
        {
          "title": "背压",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "背压"
          ]
        }
      ]
    },
    {
      "id": "retry",
      "chapter": "重试策略",
      "title": "重试只应该处理可恢复错误",
      "visual": "table",
      "evidence": "重试解决的是瞬时失败，不是业务错误，也不是无限试探。",
      "detail": [
        "错误分类",
        "指数退避",
        "重试预算"
      ],
      "narration": [
        "第三层是重试。",
        "重试必须先分类：429、网络抖动和临时超时可以退避后再试；坏文件、参数错误和权限错误不应该反复重试。",
        "重试还要有预算，否则失败会被重试放大成新的压力。"
      ],
      "headers": [
        "错误",
        "是否重试",
        "工具"
      ],
      "rows": [
        [
          "429",
          "是",
          "指数退避 + jitter"
        ],
        [
          "timeout",
          "少量重试",
          "retry budget"
        ],
        [
          "bad request",
          "否",
          "状态表 failed"
        ],
        [
          "重复提交",
          "避免",
          "idempotency_key"
        ]
      ],
      "supports": [
        {
          "title": "错误分类",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "错误分类"
          ]
        },
        {
          "title": "指数退避",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "指数退避"
          ]
        },
        {
          "title": "重试预算",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "重试预算"
          ]
        },
        {
          "title": "重试策略",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "重试策略"
          ]
        }
      ]
    },
    {
      "id": "task-table",
      "chapter": "状态表",
      "title": "幂等键让重试不会变成重复副作用",
      "visual": "table",
      "evidence": "状态表解决的是恢复和去重：每次调用都要能被追踪。",
      "detail": [
        "item_id",
        "attempt",
        "next_retry_at"
      ],
      "narration": [
        "并发控制还需要状态表。",
        "每个任务至少有 item_id、attempt、status、next_retry_at 和 idempotency_key。",
        "这样重试不是重新扫一遍，也不是盲目再调一次，而是从明确状态继续推进。"
      ],
      "headers": [
        "字段",
        "作用",
        "排查价值"
      ],
      "rows": [
        [
          "item_id",
          "唯一任务",
          "查重复和缺失"
        ],
        [
          "attempt",
          "尝试次数",
          "限制重试预算"
        ],
        [
          "next_retry_at",
          "下次时间",
          "避免立即风暴"
        ],
        [
          "idempotency_key",
          "幂等",
          "避免重复扣费"
        ]
      ],
      "supports": [
        {
          "title": "item_id",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "item_id"
          ]
        },
        {
          "title": "attempt",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "attempt"
          ]
        },
        {
          "title": "next_retry_at",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "next_retry_at"
          ]
        },
        {
          "title": "状态表",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "状态表"
          ]
        }
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "限流问题要同时看配额、队列和错误类型",
      "visual": "table",
      "evidence": "只看总耗时不够，要看 qps、in-flight、429、timeout、qsize 和 retry_count。",
      "detail": [
        "记录 in-flight",
        "统计 429/timeout",
        "观察 retry_count"
      ],
      "narration": [
        "排查限流问题时，不要只看平均耗时。",
        "先看 in-flight 是否超过配置，再看 qps 是否超过服务配额，接着看 429、timeout 和 retry_count 是否一起上涨。",
        "如果 qsize 也在涨，说明背压已经触发，下一步应该降并发或延长退避，而不是继续加 worker。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "in_flight",
          "接近上限",
          "调 Semaphore"
        ],
        [
          "429_rate",
          "持续上涨",
          "降 qps / 退避"
        ],
        [
          "retry_count",
          "集中变高",
          "收紧重试预算"
        ],
        [
          "qsize",
          "持续堆积",
          "启用背压 / 降速"
        ]
      ],
      "supports": [
        {
          "title": "记录 in-flight",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "记录",
            "in-flight"
          ]
        },
        {
          "title": "统计 429/timeout",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "统计",
            "429",
            "timeout"
          ]
        },
        {
          "title": "观察 retry_count",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "观察",
            "retry_count"
          ]
        },
        {
          "title": "排查链路",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "排查链路"
          ]
        }
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "并发控制的目标，是让失败可控、压力可见",
      "visual": "close",
      "evidence": "本集总结：限流管入口，背压管排队，重试管瞬时失败，状态表管恢复。",
      "detail": [
        "限流不是降级体验",
        "背压不是浪费时间",
        "重试不是无限再来"
      ],
      "narration": [
        "最后把这一集收回来。",
        "我们先看到问题：并发请求打爆配额后，429、timeout 和重试会互相放大。",
        "解决时分层处理：Semaphore 控制并发窗口，有界 Queue 传递背压，timeout 切断等待，backoff 和 retry budget 控制重试，idempotency_key 避免重复副作用。",
        "真正上线前，要用 in-flight、qps、429、timeout、qsize 和 retry_count 验证系统是不是稳定推进。"
      ],
      "nodes": [
        "问题：配额有限",
        "工具：Semaphore / Queue",
        "重试：backoff",
        "验证：指标"
      ],
      "supports": [
        {
          "title": "问题：配额有限",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "问题",
            "配额有限"
          ]
        },
        {
          "title": "工具：Semaphore / Queue",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "工具",
            "Semaphore",
            "Queue"
          ]
        },
        {
          "title": "重试：backoff",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "重试",
            "backoff"
          ]
        },
        {
          "title": "验证：指标",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "验证",
            "指标"
          ]
        }
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 183.478,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 25.522,
      "duration": 25.522,
      "audioDuration": 25.272
    },
    {
      "id": "incident",
      "sceneIndex": 1,
      "start": 25.522,
      "end": 47.228,
      "duration": 21.706,
      "audioDuration": 21.456
    },
    {
      "id": "limit-window",
      "sceneIndex": 2,
      "start": 47.228,
      "end": 65.478,
      "duration": 18.25,
      "audioDuration": 18
    },
    {
      "id": "backpressure",
      "sceneIndex": 3,
      "start": 65.478,
      "end": 83.968,
      "duration": 18.49,
      "audioDuration": 18.24
    },
    {
      "id": "retry",
      "sceneIndex": 4,
      "start": 83.968,
      "end": 103.562,
      "duration": 19.594,
      "audioDuration": 19.344
    },
    {
      "id": "task-table",
      "sceneIndex": 5,
      "start": 103.562,
      "end": 124.212,
      "duration": 20.65,
      "audioDuration": 20.4
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 124.212,
      "end": 149.134,
      "duration": 24.922,
      "audioDuration": 24.672
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 149.134,
      "end": 183.478,
      "duration": 34.344,
      "audioDuration": 34.344
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 2.477,
      "text": "这一集讲并发控制："
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 2.477,
      "end": 4.904,
      "text": "限流、背压和重试。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 4.904,
      "end": 8.293,
      "text": "它解决的不是怎么把请求发得更多，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 8.293,
      "end": 11.681,
      "text": "而是当下游有配额、延迟和失败时，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 11.681,
      "end": 14.646,
      "text": "客户端怎么不把系统推向雪崩。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 14.646,
      "end": 18.098,
      "text": "把它放进批量 ASR 调用里看，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 18.098,
      "end": 19.608,
      "text": "问题会很直观："
    },
    {
      "id": "intro_2_2",
      "sceneIndex": 0,
      "start": 19.608,
      "end": 23.707,
      "text": "请求窗口、队列长度、重试次数和幂等键，"
    },
    {
      "id": "intro_2_3",
      "sceneIndex": 0,
      "start": 23.707,
      "end": 25.217,
      "text": "必须一起设计。"
    },
    {
      "id": "incident_0_0",
      "sceneIndex": 1,
      "start": 25.572,
      "end": 29.55,
      "text": "ASR 接口每分钟只能处理六十个请求，"
    },
    {
      "id": "incident_0_1",
      "sceneIndex": 1,
      "start": 29.55,
      "end": 32.899,
      "text": "程序却在一秒内提交了五百个任务。"
    },
    {
      "id": "incident_1_0",
      "sceneIndex": 1,
      "start": 32.899,
      "end": 35.541,
      "text": "第一批请求返回 429，"
    },
    {
      "id": "incident_1_1",
      "sceneIndex": 1,
      "start": 35.541,
      "end": 37.303,
      "text": "第二批开始超时，"
    },
    {
      "id": "incident_1_2",
      "sceneIndex": 1,
      "start": 37.303,
      "end": 40.386,
      "text": "随后重试又占住新的并发名额。"
    },
    {
      "id": "incident_2_0",
      "sceneIndex": 1,
      "start": 40.386,
      "end": 42.801,
      "text": "这不是接口突然变差，"
    },
    {
      "id": "incident_2_1",
      "sceneIndex": 1,
      "start": 42.801,
      "end": 46.907,
      "text": "而是客户端把有限配额当成无限资源。"
    },
    {
      "id": "limit-window_0_0",
      "sceneIndex": 2,
      "start": 47.278,
      "end": 49.768,
      "text": "第一层工具是 Semaphore。"
    },
    {
      "id": "limit-window_1_0",
      "sceneIndex": 2,
      "start": 49.768,
      "end": 53.294,
      "text": "它限制的是同时在路上的请求数量，"
    },
    {
      "id": "limit-window_1_1",
      "sceneIndex": 2,
      "start": 53.294,
      "end": 56.82,
      "text": "让客户端不会把下游并发窗口打满。"
    },
    {
      "id": "limit-window_2_0",
      "sceneIndex": 2,
      "start": 56.82,
      "end": 60.227,
      "text": "但是 Semaphore 只管入口，"
    },
    {
      "id": "limit-window_2_1",
      "sceneIndex": 2,
      "start": 60.227,
      "end": 62.688,
      "text": "不负责判断失败能不能重试，"
    },
    {
      "id": "limit-window_2_2",
      "sceneIndex": 2,
      "start": 62.688,
      "end": 65.149,
      "text": "也不能替你处理超时和幂等。"
    },
    {
      "id": "backpressure_0_0",
      "sceneIndex": 3,
      "start": 65.528,
      "end": 67.502,
      "text": "第二层是背压。"
    },
    {
      "id": "backpressure_1_0",
      "sceneIndex": 3,
      "start": 67.502,
      "end": 69.731,
      "text": "如果上游扫描文件很快，"
    },
    {
      "id": "backpressure_1_1",
      "sceneIndex": 3,
      "start": 69.731,
      "end": 71.758,
      "text": "下游 API 很慢，"
    },
    {
      "id": "backpressure_1_2",
      "sceneIndex": 3,
      "start": 71.758,
      "end": 74.798,
      "text": "无界队列会把问题藏成内存上涨。"
    },
    {
      "id": "backpressure_2_0",
      "sceneIndex": 3,
      "start": 74.798,
      "end": 79.118,
      "text": "有界队列用 maxsize 表达容量预算；"
    },
    {
      "id": "backpressure_2_1",
      "sceneIndex": 3,
      "start": 79.118,
      "end": 80.146,
      "text": "队列满时，"
    },
    {
      "id": "backpressure_2_2",
      "sceneIndex": 3,
      "start": 80.146,
      "end": 81.38,
      "text": "生产者等待，"
    },
    {
      "id": "backpressure_2_3",
      "sceneIndex": 3,
      "start": 81.38,
      "end": 83.643,
      "text": "压力就会向上游传回去。"
    },
    {
      "id": "retry_0_0",
      "sceneIndex": 4,
      "start": 84.018,
      "end": 85.992,
      "text": "第三层是重试。"
    },
    {
      "id": "retry_1_0",
      "sceneIndex": 4,
      "start": 85.992,
      "end": 87.831,
      "text": "重试必须先分类："
    },
    {
      "id": "retry_1_1",
      "sceneIndex": 4,
      "start": 87.831,
      "end": 92.659,
      "text": "429、网络抖动和临时超时可以退避后再试；"
    },
    {
      "id": "retry_1_2",
      "sceneIndex": 4,
      "start": 92.659,
      "end": 97.487,
      "text": "坏文件、参数错误和权限错误不应该反复重试。"
    },
    {
      "id": "retry_2_0",
      "sceneIndex": 4,
      "start": 97.487,
      "end": 99.407,
      "text": "重试还要有预算，"
    },
    {
      "id": "retry_2_1",
      "sceneIndex": 4,
      "start": 99.407,
      "end": 103.247,
      "text": "否则失败会被重试放大成新的压力。"
    },
    {
      "id": "task-table_0_0",
      "sceneIndex": 5,
      "start": 103.612,
      "end": 106.564,
      "text": "并发控制还需要状态表。"
    },
    {
      "id": "task-table_1_0",
      "sceneIndex": 5,
      "start": 106.564,
      "end": 110.246,
      "text": "每个任务至少有 item_id、attempt、"
    },
    {
      "id": "task-table_1_1",
      "sceneIndex": 5,
      "start": 110.246,
      "end": 113.621,
      "text": "status、next_retry_at 和"
    },
    {
      "id": "task-table_1_2",
      "sceneIndex": 5,
      "start": 113.621,
      "end": 116.075,
      "text": "idempotency_key。"
    },
    {
      "id": "task-table_2_0",
      "sceneIndex": 5,
      "start": 116.075,
      "end": 118.833,
      "text": "这样重试不是重新扫一遍，"
    },
    {
      "id": "task-table_2_1",
      "sceneIndex": 5,
      "start": 118.833,
      "end": 121.13,
      "text": "也不是盲目再调一次，"
    },
    {
      "id": "task-table_2_2",
      "sceneIndex": 5,
      "start": 121.13,
      "end": 123.888,
      "text": "而是从明确状态继续推进。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 124.262,
      "end": 126.182,
      "text": "排查限流问题时，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 126.182,
      "end": 128.342,
      "text": "不要只看平均耗时。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 128.342,
      "end": 131.505,
      "text": "先看 in-flight 是否超过配置，"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 131.505,
      "end": 134.035,
      "text": "再看 qps 是否超过服务配额，"
    },
    {
      "id": "diagnose_1_2",
      "sceneIndex": 6,
      "start": 134.035,
      "end": 136.723,
      "text": "接着看 429、timeout 和"
    },
    {
      "id": "diagnose_1_3",
      "sceneIndex": 6,
      "start": 136.723,
      "end": 139.728,
      "text": "retry_count 是否一起上涨。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 139.728,
      "end": 142.091,
      "text": "如果 qsize 也在涨，"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 6,
      "start": 142.091,
      "end": 143.727,
      "text": "说明背压已经触发，"
    },
    {
      "id": "diagnose_2_2",
      "sceneIndex": 6,
      "start": 143.727,
      "end": 146.272,
      "text": "下一步应该降并发或延长退避，"
    },
    {
      "id": "diagnose_2_3",
      "sceneIndex": 6,
      "start": 146.272,
      "end": 148.817,
      "text": "而不是继续加 worker。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 7,
      "start": 149.184,
      "end": 151.484,
      "text": "最后把这一集收回来。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 7,
      "start": 151.484,
      "end": 153.009,
      "text": "我们先看到问题："
    },
    {
      "id": "close_1_1",
      "sceneIndex": 7,
      "start": 153.009,
      "end": 154.914,
      "text": "并发请求打爆配额后，"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 7,
      "start": 154.914,
      "end": 158.916,
      "text": "429、timeout 和重试会互相放大。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 7,
      "start": 158.916,
      "end": 159.957,
      "text": "解决时分层处理："
    },
    {
      "id": "close_2_1",
      "sceneIndex": 7,
      "start": 159.957,
      "end": 162.169,
      "text": "Semaphore 控制并发窗口，"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 7,
      "start": 162.169,
      "end": 163.991,
      "text": "有界 Queue 传递背压，"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 7,
      "start": 163.991,
      "end": 165.682,
      "text": "timeout 切断等待，"
    },
    {
      "id": "close_2_4",
      "sceneIndex": 7,
      "start": 165.682,
      "end": 168.805,
      "text": "backoff 和 retry budget 控"
    },
    {
      "id": "close_2_5",
      "sceneIndex": 7,
      "start": 168.805,
      "end": 169.326,
      "text": "制重试，"
    },
    {
      "id": "close_2_6",
      "sceneIndex": 7,
      "start": 169.326,
      "end": 172.449,
      "text": "idempotency_key 避免重复副作用。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 7,
      "start": 172.449,
      "end": 173.445,
      "text": "真正上线前，"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 7,
      "start": 173.445,
      "end": 176.929,
      "text": "要用 in-flight、qps、429、"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 7,
      "start": 176.929,
      "end": 179.418,
      "text": "timeout、qsize 和"
    },
    {
      "id": "close_3_3",
      "sceneIndex": 7,
      "start": 179.418,
      "end": 183.4,
      "text": "retry_count 验证系统是不是稳定推进。"
    }
  ]
};

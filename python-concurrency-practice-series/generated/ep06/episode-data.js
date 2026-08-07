window.PY_EPISODE = {
  "id": "ep06",
  "no": "EP06",
  "title": "asyncio 的事件循环模型",
  "subtitle": "速度来自等待时让出控制权",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "asyncio 不是多出 CPU，而是更会安排等待",
      "visual": "close",
      "nodes": [
        "coroutine",
        "Task",
        "event loop",
        "await"
      ],
      "evidence": "asyncio 的核心是：任务等待 I/O 时让出控制权，事件循环去推进别的任务。",
      "detail": [
        "讲什么：事件循环",
        "为什么需要：理解 async 速度来源",
        "从 ASR 请求等待进入"
      ],
      "supports": [
        {
          "title": "coroutine",
          "body": "可暂停、可恢复的函数执行过程",
          "keywords": [
            "coroutine",
            "协程"
          ]
        },
        {
          "title": "Task",
          "body": "被事件循环管理的协程任务",
          "keywords": [
            "Task",
            "任务"
          ]
        },
        {
          "title": "event loop",
          "body": "调度就绪任务，等待 I/O 完成",
          "keywords": [
            "event loop",
            "事件循环"
          ]
        },
        {
          "title": "await",
          "body": "等待时交出控制权，不占住事件循环",
          "keywords": [
            "await",
            "控制权"
          ]
        }
      ],
      "narration": [
        "asyncio 不是让机器凭空多出 CPU，而是更会安排等待。",
        "一个协程发出 ASR 请求后，不需要占住线程原地等结果；它可以在 await 处把控制权交回事件循环。",
        "事件循环趁这段等待去推进别的任务。响应回来后，再把协程恢复到刚才的位置。",
        "理解这一点，asyncio 就不再像魔法，而是一种调度模型。"
      ]
    },
    {
      "id": "loop-model",
      "chapter": "事件循环",
      "title": "事件循环管理的是一批未完成任务",
      "visual": "pipeline",
      "nodes": [
        "ready queue",
        "run coroutine",
        "await I/O",
        "resume Task"
      ],
      "evidence": "事件循环不断选择就绪任务运行；遇到非阻塞等待，就切去别的任务。",
      "detail": [
        "就绪任务进入队列",
        "await 挂起并交出控制权",
        "I/O 完成后恢复"
      ],
      "supports": [
        {
          "title": "ready queue",
          "body": "已经可以继续运行的 Task 等待调度",
          "keywords": [
            "ready",
            "Task"
          ]
        },
        {
          "title": "运行",
          "body": "协程一直运行到下一个 await 或结束",
          "keywords": [
            "协程",
            "await"
          ]
        },
        {
          "title": "等待",
          "body": "非阻塞 I/O 交给系统，协程暂时挂起",
          "keywords": [
            "I/O",
            "挂起"
          ]
        },
        {
          "title": "恢复",
          "body": "I/O 完成后，Task 回到就绪队列",
          "keywords": [
            "恢复",
            "就绪"
          ]
        }
      ],
      "narration": [
        "事件循环可以理解成一个调度中心。",
        "它管理的不是线程数量，而是一批未完成的 Task。",
        "协程运行到 await，如果等待的是非阻塞 I/O，就把控制权交回事件循环。",
        "当 I/O 完成，这个 Task 再回到就绪队列，继续从刚才的位置往下执行。"
      ]
    },
    {
      "id": "minimal-code",
      "chapter": "最小代码",
      "title": "async def 创建协程，create_task 交给事件循环",
      "visual": "code",
      "code": [
        "async def call_asr(audio):",
        "    request_id = await upload(audio)",
        "    result = await poll_result(request_id)",
        "    return result",
        "",
        "tasks = [asyncio.create_task(call_asr(a)) for a in audios]",
        "results = await asyncio.gather(*tasks)"
      ],
      "evidence": "async def 只是定义协程函数；任务真正被调度，要交给事件循环。",
      "detail": [
        "async def 返回 coroutine",
        "create_task 创建 Task",
        "gather 汇总结果"
      ],
      "supports": [
        {
          "title": "async def",
          "body": "调用后得到 coroutine，还没有自动运行到底",
          "keywords": [
            "async def",
            "coroutine"
          ]
        },
        {
          "title": "create_task",
          "body": "把 coroutine 包成 Task，交给事件循环调度",
          "keywords": [
            "create_task",
            "Task"
          ]
        },
        {
          "title": "await",
          "body": "等待 upload 或 poll_result 时让出控制权",
          "keywords": [
            "await",
            "upload"
          ]
        },
        {
          "title": "gather",
          "body": "等待一组 Task 完成并汇总结果",
          "keywords": [
            "gather",
            "结果"
          ]
        }
      ],
      "narration": [
        "看代码时，可以先抓住四个点。",
        "async def 定义的是协程函数，调用它会得到 coroutine；create_task 把 coroutine 包成 Task，交给事件循环调度。",
        "协程内部遇到 await upload 或 await poll_result，就把等待交出去。",
        "最后用 gather 等待一组任务完成，拿到结果或异常。"
      ]
    },
    {
      "id": "not-thread",
      "chapter": "协程不是线程",
      "title": "协程不会自动并行执行 CPU 计算",
      "visual": "table",
      "headers": [
        "现象",
        "常见误解",
        "正确理解"
      ],
      "rows": [
        [
          "async def 很多",
          "一定并行",
          "只是可暂停的执行过程"
        ],
        [
          "一个协程长时间计算",
          "事件循环会自动切走",
          "没有 await 就没机会调度"
        ],
        [
          "CPU 打满",
          "继续加 Task",
          "先看计算瓶颈"
        ],
        [
          "同步 sleep",
          "外层 await 能救",
          "time.sleep 会堵住循环"
        ]
      ],
      "evidence": "协程需要在 await 处主动让出控制权；没有让出，就没有调度机会。",
      "detail": [
        "async 不等于并行",
        "await 才是让出点",
        "CPU 密集另选模型"
      ],
      "supports": [
        {
          "title": "不是线程",
          "body": "协程不是系统线程，不会自动抢占执行",
          "keywords": [
            "协程",
            "线程"
          ]
        },
        {
          "title": "让出点",
          "body": "await 是事件循环调度其它任务的机会",
          "keywords": [
            "await",
            "调度"
          ]
        },
        {
          "title": "CPU",
          "body": "长时间纯计算会让事件循环没有机会切换",
          "keywords": [
            "CPU",
            "计算"
          ]
        },
        {
          "title": "阻塞",
          "body": "time.sleep 和同步 I/O 会堵住事件循环",
          "keywords": [
            "time.sleep",
            "I/O"
          ]
        }
      ],
      "narration": [
        "协程不是线程。",
        "它不会自动并行执行 CPU 计算，也不会在任意位置被事件循环抢占。",
        "协程要在 await 处主动让出控制权。如果一个协程里执行了很久的同步计算，事件循环就没有机会调度其它任务。",
        "所以 async def 只是声明协程函数，不代表里面所有操作都变成非阻塞。"
      ]
    },
    {
      "id": "good-fit",
      "chapter": "适合场景",
      "title": "asyncio 适合大量非阻塞 I/O",
      "visual": "table",
      "headers": [
        "任务",
        "为什么适合",
        "注意边界"
      ],
      "rows": [
        [
          "ASR/TTS API",
          "大量请求在等服务端",
          "限流、超时、重试"
        ],
        [
          "异步数据库",
          "连接多，等待多",
          "使用异步客户端"
        ],
        [
          "WebSocket",
          "长期连接和事件流",
          "处理取消和断线"
        ],
        [
          "流式响应",
          "边收边处理",
          "背压和缓冲区"
        ]
      ],
      "evidence": "asyncio 的优势出现在等待很多、连接很多、但单个等待不需要占线程的场景。",
      "detail": [
        "非阻塞客户端",
        "连接数多",
        "超时取消要设计"
      ],
      "supports": [
        {
          "title": "ASR API",
          "body": "成百上千个请求同时等待服务端返回",
          "keywords": [
            "ASR",
            "API"
          ]
        },
        {
          "title": "数据库",
          "body": "异步驱动能让等待查询时继续推进其它任务",
          "keywords": [
            "数据库",
            "异步"
          ]
        },
        {
          "title": "WebSocket",
          "body": "很多长连接可以由较少线程管理",
          "keywords": [
            "WebSocket",
            "连接"
          ]
        },
        {
          "title": "边界",
          "body": "限流、超时、取消和背压必须配套",
          "keywords": [
            "限流",
            "取消"
          ]
        }
      ],
      "narration": [
        "asyncio 适合大量非阻塞 I/O。",
        "比如调用 ASR 或 TTS API，访问异步数据库，处理 WebSocket，或者消费流式响应。",
        "这些场景共同点是：连接多、等待多，但每个等待不需要占住一个线程。",
        "它们也有工程边界：限流、超时、取消、重试和背压都要设计。"
      ]
    },
    {
      "id": "bad-fit",
      "chapter": "不适合场景",
      "title": "写了 async，不代表系统真的异步",
      "visual": "table",
      "headers": [
        "阻塞来源",
        "表现",
        "处理方向"
      ],
      "rows": [
        [
          "requests",
          "所有 Task 一起卡住",
          "换异步 HTTP 或 to_thread"
        ],
        [
          "大文件同步读写",
          "事件循环延迟升高",
          "线程池隔离"
        ],
        [
          "CPU 计算",
          "loop 没机会调度",
          "进程池或原生库"
        ],
        [
          "time.sleep",
          "直接堵住循环",
          "改成 asyncio.sleep"
        ]
      ],
      "evidence": "事件循环最怕伪异步：外层 await 很多，内部真正耗时处没有让出。",
      "detail": [
        "找同步阻塞点",
        "确认是否让出控制权",
        "测 loop 延迟",
        "阻塞调用隔离"
      ],
      "supports": [
        {
          "title": "requests",
          "body": "同步 HTTP 客户端不会把等待交给事件循环",
          "keywords": [
            "requests",
            "HTTP"
          ]
        },
        {
          "title": "文件 I/O",
          "body": "大文件同步读写会让事件循环停住",
          "keywords": [
            "文件",
            "I/O"
          ]
        },
        {
          "title": "CPU",
          "body": "计算瓶颈不是 asyncio 的强项",
          "keywords": [
            "CPU",
            "进程池"
          ]
        },
        {
          "title": "sleep",
          "body": "协程里要用 asyncio.sleep，而不是 time.sleep",
          "keywords": [
            "asyncio.sleep",
            "time.sleep"
          ]
        }
      ],
      "narration": [
        "写了 async，不代表系统真的异步。",
        "如果协程内部调用同步 requests、大文件同步读写、长时间 CPU 计算或 time.sleep，事件循环没有机会切到其它任务。",
        "外层 await 再多也没用，因为真正耗时的地方没有让出控制权。",
        "下一集会专门讲同步库和异步系统的边界，这里先把危险点标出来。"
      ]
    },
    {
      "id": "diagnose",
      "chapter": "诊断链路",
      "title": "事件循环卡住时，看 loop 延迟和慢回调",
      "visual": "metrics",
      "nodes": [
        "loop lag",
        "slow callback",
        "Task pending",
        "timeout",
        "CPU%",
        "qsize"
      ],
      "evidence": "asyncio 排查不能只看任务数，要看事件循环有没有被阻塞。",
      "detail": [
        "开启 debug",
        "记录慢回调",
        "对比 CPU、timeout 和限流"
      ],
      "supports": [
        {
          "title": "loop lag",
          "body": "调度延迟升高，说明事件循环被占住或压力过大",
          "keywords": [
            "loop lag",
            "延迟"
          ]
        },
        {
          "title": "slow callback",
          "body": "慢回调日志能暴露阻塞函数",
          "keywords": [
            "slow callback",
            "debug"
          ]
        },
        {
          "title": "pending",
          "body": "Task pending 越积越多，可能是下游变慢",
          "keywords": [
            "pending",
            "Task"
          ]
        },
        {
          "title": "timeout",
          "body": "timeout 上升要和 CPU、qsize、外部服务一起看",
          "keywords": [
            "timeout",
            "CPU",
            "qsize"
          ]
        }
      ],
      "narration": [
        "事件循环卡住时，不能只看创建了多少 Task。",
        "更重要的是看 loop lag、slow callback、pending Task、timeout、CPU 和队列水位。",
        "如果 loop lag 升高，说明事件循环可能被同步函数占住，或者任务压力已经超过处理能力。",
        "如果 timeout 和 qsize 一起上涨，就要继续往下游服务、限流和背压方向查。"
      ]
    },
    {
      "id": "mental-model",
      "chapter": "心智模型",
      "title": "读 asyncio 代码，就盯住四个对象",
      "visual": "close",
      "nodes": [
        "coroutine",
        "Task",
        "event loop",
        "await"
      ],
      "evidence": "coroutine 是过程，Task 是被管理的任务，event loop 是调度中心，await 是让出点。",
      "detail": [
        "过程",
        "任务",
        "调度中心",
        "让出控制权"
      ],
      "supports": [
        {
          "title": "coroutine",
          "body": "函数执行过程可以暂停和恢复",
          "keywords": [
            "coroutine"
          ]
        },
        {
          "title": "Task",
          "body": "事件循环追踪它的状态、结果和异常",
          "keywords": [
            "Task"
          ]
        },
        {
          "title": "event loop",
          "body": "在就绪任务之间调度执行",
          "keywords": [
            "event loop"
          ]
        },
        {
          "title": "await",
          "body": "把等待变成调度机会",
          "keywords": [
            "await"
          ]
        }
      ],
      "narration": [
        "读 asyncio 代码时，可以盯住四个对象。",
        "coroutine 是可暂停的函数执行过程；Task 是被事件循环管理的协程任务。",
        "event loop 是调度中心，负责推进就绪任务；await 是协程交出控制权的位置。",
        "这四个对象分清楚，asyncio 的行为就会清楚很多。"
      ]
    },
    {
      "id": "close",
      "chapter": "总结",
      "title": "asyncio 把大量等待组织在一个事件循环里",
      "visual": "close",
      "nodes": [
        "等待让出",
        "循环调度",
        "任务恢复",
        "阻塞隔离"
      ],
      "evidence": "本集总结：asyncio 的优势来自等待期间让出控制权，而不是自动增加 CPU 并行能力。",
      "detail": [
        "适合非阻塞 I/O",
        "不适合直接跑 CPU 密集",
        "要警惕伪异步",
        "Task 生命周期要管理"
      ],
      "supports": [
        {
          "title": "等待让出",
          "body": "await 让事件循环有机会推进其它任务",
          "keywords": [
            "await",
            "事件循环"
          ]
        },
        {
          "title": "非阻塞 I/O",
          "body": "大量 API、数据库、WebSocket 等待适合 asyncio",
          "keywords": [
            "I/O",
            "API"
          ]
        },
        {
          "title": "边界",
          "body": "同步阻塞和 CPU 计算要隔离",
          "keywords": [
            "阻塞",
            "CPU"
          ]
        },
        {
          "title": "下集承接",
          "body": "下一集进入异步任务编排：成功、失败、超时和取消",
          "keywords": [
            "任务编排",
            "取消"
          ]
        }
      ],
      "narration": [
        "这一集把 asyncio 的事件循环模型拆开了。",
        "它的优势来自等待期间让出控制权：一个任务在等 I/O，事件循环就推进其它就绪任务。",
        "它适合大量非阻塞 I/O，不适合直接塞 CPU 密集计算，也怕同步阻塞函数混进来。",
        "下一集继续看异步任务编排：多个 Task 同时成功、失败、超时和取消时，系统应该怎么收束。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 245.144,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 31.138,
      "duration": 31.138,
      "audioDuration": 30.888
    },
    {
      "id": "loop-model",
      "sceneIndex": 1,
      "start": 31.138,
      "end": 54.644,
      "duration": 23.506,
      "audioDuration": 23.256
    },
    {
      "id": "minimal-code",
      "sceneIndex": 2,
      "start": 54.644,
      "end": 80.742,
      "duration": 26.098,
      "audioDuration": 25.848
    },
    {
      "id": "not-thread",
      "sceneIndex": 3,
      "start": 80.742,
      "end": 109.072,
      "duration": 28.33,
      "audioDuration": 28.08
    },
    {
      "id": "good-fit",
      "sceneIndex": 4,
      "start": 109.072,
      "end": 135.434,
      "duration": 26.362,
      "audioDuration": 26.112
    },
    {
      "id": "bad-fit",
      "sceneIndex": 5,
      "start": 135.434,
      "end": 162.684,
      "duration": 27.25,
      "audioDuration": 27
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 162.684,
      "end": 191.374,
      "duration": 28.69,
      "audioDuration": 28.44
    },
    {
      "id": "mental-model",
      "sceneIndex": 7,
      "start": 191.374,
      "end": 215.264,
      "duration": 23.89,
      "audioDuration": 23.64
    },
    {
      "id": "close",
      "sceneIndex": 8,
      "start": 215.264,
      "end": 245.144,
      "duration": 29.88,
      "audioDuration": 29.88
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 4.141,
      "text": "asyncio 不是让机器凭空多出 CPU，"
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 4.141,
      "end": 5.815,
      "text": "而是更会安排等待。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 5.815,
      "end": 8.712,
      "text": "一个协程发出 ASR 请求后，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 8.712,
      "end": 11.223,
      "text": "不需要占住线程原地等结果；"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 11.223,
      "end": 15.665,
      "text": "它可以在 await 处把控制权交回事件循环。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 15.665,
      "end": 20.23,
      "text": "事件循环趁这段等待去推进别的任务。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 20.23,
      "end": 21.612,
      "text": "响应回来后，"
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 21.612,
      "end": 24.605,
      "text": "再把协程恢复到刚才的位置。"
    },
    {
      "id": "intro_4_0",
      "sceneIndex": 0,
      "start": 24.605,
      "end": 25.847,
      "text": "理解这一点，"
    },
    {
      "id": "intro_4_1",
      "sceneIndex": 0,
      "start": 25.847,
      "end": 28.952,
      "text": "asyncio 就不再像魔法，"
    },
    {
      "id": "intro_4_2",
      "sceneIndex": 0,
      "start": 28.952,
      "end": 30.815,
      "text": "而是一种调度模型。"
    },
    {
      "id": "loop-model_0_0",
      "sceneIndex": 1,
      "start": 31.188,
      "end": 35.051,
      "text": "事件循环可以理解成一个调度中心。"
    },
    {
      "id": "loop-model_1_0",
      "sceneIndex": 1,
      "start": 35.051,
      "end": 37.095,
      "text": "它管理的不是线程数量，"
    },
    {
      "id": "loop-model_1_1",
      "sceneIndex": 1,
      "start": 37.095,
      "end": 39.697,
      "text": "而是一批未完成的 Task。"
    },
    {
      "id": "loop-model_2_0",
      "sceneIndex": 1,
      "start": 39.697,
      "end": 42.121,
      "text": "协程运行到 await，"
    },
    {
      "id": "loop-model_2_1",
      "sceneIndex": 1,
      "start": 42.121,
      "end": 44.95,
      "text": "如果等待的是非阻塞 I/O，"
    },
    {
      "id": "loop-model_2_2",
      "sceneIndex": 1,
      "start": 44.95,
      "end": 47.374,
      "text": "就把控制权交回事件循环。"
    },
    {
      "id": "loop-model_3_0",
      "sceneIndex": 1,
      "start": 47.374,
      "end": 49.021,
      "text": "当 I/O 完成，"
    },
    {
      "id": "loop-model_3_1",
      "sceneIndex": 1,
      "start": 49.021,
      "end": 51.95,
      "text": "这个 Task 再回到就绪队列，"
    },
    {
      "id": "loop-model_3_2",
      "sceneIndex": 1,
      "start": 51.95,
      "end": 54.33,
      "text": "继续从刚才的位置往下执行。"
    },
    {
      "id": "minimal-code_0_0",
      "sceneIndex": 2,
      "start": 54.694,
      "end": 55.865,
      "text": "看代码时，"
    },
    {
      "id": "minimal-code_0_1",
      "sceneIndex": 2,
      "start": 55.865,
      "end": 57.972,
      "text": "可以先抓住四个点。"
    },
    {
      "id": "minimal-code_1_0",
      "sceneIndex": 2,
      "start": 57.972,
      "end": 60.588,
      "text": "async def 定义的是协程函数，"
    },
    {
      "id": "minimal-code_1_1",
      "sceneIndex": 2,
      "start": 60.588,
      "end": 62.928,
      "text": "调用它会得到 coroutine；"
    },
    {
      "id": "minimal-code_1_2",
      "sceneIndex": 2,
      "start": 62.928,
      "end": 66.094,
      "text": "create_task 把 coroutine"
    },
    {
      "id": "minimal-code_1_3",
      "sceneIndex": 2,
      "start": 66.094,
      "end": 67.195,
      "text": "包成 Task，"
    },
    {
      "id": "minimal-code_1_4",
      "sceneIndex": 2,
      "start": 67.195,
      "end": 68.434,
      "text": "交给事件循环调度。"
    },
    {
      "id": "minimal-code_2_0",
      "sceneIndex": 2,
      "start": 68.434,
      "end": 71.385,
      "text": "协程内部遇到 await upload 或"
    },
    {
      "id": "minimal-code_2_1",
      "sceneIndex": 2,
      "start": 71.385,
      "end": 73.914,
      "text": "await poll_result，"
    },
    {
      "id": "minimal-code_2_2",
      "sceneIndex": 2,
      "start": 73.914,
      "end": 75.038,
      "text": "就把等待交出去。"
    },
    {
      "id": "minimal-code_3_0",
      "sceneIndex": 2,
      "start": 75.038,
      "end": 78.881,
      "text": "最后用 gather 等待一组任务完成，"
    },
    {
      "id": "minimal-code_3_1",
      "sceneIndex": 2,
      "start": 78.881,
      "end": 80.418,
      "text": "拿到结果或异常。"
    },
    {
      "id": "not-thread_0_0",
      "sceneIndex": 3,
      "start": 80.792,
      "end": 82.78,
      "text": "协程不是线程。"
    },
    {
      "id": "not-thread_1_0",
      "sceneIndex": 3,
      "start": 82.78,
      "end": 86.349,
      "text": "它不会自动并行执行 CPU 计算，"
    },
    {
      "id": "not-thread_1_1",
      "sceneIndex": 3,
      "start": 86.349,
      "end": 89.709,
      "text": "也不会在任意位置被事件循环抢占。"
    },
    {
      "id": "not-thread_2_0",
      "sceneIndex": 3,
      "start": 89.709,
      "end": 93.771,
      "text": "协程要在 await 处主动让出控制权。"
    },
    {
      "id": "not-thread_3_0",
      "sceneIndex": 3,
      "start": 93.771,
      "end": 97.807,
      "text": "如果一个协程里执行了很久的同步计算，"
    },
    {
      "id": "not-thread_3_1",
      "sceneIndex": 3,
      "start": 97.807,
      "end": 101.394,
      "text": "事件循环就没有机会调度其它任务。"
    },
    {
      "id": "not-thread_4_0",
      "sceneIndex": 3,
      "start": 101.394,
      "end": 105.649,
      "text": "所以 async def 只是声明协程函数，"
    },
    {
      "id": "not-thread_4_1",
      "sceneIndex": 3,
      "start": 105.649,
      "end": 108.744,
      "text": "不代表里面所有操作都变成非阻塞。"
    },
    {
      "id": "good-fit_0_0",
      "sceneIndex": 4,
      "start": 109.122,
      "end": 112.264,
      "text": "asyncio 适合大量非阻塞 I/O。"
    },
    {
      "id": "good-fit_1_0",
      "sceneIndex": 4,
      "start": 112.264,
      "end": 115.483,
      "text": "比如调用 ASR 或 TTS API，"
    },
    {
      "id": "good-fit_1_1",
      "sceneIndex": 4,
      "start": 115.483,
      "end": 116.839,
      "text": "访问异步数据库，"
    },
    {
      "id": "good-fit_1_2",
      "sceneIndex": 4,
      "start": 116.839,
      "end": 119.041,
      "text": "处理 WebSocket，"
    },
    {
      "id": "good-fit_1_3",
      "sceneIndex": 4,
      "start": 119.041,
      "end": 120.566,
      "text": "或者消费流式响应。"
    },
    {
      "id": "good-fit_2_0",
      "sceneIndex": 4,
      "start": 120.566,
      "end": 122.668,
      "text": "这些场景共同点是："
    },
    {
      "id": "good-fit_2_1",
      "sceneIndex": 4,
      "start": 122.668,
      "end": 124.536,
      "text": "连接多、等待多，"
    },
    {
      "id": "good-fit_2_2",
      "sceneIndex": 4,
      "start": 124.536,
      "end": 128.039,
      "text": "但每个等待不需要占住一个线程。"
    },
    {
      "id": "good-fit_3_0",
      "sceneIndex": 4,
      "start": 128.039,
      "end": 130.31,
      "text": "它们也有工程边界："
    },
    {
      "id": "good-fit_3_1",
      "sceneIndex": 4,
      "start": 130.31,
      "end": 135.104,
      "text": "限流、超时、取消、重试和背压都要设计。"
    },
    {
      "id": "bad-fit_0_0",
      "sceneIndex": 5,
      "start": 135.484,
      "end": 137.127,
      "text": "写了 async，"
    },
    {
      "id": "bad-fit_0_1",
      "sceneIndex": 5,
      "start": 137.127,
      "end": 138.953,
      "text": "不代表系统真的异步。"
    },
    {
      "id": "bad-fit_1_0",
      "sceneIndex": 5,
      "start": 138.953,
      "end": 142.766,
      "text": "如果协程内部调用同步 requests、大文件同"
    },
    {
      "id": "bad-fit_1_1",
      "sceneIndex": 5,
      "start": 142.766,
      "end": 145.149,
      "text": "步读写、长时间 CPU 计算或"
    },
    {
      "id": "bad-fit_1_2",
      "sceneIndex": 5,
      "start": 145.149,
      "end": 146.896,
      "text": "time.sleep，"
    },
    {
      "id": "bad-fit_1_3",
      "sceneIndex": 5,
      "start": 146.896,
      "end": 149.279,
      "text": "事件循环没有机会切到其它任务。"
    },
    {
      "id": "bad-fit_2_0",
      "sceneIndex": 5,
      "start": 149.279,
      "end": 152.113,
      "text": "外层 await 再多也没用，"
    },
    {
      "id": "bad-fit_2_1",
      "sceneIndex": 5,
      "start": 152.113,
      "end": 155.325,
      "text": "因为真正耗时的地方没有让出控制权。"
    },
    {
      "id": "bad-fit_3_0",
      "sceneIndex": 5,
      "start": 155.325,
      "end": 159.791,
      "text": "下一集会专门讲同步库和异步系统的边界，"
    },
    {
      "id": "bad-fit_3_1",
      "sceneIndex": 5,
      "start": 159.791,
      "end": 162.376,
      "text": "这里先把危险点标出来。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 162.734,
      "end": 164.371,
      "text": "事件循环卡住时，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 164.371,
      "end": 167.439,
      "text": "不能只看创建了多少 Task。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 167.439,
      "end": 169.966,
      "text": "更重要的是看 loop lag、slow"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 169.966,
      "end": 172.746,
      "text": "callback、pending Task、"
    },
    {
      "id": "diagnose_1_2",
      "sceneIndex": 6,
      "start": 172.746,
      "end": 175.02,
      "text": "timeout、CPU 和队列水位。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 175.02,
      "end": 177.864,
      "text": "如果 loop lag 升高，"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 6,
      "start": 177.864,
      "end": 180.899,
      "text": "说明事件循环可能被同步函数占住，"
    },
    {
      "id": "diagnose_2_2",
      "sceneIndex": 6,
      "start": 180.899,
      "end": 183.743,
      "text": "或者任务压力已经超过处理能力。"
    },
    {
      "id": "diagnose_3_0",
      "sceneIndex": 6,
      "start": 183.743,
      "end": 187.831,
      "text": "如果 timeout 和 qsize 一起上涨，"
    },
    {
      "id": "diagnose_3_1",
      "sceneIndex": 6,
      "start": 187.831,
      "end": 191.067,
      "text": "就要继续往下游服务、限流和背压方向查。"
    },
    {
      "id": "mental-model_0_0",
      "sceneIndex": 7,
      "start": 191.424,
      "end": 193.758,
      "text": "读 asyncio 代码时，"
    },
    {
      "id": "mental-model_0_1",
      "sceneIndex": 7,
      "start": 193.758,
      "end": 195.259,
      "text": "可以盯住四个对象。"
    },
    {
      "id": "mental-model_1_0",
      "sceneIndex": 7,
      "start": 195.259,
      "end": 199.094,
      "text": "coroutine 是可暂停的函数执行过程；"
    },
    {
      "id": "mental-model_1_1",
      "sceneIndex": 7,
      "start": 199.094,
      "end": 202.406,
      "text": "Task 是被事件循环管理的协程任务。"
    },
    {
      "id": "mental-model_2_0",
      "sceneIndex": 7,
      "start": 202.406,
      "end": 205.178,
      "text": "event loop 是调度中心，"
    },
    {
      "id": "mental-model_2_1",
      "sceneIndex": 7,
      "start": 205.178,
      "end": 206.645,
      "text": "负责推进就绪任务；"
    },
    {
      "id": "mental-model_2_2",
      "sceneIndex": 7,
      "start": 206.645,
      "end": 209.58,
      "text": "await 是协程交出控制权的位置。"
    },
    {
      "id": "mental-model_3_0",
      "sceneIndex": 7,
      "start": 209.58,
      "end": 211.364,
      "text": "这四个对象分清楚，"
    },
    {
      "id": "mental-model_3_1",
      "sceneIndex": 7,
      "start": 211.364,
      "end": 214.933,
      "text": "asyncio 的行为就会清楚很多。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 8,
      "start": 215.314,
      "end": 219.448,
      "text": "这一集把 asyncio 的事件循环模型拆开了。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 8,
      "start": 219.448,
      "end": 222.895,
      "text": "它的优势来自等待期间让出控制权："
    },
    {
      "id": "close_1_1",
      "sceneIndex": 8,
      "start": 222.895,
      "end": 225.264,
      "text": "一个任务在等 I/O，"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 8,
      "start": 225.264,
      "end": 228.28,
      "text": "事件循环就推进其它就绪任务。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 8,
      "start": 228.28,
      "end": 230.688,
      "text": "它适合大量非阻塞 I/O，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 8,
      "start": 230.688,
      "end": 233.652,
      "text": "不适合直接塞 CPU 密集计算，"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 8,
      "start": 233.652,
      "end": 235.875,
      "text": "也怕同步阻塞函数混进来。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 8,
      "start": 235.875,
      "end": 238.536,
      "text": "下一集继续看异步任务编排："
    },
    {
      "id": "close_3_1",
      "sceneIndex": 8,
      "start": 238.536,
      "end": 243.245,
      "text": "多个 Task 同时成功、失败、超时和取消时，"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 8,
      "start": 243.245,
      "end": 245.087,
      "text": "系统应该怎么收束。"
    }
  ]
};

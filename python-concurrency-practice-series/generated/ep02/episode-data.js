window.PY_EPISODE = {
  "id": "ep02",
  "no": "EP02",
  "title": "并发、并行、异步、流水线",
  "subtitle": "四个词不要混着用",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "四个词混在一起，工具选择一定会乱",
      "visual": "close",
      "nodes": [
        "并发",
        "并行",
        "异步",
        "流水线"
      ],
      "evidence": "并发、并行、异步、流水线改变的是不同层面的事情。",
      "detail": [
        "讲什么：四个概念",
        "为什么需要：避免选型混乱",
        "从语音链路进入"
      ],
      "supports": [
        {
          "title": "并发",
          "body": "同时管理多个未完成任务",
          "keywords": [
            "并发"
          ]
        },
        {
          "title": "并行",
          "body": "同一时刻真的执行多个任务，可能占用多个 CPU 核",
          "keywords": [
            "并行",
            "CPU"
          ]
        },
        {
          "title": "异步",
          "body": "await 网络时，让等待任务交出控制权",
          "keywords": [
            "异步",
            "await"
          ]
        },
        {
          "title": "工具边界",
          "body": "线程池、进程池和队列要按问题层面选择",
          "keywords": [
            "线程池",
            "进程池",
            "队列"
          ]
        }
      ],
      "narration": [
        "这一期拆开四个经常混用的词：并发、并行、异步和流水线。",
        "它们看起来都在描述同时做很多事，但回答的问题并不一样。",
        "四个音频任务同时挂在任务列表里，不代表它们真的同时占用四个 CPU 核；一个上传任务 await 了网络，也不代表整条处理链已经异步化。",
        "如果这几个词混在一起，后面讨论线程池、协程、进程池和队列时，工具选择一定会乱。"
      ]
    },
    {
      "id": "concurrency",
      "chapter": "并发",
      "title": "并发是任务组织，不保证同时执行",
      "visual": "queues",
      "nodes": [
        "ThreadPool",
        "asyncio Task",
        "Queue",
        "pending jobs"
      ],
      "evidence": "并发关注的是系统能不能同时管理多个未完成任务。",
      "detail": [
        "多个任务可推进",
        "不等于多核执行",
        "先看组织方式"
      ],
      "supports": [
        {
          "title": "线程池",
          "body": "十个请求可以同时处在等待或处理状态",
          "keywords": [
            "线程池"
          ]
        },
        {
          "title": "事件循环",
          "body": "一千个 Task 也可以是并发管理",
          "keywords": [
            "事件循环",
            "Task"
          ]
        },
        {
          "title": "任务队列",
          "body": "很多待处理文件排队等待推进",
          "keywords": [
            "队列",
            "文件"
          ]
        },
        {
          "title": "核心判断",
          "body": "并发首先是组织方式，不承诺 CPU 同时运行",
          "keywords": [
            "组织方式",
            "CPU"
          ]
        }
      ],
      "narration": [
        "先看并发。",
        "并发关注的是：系统能不能同时管理多个未完成的任务。",
        "一个线程池里有十个请求，一个事件循环里有一千个 Task，一个队列里堆着很多待处理文件，它们都可以叫并发。",
        "但并发不保证同一瞬间有多个任务真的在 CPU 上执行。它首先是一种组织方式：让多个任务处在可推进状态。"
      ]
    },
    {
      "id": "parallelism",
      "chapter": "并行",
      "title": "并行是同一时刻真的在执行",
      "visual": "pool",
      "nodes": [
        "core 1",
        "core 2",
        "process A",
        "process B",
        "GPU 批处理"
      ],
      "evidence": "并行关注的是同一时刻是否真的有多个执行单元在运行。",
      "detail": [
        "多核 CPU",
        "多个进程",
        "GPU batch"
      ],
      "supports": [
        {
          "title": "多核 CPU",
          "body": "多个进程可以同时占用不同核心",
          "keywords": [
            "多核",
            "CPU"
          ]
        },
        {
          "title": "GPU 批处理",
          "body": "一次批处理同时处理多条输入",
          "keywords": [
            "GPU",
            "批处理"
          ]
        },
        {
          "title": "CPython",
          "body": "纯 Python CPU 密集代码受 GIL 影响",
          "keywords": [
            "CPython",
            "GIL"
          ]
        },
        {
          "title": "工具方向",
          "body": "CPU 密集任务常看进程池或原生库",
          "keywords": [
            "进程池",
            "原生库"
          ]
        }
      ],
      "narration": [
        "并行问的是另一件事：同一时刻是否真的有多个执行单元在运行。",
        "多核 CPU 上多个进程同时计算，是并行。GPU 上一次批处理同时处理多条输入，也是一种并行。",
        "默认 CPython 中，纯 Python CPU 密集代码放进多个线程，不一定得到真正的多核并行。",
        "这就是为什么 CPU 密集任务经常要考虑进程池、外部命令，或者会释放 GIL 的原生库。"
      ]
    },
    {
      "id": "async",
      "chapter": "异步",
      "title": "异步是在等待期间让出控制权",
      "visual": "code",
      "code": [
        "async def call_asr(audio):",
        "    request_id = await upload(audio)",
        "    result = await poll_result(request_id)",
        "    return result",
        "",
        "# await 时，事件循环可以推进别的 Task"
      ],
      "evidence": "异步适合大量等待中的 I/O；同步阻塞函数仍然会堵住事件循环。",
      "detail": [
        "await 让出控制权",
        "事件循环调度",
        "阻塞函数会卡住"
      ],
      "supports": [
        {
          "title": "await",
          "body": "网络等待期间，把控制权交回事件循环",
          "keywords": [
            "await",
            "控制权"
          ]
        },
        {
          "title": "事件循环",
          "body": "响应回来后，再恢复当前协程",
          "keywords": [
            "事件循环",
            "协程"
          ]
        },
        {
          "title": "I/O 等待",
          "body": "大量 ASR 网络请求、文件等待更适合异步",
          "keywords": [
            "I/O",
            "网络",
            "ASR"
          ]
        },
        {
          "title": "边界",
          "body": "同步阻塞函数会让事件循环停住",
          "keywords": [
            "阻塞",
            "堵住"
          ]
        }
      ],
      "narration": [
        "异步关注的是：任务等待的时候，能不能把控制权交出去。",
        "一个协程发起网络请求，遇到 await，事件循环可以先去推进别的协程。等响应回来，再恢复这个协程。",
        "异步特别适合大量等待中的 I/O 任务，比如成百上千个 ASR 请求在等服务端返回。",
        "但如果中间放了同步阻塞函数，事件循环还是会被堵住。所以异步不是魔法，它只是在等待期间更有效地安排任务。"
      ]
    },
    {
      "id": "pipeline",
      "chapter": "流水线",
      "title": "流水线是拆阶段，让每段独立推进",
      "visual": "pipeline",
      "nodes": [
        "扫描文件",
        "转码",
        "切片",
        "ASR",
        "后处理",
        "落盘"
      ],
      "evidence": "流水线关注的是复杂任务能不能拆成多个阶段，让不同阶段独立推进。",
      "detail": [
        "阶段边界",
        "队列连接",
        "每段有并发上限"
      ],
      "supports": [
        {
          "title": "扫描",
          "body": "目录和文件读取更像磁盘 I/O",
          "keywords": [
            "扫描"
          ]
        },
        {
          "title": "转码",
          "body": "受 CPU、外部命令和进程数影响",
          "keywords": [
            "转码",
            "CPU"
          ]
        },
        {
          "title": "ASR",
          "body": "受网络、API 配额和费用影响",
          "keywords": [
            "ASR",
            "配额"
          ]
        },
        {
          "title": "落盘",
          "body": "要处理幂等、checkpoint 和结果状态",
          "keywords": [
            "落盘",
            "checkpoint"
          ]
        }
      ],
      "narration": [
        "流水线关注的是：一个复杂任务能不能拆成多个阶段，让不同阶段独立推进。",
        "批量语音处理就是典型流水线：扫描文件、转码、切片、ASR、后处理、落盘。",
        "这些阶段的瓶颈不同，不应该全部挤在同一个并发池里。扫描可以快一点，转码受 CPU 限制，ASR 受 API 配额限制，落盘要保证幂等。",
        "流水线让每段都有自己的并发上限，中间用队列连接。"
      ]
    },
    {
      "id": "same-system",
      "chapter": "同一系统",
      "title": "四个概念可以同时出现在一条链路里",
      "visual": "table",
      "headers": [
        "现象",
        "对应概念",
        "判断方式"
      ],
      "rows": [
        [
          "多个文件处理中",
          "并发",
          "任务都在可推进状态"
        ],
        [
          "多个进程转码",
          "并行",
          "多个 CPU 核同时工作"
        ],
        [
          "ASR 请求等待",
          "异步",
          "await 后切走"
        ],
        [
          "扫描到落盘分段",
          "流水线",
          "阶段之间用队列连接"
        ]
      ],
      "evidence": "它们不是互斥选项，而是不同层面的设计语言。",
      "detail": [
        "任务组织",
        "真实执行",
        "等待调度"
      ],
      "supports": [
        {
          "title": "并发",
          "body": "多个文件处在处理状态",
          "keywords": [
            "多个文件",
            "并发"
          ]
        },
        {
          "title": "并行",
          "body": "多个进程同时转码",
          "keywords": [
            "多个进程",
            "并行"
          ]
        },
        {
          "title": "异步",
          "body": "多个 ASR 请求在等待期间让出控制权",
          "keywords": [
            "ASR",
            "异步"
          ]
        },
        {
          "title": "流水线",
          "body": "扫描、转码、识别、落盘分段推进",
          "keywords": [
            "扫描",
            "转码",
            "落盘"
          ]
        }
      ],
      "narration": [
        "把四个词放进同一条语音处理系统里，就会更清楚。",
        "多个文件处在处理状态，这是并发。多个进程同时转码，这是并行。",
        "多个 ASR 请求在网络等待期间让出控制权，这是异步。",
        "扫描、转码、识别、落盘分段推进，这是流水线。它们不是互斥选项，而是不同层面的设计语言。"
      ]
    },
    {
      "id": "wrong-mapping",
      "chapter": "常见误解",
      "title": "不要把工具名字当成概念答案",
      "visual": "table",
      "headers": [
        "误解",
        "问题",
        "修正"
      ],
      "rows": [
        [
          "并发就是并行",
          "管理任务不等于同时执行",
          "并发是组织，并行是执行"
        ],
        [
          "async 一定快",
          "阻塞函数会卡住事件循环",
          "async 适合非阻塞等待"
        ],
        [
          "进程池更高级",
          "成本更高且不适合所有任务",
          "先看 CPU 证据"
        ],
        [
          "流水线就是多线程",
          "阶段和背压才是重点",
          "队列比线程数更重要"
        ]
      ],
      "evidence": "工具不是等级关系，工具要服务于资源瓶颈和阶段边界。",
      "detail": [
        "先问问题层面",
        "再问资源瓶颈",
        "最后选工具"
      ],
      "supports": [
        {
          "title": "并发 vs 并行",
          "body": "管理任务，不等于同时执行",
          "keywords": [
            "并发",
            "并行"
          ]
        },
        {
          "title": "asyncio 边界",
          "body": "同步阻塞函数会堵住事件循环",
          "keywords": [
            "async",
            "asyncio",
            "阻塞"
          ]
        },
        {
          "title": "进程池边界",
          "body": "进程池不是线程池加强版；适合计算瓶颈，但有启动和通信成本",
          "keywords": [
            "进程池",
            "线程池",
            "CPU"
          ]
        },
        {
          "title": "流水线边界",
          "body": "重点是阶段、队列、背压和状态",
          "keywords": [
            "流水线",
            "背压"
          ]
        }
      ],
      "narration": [
        "常见误解，往往是把工具名字当成概念答案。",
        "比如说并发就是并行，或者 async 一定更快，或者进程池就是线程池的加强版。",
        "这些说法都跳过了问题层面：你是在管理很多任务，还是要让 CPU 同时执行？是在等待网络，还是在做计算？是一段任务，还是多阶段链路？",
        "先回答这些问题，再选线程池、asyncio、进程池或队列，才不会把工具用反。"
      ]
    },
    {
      "id": "selection",
      "chapter": "选型语言",
      "title": "先说清问题层面，再说工具模型",
      "visual": "table",
      "headers": [
        "问题层面",
        "证据",
        "常见工具"
      ],
      "rows": [
        [
          "等待很多 I/O",
          "CPU 低/等待高",
          "线程池或 asyncio"
        ],
        [
          "需要多核计算",
          "CPU 核心满",
          "进程池/原生库"
        ],
        [
          "外部服务配额",
          "429/超时增加",
          "限流/退避"
        ],
        [
          "多阶段堆积",
          "qsize/RSS 上涨",
          "Queue/流水线"
        ]
      ],
      "evidence": "概念拆清楚以后，工具选择就会从口号变成判断链。",
      "detail": [
        "看等待还是计算",
        "看单段还是多阶段",
        "看瓶颈是否转移"
      ],
      "supports": [
        {
          "title": "I/O 等待",
          "body": "并发高，CPU 低，多在等网络",
          "keywords": [
            "并发",
            "I/O",
            "等待",
            "asyncio"
          ]
        },
        {
          "title": "多核计算",
          "body": "CPU 核心打满时，讨论计算并行，再考虑进程池",
          "keywords": [
            "并行",
            "多核",
            "进程池"
          ]
        },
        {
          "title": "API 配额",
          "body": "429 和超时上升时，先做限流退避",
          "keywords": [
            "429",
            "限流"
          ]
        },
        {
          "title": "队列压力",
          "body": "qsize/RSS 涨，先别加 worker",
          "keywords": [
            "qsize",
            "RSS",
            "worker",
            "队列"
          ]
        }
      ],
      "narration": [
        "概念拆清楚以后，工具选择就会从口号变成判断链。",
        "如果 CPU 不高，大量时间在等网络或磁盘，那讨论的是等待型 I/O，线程池或 asyncio 才有意义。",
        "如果 CPU 核心被打满，讨论的是计算并行，进程池、外部命令或原生库才更接近问题。",
        "如果 429 和超时随着并发增加而增加，先不要继续加 worker；如果 qsize 和 RSS 持续上涨，先看阶段边界和队列压力。"
      ]
    },
    {
      "id": "checklist",
      "chapter": "检查清单",
      "title": "一句话判断：现在讨论的是哪一层？",
      "visual": "metrics",
      "nodes": [
        "任务组织",
        "同时执行",
        "等待调度",
        "阶段拆分",
        "压力边界"
      ],
      "evidence": "每次听到并发方案，先把它标到正确层面上。",
      "detail": [
        "并发：任务组织",
        "并行：执行资源",
        "异步：等待调度"
      ],
      "supports": [
        {
          "title": "任务组织",
          "body": "系统同时管理多少未完成任务",
          "keywords": [
            "任务组织"
          ]
        },
        {
          "title": "同时执行",
          "body": "有多少核心或执行单元真的在跑",
          "keywords": [
            "同时执行"
          ]
        },
        {
          "title": "等待调度",
          "body": "等待期间是否把控制权交出去",
          "keywords": [
            "等待调度"
          ]
        },
        {
          "title": "阶段拆分",
          "body": "是否要用队列表达压力边界",
          "keywords": [
            "阶段",
            "压力边界"
          ]
        }
      ],
      "narration": [
        "实战里可以用一个检查清单快速判断。",
        "现在讨论的是任务组织，还是同一时刻的真实执行？当前任务是在等待，还是在计算？",
        "是否存在多个阶段，而且每个阶段的瓶颈不同？阶段之间是否需要用队列表达压力？",
        "只要这几句话能说清，后面选线程、协程、进程或队列，就不会变成概念混战。"
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "这四个词拆开后，工具地图才站得住",
      "visual": "close",
      "nodes": [
        "并发：组织",
        "并行：执行",
        "异步：等待",
        "流水线：阶段"
      ],
      "evidence": "下一集把 Python 的主要并发工具放到同一张地图上。",
      "detail": [
        "不要混概念",
        "不要按等级选工具",
        "回到瓶颈和阶段"
      ],
      "supports": [
        {
          "title": "并发",
          "body": "多个任务处在可推进状态，常由线程池组织",
          "keywords": [
            "并发",
            "线程池"
          ]
        },
        {
          "title": "并行",
          "body": "多个执行单元同一时刻真的运行，进程池服务执行层",
          "keywords": [
            "并行",
            "进程池"
          ]
        },
        {
          "title": "异步",
          "body": "等待期间交出控制权，让事件循环推进其它任务",
          "keywords": [
            "异步"
          ]
        },
        {
          "title": "流水线",
          "body": "按阶段拆分，用队列连接并传递压力",
          "keywords": [
            "流水线",
            "队列"
          ]
        }
      ],
      "narration": [
        "最后把这一期收回来。",
        "并发解决的是任务组织，并行解决的是同时执行，异步解决的是等待期间的调度，流水线解决的是多阶段推进。",
        "线程池不是协程的低级替代，进程池也不是线程池的加强版；它们分别服务于等待、执行、调度和阶段拆分。",
        "下一期把 Python 里的主要并发工具放到同一张地图上，看每个工具负责哪类工程问题。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 335.178,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 36.034,
      "duration": 36.034,
      "audioDuration": 35.784
    },
    {
      "id": "concurrency",
      "sceneIndex": 1,
      "start": 36.034,
      "end": 65.54,
      "duration": 29.506,
      "audioDuration": 29.256
    },
    {
      "id": "parallelism",
      "sceneIndex": 2,
      "start": 65.54,
      "end": 98.526,
      "duration": 32.986,
      "audioDuration": 32.736
    },
    {
      "id": "async",
      "sceneIndex": 3,
      "start": 98.526,
      "end": 134.824,
      "duration": 36.298,
      "audioDuration": 36.048
    },
    {
      "id": "pipeline",
      "sceneIndex": 4,
      "start": 134.824,
      "end": 170.282,
      "duration": 35.458,
      "audioDuration": 35.208
    },
    {
      "id": "same-system",
      "sceneIndex": 5,
      "start": 170.282,
      "end": 200.34,
      "duration": 30.058,
      "audioDuration": 29.808
    },
    {
      "id": "wrong-mapping",
      "sceneIndex": 6,
      "start": 200.34,
      "end": 236.638,
      "duration": 36.298,
      "audioDuration": 36.048
    },
    {
      "id": "selection",
      "sceneIndex": 7,
      "start": 236.638,
      "end": 271.904,
      "duration": 35.266,
      "audioDuration": 35.016
    },
    {
      "id": "checklist",
      "sceneIndex": 8,
      "start": 271.904,
      "end": 302.754,
      "duration": 30.85,
      "audioDuration": 30.6
    },
    {
      "id": "close",
      "sceneIndex": 9,
      "start": 302.754,
      "end": 335.178,
      "duration": 32.424,
      "audioDuration": 32.424
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.56,
      "text": "这一期拆开四个经常混用的词："
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 3.56,
      "end": 6.82,
      "text": "并发、并行、异步和流水线。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 6.82,
      "end": 10.572,
      "text": "它们看起来都在描述同时做很多事，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 10.572,
      "end": 13.152,
      "text": "但回答的问题并不一样。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 13.152,
      "end": 16.234,
      "text": "四个音频任务同时挂在任务列表里，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 16.234,
      "end": 20.086,
      "text": "不代表它们真的同时占用四个 CPU 核；"
    },
    {
      "id": "intro_2_2",
      "sceneIndex": 0,
      "start": 20.086,
      "end": 23.36,
      "text": "一个上传任务 await 了网络，"
    },
    {
      "id": "intro_2_3",
      "sceneIndex": 0,
      "start": 23.36,
      "end": 26.249,
      "text": "也不代表整条处理链已经异步化。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 26.25,
      "end": 28.917,
      "text": "如果这几个词混在一起，"
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 28.917,
      "end": 33.524,
      "text": "后面讨论线程池、协程、进程池和队列时，"
    },
    {
      "id": "intro_3_2",
      "sceneIndex": 0,
      "start": 33.524,
      "end": 35.706,
      "text": "工具选择一定会乱。"
    },
    {
      "id": "concurrency_0_0",
      "sceneIndex": 1,
      "start": 36.084,
      "end": 37.827,
      "text": "先看并发。"
    },
    {
      "id": "concurrency_1_0",
      "sceneIndex": 1,
      "start": 37.827,
      "end": 39.375,
      "text": "并发关注的是："
    },
    {
      "id": "concurrency_1_1",
      "sceneIndex": 1,
      "start": 39.375,
      "end": 43.357,
      "text": "系统能不能同时管理多个未完成的任务。"
    },
    {
      "id": "concurrency_2_0",
      "sceneIndex": 1,
      "start": 43.357,
      "end": 45.698,
      "text": "一个线程池里有十个请求，"
    },
    {
      "id": "concurrency_2_1",
      "sceneIndex": 1,
      "start": 45.698,
      "end": 49.015,
      "text": "一个事件循环里有一千个 Task，"
    },
    {
      "id": "concurrency_2_2",
      "sceneIndex": 1,
      "start": 49.015,
      "end": 51.941,
      "text": "一个队列里堆着很多待处理文件，"
    },
    {
      "id": "concurrency_2_3",
      "sceneIndex": 1,
      "start": 51.941,
      "end": 53.697,
      "text": "它们都可以叫并发。"
    },
    {
      "id": "concurrency_3_0",
      "sceneIndex": 1,
      "start": 53.697,
      "end": 58.685,
      "text": "但并发不保证同一瞬间有多个任务真的在 CPU 上"
    },
    {
      "id": "concurrency_3_1",
      "sceneIndex": 1,
      "start": 58.685,
      "end": 59.308,
      "text": "执行。"
    },
    {
      "id": "concurrency_4_0",
      "sceneIndex": 1,
      "start": 59.308,
      "end": 62.023,
      "text": "它首先是一种组织方式："
    },
    {
      "id": "concurrency_4_1",
      "sceneIndex": 1,
      "start": 62.023,
      "end": 65.232,
      "text": "让多个任务处在可推进状态。"
    },
    {
      "id": "parallelism_0_0",
      "sceneIndex": 2,
      "start": 65.59,
      "end": 67.939,
      "text": "并行问的是另一件事："
    },
    {
      "id": "parallelism_0_1",
      "sceneIndex": 2,
      "start": 67.939,
      "end": 72.401,
      "text": "同一时刻是否真的有多个执行单元在运行。"
    },
    {
      "id": "parallelism_1_0",
      "sceneIndex": 2,
      "start": 72.401,
      "end": 75.712,
      "text": "多核 CPU 上多个进程同时计算，"
    },
    {
      "id": "parallelism_1_1",
      "sceneIndex": 2,
      "start": 75.712,
      "end": 76.491,
      "text": "是并行。"
    },
    {
      "id": "parallelism_2_0",
      "sceneIndex": 2,
      "start": 76.491,
      "end": 80.243,
      "text": "GPU 上一次批处理同时处理多条输入，"
    },
    {
      "id": "parallelism_2_1",
      "sceneIndex": 2,
      "start": 80.243,
      "end": 81.626,
      "text": "也是一种并行。"
    },
    {
      "id": "parallelism_3_0",
      "sceneIndex": 2,
      "start": 81.626,
      "end": 83.671,
      "text": "默认 CPython 中，"
    },
    {
      "id": "parallelism_3_1",
      "sceneIndex": 2,
      "start": 83.671,
      "end": 87.448,
      "text": "纯 Python CPU 密集代码放进多个线程，"
    },
    {
      "id": "parallelism_3_2",
      "sceneIndex": 2,
      "start": 87.448,
      "end": 89.493,
      "text": "不一定得到真正的多核并行。"
    },
    {
      "id": "parallelism_4_0",
      "sceneIndex": 2,
      "start": 89.493,
      "end": 94.236,
      "text": "这就是为什么 CPU 密集任务经常要考虑进程池、"
    },
    {
      "id": "parallelism_4_1",
      "sceneIndex": 2,
      "start": 94.236,
      "end": 95.224,
      "text": "外部命令，"
    },
    {
      "id": "parallelism_4_2",
      "sceneIndex": 2,
      "start": 95.224,
      "end": 98.189,
      "text": "或者会释放 GIL 的原生库。"
    },
    {
      "id": "async_0_0",
      "sceneIndex": 3,
      "start": 98.576,
      "end": 100.113,
      "text": "异步关注的是："
    },
    {
      "id": "async_0_1",
      "sceneIndex": 3,
      "start": 100.113,
      "end": 101.87,
      "text": "任务等待的时候，"
    },
    {
      "id": "async_0_2",
      "sceneIndex": 3,
      "start": 101.87,
      "end": 104.286,
      "text": "能不能把控制权交出去。"
    },
    {
      "id": "async_1_0",
      "sceneIndex": 3,
      "start": 104.286,
      "end": 106.379,
      "text": "一个协程发起网络请求，"
    },
    {
      "id": "async_1_1",
      "sceneIndex": 3,
      "start": 106.379,
      "end": 108.091,
      "text": "遇到 await，"
    },
    {
      "id": "async_1_2",
      "sceneIndex": 3,
      "start": 108.091,
      "end": 110.944,
      "text": "事件循环可以先去推进别的协程。"
    },
    {
      "id": "async_2_0",
      "sceneIndex": 3,
      "start": 110.944,
      "end": 112.441,
      "text": "等响应回来，"
    },
    {
      "id": "async_2_1",
      "sceneIndex": 3,
      "start": 112.441,
      "end": 114.436,
      "text": "再恢复这个协程。"
    },
    {
      "id": "async_3_0",
      "sceneIndex": 3,
      "start": 114.436,
      "end": 118.163,
      "text": "异步特别适合大量等待中的 I/O 任务，"
    },
    {
      "id": "async_3_1",
      "sceneIndex": 3,
      "start": 118.163,
      "end": 122.262,
      "text": "比如成百上千个 ASR 请求在等服务端返回。"
    },
    {
      "id": "async_4_0",
      "sceneIndex": 3,
      "start": 122.262,
      "end": 125.457,
      "text": "但如果中间放了同步阻塞函数，"
    },
    {
      "id": "async_4_1",
      "sceneIndex": 3,
      "start": 125.457,
      "end": 127.968,
      "text": "事件循环还是会被堵住。"
    },
    {
      "id": "async_5_0",
      "sceneIndex": 3,
      "start": 127.968,
      "end": 130.226,
      "text": "所以异步不是魔法，"
    },
    {
      "id": "async_5_1",
      "sceneIndex": 3,
      "start": 130.226,
      "end": 134.49,
      "text": "它只是在等待期间更有效地安排任务。"
    },
    {
      "id": "pipeline_0_0",
      "sceneIndex": 4,
      "start": 134.874,
      "end": 136.585,
      "text": "流水线关注的是："
    },
    {
      "id": "pipeline_0_1",
      "sceneIndex": 4,
      "start": 136.585,
      "end": 140.008,
      "text": "一个复杂任务能不能拆成多个阶段，"
    },
    {
      "id": "pipeline_0_2",
      "sceneIndex": 4,
      "start": 140.008,
      "end": 142.147,
      "text": "让不同阶段独立推进。"
    },
    {
      "id": "pipeline_1_0",
      "sceneIndex": 4,
      "start": 142.147,
      "end": 145.486,
      "text": "批量语音处理就是典型流水线："
    },
    {
      "id": "pipeline_1_1",
      "sceneIndex": 4,
      "start": 145.486,
      "end": 150.734,
      "text": "扫描文件、转码、切片、ASR、后处理、落盘。"
    },
    {
      "id": "pipeline_2_0",
      "sceneIndex": 4,
      "start": 150.734,
      "end": 152.864,
      "text": "这些阶段的瓶颈不同，"
    },
    {
      "id": "pipeline_2_1",
      "sceneIndex": 4,
      "start": 152.864,
      "end": 156.06,
      "text": "不应该全部挤在同一个并发池里。"
    },
    {
      "id": "pipeline_3_0",
      "sceneIndex": 4,
      "start": 156.06,
      "end": 157.613,
      "text": "扫描可以快一点，"
    },
    {
      "id": "pipeline_3_1",
      "sceneIndex": 4,
      "start": 157.613,
      "end": 159.748,
      "text": "转码受 CPU 限制，"
    },
    {
      "id": "pipeline_3_2",
      "sceneIndex": 4,
      "start": 159.748,
      "end": 162.659,
      "text": "ASR 受 API 配额限制，"
    },
    {
      "id": "pipeline_3_3",
      "sceneIndex": 4,
      "start": 162.659,
      "end": 164.212,
      "text": "落盘要保证幂等。"
    },
    {
      "id": "pipeline_4_0",
      "sceneIndex": 4,
      "start": 164.212,
      "end": 168.043,
      "text": "流水线让每段都有自己的并发上限，"
    },
    {
      "id": "pipeline_4_1",
      "sceneIndex": 4,
      "start": 168.043,
      "end": 169.959,
      "text": "中间用队列连接。"
    },
    {
      "id": "same-system_0_0",
      "sceneIndex": 5,
      "start": 170.332,
      "end": 174.252,
      "text": "把四个词放进同一条语音处理系统里，"
    },
    {
      "id": "same-system_0_1",
      "sceneIndex": 5,
      "start": 174.252,
      "end": 175.635,
      "text": "就会更清楚。"
    },
    {
      "id": "same-system_1_0",
      "sceneIndex": 5,
      "start": 175.635,
      "end": 178.362,
      "text": "多个文件处在处理状态，"
    },
    {
      "id": "same-system_1_1",
      "sceneIndex": 5,
      "start": 178.362,
      "end": 179.602,
      "text": "这是并发。"
    },
    {
      "id": "same-system_2_0",
      "sceneIndex": 5,
      "start": 179.602,
      "end": 181.864,
      "text": "多个进程同时转码，"
    },
    {
      "id": "same-system_2_1",
      "sceneIndex": 5,
      "start": 181.864,
      "end": 183.121,
      "text": "这是并行。"
    },
    {
      "id": "same-system_3_0",
      "sceneIndex": 5,
      "start": 183.121,
      "end": 188.07,
      "text": "多个 ASR 请求在网络等待期间让出控制权，"
    },
    {
      "id": "same-system_3_1",
      "sceneIndex": 5,
      "start": 188.07,
      "end": 189.195,
      "text": "这是异步。"
    },
    {
      "id": "same-system_4_0",
      "sceneIndex": 5,
      "start": 189.195,
      "end": 193.513,
      "text": "扫描、转码、识别、落盘分段推进，"
    },
    {
      "id": "same-system_4_1",
      "sceneIndex": 5,
      "start": 193.513,
      "end": 195.132,
      "text": "这是流水线。"
    },
    {
      "id": "same-system_5_0",
      "sceneIndex": 5,
      "start": 195.132,
      "end": 197.228,
      "text": "它们不是互斥选项，"
    },
    {
      "id": "same-system_5_1",
      "sceneIndex": 5,
      "start": 197.228,
      "end": 200.023,
      "text": "而是不同层面的设计语言。"
    },
    {
      "id": "wrong-mapping_0_0",
      "sceneIndex": 6,
      "start": 200.39,
      "end": 201.644,
      "text": "常见误解，"
    },
    {
      "id": "wrong-mapping_0_1",
      "sceneIndex": 6,
      "start": 201.644,
      "end": 205.407,
      "text": "往往是把工具名字当成概念答案。"
    },
    {
      "id": "wrong-mapping_1_0",
      "sceneIndex": 6,
      "start": 205.407,
      "end": 207.414,
      "text": "比如说并发就是并行，"
    },
    {
      "id": "wrong-mapping_1_1",
      "sceneIndex": 6,
      "start": 207.414,
      "end": 210.224,
      "text": "或者 async 一定更快，"
    },
    {
      "id": "wrong-mapping_1_2",
      "sceneIndex": 6,
      "start": 210.224,
      "end": 213.234,
      "text": "或者进程池就是线程池的加强版。"
    },
    {
      "id": "wrong-mapping_2_0",
      "sceneIndex": 6,
      "start": 213.234,
      "end": 215.96,
      "text": "这些说法都跳过了问题层面："
    },
    {
      "id": "wrong-mapping_2_1",
      "sceneIndex": 6,
      "start": 215.96,
      "end": 218.057,
      "text": "你是在管理很多任务，"
    },
    {
      "id": "wrong-mapping_2_2",
      "sceneIndex": 6,
      "start": 218.057,
      "end": 220.992,
      "text": "还是要让 CPU 同时执行？"
    },
    {
      "id": "wrong-mapping_3_0",
      "sceneIndex": 6,
      "start": 220.992,
      "end": 222.833,
      "text": "是在等待网络，"
    },
    {
      "id": "wrong-mapping_3_1",
      "sceneIndex": 6,
      "start": 222.833,
      "end": 224.674,
      "text": "还是在做计算？"
    },
    {
      "id": "wrong-mapping_4_0",
      "sceneIndex": 6,
      "start": 224.674,
      "end": 226.176,
      "text": "是一段任务，"
    },
    {
      "id": "wrong-mapping_4_1",
      "sceneIndex": 6,
      "start": 226.176,
      "end": 228.179,
      "text": "还是多阶段链路？"
    },
    {
      "id": "wrong-mapping_5_0",
      "sceneIndex": 6,
      "start": 228.179,
      "end": 229.892,
      "text": "先回答这些问题，"
    },
    {
      "id": "wrong-mapping_5_1",
      "sceneIndex": 6,
      "start": 229.892,
      "end": 234.39,
      "text": "再选线程池、asyncio、进程池或队列，"
    },
    {
      "id": "wrong-mapping_5_2",
      "sceneIndex": 6,
      "start": 234.39,
      "end": 236.318,
      "text": "才不会把工具用反。"
    },
    {
      "id": "selection_0_0",
      "sceneIndex": 7,
      "start": 236.688,
      "end": 238.561,
      "text": "概念拆清楚以后，"
    },
    {
      "id": "selection_0_1",
      "sceneIndex": 7,
      "start": 238.561,
      "end": 242.072,
      "text": "工具选择就会从口号变成判断链。"
    },
    {
      "id": "selection_1_0",
      "sceneIndex": 7,
      "start": 242.072,
      "end": 243.759,
      "text": "如果 CPU 不高，"
    },
    {
      "id": "selection_1_1",
      "sceneIndex": 7,
      "start": 243.759,
      "end": 245.783,
      "text": "大量时间在等网络或磁盘，"
    },
    {
      "id": "selection_1_2",
      "sceneIndex": 7,
      "start": 245.783,
      "end": 247.976,
      "text": "那讨论的是等待型 I/O，"
    },
    {
      "id": "selection_1_3",
      "sceneIndex": 7,
      "start": 247.976,
      "end": 251.013,
      "text": "线程池或 asyncio 才有意义。"
    },
    {
      "id": "selection_2_0",
      "sceneIndex": 7,
      "start": 251.013,
      "end": 253.947,
      "text": "如果 CPU 核心被打满，"
    },
    {
      "id": "selection_2_1",
      "sceneIndex": 7,
      "start": 253.947,
      "end": 255.977,
      "text": "讨论的是计算并行，"
    },
    {
      "id": "selection_2_2",
      "sceneIndex": 7,
      "start": 255.977,
      "end": 260.265,
      "text": "进程池、外部命令或原生库才更接近问题。"
    },
    {
      "id": "selection_3_0",
      "sceneIndex": 7,
      "start": 260.265,
      "end": 263.695,
      "text": "如果 429 和超时随着并发增加而增加，"
    },
    {
      "id": "selection_3_1",
      "sceneIndex": 7,
      "start": 263.695,
      "end": 266.095,
      "text": "先不要继续加 worker；"
    },
    {
      "id": "selection_3_2",
      "sceneIndex": 7,
      "start": 266.095,
      "end": 269.525,
      "text": "如果 qsize 和 RSS 持续上涨，"
    },
    {
      "id": "selection_3_3",
      "sceneIndex": 7,
      "start": 269.525,
      "end": 271.583,
      "text": "先看阶段边界和队列压力。"
    },
    {
      "id": "checklist_0_0",
      "sceneIndex": 8,
      "start": 271.954,
      "end": 276.17,
      "text": "实战里可以用一个检查清单快速判断。"
    },
    {
      "id": "checklist_1_0",
      "sceneIndex": 8,
      "start": 276.17,
      "end": 278.678,
      "text": "现在讨论的是任务组织，"
    },
    {
      "id": "checklist_1_1",
      "sceneIndex": 8,
      "start": 278.678,
      "end": 281.414,
      "text": "还是同一时刻的真实执行？"
    },
    {
      "id": "checklist_2_0",
      "sceneIndex": 8,
      "start": 281.414,
      "end": 283.664,
      "text": "当前任务是在等待，"
    },
    {
      "id": "checklist_2_1",
      "sceneIndex": 8,
      "start": 283.664,
      "end": 285.164,
      "text": "还是在计算？"
    },
    {
      "id": "checklist_3_0",
      "sceneIndex": 8,
      "start": 285.164,
      "end": 287.237,
      "text": "是否存在多个阶段，"
    },
    {
      "id": "checklist_3_1",
      "sceneIndex": 8,
      "start": 287.237,
      "end": 290.001,
      "text": "而且每个阶段的瓶颈不同？"
    },
    {
      "id": "checklist_4_0",
      "sceneIndex": 8,
      "start": 290.001,
      "end": 293.711,
      "text": "阶段之间是否需要用队列表达压力？"
    },
    {
      "id": "checklist_5_0",
      "sceneIndex": 8,
      "start": 293.711,
      "end": 296.199,
      "text": "只要这几句话能说清，"
    },
    {
      "id": "checklist_5_1",
      "sceneIndex": 8,
      "start": 296.199,
      "end": 299.932,
      "text": "后面选线程、协程、进程或队列，"
    },
    {
      "id": "checklist_5_2",
      "sceneIndex": 8,
      "start": 299.932,
      "end": 302.42,
      "text": "就不会变成概念混战。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 9,
      "start": 302.804,
      "end": 305.118,
      "text": "最后把这一期收回来。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 9,
      "start": 305.118,
      "end": 307.589,
      "text": "并发解决的是任务组织，"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 9,
      "start": 307.589,
      "end": 310.059,
      "text": "并行解决的是同时执行，"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 9,
      "start": 310.059,
      "end": 313.203,
      "text": "异步解决的是等待期间的调度，"
    },
    {
      "id": "close_1_3",
      "sceneIndex": 9,
      "start": 313.203,
      "end": 316.123,
      "text": "流水线解决的是多阶段推进。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 9,
      "start": 316.123,
      "end": 318.931,
      "text": "线程池不是协程的低级替代，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 9,
      "start": 318.931,
      "end": 321.954,
      "text": "进程池也不是线程池的加强版；"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 9,
      "start": 321.954,
      "end": 326.49,
      "text": "它们分别服务于等待、执行、调度和阶段拆分。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 9,
      "start": 326.49,
      "end": 331.298,
      "text": "下一期把 Python 里的主要并发工具放到同一"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 9,
      "start": 331.298,
      "end": 332.299,
      "text": "张地图上，"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 9,
      "start": 332.299,
      "end": 335.104,
      "text": "看每个工具负责哪类工程问题。"
    }
  ]
};

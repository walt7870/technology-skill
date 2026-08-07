window.PY_EPISODE = {
  "id": "ep05",
  "no": "EP05",
  "title": "线程安全与共享状态",
  "subtitle": "别让任务完成但结果写错",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "任务都完成，不代表结果一定可信",
      "visual": "close",
      "nodes": [
        "结果少行",
        "随机乱序",
        "重复写入",
        "偶发失败"
      ],
      "evidence": "线程安全问题最麻烦的地方，不是每次崩溃，而是不稳定地写错。",
      "detail": [
        "讲什么：共享状态",
        "为什么需要：结果可核对",
        "从 JSONL 文件少行故障进入"
      ],
      "supports": [
        {
          "title": "少行",
          "body": "输入 10000 条，输出只有 9997 行，重跑又变成别的数量",
          "keywords": [
            "少行",
            "输出"
          ]
        },
        {
          "title": "乱序",
          "body": "多个 worker 同时写入，结果顺序不再可控",
          "keywords": [
            "乱序",
            "worker"
          ]
        },
        {
          "title": "重复",
          "body": "失败重试没有状态保护，可能重复落盘",
          "keywords": [
            "重复",
            "重试"
          ]
        },
        {
          "title": "核心判断",
          "body": "先减少共享，再考虑队列汇聚和 Lock",
          "keywords": [
            "共享",
            "队列",
            "Lock"
          ]
        }
      ],
      "narration": [
        "想象一个批量转写任务：一万个音频文件都显示处理完成，但 JSONL 结果少了几行。",
        "你重跑一次，少的又不是同几行；再加几个 worker，速度没明显变快，结果反而更飘。",
        "这类问题通常不是算法错了，而是线程池里的共享状态没有设计好。",
        "线程安全的重点不是到处加锁，而是让数据流更清楚，让结果能被核对。"
      ]
    },
    {
      "id": "shared-risk",
      "chapter": "问题根源",
      "title": "共享状态危险，是因为操作会交错",
      "visual": "table",
      "headers": [
        "共享对象",
        "看似简单",
        "真实风险"
      ],
      "rows": [
        [
          "计数器",
          "count += 1",
          "读、算、写可能交错"
        ],
        [
          "list/dict",
          "append 或赋值",
          "顺序、覆盖、完整性不稳定"
        ],
        [
          "文件句柄",
          "多个线程 write",
          "丢行、乱序、半行交错"
        ],
        [
          "数据库连接",
          "复用连接",
          "事务边界和连接状态混乱"
        ]
      ],
      "evidence": "一行 Python 代码在并发下可能不是一个不可分割的动作。",
      "detail": [
        "不是每次复现",
        "结果错得很安静",
        "先做输入输出对账"
      ],
      "supports": [
        {
          "title": "计数器",
          "body": "自增包含读取、计算、写回，不要只看成一行",
          "keywords": [
            "计数器",
            "自增"
          ]
        },
        {
          "title": "容器",
          "body": "共享 list 和 dict 容易让结果顺序和覆盖关系变复杂",
          "keywords": [
            "list",
            "dict"
          ]
        },
        {
          "title": "文件",
          "body": "多个线程写同一个文件，是批处理里最常见的风险",
          "keywords": [
            "文件",
            "write"
          ]
        },
        {
          "title": "对账",
          "body": "输入数、成功数、失败数、输出行数必须能对上",
          "keywords": [
            "对账",
            "输出行数"
          ]
        }
      ],
      "narration": [
        "共享状态危险，是因为多个线程的操作会交错。",
        "一个计数器自增，看起来是一行代码，底层可能包含读取、计算和写回。",
        "多个线程写同一个列表、字典、文件句柄或数据库连接，也会让顺序、覆盖和完整性变得不可控。",
        "更麻烦的是，它不一定每次复现。所以排查时第一步要做输入输出对账。"
      ]
    },
    {
      "id": "strategy",
      "chapter": "处理优先级",
      "title": "线程安全的优先级：少共享，再汇聚，最后加锁",
      "visual": "pipeline",
      "nodes": [
        "避免共享",
        "队列汇聚",
        "单写入者",
        "必要时 Lock"
      ],
      "evidence": "锁是工具，不是默认答案；清晰数据流通常比复杂锁更可靠。",
      "detail": [
        "worker 返回结果",
        "Queue 汇聚写入",
        "Lock 保护关键区"
      ],
      "supports": [
        {
          "title": "避免共享",
          "body": "worker 不直接改全局对象，只返回自己的结果",
          "keywords": [
            "worker",
            "返回"
          ]
        },
        {
          "title": "队列汇聚",
          "body": "结果进入 Queue，由独立组件统一处理",
          "keywords": [
            "Queue",
            "队列"
          ]
        },
        {
          "title": "单写入者",
          "body": "只有一个 writer 负责写文件或状态表",
          "keywords": [
            "writer",
            "写入者"
          ]
        },
        {
          "title": "Lock",
          "body": "必须共享同一个对象时，再缩小关键区加锁",
          "keywords": [
            "Lock",
            "关键区"
          ]
        }
      ],
      "narration": [
        "处理共享状态可以按三个优先级来。",
        "第一，避免共享。让每个 worker 返回自己的结果，由主线程统一收集。",
        "第二，队列汇聚。worker 只把结果放进 Queue，单独的 writer 负责落盘。",
        "第三，必要时才加 Lock，而且要让被锁住的关键区尽量小。"
      ]
    },
    {
      "id": "single-writer",
      "chapter": "单写入者",
      "title": "单写入者让落盘逻辑集中，也让失败可恢复",
      "visual": "code",
      "code": [
        "STOP = object()",
        "",
        "def writer(q, file):",
        "    while True:",
        "        item = q.get()",
        "        try:",
        "            if item is STOP:",
        "                return",
        "            file.write(to_jsonl(item))",
        "        finally:",
        "            q.task_done()"
      ],
      "evidence": "多个 worker 不直接写同一个文件，结果先进入 Queue，再由 writer 顺序落盘。",
      "detail": [
        "Queue 连接 worker 和 writer",
        "STOP 作为停止信号",
        "task_done 保证队列收尾",
        "checkpoint 记录进度"
      ],
      "supports": [
        {
          "title": "Queue",
          "body": "多个 worker 把结果放入队列，不碰文件句柄",
          "keywords": [
            "Queue",
            "worker"
          ]
        },
        {
          "title": "writer",
          "body": "单写入者顺序写 JSONL、数据库或状态表",
          "keywords": [
            "writer",
            "JSONL"
          ]
        },
        {
          "title": "STOP",
          "body": "停止信号必须明确，避免 writer 永久等待",
          "keywords": [
            "STOP",
            "停止"
          ]
        },
        {
          "title": "task_done",
          "body": "配合 join 确认队列任务都已完成",
          "keywords": [
            "task_done",
            "join"
          ]
        }
      ],
      "narration": [
        "在批量文件和语音转写任务里，单写入者模式非常实用。",
        "不要让二十个 worker 同时写一个 JSONL 文件。让 worker 处理任务，把结果放进 Queue。",
        "writer 从队列取结果，顺序写文件、写数据库或写任务状态表。",
        "这样写入逻辑集中，失败记录也集中，后面做 checkpoint 和恢复会简单很多。"
      ]
    },
    {
      "id": "lock-boundary",
      "chapter": "锁的边界",
      "title": "Lock 能保护对象，但也会制造新的瓶颈",
      "visual": "table",
      "headers": [
        "用锁位置",
        "可能问题",
        "更稳判断"
      ],
      "rows": [
        [
          "锁住整个任务",
          "并发退化成串行",
          "只锁共享写入"
        ],
        [
          "多个锁交叉",
          "死锁风险",
          "固定加锁顺序"
        ],
        [
          "锁内做 I/O",
          "等待时间被放大",
          "锁外完成慢操作"
        ],
        [
          "全局大锁",
          "吞吐上不去",
          "重新设计数据流"
        ]
      ],
      "evidence": "锁应该保护最小关键区，不应该掩盖混乱的数据流；线程等待锁也会变成瓶颈。",
      "detail": [
        "锁粒度要小",
        "锁内不要做慢 I/O",
        "记录锁等待时间"
      ],
      "supports": [
        {
          "title": "关键区",
          "body": "只把必须互斥的读写放进锁里",
          "keywords": [
            "关键区",
            "互斥"
          ]
        },
        {
          "title": "死锁",
          "body": "多个锁时要固定顺序，避免互相等待",
          "keywords": [
            "死锁",
            "顺序"
          ]
        },
        {
          "title": "I/O",
          "body": "锁里做网络或磁盘 I/O，会把等待放大",
          "keywords": [
            "I/O",
            "等待"
          ]
        },
        {
          "title": "指标",
          "body": "锁等待时间上升时，吞吐会被锁限制",
          "keywords": [
            "锁等待",
            "吞吐"
          ]
        }
      ],
      "narration": [
        "Lock 能保护共享对象，但它也会制造新的瓶颈。",
        "如果锁住整个任务，并发就退化成串行；如果多个锁交叉使用，就可能出现死锁。",
        "锁里还要避免做慢 I/O，否则一个线程等网络，其他线程都跟着等锁。",
        "如果一个系统需要很多锁才能正确工作，往往说明数据流本身应该重新设计。"
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "线程安全问题，要先证明结果不守恒",
      "visual": "metrics",
      "nodes": [
        "输入数",
        "成功数",
        "失败数",
        "输出行数",
        "重复 ID",
        "锁等待"
      ],
      "evidence": "不要只看程序有没有跑完，要核对结果数量、唯一 ID、失败记录和写入完整性。",
      "detail": [
        "输入输出对账",
        "给每条任务加 item_id",
        "保留失败和重试状态表"
      ],
      "supports": [
        {
          "title": "守恒",
          "body": "输入数应该等于成功、失败、跳过和取消的总和",
          "keywords": [
            "输入数",
            "成功数"
          ]
        },
        {
          "title": "唯一 ID",
          "body": "每条结果带 item_id，才能查重复和缺失",
          "keywords": [
            "item_id",
            "重复"
          ]
        },
        {
          "title": "输出",
          "body": "JSONL 行数、解析成功数和状态表要一致",
          "keywords": [
            "JSONL",
            "输出"
          ]
        },
        {
          "title": "锁等待",
          "body": "锁等待升高说明共享写入正在限制吞吐",
          "keywords": [
            "锁等待",
            "吞吐"
          ]
        }
      ],
      "narration": [
        "线程安全问题排查，第一步不是猜锁，而是证明结果不守恒。",
        "输入多少条，成功多少条，失败多少条，跳过多少条，输出多少行，这些数字必须能对上。",
        "每条任务都应该有 item_id，结果里也带 item_id，这样才能查重复、缺失和重试覆盖。",
        "如果用了锁，还要观察锁等待时间，因为锁等待升高会直接限制吞吐。"
      ]
    },
    {
      "id": "audio-case",
      "chapter": "语音任务",
      "title": "语音批处理中，共享状态通常出现在落盘和状态表",
      "visual": "table",
      "headers": [
        "阶段",
        "共享风险",
        "推荐做法"
      ],
      "rows": [
        [
          "扫描文件",
          "全局列表被多线程改",
          "主线程生成任务清单"
        ],
        [
          "ASR 转写",
          "失败重试覆盖状态",
          "按 item_id 写状态"
        ],
        [
          "结果落盘",
          "多个 worker 写 JSONL",
          "单写入者顺序写"
        ],
        [
          "checkpoint",
          "状态更新不一致",
          "原子写入或事务"
        ]
      ],
      "evidence": "语音链路里，真正危险的共享状态常常不在计算，而在结果和进度记录。",
      "detail": [
        "任务清单稳定",
        "状态表可恢复",
        "结果写入可对账"
      ],
      "supports": [
        {
          "title": "任务清单",
          "body": "扫描阶段先固化输入，避免边扫边改全局列表",
          "keywords": [
            "扫描",
            "任务清单"
          ]
        },
        {
          "title": "状态表",
          "body": "pending、running、success、failed 要能恢复",
          "keywords": [
            "状态表",
            "failed"
          ]
        },
        {
          "title": "JSONL",
          "body": "统一 writer 写结果，避免多线程交错",
          "keywords": [
            "JSONL",
            "writer"
          ]
        },
        {
          "title": "checkpoint",
          "body": "进度记录要支持断点续跑",
          "keywords": [
            "checkpoint",
            "续跑"
          ]
        }
      ],
      "narration": [
        "放到语音批处理里，共享状态通常出现在落盘和状态表。",
        "扫描阶段不要让多个线程同时改全局任务列表，先把任务清单稳定下来。",
        "ASR 转写阶段要按 item_id 写状态，区分 pending、running、success 和 failed。",
        "结果落盘用单写入者，checkpoint 要能支持断点续跑。"
      ]
    },
    {
      "id": "wrong-fixes",
      "chapter": "常见误修",
      "title": "不要把所有并发错误都修成一个大锁",
      "visual": "table",
      "headers": [
        "现象",
        "误修",
        "更稳做法"
      ],
      "rows": [
        [
          "结果少行",
          "加大全局锁",
          "先做结果对账和单写入者"
        ],
        [
          "顺序混乱",
          "强行排序线程",
          "结果带序号，主线程排序"
        ],
        [
          "重复写入",
          "关闭重试",
          "状态表去重和幂等写入"
        ],
        [
          "吞吐下降",
          "继续加 worker",
          "检查锁等待和队列水位"
        ]
      ],
      "evidence": "并发修复要让数据流更清楚，而不是只让程序更慢。",
      "detail": [
        "先定位共享点",
        "再选择收集方式",
        "最后考虑锁",
        "检查 worker 是否同写文件"
      ],
      "supports": [
        {
          "title": "大锁",
          "body": "全局大锁可能让程序正确，但吞吐直接掉下去",
          "keywords": [
            "大锁",
            "吞吐"
          ]
        },
        {
          "title": "排序",
          "body": "顺序需求应该由 item_id 或序号解决，不靠线程顺序",
          "keywords": [
            "item_id",
            "排序"
          ]
        },
        {
          "title": "幂等",
          "body": "重复写入靠状态表和幂等键处理",
          "keywords": [
            "幂等",
            "状态表"
          ]
        },
        {
          "title": "队列水位",
          "body": "qsize 上涨说明某个阶段正在变成瓶颈",
          "keywords": [
            "qsize",
            "瓶颈"
          ]
        }
      ],
      "narration": [
        "不要把所有并发错误都修成一个大锁。",
        "结果少行，先做对账，再看是不是多个 worker 同时写文件。",
        "顺序混乱，不一定要控制线程顺序，可以让结果带序号，由主线程排序。",
        "重复写入，也不要直接关闭重试，而要用状态表和幂等键保护落盘。"
      ]
    },
    {
      "id": "close",
      "chapter": "总结",
      "title": "线程安全的核心，是把结果收集变成清晰数据流",
      "visual": "close",
      "nodes": [
        "少共享",
        "队列汇聚",
        "单写入者",
        "小关键区"
      ],
      "evidence": "本集总结：优先避免共享，用 Queue 汇聚结果，必要时才用 Lock 保护最小关键区。",
      "detail": [
        "先对账输入输出",
        "再定位共享点",
        "最后设计写入路径"
      ],
      "supports": [
        {
          "title": "少共享",
          "body": "worker 返回结果，不直接改全局状态",
          "keywords": [
            "worker",
            "共享"
          ]
        },
        {
          "title": "汇聚",
          "body": "Queue 和 writer 让落盘变成单一职责",
          "keywords": [
            "Queue",
            "writer"
          ]
        },
        {
          "title": "加锁",
          "body": "Lock 只保护必须互斥的最小关键区",
          "keywords": [
            "Lock",
            "关键区"
          ]
        },
        {
          "title": "下集承接",
          "body": "下一集进入 asyncio 的事件循环模型",
          "keywords": [
            "asyncio",
            "事件循环"
          ]
        }
      ],
      "narration": [
        "线程安全的核心，不是到处加锁，而是减少共享，把结果收集变成清晰的数据流。",
        "先做输入输出对账，再定位共享点；能让 worker 返回结果，就不要让它直接改全局状态。",
        "需要集中落盘时，用 Queue 和单写入者；必须共享同一个对象时，再用 Lock 保护最小关键区。",
        "线程池这条线到这里基本站稳，下一集进入 asyncio 的事件循环模型。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 257.504,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 30.802,
      "duration": 30.802,
      "audioDuration": 30.552
    },
    {
      "id": "shared-risk",
      "sceneIndex": 1,
      "start": 30.802,
      "end": 60.812,
      "duration": 30.01,
      "audioDuration": 29.76
    },
    {
      "id": "strategy",
      "sceneIndex": 2,
      "start": 60.812,
      "end": 86.31,
      "duration": 25.498,
      "audioDuration": 25.248
    },
    {
      "id": "single-writer",
      "sceneIndex": 3,
      "start": 86.31,
      "end": 114.4,
      "duration": 28.09,
      "audioDuration": 27.84
    },
    {
      "id": "lock-boundary",
      "sceneIndex": 4,
      "start": 114.4,
      "end": 142.154,
      "duration": 27.754,
      "audioDuration": 27.504
    },
    {
      "id": "diagnose",
      "sceneIndex": 5,
      "start": 142.154,
      "end": 173.892,
      "duration": 31.738,
      "audioDuration": 31.488
    },
    {
      "id": "audio-case",
      "sceneIndex": 6,
      "start": 173.892,
      "end": 200.35,
      "duration": 26.458,
      "audioDuration": 26.208
    },
    {
      "id": "wrong-fixes",
      "sceneIndex": 7,
      "start": 200.35,
      "end": 224.888,
      "duration": 24.538,
      "audioDuration": 24.288
    },
    {
      "id": "close",
      "sceneIndex": 8,
      "start": 224.888,
      "end": 257.504,
      "duration": 32.616,
      "audioDuration": 32.616
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 2.253,
      "text": "想象一个批量转写任务："
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 2.253,
      "end": 5.256,
      "text": "一万个音频文件都显示处理完成，"
    },
    {
      "id": "intro_0_2",
      "sceneIndex": 0,
      "start": 5.256,
      "end": 8.26,
      "text": "但 JSONL 结果少了几行。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 8.26,
      "end": 9.43,
      "text": "你重跑一次，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 9.43,
      "end": 11.186,
      "text": "少的又不是同几行；"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 11.186,
      "end": 13.527,
      "text": "再加几个 worker，"
    },
    {
      "id": "intro_1_3",
      "sceneIndex": 0,
      "start": 13.527,
      "end": 15.087,
      "text": "速度没明显变快，"
    },
    {
      "id": "intro_1_4",
      "sceneIndex": 0,
      "start": 15.087,
      "end": 16.453,
      "text": "结果反而更飘。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 16.453,
      "end": 19.25,
      "text": "这类问题通常不是算法错了，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 19.25,
      "end": 22.907,
      "text": "而是线程池里的共享状态没有设计好。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 22.907,
      "end": 26.224,
      "text": "线程安全的重点不是到处加锁，"
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 26.224,
      "end": 28.594,
      "text": "而是让数据流更清楚，"
    },
    {
      "id": "intro_3_2",
      "sceneIndex": 0,
      "start": 28.594,
      "end": 30.489,
      "text": "让结果能被核对。"
    },
    {
      "id": "shared-risk_0_0",
      "sceneIndex": 1,
      "start": 30.852,
      "end": 32.488,
      "text": "共享状态危险，"
    },
    {
      "id": "shared-risk_0_1",
      "sceneIndex": 1,
      "start": 32.488,
      "end": 35.761,
      "text": "是因为多个线程的操作会交错。"
    },
    {
      "id": "shared-risk_1_0",
      "sceneIndex": 1,
      "start": 35.761,
      "end": 37.483,
      "text": "一个计数器自增，"
    },
    {
      "id": "shared-risk_1_1",
      "sceneIndex": 1,
      "start": 37.483,
      "end": 39.42,
      "text": "看起来是一行代码，"
    },
    {
      "id": "shared-risk_1_2",
      "sceneIndex": 1,
      "start": 39.42,
      "end": 42.649,
      "text": "底层可能包含读取、计算和写回。"
    },
    {
      "id": "shared-risk_2_0",
      "sceneIndex": 1,
      "start": 42.649,
      "end": 48.283,
      "text": "多个线程写同一个列表、字典、文件句柄或数据库连接"
    },
    {
      "id": "shared-risk_2_1",
      "sceneIndex": 1,
      "start": 48.283,
      "end": 48.518,
      "text": "，"
    },
    {
      "id": "shared-risk_2_2",
      "sceneIndex": 1,
      "start": 48.518,
      "end": 52.744,
      "text": "也会让顺序、覆盖和完整性变得不可控。"
    },
    {
      "id": "shared-risk_3_0",
      "sceneIndex": 1,
      "start": 52.744,
      "end": 54.168,
      "text": "更麻烦的是，"
    },
    {
      "id": "shared-risk_3_1",
      "sceneIndex": 1,
      "start": 54.168,
      "end": 56.304,
      "text": "它不一定每次复现。"
    },
    {
      "id": "shared-risk_4_0",
      "sceneIndex": 1,
      "start": 56.304,
      "end": 60.503,
      "text": "所以排查时第一步要做输入输出对账。"
    },
    {
      "id": "strategy_0_0",
      "sceneIndex": 2,
      "start": 60.862,
      "end": 64.616,
      "text": "处理共享状态可以按三个优先级来。"
    },
    {
      "id": "strategy_1_0",
      "sceneIndex": 2,
      "start": 64.616,
      "end": 65.492,
      "text": "第一，"
    },
    {
      "id": "strategy_1_1",
      "sceneIndex": 2,
      "start": 65.492,
      "end": 66.953,
      "text": "避免共享。"
    },
    {
      "id": "strategy_2_0",
      "sceneIndex": 2,
      "start": 66.953,
      "end": 70.585,
      "text": "让每个 worker 返回自己的结果，"
    },
    {
      "id": "strategy_2_1",
      "sceneIndex": 2,
      "start": 70.585,
      "end": 72.306,
      "text": "由主线程统一收集。"
    },
    {
      "id": "strategy_3_0",
      "sceneIndex": 2,
      "start": 72.306,
      "end": 73.141,
      "text": "第二，"
    },
    {
      "id": "strategy_3_1",
      "sceneIndex": 2,
      "start": 73.141,
      "end": 74.534,
      "text": "队列汇聚。"
    },
    {
      "id": "strategy_4_0",
      "sceneIndex": 2,
      "start": 74.534,
      "end": 77.448,
      "text": "worker 只把结果放进 Queue，"
    },
    {
      "id": "strategy_4_1",
      "sceneIndex": 2,
      "start": 77.448,
      "end": 79.779,
      "text": "单独的 writer 负责落盘。"
    },
    {
      "id": "strategy_5_0",
      "sceneIndex": 2,
      "start": 79.779,
      "end": 80.421,
      "text": "第三，"
    },
    {
      "id": "strategy_5_1",
      "sceneIndex": 2,
      "start": 80.421,
      "end": 82.776,
      "text": "必要时才加 Lock，"
    },
    {
      "id": "strategy_5_2",
      "sceneIndex": 2,
      "start": 82.776,
      "end": 85.988,
      "text": "而且要让被锁住的关键区尽量小。"
    },
    {
      "id": "single-writer_0_0",
      "sceneIndex": 3,
      "start": 86.36,
      "end": 89.444,
      "text": "在批量文件和语音转写任务里，"
    },
    {
      "id": "single-writer_0_1",
      "sceneIndex": 3,
      "start": 89.444,
      "end": 91.867,
      "text": "单写入者模式非常实用。"
    },
    {
      "id": "single-writer_1_0",
      "sceneIndex": 3,
      "start": 91.867,
      "end": 94.9,
      "text": "不要让二十个 worker 同时写一个"
    },
    {
      "id": "single-writer_1_1",
      "sceneIndex": 3,
      "start": 94.9,
      "end": 96.337,
      "text": "JSONL 文件。"
    },
    {
      "id": "single-writer_2_0",
      "sceneIndex": 3,
      "start": 96.337,
      "end": 98.246,
      "text": "让 worker 处理任务，"
    },
    {
      "id": "single-writer_2_1",
      "sceneIndex": 3,
      "start": 98.246,
      "end": 99.883,
      "text": "把结果放进 Queue。"
    },
    {
      "id": "single-writer_3_0",
      "sceneIndex": 3,
      "start": 99.883,
      "end": 102.808,
      "text": "writer 从队列取结果，"
    },
    {
      "id": "single-writer_3_1",
      "sceneIndex": 3,
      "start": 102.808,
      "end": 106.568,
      "text": "顺序写文件、写数据库或写任务状态表。"
    },
    {
      "id": "single-writer_4_0",
      "sceneIndex": 3,
      "start": 106.568,
      "end": 108.217,
      "text": "这样写入逻辑集中，"
    },
    {
      "id": "single-writer_4_1",
      "sceneIndex": 3,
      "start": 108.217,
      "end": 109.683,
      "text": "失败记录也集中，"
    },
    {
      "id": "single-writer_4_2",
      "sceneIndex": 3,
      "start": 109.683,
      "end": 114.081,
      "text": "后面做 checkpoint 和恢复会简单很多。"
    },
    {
      "id": "lock-boundary_0_0",
      "sceneIndex": 4,
      "start": 114.45,
      "end": 116.903,
      "text": "Lock 能保护共享对象，"
    },
    {
      "id": "lock-boundary_0_1",
      "sceneIndex": 4,
      "start": 116.903,
      "end": 118.978,
      "text": "但它也会制造新的瓶颈。"
    },
    {
      "id": "lock-boundary_1_0",
      "sceneIndex": 4,
      "start": 118.978,
      "end": 120.986,
      "text": "如果锁住整个任务，"
    },
    {
      "id": "lock-boundary_1_1",
      "sceneIndex": 4,
      "start": 120.986,
      "end": 122.993,
      "text": "并发就退化成串行；"
    },
    {
      "id": "lock-boundary_1_2",
      "sceneIndex": 4,
      "start": 122.993,
      "end": 125.224,
      "text": "如果多个锁交叉使用，"
    },
    {
      "id": "lock-boundary_1_3",
      "sceneIndex": 4,
      "start": 125.224,
      "end": 127.008,
      "text": "就可能出现死锁。"
    },
    {
      "id": "lock-boundary_2_0",
      "sceneIndex": 4,
      "start": 127.008,
      "end": 129.588,
      "text": "锁里还要避免做慢 I/O，"
    },
    {
      "id": "lock-boundary_2_1",
      "sceneIndex": 4,
      "start": 129.588,
      "end": 131.572,
      "text": "否则一个线程等网络，"
    },
    {
      "id": "lock-boundary_2_2",
      "sceneIndex": 4,
      "start": 131.572,
      "end": 133.557,
      "text": "其他线程都跟着等锁。"
    },
    {
      "id": "lock-boundary_3_0",
      "sceneIndex": 4,
      "start": 133.557,
      "end": 137.938,
      "text": "如果一个系统需要很多锁才能正确工作，"
    },
    {
      "id": "lock-boundary_3_1",
      "sceneIndex": 4,
      "start": 137.938,
      "end": 141.832,
      "text": "往往说明数据流本身应该重新设计。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 5,
      "start": 142.204,
      "end": 144.18,
      "text": "线程安全问题排查，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 5,
      "start": 144.18,
      "end": 145.936,
      "text": "第一步不是猜锁，"
    },
    {
      "id": "diagnose_0_2",
      "sceneIndex": 5,
      "start": 145.936,
      "end": 148.132,
      "text": "而是证明结果不守恒。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 5,
      "start": 148.132,
      "end": 149.487,
      "text": "输入多少条，"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 5,
      "start": 149.487,
      "end": 150.843,
      "text": "成功多少条，"
    },
    {
      "id": "diagnose_1_2",
      "sceneIndex": 5,
      "start": 150.843,
      "end": 152.198,
      "text": "失败多少条，"
    },
    {
      "id": "diagnose_1_3",
      "sceneIndex": 5,
      "start": 152.198,
      "end": 153.553,
      "text": "跳过多少条，"
    },
    {
      "id": "diagnose_1_4",
      "sceneIndex": 5,
      "start": 153.553,
      "end": 154.908,
      "text": "输出多少行，"
    },
    {
      "id": "diagnose_1_5",
      "sceneIndex": 5,
      "start": 154.908,
      "end": 157.167,
      "text": "这些数字必须能对上。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 5,
      "start": 157.167,
      "end": 160.474,
      "text": "每条任务都应该有 item_id，"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 5,
      "start": 160.474,
      "end": 163.198,
      "text": "结果里也带 item_id，"
    },
    {
      "id": "diagnose_2_2",
      "sceneIndex": 5,
      "start": 163.198,
      "end": 166.311,
      "text": "这样才能查重复、缺失和重试覆盖。"
    },
    {
      "id": "diagnose_3_0",
      "sceneIndex": 5,
      "start": 166.311,
      "end": 167.715,
      "text": "如果用了锁，"
    },
    {
      "id": "diagnose_3_1",
      "sceneIndex": 5,
      "start": 167.715,
      "end": 170.056,
      "text": "还要观察锁等待时间，"
    },
    {
      "id": "diagnose_3_2",
      "sceneIndex": 5,
      "start": 170.056,
      "end": 173.567,
      "text": "因为锁等待升高会直接限制吞吐。"
    },
    {
      "id": "audio-case_0_0",
      "sceneIndex": 6,
      "start": 173.942,
      "end": 176.022,
      "text": "放到语音批处理里，"
    },
    {
      "id": "audio-case_0_1",
      "sceneIndex": 6,
      "start": 176.022,
      "end": 179.72,
      "text": "共享状态通常出现在落盘和状态表。"
    },
    {
      "id": "audio-case_1_0",
      "sceneIndex": 6,
      "start": 179.72,
      "end": 184.286,
      "text": "扫描阶段不要让多个线程同时改全局任务列表，"
    },
    {
      "id": "audio-case_1_1",
      "sceneIndex": 6,
      "start": 184.286,
      "end": 186.677,
      "text": "先把任务清单稳定下来。"
    },
    {
      "id": "audio-case_2_0",
      "sceneIndex": 6,
      "start": 186.677,
      "end": 189.765,
      "text": "ASR 转写阶段要按 item_id 写状态，"
    },
    {
      "id": "audio-case_2_1",
      "sceneIndex": 6,
      "start": 189.765,
      "end": 192.316,
      "text": "区分 pending、running、"
    },
    {
      "id": "audio-case_2_2",
      "sceneIndex": 6,
      "start": 192.316,
      "end": 194.598,
      "text": "success 和 failed。"
    },
    {
      "id": "audio-case_3_0",
      "sceneIndex": 6,
      "start": 194.598,
      "end": 196.41,
      "text": "结果落盘用单写入者，"
    },
    {
      "id": "audio-case_3_1",
      "sceneIndex": 6,
      "start": 196.41,
      "end": 200.033,
      "text": "checkpoint 要能支持断点续跑。"
    },
    {
      "id": "wrong-fixes_0_0",
      "sceneIndex": 7,
      "start": 200.4,
      "end": 204.127,
      "text": "不要把所有并发错误都修成一个大锁。"
    },
    {
      "id": "wrong-fixes_1_0",
      "sceneIndex": 7,
      "start": 204.127,
      "end": 205.091,
      "text": "结果少行，"
    },
    {
      "id": "wrong-fixes_1_1",
      "sceneIndex": 7,
      "start": 205.091,
      "end": 206.055,
      "text": "先做对账，"
    },
    {
      "id": "wrong-fixes_1_2",
      "sceneIndex": 7,
      "start": 206.055,
      "end": 210.105,
      "text": "再看是不是多个 worker 同时写文件。"
    },
    {
      "id": "wrong-fixes_2_0",
      "sceneIndex": 7,
      "start": 210.105,
      "end": 211.207,
      "text": "顺序混乱，"
    },
    {
      "id": "wrong-fixes_2_1",
      "sceneIndex": 7,
      "start": 211.207,
      "end": 213.631,
      "text": "不一定要控制线程顺序，"
    },
    {
      "id": "wrong-fixes_2_2",
      "sceneIndex": 7,
      "start": 213.631,
      "end": 215.614,
      "text": "可以让结果带序号，"
    },
    {
      "id": "wrong-fixes_2_3",
      "sceneIndex": 7,
      "start": 215.614,
      "end": 217.157,
      "text": "由主线程排序。"
    },
    {
      "id": "wrong-fixes_3_0",
      "sceneIndex": 7,
      "start": 217.157,
      "end": 218.389,
      "text": "重复写入，"
    },
    {
      "id": "wrong-fixes_3_1",
      "sceneIndex": 7,
      "start": 218.389,
      "end": 220.852,
      "text": "也不要直接关闭重试，"
    },
    {
      "id": "wrong-fixes_3_2",
      "sceneIndex": 7,
      "start": 220.852,
      "end": 224.548,
      "text": "而要用状态表和幂等键保护落盘。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 8,
      "start": 224.938,
      "end": 226.711,
      "text": "线程安全的核心，"
    },
    {
      "id": "close_0_1",
      "sceneIndex": 8,
      "start": 226.711,
      "end": 228.263,
      "text": "不是到处加锁，"
    },
    {
      "id": "close_0_2",
      "sceneIndex": 8,
      "start": 228.263,
      "end": 229.814,
      "text": "而是减少共享，"
    },
    {
      "id": "close_0_3",
      "sceneIndex": 8,
      "start": 229.814,
      "end": 232.917,
      "text": "把结果收集变成清晰的数据流。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 8,
      "start": 232.917,
      "end": 234.668,
      "text": "先做输入输出对账，"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 8,
      "start": 234.668,
      "end": 236.03,
      "text": "再定位共享点；"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 8,
      "start": 236.03,
      "end": 238.948,
      "text": "能让 worker 返回结果，"
    },
    {
      "id": "close_1_3",
      "sceneIndex": 8,
      "start": 238.948,
      "end": 241.477,
      "text": "就不要让它直接改全局状态。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 8,
      "start": 241.477,
      "end": 242.934,
      "text": "需要集中落盘时，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 8,
      "start": 242.934,
      "end": 245.485,
      "text": "用 Queue 和单写入者；"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 8,
      "start": 245.485,
      "end": 247.489,
      "text": "必须共享同一个对象时，"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 8,
      "start": 247.489,
      "end": 250.404,
      "text": "再用 Lock 保护最小关键区。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 8,
      "start": 250.404,
      "end": 253.141,
      "text": "线程池这条线到这里基本站稳，"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 8,
      "start": 253.141,
      "end": 257.442,
      "text": "下一集进入 asyncio 的事件循环模型。"
    }
  ]
};

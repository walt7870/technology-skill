window.PY_EPISODE = {
  "id": "ep10",
  "no": "EP10",
  "title": "生产者-消费者与任务队列",
  "subtitle": "从一个并发池，走向可观察流水线",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "队列用来组织多阶段任务的协作",
      "visual": "close",
      "nodes": [
        "任务入口",
        "阶段边界",
        "压力传递",
        "结果收敛"
      ],
      "evidence": "这一集讲的不是 Queue 的语法，而是用队列把并发任务组织成稳定流水线。",
      "detail": [
        "先说明它是什么",
        "再说明为什么需要",
        "最后进入音频示例"
      ],
      "supports": [
        {
          "title": "它是什么",
          "body": "Producer、Queue、Consumer 按阶段协作",
          "keywords": [
            "生产者",
            "消费者",
            "任务队列"
          ]
        },
        {
          "title": "解决什么",
          "body": "任务经过多个阶段时，避免各阶段互相挤压",
          "keywords": [
            "多个阶段",
            "协作"
          ]
        },
        {
          "title": "为什么需要",
          "body": "真实并发任务往往不止一个瓶颈",
          "keywords": [
            "瓶颈"
          ]
        },
        {
          "title": "示例入口",
          "body": "批量音频处理：扫描、转码、识别、写入，最后收敛失败",
          "keywords": [
            "音频处理",
            "失败"
          ]
        }
      ],
      "narration": [
        "这一集讲生产者-消费者和任务队列。",
        "它解决的不是单个函数怎么写得更快，而是一个任务经过多个阶段时，怎么让这些阶段有秩序地协作。",
        "队列在这里不是简单的临时列表，它负责隔开阶段，传递压力，并把结果和失败收敛到清楚的位置。",
        "为什么需要它？因为真实并发任务很少只有一个瓶颈。接下来把这个问题放进一条音频处理流水线。"
      ]
    },
    {
      "id": "incident",
      "chapter": "示例引入",
      "title": "最快的阶段正在制造堆积",
      "visual": "pipeline",
      "nodes": [
        "扫描文件",
        "转码",
        "ASR 调用",
        "结果写入"
      ],
      "evidence": "扫描很快，转码很慢，ASR 还有配额。一个大循环会把压力藏起来。",
      "detail": [
        "阶段瓶颈不同",
        "一个池会混合资源",
        "最慢阶段决定吞吐"
      ],
      "supports": [
        {
          "title": "扫描文件",
          "body": "速度快，容易先把任务堆出来",
          "keywords": [
            "扫描"
          ]
        },
        {
          "title": "转码",
          "body": "慢阶段，常见 CPU 和外部命令瓶颈",
          "keywords": [
            "转码"
          ]
        },
        {
          "title": "ASR 调用",
          "body": "网络请求，还会遇到接口配额和限流",
          "keywords": [
            "ASR",
            "限流"
          ]
        },
        {
          "title": "结果写入",
          "body": "关注落盘、顺序和幂等",
          "keywords": [
            "写入"
          ]
        }
      ],
      "narration": [
        "扫描文件很快，转码很慢，ASR 接口还有限流。",
        "如果所有步骤绑在一个循环里，最快的阶段会不断制造堆积，最慢的阶段决定整条链路。",
        "这时问题已经不是线程池、协程或进程池单独怎么用，而是这些阶段怎么按秩序协作。"
      ]
    },
    {
      "id": "wrong-pool",
      "chapter": "错误架构",
      "title": "一个池解决不了多阶段任务",
      "visual": "pool",
      "nodes": [
        "scan()",
        "ffmpeg",
        "ASR API",
        "write()"
      ],
      "evidence": "磁盘、CPU、API 配额和写入幂等，被塞进同一个 worker 池。",
      "detail": [
        "资源抢同一入口",
        "错误传播不清楚",
        "重试会放大压力"
      ],
      "supports": [
        {
          "title": "大函数",
          "body": "扫描、转码、上传识别、写结果串在一起",
          "keywords": [
            "大函数",
            "扫描"
          ]
        },
        {
          "title": "资源混合",
          "body": "磁盘、CPU、网络、API 配额和瓶颈抢同一批 worker",
          "keywords": [
            "磁盘",
            "CPU",
            "配额",
            "瓶颈"
          ]
        },
        {
          "title": "错误混合",
          "body": "坏文件、超时、写入失败很难定位到阶段",
          "keywords": [
            "错误"
          ]
        },
        {
          "title": "重试放大",
          "body": "失败重试会继续占住同一个入口",
          "keywords": [
            "重试"
          ]
        }
      ],
      "narration": [
        "很多批处理程序一开始会写成一个大函数：扫描一个文件，转码，上传识别，写结果，然后处理下一个文件。",
        "这段代码容易理解，但一旦加并发，就会把不同瓶颈混在一起。",
        "扫描目录主要等磁盘，转码可能吃 CPU 和外部命令，ASR 调用受网络和配额限制，写结果又关心顺序和幂等。",
        "把它们放进同一个并发池，等于让不同资源争同一个入口。"
      ]
    },
    {
      "id": "queue-boundary",
      "chapter": "队列边界",
      "title": "Queue 是阶段边界，也是压力信号",
      "visual": "queues",
      "nodes": [
        "Producer",
        "Queue(maxsize=3)",
        "Worker",
        "Queue(maxsize=2)",
        "Writer"
      ],
      "evidence": "下游变慢时，队列长度先变化；这比总耗时更早暴露瓶颈。",
      "detail": [
        "拆阶段",
        "看 qsize",
        "按阶段配 worker"
      ],
      "supports": [
        {
          "title": "扫描阶段",
          "body": "只生产文件任务，不直接做重活",
          "keywords": [
            "扫描阶段",
            "生产"
          ]
        },
        {
          "title": "转码阶段",
          "body": "消费原始文件，产出标准音频",
          "keywords": [
            "转码阶段",
            "标准音频"
          ]
        },
        {
          "title": "识别阶段",
          "body": "消费标准音频，处理 ASR 限流并产出识别结果",
          "keywords": [
            "识别阶段",
            "ASR",
            "限流"
          ]
        },
        {
          "title": "压力信号",
          "body": "写入或 ASR 变慢时，哪个 Queue 变长，哪个下游开始堵",
          "keywords": [
            "队列会变长",
            "压力信号",
            "写入"
          ]
        }
      ],
      "narration": [
        "生产者-消费者模型做的第一件事，是把阶段拆开。",
        "扫描阶段只生产文件任务，转码阶段只消费原始文件并产出标准音频，识别阶段只消费标准音频并产出结果，写入阶段只负责落盘。",
        "阶段之间用 Queue 连接。Queue 不只是一个容器，它是阶段边界，也是压力信号。",
        "如果转码变慢，扫描到转码之间的队列会变长；如果 ASR 被限流，转码到 ASR 之间的队列会变长。"
      ]
    },
    {
      "id": "bounded",
      "chapter": "背压",
      "title": "有界队列让上游感知下游变慢",
      "visual": "backpressure",
      "nodes": [
        "unbounded",
        "memory ↑",
        "bounded",
        "producer waits"
      ],
      "evidence": "无界队列会把下游压力藏成内存上涨；有界队列会让压力向上游传回去。",
      "detail": [
        "maxsize 是容量预算",
        "put 等待不是浪费",
        "背压从这里开始"
      ],
      "supports": [
        {
          "title": "无界队列",
          "body": "put 很顺，但把下游压力藏进内存",
          "keywords": [
            "无界队列"
          ]
        },
        {
          "title": "长期批处理",
          "body": "失败重试堆积，内存上涨，进程可能被杀",
          "keywords": [
            "内存上涨",
            "重试",
            "失败"
          ]
        },
        {
          "title": "有界队列",
          "body": "maxsize 是阶段之间的容量预算",
          "keywords": [
            "有界队列",
            "maxsize"
          ]
        },
        {
          "title": "背压",
          "body": "队列满时 producer waits，让压力向上游传回去",
          "keywords": [
            "生产者",
            "背压"
          ]
        }
      ],
      "narration": [
        "无界队列看起来最方便，因为 put 几乎不会卡住。",
        "但长时间批处理里，无界队列会把下游压力藏起来，最后表现成内存上涨、失败重试堆积，甚至进程被系统杀掉。",
        "有界队列会让上游感知下游变慢。",
        "当队列满了，生产者会等一等；这不是性能浪费，而是背压开始工作。"
      ]
    },
    {
      "id": "code",
      "chapter": "代码骨架",
      "title": "worker 只做一件事：取任务，处理，交给下一段",
      "visual": "code",
      "code": [
        "def worker(in_q, out_q, handler):",
        "    while True:",
        "        item = in_q.get()",
        "        try:",
        "            if item is SENTINEL:",
        "                out_q.put(SENTINEL)",
        "                return",
        "            out_q.put(handler(item))",
        "        finally:",
        "            in_q.task_done()"
      ],
      "evidence": "异常、结果、停止信号，都应该沿着数据流收敛。",
      "detail": [
        "任务对象",
        "Queue",
        "single writer"
      ],
      "supports": [
        {
          "title": "任务对象",
          "body": "保存路径、状态和尝试次数",
          "keywords": [
            "任务对象",
            "路径",
            "状态"
          ]
        },
        {
          "title": "worker",
          "body": "从输入队列取任务，处理后放入输出队列",
          "keywords": [
            "worker",
            "输入队列"
          ]
        },
        {
          "title": "失败结果",
          "body": "异常转成结果进入队列，不直接拖垮全局",
          "keywords": [
            "异常",
            "失败结果"
          ]
        },
        {
          "title": "single writer",
          "body": "集中写入结果、失败记录和 checkpoint",
          "keywords": [
            "writer",
            "checkpoint",
            "写入"
          ]
        }
      ],
      "narration": [
        "线程版流水线可以从三个元素开始：任务对象、Queue、worker。",
        "任务对象保存路径、状态和尝试次数。",
        "每个 worker 从输入队列取任务，处理后放入输出队列；异常不会直接让整条流水线崩掉，而是转成失败结果进入结果队列。",
        "最后由单独 writer 落盘，这样结果写入、失败记录和 checkpoint 都集中在一个地方。"
      ]
    },
    {
      "id": "shutdown",
      "chapter": "收尾",
      "title": "停止信号比启动 worker 更容易写错",
      "visual": "shutdown",
      "nodes": [
        "Producer done",
        "SENTINEL",
        "worker x N",
        "task_done()",
        "join()"
      ],
      "evidence": "生产者结束，不代表消费者会自动退出；停止信号要按 worker 数量传播。",
      "detail": [
        "避免 get 永久阻塞",
        "finally 里 task_done",
        "下游数量要算清"
      ],
      "supports": [
        {
          "title": "生产者结束",
          "body": "不等于消费者自动退出",
          "keywords": [
            "生产者结束"
          ]
        },
        {
          "title": "SENTINEL",
          "body": "停止信号要按下游 worker 数量发送",
          "keywords": [
            "停止信号",
            "SENTINEL"
          ]
        },
        {
          "title": "get 阻塞",
          "body": "信号不足时，剩余 worker 会挂住",
          "keywords": [
            "get",
            "阻塞"
          ]
        },
        {
          "title": "队列计数",
          "body": "finally 里 task_done，最后用 join 等完成",
          "keywords": [
            "task_done",
            "join"
          ]
        }
      ],
      "narration": [
        "队列系统最容易写错的地方，是停止。",
        "如果生产者结束后没有告诉消费者，worker 会一直阻塞在 get。",
        "如果多个消费者只收到一个停止信号，可能只有一个 worker 退出，其它 worker 仍然挂住。",
        "所以停止信号要按下游 worker 数量传播，队列里的 task_done 和 join 也要配合好。"
      ]
    },
    {
      "id": "failure",
      "chapter": "失败隔离",
      "title": "失败是任务状态，不应该拖垮全局",
      "visual": "table",
      "rows": [
        [
          "bad.wav",
          "transcode",
          "failed"
        ],
        [
          "a.wav",
          "ASR",
          "success"
        ],
        [
          "b.wav",
          "ASR",
          "timeout"
        ],
        [
          "c.wav",
          "writer",
          "success"
        ]
      ],
      "evidence": "坏文件、超时和成功任务会同时存在。状态表决定恢复方式。",
      "detail": [
        "记录阶段名",
        "记录错误原因",
        "从 failed 重试"
      ],
      "supports": [
        {
          "title": "坏文件",
          "body": "bad.wav 可以失败，不能中断其它任务",
          "keywords": [
            "坏文件"
          ]
        },
        {
          "title": "超时",
          "body": "ASR timeout 记录为任务状态",
          "keywords": [
            "超时",
            "timeout"
          ]
        },
        {
          "title": "错误原因",
          "body": "转码或写入失败后，failed 要带阶段名和错误原因",
          "keywords": [
            "阶段名",
            "错误原因",
            "转码",
            "写入"
          ]
        },
        {
          "title": "恢复入口",
          "body": "后续从 failed 挑任务重试",
          "keywords": [
            "failed",
            "重试"
          ]
        }
      ],
      "narration": [
        "真实任务不会全都成功。",
        "坏文件、转码失败、ASR 超时、写入失败，会同时出现在一条流水线里。",
        "队列的价值不是让错误消失，而是把错误限制在当前任务上。",
        "一个任务失败后，记录为 failed，带上阶段名和错误原因；其它任务继续推进。后续重试也应该从状态表里挑任务，而不是从头扫一遍。"
      ]
    },
    {
      "id": "metrics",
      "chapter": "观测",
      "title": "队列长度告诉你该调哪里",
      "visual": "metrics",
      "nodes": [
        "qsize",
        "success",
        "failed",
        "avg",
        "P95"
      ],
      "evidence": "总耗时只能告诉你慢了；队列长度会告诉你是哪一段开始堵了。",
      "detail": [
        "队列持续上涨：下游不足",
        "队列长期为空：上游不足",
        "指标决定调参方向"
      ],
      "supports": [
        {
          "title": "qsize",
          "body": "每个阶段输入队列长度",
          "keywords": [
            "qsize",
            "队列长度"
          ]
        },
        {
          "title": "吞吐结果",
          "body": "成功数和失败数一起看",
          "keywords": [
            "成功数",
            "失败数"
          ]
        },
        {
          "title": "阶段耗时",
          "body": "平均耗时和 P95 判断尾部延迟",
          "keywords": [
            "平均耗时",
            "P95"
          ]
        },
        {
          "title": "调参方向",
          "body": "队列长期为空时检查上游或 worker 配置，再决定调扫描、转码、ASR 还是写入",
          "keywords": [
            "调扫描",
            "转码",
            "ASR",
            "写入",
            "worker"
          ]
        }
      ],
      "narration": [
        "流水线跑起来以后，不要只看总耗时。",
        "至少要记录每个阶段的输入队列长度、处理成功数、失败数、平均耗时和 P95 耗时。",
        "队列长度持续上涨，说明下游吞吐不足；队列一直为空，可能说明上游生产不足，或者 worker 配多了。",
        "这些指标会告诉你该调扫描、转码、ASR，还是写入，而不是盲目加线程。"
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "这条流水线最终要留下三件事",
      "visual": "close",
      "nodes": [
        "阶段边界",
        "压力可见",
        "失败可恢复",
        "收尾可靠",
        "指标可调"
      ],
      "evidence": "这一集从音频处理链路出发，把 Queue 从容器变成了组织并发系统的结构。",
      "detail": [
        "用 Queue 拆阶段",
        "用状态表收敛失败",
        "用指标决定调参"
      ],
      "supports": [
        {
          "title": "问题起点",
          "body": "扫描、转码、ASR、写入瓶颈不同",
          "keywords": [
            "批量音频",
            "瓶颈"
          ]
        },
        {
          "title": "结构核心",
          "body": "Queue 是阶段边界，也是压力信号",
          "keywords": [
            "Queue",
            "边界",
            "压力信号"
          ]
        },
        {
          "title": "工程落地",
          "body": "有界队列传递背压，worker、writer、checkpoint 收敛处理节奏",
          "keywords": [
            "有界队列",
            "背压",
            "worker",
            "writer",
            "checkpoint"
          ]
        },
        {
          "title": "运行闭环",
          "body": "sentinel、task_done、join、qsize、P95，再扩展限流、错误处理和重试",
          "keywords": [
            "sentinel",
            "task_done",
            "qsize",
            "P95",
            "限流",
            "错误",
            "重试"
          ]
        }
      ],
      "narration": [
        "最后把这一集收回来。",
        "我们先从批量音频处理看到问题：扫描、转码、ASR 和写入的瓶颈不同，放进一个并发池会把资源竞争、错误和重试混在一起。",
        "接着用 Queue 把阶段拆开，让队列既是边界，也是压力信号；下游变慢时，队列长度会比总耗时更早暴露问题。",
        "然后用有界队列传递背压，用 worker 骨架固定取任务、处理、交给下一段的节奏，用单独 writer 收敛结果、失败和 checkpoint。",
        "收尾时要记住 sentinel、task_done 和 join；失败时要把错误变成任务状态；运行时要看 qsize、成功数、失败数、平均耗时和 P95。",
        "所以这集真正留下的不是一个 Queue API，而是一条可恢复、可观测、能继续扩展限流、背压和重试的并发流水线。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 334.818,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 34.162,
      "duration": 34.162,
      "audioDuration": 33.912
    },
    {
      "id": "incident",
      "sceneIndex": 1,
      "start": 34.162,
      "end": 57.596,
      "duration": 23.434,
      "audioDuration": 23.184
    },
    {
      "id": "wrong-pool",
      "sceneIndex": 2,
      "start": 57.596,
      "end": 92.694,
      "duration": 35.098,
      "audioDuration": 34.848
    },
    {
      "id": "queue-boundary",
      "sceneIndex": 3,
      "start": 92.694,
      "end": 128.872,
      "duration": 36.178,
      "audioDuration": 35.928
    },
    {
      "id": "bounded",
      "sceneIndex": 4,
      "start": 128.872,
      "end": 155.45,
      "duration": 26.578,
      "audioDuration": 26.328
    },
    {
      "id": "code",
      "sceneIndex": 5,
      "start": 155.45,
      "end": 186.612,
      "duration": 31.162,
      "audioDuration": 30.912
    },
    {
      "id": "shutdown",
      "sceneIndex": 6,
      "start": 186.612,
      "end": 213.982,
      "duration": 27.37,
      "audioDuration": 27.12
    },
    {
      "id": "failure",
      "sceneIndex": 7,
      "start": 213.982,
      "end": 243.992,
      "duration": 30.01,
      "audioDuration": 29.76
    },
    {
      "id": "metrics",
      "sceneIndex": 8,
      "start": 243.992,
      "end": 274.77,
      "duration": 30.778,
      "audioDuration": 30.528
    },
    {
      "id": "close",
      "sceneIndex": 9,
      "start": 274.77,
      "end": 334.818,
      "duration": 60.048,
      "audioDuration": 60.048
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.75,
      "text": "这一集讲生产者-消费者和任务队列。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 3.75,
      "end": 7.471,
      "text": "它解决的不是单个函数怎么写得更快，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 7.471,
      "end": 10.536,
      "text": "而是一个任务经过多个阶段时，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 10.536,
      "end": 13.6,
      "text": "怎么让这些阶段有秩序地协作。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 13.6,
      "end": 16.907,
      "text": "队列在这里不是简单的临时列表，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 16.907,
      "end": 18.671,
      "text": "它负责隔开阶段，"
    },
    {
      "id": "intro_2_2",
      "sceneIndex": 0,
      "start": 18.671,
      "end": 19.773,
      "text": "传递压力，"
    },
    {
      "id": "intro_2_3",
      "sceneIndex": 0,
      "start": 19.773,
      "end": 23.301,
      "text": "并把结果和失败收敛到清楚的位置。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 23.301,
      "end": 25.19,
      "text": "为什么需要它？"
    },
    {
      "id": "intro_4_0",
      "sceneIndex": 0,
      "start": 25.19,
      "end": 29.157,
      "text": "因为真实并发任务很少只有一个瓶颈。"
    },
    {
      "id": "intro_5_0",
      "sceneIndex": 0,
      "start": 29.157,
      "end": 33.831,
      "text": "接下来把这个问题放进一条音频处理流水线。"
    },
    {
      "id": "incident_0_0",
      "sceneIndex": 1,
      "start": 34.212,
      "end": 35.822,
      "text": "扫描文件很快，"
    },
    {
      "id": "incident_0_1",
      "sceneIndex": 1,
      "start": 35.822,
      "end": 36.971,
      "text": "转码很慢，"
    },
    {
      "id": "incident_0_2",
      "sceneIndex": 1,
      "start": 36.971,
      "end": 39.501,
      "text": "ASR 接口还有限流。"
    },
    {
      "id": "incident_1_0",
      "sceneIndex": 1,
      "start": 39.501,
      "end": 42.657,
      "text": "如果所有步骤绑在一个循环里，"
    },
    {
      "id": "incident_1_1",
      "sceneIndex": 1,
      "start": 42.657,
      "end": 45.587,
      "text": "最快的阶段会不断制造堆积，"
    },
    {
      "id": "incident_1_2",
      "sceneIndex": 1,
      "start": 45.587,
      "end": 48.292,
      "text": "最慢的阶段决定整条链路。"
    },
    {
      "id": "incident_2_0",
      "sceneIndex": 1,
      "start": 48.292,
      "end": 53.964,
      "text": "这时问题已经不是线程池、协程或进程池单独怎么用，"
    },
    {
      "id": "incident_2_1",
      "sceneIndex": 1,
      "start": 53.964,
      "end": 57.273,
      "text": "而是这些阶段怎么按秩序协作。"
    },
    {
      "id": "wrong-pool_0_0",
      "sceneIndex": 2,
      "start": 57.646,
      "end": 62.02,
      "text": "很多批处理程序一开始会写成一个大函数："
    },
    {
      "id": "wrong-pool_0_1",
      "sceneIndex": 2,
      "start": 62.02,
      "end": 63.631,
      "text": "扫描一个文件，"
    },
    {
      "id": "wrong-pool_0_2",
      "sceneIndex": 2,
      "start": 63.631,
      "end": 64.322,
      "text": "转码，"
    },
    {
      "id": "wrong-pool_0_3",
      "sceneIndex": 2,
      "start": 64.322,
      "end": 65.473,
      "text": "上传识别，"
    },
    {
      "id": "wrong-pool_0_4",
      "sceneIndex": 2,
      "start": 65.473,
      "end": 66.394,
      "text": "写结果，"
    },
    {
      "id": "wrong-pool_0_5",
      "sceneIndex": 2,
      "start": 66.394,
      "end": 68.696,
      "text": "然后处理下一个文件。"
    },
    {
      "id": "wrong-pool_1_0",
      "sceneIndex": 2,
      "start": 68.696,
      "end": 70.775,
      "text": "这段代码容易理解，"
    },
    {
      "id": "wrong-pool_1_1",
      "sceneIndex": 2,
      "start": 70.775,
      "end": 72.391,
      "text": "但一旦加并发，"
    },
    {
      "id": "wrong-pool_1_2",
      "sceneIndex": 2,
      "start": 72.391,
      "end": 75.163,
      "text": "就会把不同瓶颈混在一起。"
    },
    {
      "id": "wrong-pool_2_0",
      "sceneIndex": 2,
      "start": 75.163,
      "end": 77.258,
      "text": "扫描目录主要等磁盘，"
    },
    {
      "id": "wrong-pool_2_1",
      "sceneIndex": 2,
      "start": 77.258,
      "end": 80.609,
      "text": "转码可能吃 CPU 和外部命令，"
    },
    {
      "id": "wrong-pool_2_2",
      "sceneIndex": 2,
      "start": 80.609,
      "end": 83.751,
      "text": "ASR 调用受网络和配额限制，"
    },
    {
      "id": "wrong-pool_2_3",
      "sceneIndex": 2,
      "start": 83.751,
      "end": 86.264,
      "text": "写结果又关心顺序和幂等。"
    },
    {
      "id": "wrong-pool_3_0",
      "sceneIndex": 2,
      "start": 86.264,
      "end": 89.08,
      "text": "把它们放进同一个并发池，"
    },
    {
      "id": "wrong-pool_3_1",
      "sceneIndex": 2,
      "start": 89.08,
      "end": 92.365,
      "text": "等于让不同资源争同一个入口。"
    },
    {
      "id": "queue-boundary_0_0",
      "sceneIndex": 3,
      "start": 92.744,
      "end": 96.442,
      "text": "生产者-消费者模型做的第一件事，"
    },
    {
      "id": "queue-boundary_0_1",
      "sceneIndex": 3,
      "start": 96.442,
      "end": 98.06,
      "text": "是把阶段拆开。"
    },
    {
      "id": "queue-boundary_1_0",
      "sceneIndex": 3,
      "start": 98.06,
      "end": 100.776,
      "text": "扫描阶段只生产文件任务，"
    },
    {
      "id": "queue-boundary_1_1",
      "sceneIndex": 3,
      "start": 100.776,
      "end": 105.075,
      "text": "转码阶段只消费原始文件并产出标准音频，"
    },
    {
      "id": "queue-boundary_1_2",
      "sceneIndex": 3,
      "start": 105.075,
      "end": 108.922,
      "text": "识别阶段只消费标准音频并产出结果，"
    },
    {
      "id": "queue-boundary_1_3",
      "sceneIndex": 3,
      "start": 108.922,
      "end": 111.185,
      "text": "写入阶段只负责落盘。"
    },
    {
      "id": "queue-boundary_2_0",
      "sceneIndex": 3,
      "start": 111.185,
      "end": 113.482,
      "text": "阶段之间用 Queue 连接。"
    },
    {
      "id": "queue-boundary_3_0",
      "sceneIndex": 3,
      "start": 113.482,
      "end": 115.867,
      "text": "Queue 不只是一个容器，"
    },
    {
      "id": "queue-boundary_3_1",
      "sceneIndex": 3,
      "start": 115.867,
      "end": 117.059,
      "text": "它是阶段边界，"
    },
    {
      "id": "queue-boundary_3_2",
      "sceneIndex": 3,
      "start": 117.059,
      "end": 118.251,
      "text": "也是压力信号。"
    },
    {
      "id": "queue-boundary_4_0",
      "sceneIndex": 3,
      "start": 118.251,
      "end": 119.72,
      "text": "如果转码变慢，"
    },
    {
      "id": "queue-boundary_4_1",
      "sceneIndex": 3,
      "start": 119.72,
      "end": 122.659,
      "text": "扫描到转码之间的队列会变长；"
    },
    {
      "id": "queue-boundary_4_2",
      "sceneIndex": 3,
      "start": 122.659,
      "end": 124.968,
      "text": "如果 ASR 被限流，"
    },
    {
      "id": "queue-boundary_4_3",
      "sceneIndex": 3,
      "start": 124.968,
      "end": 128.536,
      "text": "转码到 ASR 之间的队列会变长。"
    },
    {
      "id": "bounded_0_0",
      "sceneIndex": 4,
      "start": 128.922,
      "end": 131.034,
      "text": "无界队列看起来最方便，"
    },
    {
      "id": "bounded_0_1",
      "sceneIndex": 4,
      "start": 131.034,
      "end": 133.722,
      "text": "因为 put 几乎不会卡住。"
    },
    {
      "id": "bounded_1_0",
      "sceneIndex": 4,
      "start": 133.722,
      "end": 135.63,
      "text": "但长时间批处理里，"
    },
    {
      "id": "bounded_1_1",
      "sceneIndex": 4,
      "start": 135.63,
      "end": 138.597,
      "text": "无界队列会把下游压力藏起来，"
    },
    {
      "id": "bounded_1_2",
      "sceneIndex": 4,
      "start": 138.597,
      "end": 142.2,
      "text": "最后表现成内存上涨、失败重试堆积，"
    },
    {
      "id": "bounded_1_3",
      "sceneIndex": 4,
      "start": 142.2,
      "end": 144.32,
      "text": "甚至进程被系统杀掉。"
    },
    {
      "id": "bounded_2_0",
      "sceneIndex": 4,
      "start": 144.32,
      "end": 147.988,
      "text": "有界队列会让上游感知下游变慢。"
    },
    {
      "id": "bounded_3_0",
      "sceneIndex": 4,
      "start": 147.988,
      "end": 149.371,
      "text": "当队列满了，"
    },
    {
      "id": "bounded_3_1",
      "sceneIndex": 4,
      "start": 149.371,
      "end": 151.216,
      "text": "生产者会等一等；"
    },
    {
      "id": "bounded_3_2",
      "sceneIndex": 4,
      "start": 151.216,
      "end": 153.06,
      "text": "这不是性能浪费，"
    },
    {
      "id": "bounded_3_3",
      "sceneIndex": 4,
      "start": 153.06,
      "end": 155.135,
      "text": "而是背压开始工作。"
    },
    {
      "id": "code_0_0",
      "sceneIndex": 5,
      "start": 155.5,
      "end": 158.52,
      "text": "线程版流水线可以从三个元素开始："
    },
    {
      "id": "code_0_1",
      "sceneIndex": 5,
      "start": 158.52,
      "end": 161.917,
      "text": "任务对象、Queue、worker。"
    },
    {
      "id": "code_1_0",
      "sceneIndex": 5,
      "start": 161.917,
      "end": 166.55,
      "text": "任务对象保存路径、状态和尝试次数。"
    },
    {
      "id": "code_2_0",
      "sceneIndex": 5,
      "start": 166.55,
      "end": 170.401,
      "text": "每个 worker 从输入队列取任务，"
    },
    {
      "id": "code_2_1",
      "sceneIndex": 5,
      "start": 170.401,
      "end": 172.427,
      "text": "处理后放入输出队列；"
    },
    {
      "id": "code_2_2",
      "sceneIndex": 5,
      "start": 172.427,
      "end": 175.467,
      "text": "异常不会直接让整条流水线崩掉，"
    },
    {
      "id": "code_2_3",
      "sceneIndex": 5,
      "start": 175.467,
      "end": 178.507,
      "text": "而是转成失败结果进入结果队列。"
    },
    {
      "id": "code_3_0",
      "sceneIndex": 5,
      "start": 178.507,
      "end": 181.102,
      "text": "最后由单独 writer 落盘，"
    },
    {
      "id": "code_3_1",
      "sceneIndex": 5,
      "start": 181.102,
      "end": 184.832,
      "text": "这样结果写入、失败记录和 checkpoint"
    },
    {
      "id": "code_3_2",
      "sceneIndex": 5,
      "start": 184.832,
      "end": 186.292,
      "text": "都集中在一个地方。"
    },
    {
      "id": "shutdown_0_0",
      "sceneIndex": 6,
      "start": 186.662,
      "end": 189.657,
      "text": "队列系统最容易写错的地方，"
    },
    {
      "id": "shutdown_0_1",
      "sceneIndex": 6,
      "start": 189.657,
      "end": 190.579,
      "text": "是停止。"
    },
    {
      "id": "shutdown_1_0",
      "sceneIndex": 6,
      "start": 190.579,
      "end": 193.373,
      "text": "如果生产者结束后没有告诉消费者，"
    },
    {
      "id": "shutdown_1_1",
      "sceneIndex": 6,
      "start": 193.373,
      "end": 196.516,
      "text": "worker 会一直阻塞在 get。"
    },
    {
      "id": "shutdown_2_0",
      "sceneIndex": 6,
      "start": 196.516,
      "end": 199.42,
      "text": "如果多个消费者只收到一个停止信号，"
    },
    {
      "id": "shutdown_2_1",
      "sceneIndex": 6,
      "start": 199.42,
      "end": 202.324,
      "text": "可能只有一个 worker 退出，"
    },
    {
      "id": "shutdown_2_2",
      "sceneIndex": 6,
      "start": 202.324,
      "end": 204.886,
      "text": "其它 worker 仍然挂住。"
    },
    {
      "id": "shutdown_3_0",
      "sceneIndex": 6,
      "start": 204.886,
      "end": 208.838,
      "text": "所以停止信号要按下游 worker 数量传播，"
    },
    {
      "id": "shutdown_3_1",
      "sceneIndex": 6,
      "start": 208.838,
      "end": 212.963,
      "text": "队列里的 task_done 和 join 也要"
    },
    {
      "id": "shutdown_3_2",
      "sceneIndex": 6,
      "start": 212.963,
      "end": 213.65,
      "text": "配合好。"
    },
    {
      "id": "failure_0_0",
      "sceneIndex": 7,
      "start": 214.032,
      "end": 216.984,
      "text": "真实任务不会全都成功。"
    },
    {
      "id": "failure_1_0",
      "sceneIndex": 7,
      "start": 216.984,
      "end": 221.667,
      "text": "坏文件、转码失败、ASR 超时、写入失败，"
    },
    {
      "id": "failure_1_1",
      "sceneIndex": 7,
      "start": 221.667,
      "end": 224.566,
      "text": "会同时出现在一条流水线里。"
    },
    {
      "id": "failure_2_0",
      "sceneIndex": 7,
      "start": 224.566,
      "end": 227.333,
      "text": "队列的价值不是让错误消失，"
    },
    {
      "id": "failure_2_1",
      "sceneIndex": 7,
      "start": 227.333,
      "end": 230.313,
      "text": "而是把错误限制在当前任务上。"
    },
    {
      "id": "failure_3_0",
      "sceneIndex": 7,
      "start": 230.313,
      "end": 231.793,
      "text": "一个任务失败后，"
    },
    {
      "id": "failure_3_1",
      "sceneIndex": 7,
      "start": 231.793,
      "end": 233.828,
      "text": "记录为 failed，"
    },
    {
      "id": "failure_3_2",
      "sceneIndex": 7,
      "start": 233.828,
      "end": 235.863,
      "text": "带上阶段名和错误原因；"
    },
    {
      "id": "failure_3_3",
      "sceneIndex": 7,
      "start": 235.863,
      "end": 237.528,
      "text": "其它任务继续推进。"
    },
    {
      "id": "failure_4_0",
      "sceneIndex": 7,
      "start": 237.528,
      "end": 241.467,
      "text": "后续重试也应该从状态表里挑任务，"
    },
    {
      "id": "failure_4_1",
      "sceneIndex": 7,
      "start": 241.467,
      "end": 243.683,
      "text": "而不是从头扫一遍。"
    },
    {
      "id": "metrics_0_0",
      "sceneIndex": 8,
      "start": 244.042,
      "end": 246.065,
      "text": "流水线跑起来以后，"
    },
    {
      "id": "metrics_0_1",
      "sceneIndex": 8,
      "start": 246.065,
      "end": 247.864,
      "text": "不要只看总耗时。"
    },
    {
      "id": "metrics_1_0",
      "sceneIndex": 8,
      "start": 247.864,
      "end": 253.041,
      "text": "至少要记录每个阶段的输入队列长度、处理成功数、失"
    },
    {
      "id": "metrics_1_1",
      "sceneIndex": 8,
      "start": 253.041,
      "end": 256.492,
      "text": "败数、平均耗时和 P95 耗时。"
    },
    {
      "id": "metrics_2_0",
      "sceneIndex": 8,
      "start": 256.492,
      "end": 258.262,
      "text": "队列长度持续上涨，"
    },
    {
      "id": "metrics_2_1",
      "sceneIndex": 8,
      "start": 258.262,
      "end": 260.033,
      "text": "说明下游吞吐不足；"
    },
    {
      "id": "metrics_2_2",
      "sceneIndex": 8,
      "start": 260.033,
      "end": 261.41,
      "text": "队列一直为空，"
    },
    {
      "id": "metrics_2_3",
      "sceneIndex": 8,
      "start": 261.41,
      "end": 263.574,
      "text": "可能说明上游生产不足，"
    },
    {
      "id": "metrics_2_4",
      "sceneIndex": 8,
      "start": 263.574,
      "end": 266.328,
      "text": "或者 worker 配多了。"
    },
    {
      "id": "metrics_3_0",
      "sceneIndex": 8,
      "start": 266.328,
      "end": 271.1,
      "text": "这些指标会告诉你该调扫描、转码、ASR，"
    },
    {
      "id": "metrics_3_1",
      "sceneIndex": 8,
      "start": 271.1,
      "end": 272.293,
      "text": "还是写入，"
    },
    {
      "id": "metrics_3_2",
      "sceneIndex": 8,
      "start": 272.293,
      "end": 274.44,
      "text": "而不是盲目加线程。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 9,
      "start": 274.82,
      "end": 277.12,
      "text": "最后把这一集收回来。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 9,
      "start": 277.12,
      "end": 280.3,
      "text": "我们先从批量音频处理看到问题："
    },
    {
      "id": "close_1_1",
      "sceneIndex": 9,
      "start": 280.3,
      "end": 284.328,
      "text": "扫描、转码、ASR 和写入的瓶颈不同，"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 9,
      "start": 284.328,
      "end": 289.416,
      "text": "放进一个并发池会把资源竞争、错误和重试混在一起。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 9,
      "start": 289.416,
      "end": 292.501,
      "text": "接着用 Queue 把阶段拆开，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 9,
      "start": 292.501,
      "end": 294.043,
      "text": "让队列既是边界，"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 9,
      "start": 294.043,
      "end": 295.393,
      "text": "也是压力信号；"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 9,
      "start": 295.393,
      "end": 296.549,
      "text": "下游变慢时，"
    },
    {
      "id": "close_2_4",
      "sceneIndex": 9,
      "start": 296.549,
      "end": 299.634,
      "text": "队列长度会比总耗时更早暴露问题。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 9,
      "start": 299.634,
      "end": 301.533,
      "text": "然后用有界队列传递背压，"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 9,
      "start": 301.533,
      "end": 305.331,
      "text": "用 worker 骨架固定取任务、处理、交给下一"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 9,
      "start": 305.331,
      "end": 306.122,
      "text": "段的节奏，"
    },
    {
      "id": "close_3_3",
      "sceneIndex": 9,
      "start": 306.122,
      "end": 309.129,
      "text": "用单独 writer 收敛结果、失败和"
    },
    {
      "id": "close_3_4",
      "sceneIndex": 9,
      "start": 309.129,
      "end": 310.87,
      "text": "checkpoint。"
    },
    {
      "id": "close_4_0",
      "sceneIndex": 9,
      "start": 310.87,
      "end": 313.597,
      "text": "收尾时要记住 sentinel、"
    },
    {
      "id": "close_4_1",
      "sceneIndex": 9,
      "start": 313.597,
      "end": 316.495,
      "text": "task_done 和 join；"
    },
    {
      "id": "close_4_2",
      "sceneIndex": 9,
      "start": 316.495,
      "end": 318.881,
      "text": "失败时要把错误变成任务状态；"
    },
    {
      "id": "close_4_3",
      "sceneIndex": 9,
      "start": 318.881,
      "end": 322.972,
      "text": "运行时要看 qsize、成功数、失败数、平均耗时"
    },
    {
      "id": "close_4_4",
      "sceneIndex": 9,
      "start": 322.972,
      "end": 323.995,
      "text": "和 P95。"
    },
    {
      "id": "close_5_0",
      "sceneIndex": 9,
      "start": 323.995,
      "end": 328.601,
      "text": "所以这集真正留下的不是一个 Queue API，"
    },
    {
      "id": "close_5_1",
      "sceneIndex": 9,
      "start": 328.601,
      "end": 333.207,
      "text": "而是一条可恢复、可观测、能继续扩展限流、背压和重"
    },
    {
      "id": "close_5_2",
      "sceneIndex": 9,
      "start": 333.207,
      "end": 334.742,
      "text": "试的并发流水线。"
    }
  ]
};

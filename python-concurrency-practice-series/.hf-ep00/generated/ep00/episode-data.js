window.PY_EPISODE = {
  "id": "ep00",
  "no": "EP00",
  "title": "Python 并发工程全景图",
  "subtitle": "先看资源边界，再谈工具选择",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "Python 并发实战解决的是资源协作",
      "visual": "close",
      "nodes": [
        "真实任务",
        "资源边界",
        "并发模型",
        "工程控制",
        "数据验证"
      ],
      "evidence": "这一期不是讲某个 API 的语法，而是建立整个系列的判断地图。",
      "detail": [
        "讲什么：并发工程地图",
        "为什么需要：避免盲目加并发",
        "从语音流水线进入"
      ],
      "narration": [
        "这一期，我们把 Python 并发放进一个真实工程问题里看。",
        "它讲的不是某个 API 怎么调用，而是当一个任务变慢时，怎样判断资源边界，怎样选择并发模型，怎样控制压力，最后怎样证明方案真的有效。",
        "为什么需要这张地图？因为并发代码最常见的失败，不是没有启动更多任务，而是不知道这些任务正在争什么资源。",
        "接下来用批量语音处理做入口，再把概念展开成一套可以复用的学习路线。"
      ]
    },
    {
      "id": "why",
      "chapter": "为什么需要",
      "title": "同样叫慢，背后的资源完全不同",
      "visual": "metrics",
      "nodes": [
        "网络等待",
        "磁盘读写",
        "CPU 计算",
        "API 限流",
        "GPU/内存"
      ],
      "evidence": "慢不是一种原因。原因不同，并发模型就不同。",
      "detail": [
        "等待型任务",
        "计算型任务",
        "限流和堆积"
      ],
      "narration": [
        "一个 Python 程序变慢，表面上都叫耗时长，里面却可能是完全不同的问题。",
        "它可能在等网络返回，可能在等磁盘读写，也可能正在做解码、压缩、特征提取或模型推理。",
        "如果外部 API 有配额，并发越高，429、超时和重试可能越多。",
        "如果本地模型占用 GPU 和显存，任务无限提交只会把等待队列和内存一起撑起来。"
      ]
    },
    {
      "id": "wrong-start",
      "chapter": "错误起点",
      "title": "不要从线程、协程、进程的排行榜开始",
      "visual": "pool",
      "nodes": [
        "threading",
        "asyncio",
        "multiprocessing",
        "Queue"
      ],
      "evidence": "这些工具不是性能排名，而是面对不同瓶颈的选择。",
      "detail": [
        "先问任务卡在哪里",
        "再看库和运行时边界",
        "最后决定组合方式"
      ],
      "narration": [
        "很多教程会从 threading、asyncio、multiprocessing 开始排队介绍。",
        "这个顺序方便查语法，却容易让人以为并发选型是一张性能排行榜。",
        "真实项目里，线程池、协程、进程池和队列经常同时出现，它们分别服务于不同阶段。",
        "所以这个系列先给出判断顺序，而不是先把工具名字背一遍。"
      ]
    },
    {
      "id": "map",
      "chapter": "五层地图",
      "title": "先判断瓶颈，再选择模型，再控制压力",
      "visual": "pipeline",
      "nodes": [
        "真实任务",
        "瓶颈判断",
        "并发模型",
        "工程控制",
        "结果验证"
      ],
      "evidence": "这五层会贯穿后续所有音频、文件和 API 并发场景。",
      "detail": [
        "任务先落地",
        "模型要有边界",
        "指标结束争论"
      ],
      "narration": [
        "这套系列会反复使用同一张五层地图。",
        "第一层是真实任务，先看业务动作是什么。第二层是瓶颈判断，找出网络、磁盘、CPU、GPU、API 或内存哪个先到上限。",
        "第三层才是并发模型，线程池、asyncio、进程池、队列和流水线各有适合的位置。",
        "第四层是工程控制，包括超时、取消、重试、限流、背压和 checkpoint。第五层是结果验证，用吞吐、延迟、错误率和资源占用结束争论。"
      ]
    },
    {
      "id": "speech-pipeline",
      "chapter": "示例引入",
      "title": "批量语音处理天然是多阶段任务",
      "visual": "queues",
      "nodes": [
        "扫描文件",
        "校验格式",
        "转码切片",
        "ASR/TTS",
        "结果落盘"
      ],
      "evidence": "一条语音流水线里，磁盘、CPU、网络、配额和状态恢复会一起出现。",
      "detail": [
        "扫描和读写看磁盘",
        "转码和特征看 CPU",
        "识别和生成看配额"
      ],
      "narration": [
        "为了让后面的内容不散，我们会用批量语音处理贯穿整个系列。",
        "输入是一批音频文件，先扫描目录，再校验格式，接着转码、重采样、切片，然后调用 ASR 转写或 TTS 生成语音，最后写入结果。",
        "这条链路很适合讲并发，因为每一段的主要资源都不一样。",
        "扫描和读写常常受磁盘影响，转码可能受 CPU 和外部命令影响，ASR 和 TTS 又受网络、服务端配额和费用影响。"
      ]
    },
    {
      "id": "model-fit",
      "chapter": "模型匹配",
      "title": "一个系统里可以同时有多种并发模型",
      "visual": "table",
      "rows": [
        [
          "文件扫描",
          "磁盘 I/O",
          "线程池"
        ],
        [
          "ASR 请求",
          "网络/配额",
          "asyncio"
        ],
        [
          "音频转码",
          "CPU/外部命令",
          "进程或命令池"
        ],
        [
          "结果写入",
          "状态恢复",
          "单 writer"
        ]
      ],
      "evidence": "选型不是押注一个工具，而是按阶段匹配资源边界。",
      "detail": [
        "等待任务用等待型模型",
        "计算任务隔离计算资源",
        "状态收敛到清楚位置"
      ],
      "narration": [
        "这也是为什么并发实战很少是一个模型包打天下。",
        "文件扫描可能用有界线程池，ASR 请求可能用 asyncio 加限流，音频转码可能交给外部命令池或进程池。",
        "结果写入反而不一定要并发，很多时候用单独 writer 把状态收敛起来，更容易保证幂等和恢复。",
        "后面的每一集，都会把某一种模型放回这张表里，而不是脱离场景空讲语法。"
      ]
    },
    {
      "id": "control",
      "chapter": "工程控制",
      "title": "能启动并发只是开始，能收住压力才算工程",
      "visual": "backpressure",
      "nodes": [
        "timeout",
        "cancel",
        "retry",
        "rate limit",
        "backpressure",
        "checkpoint"
      ],
      "evidence": "没有边界的并发，会把慢、错和重试一起放大。",
      "detail": [
        "每个等待要有超时",
        "每次重试要有退避",
        "每条队列要有上限"
      ],
      "narration": [
        "并发程序能跑起来，并不代表它能长期稳定运行。",
        "一个外部接口慢了，如果没有超时，worker 会被长期占住。一次批处理失败了，如果没有 checkpoint，就只能从头再来。",
        "如果重试没有退避，失败任务会在系统最脆弱的时候制造第二波压力。",
        "所以这一系列不会只讲怎么启动任务，也会讲怎么给任务数、队列长度、请求速率和重试次数加上边界。"
      ]
    },
    {
      "id": "measure",
      "chapter": "结果验证",
      "title": "并发优化要用指标结束争论",
      "visual": "code",
      "code": [
        "metrics = {",
        "    'throughput': jobs_done / seconds,",
        "    'avg_latency': mean(latencies),",
        "    'p95_latency': percentile(latencies, 95),",
        "    'error_rate': failed / total,",
        "    'queue_depth': qsize,",
        "}"
      ],
      "evidence": "只看总耗时，很容易忽略尾延迟、错误率和资源成本。",
      "detail": [
        "吞吐是否提升",
        "错误率是否可控",
        "瓶颈有没有转移"
      ],
      "narration": [
        "最后，并发方案不能靠感觉验收。",
        "你至少要看吞吐、平均延迟、P95 延迟、错误率、队列长度，以及 CPU、内存、磁盘、网络和 GPU 的利用率。",
        "有些方案看起来总耗时下降了，但 P95 延迟更差，失败率更高，或者外部 API 成本更高。",
        "只有指标一起变好，才说明这次并发优化真的有意义。"
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "后续每集都回到这张地图",
      "visual": "close",
      "nodes": [
        "瓶颈",
        "模型",
        "边界",
        "恢复",
        "观测"
      ],
      "evidence": "下一期从第一步开始：先判断任务到底被哪个资源限制。",
      "detail": [
        "不要先选工具",
        "不要无限提交",
        "不要跳过验证"
      ],
      "narration": [
        "把这张地图先放在脑子里：先判断瓶颈，再选择模型，再控制压力，最后用数据验证。",
        "后续讲线程池、asyncio、进程池、队列、限流和语音文件并发时，都会回到这五层。",
        "下一期不急着写线程或协程，先处理最容易被跳过的一步：判断一个任务到底卡在 I/O、CPU、API、GPU 还是内存。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 303.104,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 38.05,
      "duration": 38.05,
      "audioDuration": 37.8
    },
    {
      "id": "why",
      "sceneIndex": 1,
      "start": 38.05,
      "end": 70.244,
      "duration": 32.194,
      "audioDuration": 31.944
    },
    {
      "id": "wrong-start",
      "sceneIndex": 2,
      "start": 70.244,
      "end": 97.974,
      "duration": 27.73,
      "audioDuration": 27.48
    },
    {
      "id": "map",
      "sceneIndex": 3,
      "start": 97.974,
      "end": 137.656,
      "duration": 39.682,
      "audioDuration": 39.432
    },
    {
      "id": "speech-pipeline",
      "sceneIndex": 4,
      "start": 137.656,
      "end": 174.842,
      "duration": 37.186,
      "audioDuration": 36.936
    },
    {
      "id": "model-fit",
      "sceneIndex": 5,
      "start": 174.842,
      "end": 208.332,
      "duration": 33.49,
      "audioDuration": 33.24
    },
    {
      "id": "control",
      "sceneIndex": 6,
      "start": 208.332,
      "end": 242.47,
      "duration": 34.138,
      "audioDuration": 33.888
    },
    {
      "id": "measure",
      "sceneIndex": 7,
      "start": 242.47,
      "end": 273.224,
      "duration": 30.754,
      "audioDuration": 30.504
    },
    {
      "id": "close",
      "sceneIndex": 8,
      "start": 273.224,
      "end": 303.104,
      "duration": 29.88,
      "audioDuration": 29.88
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 0.732,
      "text": "这一期，"
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 0.732,
      "end": 4.822,
      "text": "我们把 Python 并发放进一个真实工程问题里"
    },
    {
      "id": "intro_0_2",
      "sceneIndex": 0,
      "start": 4.822,
      "end": 5.163,
      "text": "看。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 5.163,
      "end": 8.687,
      "text": "它讲的不是某个 API 怎么调用，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 8.687,
      "end": 10.967,
      "text": "而是当一个任务变慢时，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 10.967,
      "end": 12.833,
      "text": "怎样判断资源边界，"
    },
    {
      "id": "intro_1_3",
      "sceneIndex": 0,
      "start": 12.833,
      "end": 14.699,
      "text": "怎样选择并发模型，"
    },
    {
      "id": "intro_1_4",
      "sceneIndex": 0,
      "start": 14.699,
      "end": 16.15,
      "text": "怎样控制压力，"
    },
    {
      "id": "intro_1_5",
      "sceneIndex": 0,
      "start": 16.15,
      "end": 18.845,
      "text": "最后怎样证明方案真的有效。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 18.845,
      "end": 21.372,
      "text": "为什么需要这张地图？"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 21.372,
      "end": 24.099,
      "text": "因为并发代码最常见的失败，"
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 24.099,
      "end": 26.406,
      "text": "不是没有启动更多任务，"
    },
    {
      "id": "intro_3_2",
      "sceneIndex": 0,
      "start": 26.406,
      "end": 29.972,
      "text": "而是不知道这些任务正在争什么资源。"
    },
    {
      "id": "intro_4_0",
      "sceneIndex": 0,
      "start": 29.972,
      "end": 33.263,
      "text": "接下来用批量语音处理做入口，"
    },
    {
      "id": "intro_4_1",
      "sceneIndex": 0,
      "start": 33.263,
      "end": 37.73,
      "text": "再把概念展开成一套可以复用的学习路线。"
    },
    {
      "id": "why_0_0",
      "sceneIndex": 1,
      "start": 38.1,
      "end": 40.907,
      "text": "一个 Python 程序变慢，"
    },
    {
      "id": "why_0_1",
      "sceneIndex": 1,
      "start": 40.907,
      "end": 42.591,
      "text": "表面上都叫耗时长，"
    },
    {
      "id": "why_0_2",
      "sceneIndex": 1,
      "start": 42.591,
      "end": 45.21,
      "text": "里面却可能是完全不同的问题。"
    },
    {
      "id": "why_1_0",
      "sceneIndex": 1,
      "start": 45.21,
      "end": 47.487,
      "text": "它可能在等网络返回，"
    },
    {
      "id": "why_1_1",
      "sceneIndex": 1,
      "start": 47.487,
      "end": 49.536,
      "text": "可能在等磁盘读写，"
    },
    {
      "id": "why_1_2",
      "sceneIndex": 1,
      "start": 49.536,
      "end": 54.544,
      "text": "也可能正在做解码、压缩、特征提取或模型推理。"
    },
    {
      "id": "why_2_0",
      "sceneIndex": 1,
      "start": 54.544,
      "end": 57.392,
      "text": "如果外部 API 有配额，"
    },
    {
      "id": "why_2_1",
      "sceneIndex": 1,
      "start": 57.392,
      "end": 58.488,
      "text": "并发越高，"
    },
    {
      "id": "why_2_2",
      "sceneIndex": 1,
      "start": 58.488,
      "end": 61.555,
      "text": "429、超时和重试可能越多。"
    },
    {
      "id": "why_3_0",
      "sceneIndex": 1,
      "start": 61.555,
      "end": 65.209,
      "text": "如果本地模型占用 GPU 和显存，"
    },
    {
      "id": "why_3_1",
      "sceneIndex": 1,
      "start": 65.209,
      "end": 69.938,
      "text": "任务无限提交只会把等待队列和内存一起撑起来。"
    },
    {
      "id": "wrong-start_0_0",
      "sceneIndex": 2,
      "start": 70.294,
      "end": 73.156,
      "text": "很多教程会从 threading、asyncio"
    },
    {
      "id": "wrong-start_0_1",
      "sceneIndex": 2,
      "start": 73.156,
      "end": 76.018,
      "text": "、multiprocessing 开始排队介绍。"
    },
    {
      "id": "wrong-start_1_0",
      "sceneIndex": 2,
      "start": 76.018,
      "end": 78.278,
      "text": "这个顺序方便查语法，"
    },
    {
      "id": "wrong-start_1_1",
      "sceneIndex": 2,
      "start": 78.278,
      "end": 82.798,
      "text": "却容易让人以为并发选型是一张性能排行榜。"
    },
    {
      "id": "wrong-start_2_0",
      "sceneIndex": 2,
      "start": 82.798,
      "end": 84.169,
      "text": "真实项目里，"
    },
    {
      "id": "wrong-start_2_1",
      "sceneIndex": 2,
      "start": 84.169,
      "end": 88.738,
      "text": "线程池、协程、进程池和队列经常同时出现，"
    },
    {
      "id": "wrong-start_2_2",
      "sceneIndex": 2,
      "start": 88.738,
      "end": 91.48,
      "text": "它们分别服务于不同阶段。"
    },
    {
      "id": "wrong-start_3_0",
      "sceneIndex": 2,
      "start": 91.48,
      "end": 94.678,
      "text": "所以这个系列先给出判断顺序，"
    },
    {
      "id": "wrong-start_3_1",
      "sceneIndex": 2,
      "start": 94.678,
      "end": 97.648,
      "text": "而不是先把工具名字背一遍。"
    },
    {
      "id": "map_0_0",
      "sceneIndex": 3,
      "start": 98.024,
      "end": 102.05,
      "text": "这套系列会反复使用同一张五层地图。"
    },
    {
      "id": "map_1_0",
      "sceneIndex": 3,
      "start": 102.05,
      "end": 104.026,
      "text": "第一层是真实任务，"
    },
    {
      "id": "map_1_1",
      "sceneIndex": 3,
      "start": 104.026,
      "end": 106.221,
      "text": "先看业务动作是什么。"
    },
    {
      "id": "map_2_0",
      "sceneIndex": 3,
      "start": 106.221,
      "end": 108.127,
      "text": "第二层是瓶颈判断，"
    },
    {
      "id": "map_2_1",
      "sceneIndex": 3,
      "start": 108.127,
      "end": 113.211,
      "text": "找出网络、磁盘、CPU、GPU、API 或内存哪"
    },
    {
      "id": "map_2_2",
      "sceneIndex": 3,
      "start": 113.211,
      "end": 114.482,
      "text": "个先到上限。"
    },
    {
      "id": "map_3_0",
      "sceneIndex": 3,
      "start": 114.482,
      "end": 116.472,
      "text": "第三层才是并发模型，"
    },
    {
      "id": "map_3_1",
      "sceneIndex": 3,
      "start": 116.472,
      "end": 121.25,
      "text": "线程池、asyncio、进程池、队列和流水线各有"
    },
    {
      "id": "map_3_2",
      "sceneIndex": 3,
      "start": 121.25,
      "end": 122.444,
      "text": "适合的位置。"
    },
    {
      "id": "map_4_0",
      "sceneIndex": 3,
      "start": 122.444,
      "end": 124.217,
      "text": "第四层是工程控制，"
    },
    {
      "id": "map_4_1",
      "sceneIndex": 3,
      "start": 124.217,
      "end": 128.945,
      "text": "包括超时、取消、重试、限流、背压和 checkp"
    },
    {
      "id": "map_4_2",
      "sceneIndex": 3,
      "start": 128.945,
      "end": 129.93,
      "text": "oint。"
    },
    {
      "id": "map_5_0",
      "sceneIndex": 3,
      "start": 129.93,
      "end": 132.232,
      "text": "第五层是结果验证，"
    },
    {
      "id": "map_5_1",
      "sceneIndex": 3,
      "start": 132.232,
      "end": 137.348,
      "text": "用吞吐、延迟、错误率和资源占用结束争论。"
    },
    {
      "id": "speech-pipeline_0_0",
      "sceneIndex": 4,
      "start": 137.706,
      "end": 140.051,
      "text": "为了让后面的内容不散，"
    },
    {
      "id": "speech-pipeline_0_1",
      "sceneIndex": 4,
      "start": 140.051,
      "end": 143.675,
      "text": "我们会用批量语音处理贯穿整个系列。"
    },
    {
      "id": "speech-pipeline_1_0",
      "sceneIndex": 4,
      "start": 143.675,
      "end": 145.788,
      "text": "输入是一批音频文件，"
    },
    {
      "id": "speech-pipeline_1_1",
      "sceneIndex": 4,
      "start": 145.788,
      "end": 147.057,
      "text": "先扫描目录，"
    },
    {
      "id": "speech-pipeline_1_2",
      "sceneIndex": 4,
      "start": 147.057,
      "end": 148.325,
      "text": "再校验格式，"
    },
    {
      "id": "speech-pipeline_1_3",
      "sceneIndex": 4,
      "start": 148.325,
      "end": 150.861,
      "text": "接着转码、重采样、切片，"
    },
    {
      "id": "speech-pipeline_1_4",
      "sceneIndex": 4,
      "start": 150.861,
      "end": 155.511,
      "text": "然后调用 ASR 转写或 TTS 生成语音，"
    },
    {
      "id": "speech-pipeline_1_5",
      "sceneIndex": 4,
      "start": 155.511,
      "end": 156.99,
      "text": "最后写入结果。"
    },
    {
      "id": "speech-pipeline_2_0",
      "sceneIndex": 4,
      "start": 156.99,
      "end": 159.439,
      "text": "这条链路很适合讲并发，"
    },
    {
      "id": "speech-pipeline_2_1",
      "sceneIndex": 4,
      "start": 159.439,
      "end": 162.778,
      "text": "因为每一段的主要资源都不一样。"
    },
    {
      "id": "speech-pipeline_3_0",
      "sceneIndex": 4,
      "start": 162.778,
      "end": 165.455,
      "text": "扫描和读写常常受磁盘影响，"
    },
    {
      "id": "speech-pipeline_3_1",
      "sceneIndex": 4,
      "start": 165.455,
      "end": 169.162,
      "text": "转码可能受 CPU 和外部命令影响，"
    },
    {
      "id": "speech-pipeline_3_2",
      "sceneIndex": 4,
      "start": 169.162,
      "end": 174.105,
      "text": "ASR 和 TTS 又受网络、服务端配额和费用影"
    },
    {
      "id": "speech-pipeline_3_3",
      "sceneIndex": 4,
      "start": 174.105,
      "end": 174.517,
      "text": "响。"
    },
    {
      "id": "model-fit_0_0",
      "sceneIndex": 5,
      "start": 174.892,
      "end": 180.385,
      "text": "这也是为什么并发实战很少是一个模型包打天下。"
    },
    {
      "id": "model-fit_1_0",
      "sceneIndex": 5,
      "start": 180.385,
      "end": 182.924,
      "text": "文件扫描可能用有界线程池，"
    },
    {
      "id": "model-fit_1_1",
      "sceneIndex": 5,
      "start": 182.924,
      "end": 187.222,
      "text": "ASR 请求可能用 asyncio 加限流，"
    },
    {
      "id": "model-fit_1_2",
      "sceneIndex": 5,
      "start": 187.222,
      "end": 190.738,
      "text": "音频转码可能交给外部命令池或进程池。"
    },
    {
      "id": "model-fit_2_0",
      "sceneIndex": 5,
      "start": 190.738,
      "end": 193.162,
      "text": "结果写入反而不一定要并发，"
    },
    {
      "id": "model-fit_2_1",
      "sceneIndex": 5,
      "start": 193.162,
      "end": 197.451,
      "text": "很多时候用单独 writer 把状态收敛起来，"
    },
    {
      "id": "model-fit_2_2",
      "sceneIndex": 5,
      "start": 197.451,
      "end": 199.502,
      "text": "更容易保证幂等和恢复。"
    },
    {
      "id": "model-fit_3_0",
      "sceneIndex": 5,
      "start": 199.502,
      "end": 201.253,
      "text": "后面的每一集，"
    },
    {
      "id": "model-fit_3_1",
      "sceneIndex": 5,
      "start": 201.253,
      "end": 205.005,
      "text": "都会把某一种模型放回这张表里，"
    },
    {
      "id": "model-fit_3_2",
      "sceneIndex": 5,
      "start": 205.005,
      "end": 208.007,
      "text": "而不是脱离场景空讲语法。"
    },
    {
      "id": "control_0_0",
      "sceneIndex": 6,
      "start": 208.382,
      "end": 210.401,
      "text": "并发程序能跑起来，"
    },
    {
      "id": "control_0_1",
      "sceneIndex": 6,
      "start": 210.401,
      "end": 213.318,
      "text": "并不代表它能长期稳定运行。"
    },
    {
      "id": "control_1_0",
      "sceneIndex": 6,
      "start": 213.318,
      "end": 215.177,
      "text": "一个外部接口慢了，"
    },
    {
      "id": "control_1_1",
      "sceneIndex": 6,
      "start": 215.177,
      "end": 216.623,
      "text": "如果没有超时，"
    },
    {
      "id": "control_1_2",
      "sceneIndex": 6,
      "start": 216.623,
      "end": 219.514,
      "text": "worker 会被长期占住。"
    },
    {
      "id": "control_2_0",
      "sceneIndex": 6,
      "start": 219.514,
      "end": 221.018,
      "text": "一次批处理失败了，"
    },
    {
      "id": "control_2_1",
      "sceneIndex": 6,
      "start": 221.018,
      "end": 223.693,
      "text": "如果没有 checkpoint，"
    },
    {
      "id": "control_2_2",
      "sceneIndex": 6,
      "start": 223.693,
      "end": 225.03,
      "text": "就只能从头再来。"
    },
    {
      "id": "control_3_0",
      "sceneIndex": 6,
      "start": 225.03,
      "end": 227.026,
      "text": "如果重试没有退避，"
    },
    {
      "id": "control_3_1",
      "sceneIndex": 6,
      "start": 227.026,
      "end": 231.905,
      "text": "失败任务会在系统最脆弱的时候制造第二波压力。"
    },
    {
      "id": "control_4_0",
      "sceneIndex": 6,
      "start": 231.905,
      "end": 235.696,
      "text": "所以这一系列不会只讲怎么启动任务，"
    },
    {
      "id": "control_4_1",
      "sceneIndex": 6,
      "start": 235.696,
      "end": 241.048,
      "text": "也会讲怎么给任务数、队列长度、请求速率和重试次数"
    },
    {
      "id": "control_4_2",
      "sceneIndex": 6,
      "start": 241.048,
      "end": 242.163,
      "text": "加上边界。"
    },
    {
      "id": "measure_0_0",
      "sceneIndex": 7,
      "start": 242.52,
      "end": 243.254,
      "text": "最后，"
    },
    {
      "id": "measure_0_1",
      "sceneIndex": 7,
      "start": 243.254,
      "end": 246.192,
      "text": "并发方案不能靠感觉验收。"
    },
    {
      "id": "measure_1_0",
      "sceneIndex": 7,
      "start": 246.192,
      "end": 251.078,
      "text": "你至少要看吞吐、平均延迟、P95 延迟、错误率、"
    },
    {
      "id": "measure_1_1",
      "sceneIndex": 7,
      "start": 251.078,
      "end": 252.095,
      "text": "队列长度，"
    },
    {
      "id": "measure_1_2",
      "sceneIndex": 7,
      "start": 252.095,
      "end": 256.981,
      "text": "以及 CPU、内存、磁盘、网络和 GPU 的利用"
    },
    {
      "id": "measure_1_3",
      "sceneIndex": 7,
      "start": 256.981,
      "end": 257.388,
      "text": "率。"
    },
    {
      "id": "measure_2_0",
      "sceneIndex": 7,
      "start": 257.388,
      "end": 260.296,
      "text": "有些方案看起来总耗时下降了，"
    },
    {
      "id": "measure_2_1",
      "sceneIndex": 7,
      "start": 260.296,
      "end": 262.581,
      "text": "但 P95 延迟更差，"
    },
    {
      "id": "measure_2_2",
      "sceneIndex": 7,
      "start": 262.581,
      "end": 263.828,
      "text": "失败率更高，"
    },
    {
      "id": "measure_2_3",
      "sceneIndex": 7,
      "start": 263.828,
      "end": 266.736,
      "text": "或者外部 API 成本更高。"
    },
    {
      "id": "measure_3_0",
      "sceneIndex": 7,
      "start": 266.736,
      "end": 269.044,
      "text": "只有指标一起变好，"
    },
    {
      "id": "measure_3_1",
      "sceneIndex": 7,
      "start": 269.044,
      "end": 272.891,
      "text": "才说明这次并发优化真的有意义。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 8,
      "start": 273.274,
      "end": 276.12,
      "text": "把这张地图先放在脑子里："
    },
    {
      "id": "close_0_1",
      "sceneIndex": 8,
      "start": 276.12,
      "end": 277.543,
      "text": "先判断瓶颈，"
    },
    {
      "id": "close_0_2",
      "sceneIndex": 8,
      "start": 277.543,
      "end": 278.966,
      "text": "再选择模型，"
    },
    {
      "id": "close_0_3",
      "sceneIndex": 8,
      "start": 278.966,
      "end": 280.389,
      "text": "再控制压力，"
    },
    {
      "id": "close_0_4",
      "sceneIndex": 8,
      "start": 280.389,
      "end": 282.286,
      "text": "最后用数据验证。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 8,
      "start": 282.286,
      "end": 287.257,
      "text": "后续讲线程池、asyncio、进程池、队列、限流"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 8,
      "start": 287.257,
      "end": 289.121,
      "text": "和语音文件并发时，"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 8,
      "start": 289.121,
      "end": 290.778,
      "text": "都会回到这五层。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 8,
      "start": 290.778,
      "end": 293.522,
      "text": "下一期不急着写线程或协程，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 8,
      "start": 293.522,
      "end": 296.266,
      "text": "先处理最容易被跳过的一步："
    },
    {
      "id": "close_2_2",
      "sceneIndex": 8,
      "start": 296.266,
      "end": 301.331,
      "text": "判断一个任务到底卡在 I/O、CPU、API、G"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 8,
      "start": 301.331,
      "end": 303.02,
      "text": "PU 还是内存。"
    }
  ]
};

window.PY_EPISODE = {
  "id": "ep13",
  "no": "EP13",
  "title": "批量语音转码与预处理",
  "subtitle": "用 ffmpeg 有界命令池，把输入先标准化",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "语音预处理是在稳定输入，也是在控制资源",
      "visual": "close",
      "evidence": "ASR 之前的音频预处理，会同时影响识别质量和并发稳定性。",
      "detail": [
        "讲什么：批量音频预处理",
        "为什么需要：输入不一致",
        "工具：ffmpeg 命令池"
      ],
      "narration": [
        "这一集讲批量语音转码与预处理。",
        "它解决的是输入不稳定：格式、采样率、声道、响度和切片方式不一致，会让后面的识别质量和并发稳定性一起波动。",
        "核心工具是 ffmpeg 有界命令池、临时目录管理和退出码处理。"
      ],
      "nodes": [
        "格式标准化",
        "ffmpeg",
        "命令池",
        "临时文件"
      ],
      "supports": [
        {
          "title": "格式标准化",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "格式标准化"
          ]
        },
        {
          "title": "ffmpeg",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "ffmpeg"
          ]
        },
        {
          "title": "命令池",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "命令池"
          ]
        },
        {
          "title": "临时文件",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "临时文件"
          ]
        }
      ]
    },
    {
      "id": "input",
      "chapter": "问题现场",
      "title": "mp3、wav、m4a 混在一起，后面每一步都会抖",
      "visual": "table",
      "evidence": "输入不标准，ASR 阶段的错误和耗时也会变得不稳定。",
      "detail": [
        "格式混杂",
        "采样率不一",
        "响度波动"
      ],
      "narration": [
        "同一批录音里可能有 mp3、wav、m4a，采样率不一致，声道不一致，响度也不一致。",
        "如果直接并发上传到 ASR，后面会同时遇到质量波动、耗时波动和失败重试。",
        "所以预处理的第一目标，是把输入变成可预测的标准格式。"
      ],
      "headers": [
        "输入问题",
        "后果",
        "解决工具"
      ],
      "rows": [
        [
          "格式混杂",
          "解码失败",
          "ffmpeg decode"
        ],
        [
          "采样率不一",
          "模型表现波动",
          "-ar 16000"
        ],
        [
          "多声道",
          "体积和质量不稳",
          "-ac 1"
        ],
        [
          "响度差异",
          "识别不稳定",
          "loudnorm"
        ]
      ],
      "supports": [
        {
          "title": "格式混杂",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "格式混杂"
          ]
        },
        {
          "title": "采样率不一",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "采样率不一"
          ]
        },
        {
          "title": "响度波动",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "响度波动"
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
      "id": "command",
      "chapter": "命令模板",
      "title": "ffmpeg 命令要固定参数，也要保留退出码",
      "visual": "code",
      "evidence": "命令模板解决标准化，退出码和 stderr 解决定位。",
      "detail": [
        "固定采样率",
        "单声道",
        "覆盖策略"
      ],
      "narration": [
        "ffmpeg 命令要明确输入、输出和标准化参数。",
        "例如转成十六千赫兹、单声道、wav，并把 stderr 和退出码记录下来。",
        "命令失败时，不要吞掉错误，要把它写进任务状态。"
      ],
      "code": [
        "cmd = [",
        "  'ffmpeg', '-y', '-i', src,",
        "  '-ar', '16000', '-ac', '1',",
        "  '-af', 'loudnorm',",
        "  dst",
        "]",
        "proc = subprocess.run(cmd, capture_output=True, text=True)",
        "if proc.returncode != 0:",
        "    raise RuntimeError(proc.stderr[-500:])"
      ],
      "supports": [
        {
          "title": "固定采样率",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "固定采样率"
          ]
        },
        {
          "title": "单声道",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "单声道"
          ]
        },
        {
          "title": "覆盖策略",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "覆盖策略"
          ]
        },
        {
          "title": "命令模板",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "命令模板"
          ]
        }
      ]
    },
    {
      "id": "pool",
      "chapter": "命令池",
      "title": "外部命令也需要并发上限",
      "visual": "table",
      "evidence": "命令池解决的是 CPU、磁盘和进程数边界。",
      "detail": [
        "Semaphore",
        "Process count",
        "磁盘 I/O"
      ],
      "narration": [
        "ffmpeg 是外部进程，不是普通 Python 函数。",
        "并发开太多，会同时吃 CPU、磁盘和进程表。",
        "用 Semaphore 或线程池控制命令数量，让转码阶段独立于网络请求阶段。"
      ],
      "headers": [
        "资源",
        "问题信号",
        "解决工具"
      ],
      "rows": [
        [
          "CPU",
          "全核打满",
          "命令池上限"
        ],
        [
          "磁盘",
          "读写等待升高",
          "降低并发"
        ],
        [
          "进程数",
          "系统负载变高",
          "Semaphore"
        ],
        [
          "临时文件",
          "目录膨胀",
          "tempdir 清理"
        ]
      ],
      "supports": [
        {
          "title": "Semaphore",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "Semaphore"
          ]
        },
        {
          "title": "Process count",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "Process",
            "count"
          ]
        },
        {
          "title": "磁盘 I/O",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "磁盘",
            "I",
            "O"
          ]
        },
        {
          "title": "命令池",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "命令池"
          ]
        }
      ]
    },
    {
      "id": "temp",
      "chapter": "临时文件",
      "title": "临时目录要能清理，也要能保留失败现场",
      "visual": "table",
      "evidence": "临时文件管理解决磁盘膨胀和失败复现。",
      "detail": [
        "workdir",
        "atomic rename",
        "failed samples"
      ],
      "narration": [
        "预处理会制造临时文件。",
        "正常完成后可以原子重命名到目标目录，失败时保留必要样本和日志到隔离目录。",
        "这样磁盘不会无限增长，坏文件也能复现。"
      ],
      "headers": [
        "阶段",
        "动作",
        "工具"
      ],
      "rows": [
        [
          "开始",
          "创建 workdir",
          "TemporaryDirectory"
        ],
        [
          "成功",
          "rename 到目标",
          "atomic replace"
        ],
        [
          "失败",
          "保留 stderr",
          "failed dir"
        ],
        [
          "结束",
          "清理临时文件",
          "finally"
        ]
      ],
      "supports": [
        {
          "title": "workdir",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "workdir"
          ]
        },
        {
          "title": "atomic rename",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "atomic",
            "rename"
          ]
        },
        {
          "title": "failed samples",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "failed",
            "samples"
          ]
        },
        {
          "title": "临时文件",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "临时文件"
          ]
        }
      ]
    },
    {
      "id": "pipeline",
      "chapter": "流水线位置",
      "title": "转码池不要和 API 请求池混在一起",
      "visual": "table",
      "evidence": "分池解决的是资源隔离：CPU 密集和网络限流不能抢同一批 worker。",
      "detail": [
        "scan queue",
        "ffmpeg pool",
        "ASR queue"
      ],
      "narration": [
        "在完整语音流水线里，转码池应该是单独阶段。",
        "扫描产生文件，ffmpeg 命令池产出标准音频，ASR 阶段再用 asyncio 限流调用接口。",
        "如果把转码和 API 放进同一个池，CPU 抖动会影响网络阶段，网络限流也会影响转码吞吐。"
      ],
      "headers": [
        "阶段",
        "主要资源",
        "工具"
      ],
      "rows": [
        [
          "扫描",
          "磁盘",
          "批量生成器"
        ],
        [
          "转码",
          "CPU/磁盘/进程",
          "ffmpeg 命令池"
        ],
        [
          "ASR",
          "网络/API 配额",
          "asyncio + Semaphore"
        ],
        [
          "写入",
          "文件/DB",
          "单写入者"
        ]
      ],
      "supports": [
        {
          "title": "scan queue",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "scan",
            "queue"
          ]
        },
        {
          "title": "ffmpeg pool",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "ffmpeg",
            "pool"
          ]
        },
        {
          "title": "ASR queue",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "ASR",
            "queue"
          ]
        },
        {
          "title": "流水线位置",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "流水线位置"
          ]
        }
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "音频预处理要同时看退出码、耗时和资源水位",
      "visual": "table",
      "evidence": "只看失败数量不够，要知道失败来自输入、命令、磁盘还是容量。",
      "detail": [
        "returncode",
        "stderr",
        "duration",
        "disk usage"
      ],
      "narration": [
        "排查转码阶段时，先看 returncode 分布，再抽样 stderr。",
        "同时记录每个文件耗时、输出大小、CPU、磁盘等待和临时目录大小。",
        "如果失败集中在某种格式，先修输入识别；如果耗时整体变慢，再调命令池并发。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "returncode",
          "集中非零",
          "分类 stderr"
        ],
        [
          "duration",
          "整体上升",
          "降并发/查磁盘"
        ],
        [
          "output_size",
          "异常为零",
          "隔离文件"
        ],
        [
          "temp_size",
          "持续上涨",
          "清理策略"
        ]
      ],
      "supports": [
        {
          "title": "returncode",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "returncode"
          ]
        },
        {
          "title": "stderr",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "stderr"
          ]
        },
        {
          "title": "duration",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "duration"
          ]
        },
        {
          "title": "disk usage",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "disk",
            "usage"
          ]
        }
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "音频预处理要把输入和资源都变可控",
      "visual": "close",
      "evidence": "本集总结：ffmpeg 负责标准化，命令池负责边界，状态表负责恢复。",
      "detail": [
        "质量稳定",
        "并发稳定",
        "失败可定位"
      ],
      "narration": [
        "最后把这一集收回来。",
        "音频预处理先解决输入不一致：格式、采样率、声道和响度要标准化。",
        "实现时用 ffmpeg 命令模板和有界命令池，控制 CPU、磁盘、进程数和临时文件。",
        "排查时看 returncode、stderr、duration、输出大小和临时目录水位，才能判断是输入坏、命令错、磁盘慢，还是并发开太高。"
      ],
      "nodes": [
        "标准格式",
        "有界命令池",
        "失败隔离",
        "资源水位"
      ],
      "supports": [
        {
          "title": "标准格式",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "标准格式"
          ]
        },
        {
          "title": "有界命令池",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "有界命令池"
          ]
        },
        {
          "title": "失败隔离",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "失败隔离"
          ]
        },
        {
          "title": "资源水位",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "资源水位"
          ]
        }
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 171.814,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 22.978,
      "duration": 22.978,
      "audioDuration": 22.728
    },
    {
      "id": "input",
      "sceneIndex": 1,
      "start": 22.978,
      "end": 46.148,
      "duration": 23.17,
      "audioDuration": 22.92
    },
    {
      "id": "command",
      "sceneIndex": 2,
      "start": 46.148,
      "end": 63.942,
      "duration": 17.794,
      "audioDuration": 17.544
    },
    {
      "id": "pool",
      "sceneIndex": 3,
      "start": 63.942,
      "end": 80.824,
      "duration": 16.882,
      "audioDuration": 16.632
    },
    {
      "id": "temp",
      "sceneIndex": 4,
      "start": 80.824,
      "end": 96.986,
      "duration": 16.162,
      "audioDuration": 15.912
    },
    {
      "id": "pipeline",
      "sceneIndex": 5,
      "start": 96.986,
      "end": 120.42,
      "duration": 23.434,
      "audioDuration": 23.184
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 120.42,
      "end": 141.574,
      "duration": 21.154,
      "audioDuration": 20.904
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 141.574,
      "end": 171.814,
      "duration": 30.24,
      "audioDuration": 30.24
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.885,
      "text": "这一集讲批量语音转码与预处理。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 3.885,
      "end": 6.443,
      "text": "它解决的是输入不稳定："
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 6.443,
      "end": 11.327,
      "text": "格式、采样率、声道、响度和切片方式不一致，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 11.327,
      "end": 15.978,
      "text": "会让后面的识别质量和并发稳定性一起波动。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 15.978,
      "end": 20.992,
      "text": "核心工具是 ffmpeg 有界命令池、临时目录管"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 20.992,
      "end": 22.663,
      "text": "理和退出码处理。"
    },
    {
      "id": "input_0_0",
      "sceneIndex": 1,
      "start": 23.028,
      "end": 27.663,
      "text": "同一批录音里可能有 mp3、wav、m4a，"
    },
    {
      "id": "input_0_1",
      "sceneIndex": 1,
      "start": 27.663,
      "end": 29.138,
      "text": "采样率不一致，"
    },
    {
      "id": "input_0_2",
      "sceneIndex": 1,
      "start": 29.138,
      "end": 30.402,
      "text": "声道不一致，"
    },
    {
      "id": "input_0_3",
      "sceneIndex": 1,
      "start": 30.402,
      "end": 31.877,
      "text": "响度也不一致。"
    },
    {
      "id": "input_1_0",
      "sceneIndex": 1,
      "start": 31.877,
      "end": 34.968,
      "text": "如果直接并发上传到 ASR，"
    },
    {
      "id": "input_1_1",
      "sceneIndex": 1,
      "start": 34.968,
      "end": 39.825,
      "text": "后面会同时遇到质量波动、耗时波动和失败重试。"
    },
    {
      "id": "input_2_0",
      "sceneIndex": 1,
      "start": 39.825,
      "end": 42.366,
      "text": "所以预处理的第一目标，"
    },
    {
      "id": "input_2_1",
      "sceneIndex": 1,
      "start": 42.366,
      "end": 45.831,
      "text": "是把输入变成可预测的标准格式。"
    },
    {
      "id": "command_0_0",
      "sceneIndex": 2,
      "start": 46.198,
      "end": 51.039,
      "text": "ffmpeg 命令要明确输入、输出和标准化参数。"
    },
    {
      "id": "command_1_0",
      "sceneIndex": 2,
      "start": 51.039,
      "end": 54.377,
      "text": "例如转成十六千赫兹、单声道、wav，"
    },
    {
      "id": "command_1_1",
      "sceneIndex": 2,
      "start": 54.377,
      "end": 57.9,
      "text": "并把 stderr 和退出码记录下来。"
    },
    {
      "id": "command_2_0",
      "sceneIndex": 2,
      "start": 57.9,
      "end": 59.389,
      "text": "命令失败时，"
    },
    {
      "id": "command_2_1",
      "sceneIndex": 2,
      "start": 59.389,
      "end": 61.126,
      "text": "不要吞掉错误，"
    },
    {
      "id": "command_2_2",
      "sceneIndex": 2,
      "start": 61.126,
      "end": 63.607,
      "text": "要把它写进任务状态。"
    },
    {
      "id": "pool_0_0",
      "sceneIndex": 3,
      "start": 63.992,
      "end": 65.924,
      "text": "ffmpeg 是外部进程，"
    },
    {
      "id": "pool_0_1",
      "sceneIndex": 3,
      "start": 65.924,
      "end": 68.153,
      "text": "不是普通 Python 函数。"
    },
    {
      "id": "pool_1_0",
      "sceneIndex": 3,
      "start": 68.153,
      "end": 69.498,
      "text": "并发开太多，"
    },
    {
      "id": "pool_1_1",
      "sceneIndex": 3,
      "start": 69.498,
      "end": 73.086,
      "text": "会同时吃 CPU、磁盘和进程表。"
    },
    {
      "id": "pool_2_0",
      "sceneIndex": 3,
      "start": 73.086,
      "end": 77.567,
      "text": "用 Semaphore 或线程池控制命令数量，"
    },
    {
      "id": "pool_2_1",
      "sceneIndex": 3,
      "start": 77.567,
      "end": 80.49,
      "text": "让转码阶段独立于网络请求阶段。"
    },
    {
      "id": "temp_0_0",
      "sceneIndex": 4,
      "start": 80.874,
      "end": 83.663,
      "text": "预处理会制造临时文件。"
    },
    {
      "id": "temp_1_0",
      "sceneIndex": 4,
      "start": 83.663,
      "end": 87.699,
      "text": "正常完成后可以原子重命名到目标目录，"
    },
    {
      "id": "temp_1_1",
      "sceneIndex": 4,
      "start": 87.699,
      "end": 91.734,
      "text": "失败时保留必要样本和日志到隔离目录。"
    },
    {
      "id": "temp_2_0",
      "sceneIndex": 4,
      "start": 91.734,
      "end": 94.589,
      "text": "这样磁盘不会无限增长，"
    },
    {
      "id": "temp_2_1",
      "sceneIndex": 4,
      "start": 94.589,
      "end": 96.666,
      "text": "坏文件也能复现。"
    },
    {
      "id": "pipeline_0_0",
      "sceneIndex": 5,
      "start": 97.036,
      "end": 99.367,
      "text": "在完整语音流水线里，"
    },
    {
      "id": "pipeline_0_1",
      "sceneIndex": 5,
      "start": 99.367,
      "end": 101.931,
      "text": "转码池应该是单独阶段。"
    },
    {
      "id": "pipeline_1_0",
      "sceneIndex": 5,
      "start": 101.931,
      "end": 103.175,
      "text": "扫描产生文件，"
    },
    {
      "id": "pipeline_1_1",
      "sceneIndex": 5,
      "start": 103.175,
      "end": 106.198,
      "text": "ffmpeg 命令池产出标准音频，"
    },
    {
      "id": "pipeline_1_2",
      "sceneIndex": 5,
      "start": 106.198,
      "end": 110.464,
      "text": "ASR 阶段再用 asyncio 限流调用接口。"
    },
    {
      "id": "pipeline_2_0",
      "sceneIndex": 5,
      "start": 110.464,
      "end": 114.317,
      "text": "如果把转码和 API 放进同一个池，"
    },
    {
      "id": "pipeline_2_1",
      "sceneIndex": 5,
      "start": 114.317,
      "end": 117.314,
      "text": "CPU 抖动会影响网络阶段，"
    },
    {
      "id": "pipeline_2_2",
      "sceneIndex": 5,
      "start": 117.314,
      "end": 120.097,
      "text": "网络限流也会影响转码吞吐。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 120.47,
      "end": 121.603,
      "text": "排查转码阶段时，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 121.603,
      "end": 124.011,
      "text": "先看 returncode 分布，"
    },
    {
      "id": "diagnose_0_2",
      "sceneIndex": 6,
      "start": 124.011,
      "end": 125.569,
      "text": "再抽样 stderr。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 125.569,
      "end": 130.919,
      "text": "同时记录每个文件耗时、输出大小、CPU、磁盘等待"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 130.919,
      "end": 132.702,
      "text": "和临时目录大小。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 132.702,
      "end": 135.551,
      "text": "如果失败集中在某种格式，"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 6,
      "start": 135.551,
      "end": 137.212,
      "text": "先修输入识别；"
    },
    {
      "id": "diagnose_2_2",
      "sceneIndex": 6,
      "start": 137.212,
      "end": 139.349,
      "text": "如果耗时整体变慢，"
    },
    {
      "id": "diagnose_2_3",
      "sceneIndex": 6,
      "start": 139.349,
      "end": 141.248,
      "text": "再调命令池并发。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 7,
      "start": 141.624,
      "end": 143.924,
      "text": "最后把这一集收回来。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 7,
      "start": 143.924,
      "end": 147.483,
      "text": "音频预处理先解决输入不一致："
    },
    {
      "id": "close_1_1",
      "sceneIndex": 7,
      "start": 147.483,
      "end": 151.804,
      "text": "格式、采样率、声道和响度要标准化。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 7,
      "start": 151.804,
      "end": 156.105,
      "text": "实现时用 ffmpeg 命令模板和有界命令池，"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 7,
      "start": 156.105,
      "end": 159.658,
      "text": "控制 CPU、磁盘、进程数和临时文件。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 7,
      "start": 159.658,
      "end": 163.684,
      "text": "排查时看 returncode、stderr、"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 7,
      "start": 163.684,
      "end": 167.361,
      "text": "duration、输出大小和临时目录水位，"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 7,
      "start": 167.361,
      "end": 170.337,
      "text": "才能判断是输入坏、命令错、磁盘慢，"
    },
    {
      "id": "close_3_3",
      "sceneIndex": 7,
      "start": 170.337,
      "end": 171.737,
      "text": "还是并发开太高。"
    }
  ]
};

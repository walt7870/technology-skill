export default {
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

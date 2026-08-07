window.PY_EPISODE = {
  "id": "ep18",
  "no": "EP18",
  "title": "GIL、free-threading 与未来选型",
  "subtitle": "运行时会变，工程判断顺序不会变",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "讨论 GIL 之前，先回到任务瓶颈",
      "visual": "close",
      "evidence": "Python 运行时在演进，但并发选型仍要先看瓶颈。",
      "detail": [
        "讲什么：运行时边界",
        "为什么需要：避免过度简化",
        "工具：决策表"
      ],
      "narration": [
        "最后一集讲 GIL、free-threading 和未来选型。",
        "它解决的是长期判断：Python 运行时会变化，但工程瓶颈不会凭空消失。",
        "讨论线程能不能并行之前，仍然要先判断任务是在等 I/O、算 Python 字节码、跑 C 扩展，还是调用外部服务。"
      ],
      "nodes": [
        "GIL",
        "释放 GIL",
        "free-threading",
        "选型顺序"
      ],
      "supports": [
        {
          "title": "GIL",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "GIL"
          ]
        },
        {
          "title": "释放 GIL",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "释放",
            "GIL"
          ]
        },
        {
          "title": "free-threading",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "free-threading"
          ]
        },
        {
          "title": "选型顺序",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "选型顺序"
          ]
        }
      ]
    },
    {
      "id": "gil",
      "chapter": "GIL 边界",
      "title": "默认 CPython 下，纯 Python CPU 线程通常不能多核并行",
      "visual": "table",
      "evidence": "GIL 影响的是 Python 字节码执行，不等于线程在所有场景都没用。",
      "detail": [
        "I/O thread",
        "CPU Python",
        "C extension"
      ],
      "narration": [
        "默认 CPython 里，GIL 会让同一时刻通常只有一个线程执行 Python 字节码。",
        "所以纯 Python CPU 密集任务放进线程池，未必能用上多个核心。",
        "但 I/O 等待、外部命令和释放 GIL 的 C 扩展，是不同情况。"
      ],
      "headers": [
        "任务类型",
        "线程是否有用",
        "更合适工具"
      ],
      "rows": [
        [
          "I/O 等待",
          "有用",
          "ThreadPool/asyncio"
        ],
        [
          "纯 Python CPU",
          "有限",
          "ProcessPool"
        ],
        [
          "NumPy/音频库",
          "看是否释放 GIL",
          "实测"
        ],
        [
          "外部命令",
          "有用但要限流",
          "命令池"
        ]
      ],
      "supports": [
        {
          "title": "I/O thread",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "I",
            "O",
            "thread"
          ]
        },
        {
          "title": "CPU Python",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "CPU",
            "Python"
          ]
        },
        {
          "title": "C extension",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "C",
            "extension"
          ]
        },
        {
          "title": "GIL 边界",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "GIL",
            "边界"
          ]
        }
      ]
    },
    {
      "id": "released",
      "chapter": "释放 GIL 的库",
      "title": "很多性能来自原生库，不来自 Python 线程本身",
      "visual": "table",
      "evidence": "释放 GIL 的库要实测，因为不同函数行为不同。",
      "detail": [
        "NumPy",
        "PyTorch",
        "ffmpeg",
        "native code"
      ],
      "narration": [
        "很多音频和模型处理并不是纯 Python 在算。",
        "NumPy、PyTorch、音频编解码和 ffmpeg 可能在原生代码里工作，有些路径会释放 GIL 或使用内部线程池。",
        "这时不要只凭经验判断，要用 CPU 利用率和 speedup 实测。"
      ],
      "headers": [
        "工具",
        "风险",
        "验证"
      ],
      "rows": [
        [
          "NumPy",
          "内部线程池",
          "CPU/耗时"
        ],
        [
          "PyTorch",
          "GPU/CPU 混合",
          "显存/吞吐"
        ],
        [
          "ffmpeg",
          "外部进程",
          "进程数/磁盘"
        ],
        [
          "音频库",
          "行为差异",
          "小基准"
        ]
      ],
      "supports": [
        {
          "title": "NumPy",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "NumPy"
          ]
        },
        {
          "title": "PyTorch",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "PyTorch"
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
          "title": "native code",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "native",
            "code"
          ]
        }
      ]
    },
    {
      "id": "free-threading",
      "chapter": "Free-threading",
      "title": "free-threaded 构建提高上限，也带来兼容边界",
      "visual": "table",
      "evidence": "free-threading 解决一部分线程并行限制，但不替代工程控制。",
      "detail": [
        "Python 3.13+",
        "experimental",
        "compatibility"
      ],
      "narration": [
        "free-threaded CPython 让线程并行有了新的可能。",
        "但它不是一个开关就让所有程序自动变快。",
        "第三方扩展、线程安全、内存模型和部署环境，都需要逐步验证。"
      ],
      "headers": [
        "变化",
        "机会",
        "注意"
      ],
      "rows": [
        [
          "无 GIL 构建",
          "CPU 线程并行",
          "兼容性"
        ],
        [
          "扩展生态",
          "逐步适配",
          "实测"
        ],
        [
          "共享状态",
          "更真实并行",
          "锁和数据结构"
        ],
        [
          "部署",
          "版本差异",
          "灰度验证"
        ]
      ],
      "supports": [
        {
          "title": "Python 3.13+",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "Python",
            "3.13+"
          ]
        },
        {
          "title": "experimental",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "experimental"
          ]
        },
        {
          "title": "compatibility",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "compatibility"
          ]
        },
        {
          "title": "Free-threading",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "Free-threading"
          ]
        }
      ]
    },
    {
      "id": "decision",
      "chapter": "选型顺序",
      "title": "未来选型仍然从瓶颈、库生态和验证开始",
      "visual": "code",
      "evidence": "决策表解决的是长期迁移：先看瓶颈，再选模型，再压测。",
      "detail": [
        "bottleneck",
        "library",
        "risk",
        "benchmark"
      ],
      "narration": [
        "不管运行时怎么演进，选型顺序都应该稳定。",
        "先判断瓶颈，再看库生态是否支持异步、释放 GIL 或 GPU batch，然后评估失败模型和资源边界，最后用 benchmark 验证。",
        "不要从工具名字开始倒推架构。"
      ],
      "code": [
        "def choose_model(task):",
        "    if task.waits_on_network:",
        "        return 'asyncio + limit'",
        "    if task.waits_on_files_or_commands:",
        "        return 'thread/command pool + queue'",
        "    if task.cpu_python_heavy:",
        "        return 'process pool or free-threaded test'",
        "    if task.gpu_inference:",
        "        return 'batch queue + gpu metrics'",
        "    return 'measure first'"
      ],
      "supports": [
        {
          "title": "bottleneck",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "bottleneck"
          ]
        },
        {
          "title": "library",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "library"
          ]
        },
        {
          "title": "risk",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "risk"
          ]
        },
        {
          "title": "benchmark",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "benchmark"
          ]
        }
      ]
    },
    {
      "id": "migration",
      "chapter": "迁移策略",
      "title": "新运行时要小范围验证，不要全局赌一把",
      "visual": "table",
      "evidence": "迁移策略解决的是兼容风险和收益验证。",
      "detail": [
        "baseline",
        "canary",
        "fallback",
        "compat"
      ],
      "narration": [
        "尝试新运行时时，先选边界清楚的任务做基线。",
        "记录当前吞吐、P95、错误率和资源占用，再用小范围 canary 比较。",
        "如果扩展库、部署镜像或线程安全出现问题，要有回退路径。"
      ],
      "headers": [
        "步骤",
        "目标",
        "工具"
      ],
      "rows": [
        [
          "建立基线",
          "知道当前表现",
          "benchmark"
        ],
        [
          "小范围试点",
          "控制风险",
          "canary"
        ],
        [
          "兼容检查",
          "发现扩展问题",
          "依赖清单"
        ],
        [
          "回退方案",
          "降低风险",
          "feature flag"
        ]
      ],
      "supports": [
        {
          "title": "baseline",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "baseline"
          ]
        },
        {
          "title": "canary",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "canary"
          ]
        },
        {
          "title": "fallback",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "fallback"
          ]
        },
        {
          "title": "compat",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "compat"
          ]
        }
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "运行时变化也要用指标说话",
      "visual": "table",
      "evidence": "不要用口号判断 GIL，要用 CPU、speedup、错误和兼容性验证。",
      "detail": [
        "CPU per core",
        "speedup",
        "race",
        "extension"
      ],
      "narration": [
        "排查运行时选型时，看每核 CPU、speedup、P95、错误率和扩展兼容。",
        "如果线程数增加但 speedup 不变，可能仍然卡在 GIL、锁、I/O 或下游服务。",
        "如果 speedup 变好但错误率上升，要重新审视共享状态。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "CPU/core",
          "未多核",
          "查 GIL/锁/I/O"
        ],
        [
          "speedup",
          "无提升",
          "换模型"
        ],
        [
          "error_rate",
          "上升",
          "查线程安全"
        ],
        [
          "compat",
          "扩展失败",
          "回退/替换"
        ]
      ],
      "supports": [
        {
          "title": "CPU per core",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "CPU",
            "per",
            "core"
          ]
        },
        {
          "title": "speedup",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "speedup"
          ]
        },
        {
          "title": "race",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "race"
          ]
        },
        {
          "title": "extension",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "extension"
          ]
        }
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "运行时会变，工程顺序不会变",
      "visual": "close",
      "evidence": "全系列总结：线程、协程、进程和队列，最终都是资源调度工具。",
      "detail": [
        "不是记工具名",
        "而是会判断",
        "能迁移到真实项目"
      ],
      "narration": [
        "最后把整个系列收回来。",
        "GIL、free-threading、子解释器和第三方库都会影响 Python 并发的上限。",
        "但工程判断的顺序不会变：先看瓶颈，再选模型，再限制压力，再验证结果。",
        "能把这个顺序走完整，线程、协程、进程、队列、语音流水线和压测指标，就不再是一堆分散技巧，而是一套可以迁移到真实项目里的调度能力。"
      ],
      "nodes": [
        "先看瓶颈",
        "再选模型",
        "限制压力",
        "验证结果"
      ],
      "supports": [
        {
          "title": "先看瓶颈",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "先看瓶颈"
          ]
        },
        {
          "title": "再选模型",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "再选模型"
          ]
        },
        {
          "title": "限制压力",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "限制压力"
          ]
        },
        {
          "title": "验证结果",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "验证结果"
          ]
        }
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 171.166,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 22.762,
      "duration": 22.762,
      "audioDuration": 22.512
    },
    {
      "id": "gil",
      "sceneIndex": 1,
      "start": 22.762,
      "end": 42.956,
      "duration": 20.194,
      "audioDuration": 19.944
    },
    {
      "id": "released",
      "sceneIndex": 2,
      "start": 42.956,
      "end": 63.726,
      "duration": 20.77,
      "audioDuration": 20.52
    },
    {
      "id": "free-threading",
      "sceneIndex": 3,
      "start": 63.726,
      "end": 80.08,
      "duration": 16.354,
      "audioDuration": 16.104
    },
    {
      "id": "decision",
      "sceneIndex": 4,
      "start": 80.08,
      "end": 99.506,
      "duration": 19.426,
      "audioDuration": 19.176
    },
    {
      "id": "migration",
      "sceneIndex": 5,
      "start": 99.506,
      "end": 119.076,
      "duration": 19.57,
      "audioDuration": 19.32
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 119.076,
      "end": 139.99,
      "duration": 20.914,
      "audioDuration": 20.664
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 139.99,
      "end": 171.166,
      "duration": 31.176,
      "audioDuration": 31.176
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.423,
      "text": "最后一集讲 GIL、free-threading"
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 3.423,
      "end": 4.266,
      "text": "和未来选型。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 4.266,
      "end": 6.349,
      "text": "它解决的是长期判断："
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 6.349,
      "end": 9.266,
      "text": "Python 运行时会变化，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 9.266,
      "end": 11.766,
      "text": "但工程瓶颈不会凭空消失。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 11.766,
      "end": 14.054,
      "text": "讨论线程能不能并行之前，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 14.054,
      "end": 18.631,
      "text": "仍然要先判断任务是在等 I/O、算 Python"
    },
    {
      "id": "intro_2_2",
      "sceneIndex": 0,
      "start": 18.631,
      "end": 20.729,
      "text": "字节码、跑 C 扩展，"
    },
    {
      "id": "intro_2_3",
      "sceneIndex": 0,
      "start": 20.729,
      "end": 22.445,
      "text": "还是调用外部服务。"
    },
    {
      "id": "gil_0_0",
      "sceneIndex": 1,
      "start": 22.812,
      "end": 25.029,
      "text": "默认 CPython 里，"
    },
    {
      "id": "gil_0_1",
      "sceneIndex": 1,
      "start": 25.029,
      "end": 28.44,
      "text": "GIL 会让同一时刻通常只有一个线程执行"
    },
    {
      "id": "gil_0_2",
      "sceneIndex": 1,
      "start": 28.44,
      "end": 30.316,
      "text": "Python 字节码。"
    },
    {
      "id": "gil_1_0",
      "sceneIndex": 1,
      "start": 30.316,
      "end": 34.443,
      "text": "所以纯 Python CPU 密集任务放进线程池"
    },
    {
      "id": "gil_1_1",
      "sceneIndex": 1,
      "start": 34.443,
      "end": 34.615,
      "text": "，"
    },
    {
      "id": "gil_1_2",
      "sceneIndex": 1,
      "start": 34.615,
      "end": 36.335,
      "text": "未必能用上多个核心。"
    },
    {
      "id": "gil_2_0",
      "sceneIndex": 1,
      "start": 36.335,
      "end": 40.93,
      "text": "但 I/O 等待、外部命令和释放 GIL 的 C"
    },
    {
      "id": "gil_2_1",
      "sceneIndex": 1,
      "start": 40.93,
      "end": 41.504,
      "text": "扩展，"
    },
    {
      "id": "gil_2_2",
      "sceneIndex": 1,
      "start": 41.504,
      "end": 42.653,
      "text": "是不同情况。"
    },
    {
      "id": "released_0_0",
      "sceneIndex": 2,
      "start": 43.006,
      "end": 47.181,
      "text": "很多音频和模型处理并不是纯 Python 在算。"
    },
    {
      "id": "released_1_0",
      "sceneIndex": 2,
      "start": 47.181,
      "end": 50.566,
      "text": "NumPy、PyTorch、音频编解码和"
    },
    {
      "id": "released_1_1",
      "sceneIndex": 2,
      "start": 50.566,
      "end": 53.613,
      "text": "ffmpeg 可能在原生代码里工作，"
    },
    {
      "id": "released_1_2",
      "sceneIndex": 2,
      "start": 53.613,
      "end": 57.167,
      "text": "有些路径会释放 GIL 或使用内部线程池。"
    },
    {
      "id": "released_2_0",
      "sceneIndex": 2,
      "start": 57.167,
      "end": 59.189,
      "text": "这时不要只凭经验判断，"
    },
    {
      "id": "released_2_1",
      "sceneIndex": 2,
      "start": 59.189,
      "end": 63.417,
      "text": "要用 CPU 利用率和 speedup 实测。"
    },
    {
      "id": "free-threading_0_0",
      "sceneIndex": 3,
      "start": 63.776,
      "end": 66.685,
      "text": "free-threaded CPython 让线"
    },
    {
      "id": "free-threading_0_1",
      "sceneIndex": 3,
      "start": 66.685,
      "end": 67.897,
      "text": "程并行有了新的可能。"
    },
    {
      "id": "free-threading_1_0",
      "sceneIndex": 3,
      "start": 67.897,
      "end": 72.367,
      "text": "但它不是一个开关就让所有程序自动变快。"
    },
    {
      "id": "free-threading_2_0",
      "sceneIndex": 3,
      "start": 72.367,
      "end": 77.719,
      "text": "第三方扩展、线程安全、内存模型和部署环境，"
    },
    {
      "id": "free-threading_2_1",
      "sceneIndex": 3,
      "start": 77.719,
      "end": 79.758,
      "text": "都需要逐步验证。"
    },
    {
      "id": "decision_0_0",
      "sceneIndex": 4,
      "start": 80.13,
      "end": 82.435,
      "text": "不管运行时怎么演进，"
    },
    {
      "id": "decision_0_1",
      "sceneIndex": 4,
      "start": 82.435,
      "end": 84.74,
      "text": "选型顺序都应该稳定。"
    },
    {
      "id": "decision_1_0",
      "sceneIndex": 4,
      "start": 84.74,
      "end": 85.727,
      "text": "先判断瓶颈，"
    },
    {
      "id": "decision_1_1",
      "sceneIndex": 4,
      "start": 85.727,
      "end": 89.674,
      "text": "再看库生态是否支持异步、释放 GIL 或 GPU"
    },
    {
      "id": "decision_1_2",
      "sceneIndex": 4,
      "start": 89.674,
      "end": 90.661,
      "text": "batch，"
    },
    {
      "id": "decision_1_3",
      "sceneIndex": 4,
      "start": 90.661,
      "end": 92.963,
      "text": "然后评估失败模型和资源边界，"
    },
    {
      "id": "decision_1_4",
      "sceneIndex": 4,
      "start": 92.963,
      "end": 95.759,
      "text": "最后用 benchmark 验证。"
    },
    {
      "id": "decision_2_0",
      "sceneIndex": 4,
      "start": 95.759,
      "end": 99.196,
      "text": "不要从工具名字开始倒推架构。"
    },
    {
      "id": "migration_0_0",
      "sceneIndex": 5,
      "start": 99.556,
      "end": 101.586,
      "text": "尝试新运行时时，"
    },
    {
      "id": "migration_0_1",
      "sceneIndex": 5,
      "start": 101.586,
      "end": 104.886,
      "text": "先选边界清楚的任务做基线。"
    },
    {
      "id": "migration_1_0",
      "sceneIndex": 5,
      "start": 104.886,
      "end": 108.788,
      "text": "记录当前吞吐、P95、错误率和资源占用，"
    },
    {
      "id": "migration_1_1",
      "sceneIndex": 5,
      "start": 108.788,
      "end": 111.91,
      "text": "再用小范围 canary 比较。"
    },
    {
      "id": "migration_2_0",
      "sceneIndex": 5,
      "start": 111.91,
      "end": 116.973,
      "text": "如果扩展库、部署镜像或线程安全出现问题，"
    },
    {
      "id": "migration_2_1",
      "sceneIndex": 5,
      "start": 116.973,
      "end": 118.745,
      "text": "要有回退路径。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 119.126,
      "end": 120.884,
      "text": "排查运行时选型时，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 120.884,
      "end": 125.571,
      "text": "看每核 CPU、speedup、P95、错误率和"
    },
    {
      "id": "diagnose_0_2",
      "sceneIndex": 6,
      "start": 125.571,
      "end": 126.548,
      "text": "扩展兼容。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 126.548,
      "end": 129.935,
      "text": "如果线程数增加但 speedup 不变，"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 129.935,
      "end": 133.831,
      "text": "可能仍然卡在 GIL、锁、I/O 或下游服务。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 133.831,
      "end": 137.726,
      "text": "如果 speedup 变好但错误率上升，"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 6,
      "start": 137.726,
      "end": 139.673,
      "text": "要重新审视共享状态。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 7,
      "start": 140.04,
      "end": 142.503,
      "text": "最后把整个系列收回来。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 7,
      "start": 142.503,
      "end": 145.963,
      "text": "GIL、free-threading、子解释器和"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 7,
      "start": 145.963,
      "end": 149.134,
      "text": "第三方库都会影响 Python 并发的上限。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 7,
      "start": 149.134,
      "end": 152.006,
      "text": "但工程判断的顺序不会变："
    },
    {
      "id": "close_2_1",
      "sceneIndex": 7,
      "start": 152.006,
      "end": 153.203,
      "text": "先看瓶颈，"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 7,
      "start": 153.203,
      "end": 154.4,
      "text": "再选模型，"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 7,
      "start": 154.4,
      "end": 155.836,
      "text": "再限制压力，"
    },
    {
      "id": "close_2_4",
      "sceneIndex": 7,
      "start": 155.836,
      "end": 157.272,
      "text": "再验证结果。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 7,
      "start": 157.272,
      "end": 159.433,
      "text": "能把这个顺序走完整，"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 7,
      "start": 159.433,
      "end": 164.404,
      "text": "线程、协程、进程、队列、语音流水线和压测指标，"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 7,
      "start": 164.404,
      "end": 166.782,
      "text": "就不再是一堆分散技巧，"
    },
    {
      "id": "close_3_3",
      "sceneIndex": 7,
      "start": 166.782,
      "end": 171.104,
      "text": "而是一套可以迁移到真实项目里的调度能力。"
    }
  ]
};

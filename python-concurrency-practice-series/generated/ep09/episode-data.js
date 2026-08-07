window.PY_EPISODE = {
  "id": "ep09",
  "no": "EP09",
  "title": "进程池与 CPU 密集任务",
  "subtitle": "多核机会，也有工程成本",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "CPU 密集任务，问题不在任务数量，而在执行模型",
      "visual": "close",
      "nodes": [
        "CPU 打满",
        "线程池不动",
        "多核空闲",
        "进程池候选"
      ],
      "evidence": "当任务主要在计算，线程池不一定提速；要重新看进程池、原生库和外部工具。",
      "detail": [
        "讲什么：ProcessPoolExecutor",
        "为什么需要：利用多核",
        "从音频特征提取进入"
      ],
      "supports": [
        {
          "title": "问题",
          "body": "任务很多，线程很多，但纯 Python 计算没有明显变快",
          "keywords": [
            "线程",
            "Python"
          ]
        },
        {
          "title": "信号",
          "body": "一个核心很忙，其它核心空闲，wall time 不下降",
          "keywords": [
            "核心",
            "wall time"
          ]
        },
        {
          "title": "工具",
          "body": "ProcessPoolExecutor、原生库、外部命令",
          "keywords": [
            "ProcessPoolExecutor",
            "原生库"
          ]
        },
        {
          "title": "成本",
          "body": "序列化、启动、通信和内存都要算账",
          "keywords": [
            "序列化",
            "内存"
          ]
        }
      ],
      "narration": [
        "音频特征提取把一个 CPU 核打满，其它核心却很空。",
        "把它放进线程池，任务列表很热闹，耗时却没有明显下降。",
        "这时问题不在任务数量，而在执行模型。",
        "CPU 密集任务要重新看进程池、原生库和外部命令，也要把它们的工程成本算进去。"
      ]
    },
    {
      "id": "thread-boundary",
      "chapter": "线程边界",
      "title": "默认 CPython 下，线程不一定带来 CPU 多核并行",
      "visual": "table",
      "headers": [
        "任务类型",
        "线程池表现",
        "更合适方向"
      ],
      "rows": [
        [
          "等待网络",
          "等待可重叠",
          "ThreadPool 或 asyncio"
        ],
        [
          "等待磁盘",
          "小文件可能受益",
          "有界线程池"
        ],
        [
          "纯 Python 计算",
          "多线程不一定多核",
          "ProcessPoolExecutor"
        ],
        [
          "原生库计算",
          "要看是否释放 GIL",
          "测量后决定"
        ]
      ],
      "evidence": "同样是批量任务，等待型和计算型的工具方向完全不同。",
      "detail": [
        "先确认 CPU 瓶颈",
        "再看 GIL 和库实现",
        "不要盲目加线程"
      ],
      "supports": [
        {
          "title": "GIL",
          "body": "默认 CPython 下，纯 Python 字节码受 GIL 影响",
          "keywords": [
            "GIL",
            "CPython"
          ]
        },
        {
          "title": "线程池",
          "body": "仍适合等待型 I/O，不适合期待纯计算多核",
          "keywords": [
            "线程池",
            "I/O"
          ]
        },
        {
          "title": "进程池",
          "body": "独立进程给 CPU 密集任务多核机会",
          "keywords": [
            "进程池",
            "CPU"
          ]
        },
        {
          "title": "测量",
          "body": "先用 top、py-spy 看是不是在忙算",
          "keywords": [
            "top",
            "py-spy"
          ]
        }
      ],
      "narration": [
        "默认 CPython 下，线程不一定带来 CPU 多核并行。",
        "线程池仍然适合等待型 I/O，但如果任务主要在执行纯 Python 字节码计算，多个线程不一定同时利用多个 CPU 核。",
        "所以同样是批量任务，网络请求适合线程池，纯计算任务却常常要看进程池。",
        "判断之前，先用 top 或 py-spy 确认它是不是真的在忙算。"
      ]
    },
    {
      "id": "process-code",
      "chapter": "基本写法",
      "title": "ProcessPoolExecutor 把任务交给多个进程",
      "visual": "code",
      "code": [
        "from concurrent.futures import ProcessPoolExecutor",
        "",
        "def extract_feature(path):",
        "    return heavy_python_work(path)",
        "",
        "with ProcessPoolExecutor(max_workers=4) as pool:",
        "    for item_id, feature in pool.map(extract_feature, paths, chunksize=8):",
        "        save_feature(item_id, feature)"
      ],
      "evidence": "进程池用多个独立进程执行任务，有机会利用多个 CPU 核。",
      "detail": [
        "max_workers 对齐核心数",
        "chunksize 降低调度成本",
        "结果及时落盘"
      ],
      "supports": [
        {
          "title": "进程",
          "body": "每个 worker 是独立 Python 进程",
          "keywords": [
            "worker",
            "进程"
          ]
        },
        {
          "title": "max_workers",
          "body": "通常从 CPU 核心数附近开始测试",
          "keywords": [
            "max_workers",
            "CPU"
          ]
        },
        {
          "title": "chunksize",
          "body": "任务很多且单个较小时，批量分发可减少开销",
          "keywords": [
            "chunksize"
          ]
        },
        {
          "title": "落盘",
          "body": "结果及时保存，避免父进程内存堆积",
          "keywords": [
            "落盘",
            "内存"
          ]
        }
      ],
      "narration": [
        "Python 里常用 ProcessPoolExecutor 表达进程池。",
        "它把任务交给多个独立进程执行，每个进程有自己的解释器和内存空间。",
        "max_workers 通常从 CPU 核心数附近开始测试；任务很多且单个较小时，可以用 chunksize 降低调度成本。",
        "结果不要一直攒在父进程内存里，能落盘就及时落盘。"
      ]
    },
    {
      "id": "costs",
      "chapter": "工程成本",
      "title": "进程池不是线程池加强版，它要为隔离付费",
      "visual": "table",
      "headers": [
        "成本",
        "表现",
        "解决方式"
      ],
      "rows": [
        [
          "启动进程",
          "启动慢，冷启动明显",
          "复用池，避免频繁创建"
        ],
        [
          "序列化",
          "参数和结果传输变慢",
          "传路径和小对象"
        ],
        [
          "内存放大",
          "每个进程加载一份对象",
          "控制 worker 和模型加载"
        ],
        [
          "任务太小",
          "调度成本抵消收益",
          "增大粒度或 chunksize"
        ]
      ],
      "evidence": "进程池能换来多核机会，但启动、pickle、通信和 RSS 都要进入工程账本。",
      "detail": [
        "pickle 成本",
        "RSS 水位",
        "任务粒度"
      ],
      "supports": [
        {
          "title": "pickle",
          "body": "复杂对象跨进程要序列化，可能很慢",
          "keywords": [
            "pickle",
            "序列化"
          ]
        },
        {
          "title": "RSS",
          "body": "每个进程独立内存，模型和缓存会放大 RSS",
          "keywords": [
            "RSS",
            "内存"
          ]
        },
        {
          "title": "粒度",
          "body": "小任务要合批，否则调度成本过高",
          "keywords": [
            "粒度",
            "chunksize"
          ]
        },
        {
          "title": "复用",
          "body": "进程池要复用，避免每批任务反复启动",
          "keywords": [
            "复用",
            "启动"
          ]
        }
      ],
      "narration": [
        "进程池不是线程池加强版，它要为隔离付费。",
        "进程启动比线程重，参数和结果要跨进程传输，通常涉及 pickle 序列化。",
        "每个进程还有独立内存空间，模型、缓存、大对象如果重复加载，会放大 RSS。",
        "任务太小时，调度和序列化成本可能直接抵消并行收益。"
      ]
    },
    {
      "id": "granularity",
      "chapter": "任务粒度",
      "title": "任务粒度决定进程池收益能不能跑出来",
      "visual": "table",
      "headers": [
        "现象",
        "原因",
        "调整工具"
      ],
      "rows": [
        [
          "进程池更慢",
          "任务太小，调度成本高",
          "合批、chunksize"
        ],
        [
          "CPU 不满",
          "数据喂不进去",
          "减少大对象传输"
        ],
        [
          "RSS 暴涨",
          "每进程重复加载",
          "降 worker，延迟加载"
        ],
        [
          "结果回传慢",
          "返回对象太大",
          "写文件，返回路径"
        ]
      ],
      "evidence": "进程池调优不是只调 worker，还要调任务粒度、传输对象和结果形态。",
      "detail": [
        "合批",
        "减少传输和序列化",
        "返回小结果"
      ],
      "supports": [
        {
          "title": "合批",
          "body": "把很多小任务合成一批，减少调度次数",
          "keywords": [
            "合批",
            "任务"
          ]
        },
        {
          "title": "chunksize",
          "body": "map 的 chunksize 可以减少分发开销",
          "keywords": [
            "chunksize"
          ]
        },
        {
          "title": "传路径",
          "body": "跨进程传文件路径，比传大对象更稳",
          "keywords": [
            "路径",
            "对象"
          ]
        },
        {
          "title": "返回路径",
          "body": "大结果先写文件，父进程只收路径和状态",
          "keywords": [
            "返回",
            "路径"
          ]
        }
      ],
      "narration": [
        "任务粒度决定进程池收益能不能跑出来。",
        "如果每个任务只有几毫秒，进程池可能比顺序还慢，因为调度和序列化成本占了大头。",
        "解决工具包括合批、调 chunksize、减少跨进程大对象传输。",
        "很多时候，传文件路径比传大对象更稳；大结果先写文件，父进程只接收路径和状态。"
      ]
    },
    {
      "id": "audio-case",
      "chapter": "语音任务",
      "title": "音频处理里，先看计算到底在哪里发生",
      "visual": "table",
      "headers": [
        "任务",
        "执行位置",
        "工具方向"
      ],
      "rows": [
        [
          "ffmpeg 转码",
          "外部命令",
          "有界命令池"
        ],
        [
          "纯 Python 特征提取",
          "Python 字节码",
          "ProcessPoolExecutor"
        ],
        [
          "NumPy/PyTorch",
          "原生库/GPU",
          "测 GIL、线程和 batch"
        ],
        [
          "ASR API",
          "外部服务等待",
          "asyncio + 限流"
        ]
      ],
      "evidence": "不要看到音频就默认进程池；先看计算是在 Python、原生库、GPU，还是外部服务。",
      "detail": [
        "ffmpeg：命令池",
        "纯 Python：进程池",
        "模型推理：batch"
      ],
      "supports": [
        {
          "title": "ffmpeg",
          "body": "外部命令自己占 CPU，用有界命令池控制数量",
          "keywords": [
            "ffmpeg",
            "命令池"
          ]
        },
        {
          "title": "纯 Python",
          "body": "纯计算且可拆分，再看进程池",
          "keywords": [
            "Python",
            "进程池"
          ]
        },
        {
          "title": "原生库",
          "body": "NumPy/PyTorch 可能已有内部并行或释放 GIL",
          "keywords": [
            "NumPy",
            "PyTorch"
          ]
        },
        {
          "title": "API",
          "body": "ASR API 等待外部服务，不是 CPU 密集",
          "keywords": [
            "ASR",
            "API"
          ]
        }
      ],
      "narration": [
        "放到音频处理里，先看计算到底在哪里发生。",
        "ffmpeg 转码主要是外部命令在做事，更适合有界命令池，而不一定是 Python 进程池。",
        "纯 Python 特征提取如果可拆分，才是典型进程池候选。",
        "NumPy、PyTorch 或本地模型推理，要看它是否释放 GIL、是否已有内部并行，或者是否应该走 batch。"
      ]
    },
    {
      "id": "diagnose",
      "chapter": "诊断链路",
      "title": "进程池排查，要同时看 CPU、RSS 和序列化",
      "visual": "metrics",
      "nodes": [
        "CPU/RSS",
        "pickle 序列化",
        "队列等待",
        "任务耗时与加速比"
      ],
      "evidence": "进程池是否有效，要用加速比和资源成本一起判断。",
      "detail": [
        "top 看每核 CPU",
        "py-spy 看计算栈",
        "记录 pickle、队列等待和任务耗时"
      ],
      "supports": [
        {
          "title": "CPU",
          "body": "每核 CPU 都忙，才说明多核机会跑出来",
          "keywords": [
            "CPU",
            "核心"
          ]
        },
        {
          "title": "RSS",
          "body": "RSS 放大说明进程数或对象加载要收敛",
          "keywords": [
            "RSS",
            "内存"
          ]
        },
        {
          "title": "pickle",
          "body": "记录序列化耗时，判断传输成本",
          "keywords": [
            "pickle",
            "序列化"
          ]
        },
        {
          "title": "speedup",
          "body": "对比顺序、线程池、进程池的吞吐和成本",
          "keywords": [
            "speedup",
            "吞吐"
          ]
        }
      ],
      "narration": [
        "进程池排查，要同时看 CPU、RSS 和序列化。",
        "top 或 Activity Monitor 看每个核心是否真的忙起来；py-spy 看时间是否花在目标计算栈里。",
        "还要记录 pickle 时间、任务耗时、队列等待和最终 speedup。",
        "如果加速比不高但 RSS 暴涨，就不是成功优化，而是换了一种成本。"
      ]
    },
    {
      "id": "close",
      "chapter": "总结",
      "title": "进程池解决的是 CPU 并行，不是所有慢任务",
      "visual": "close",
      "nodes": [
        "先诊断 CPU",
        "再选进程池",
        "控制粒度",
        "核算成本"
      ],
      "evidence": "本集总结：进程池适合一部分可拆分 CPU 密集任务，但要控制序列化、启动和内存成本。",
      "detail": [
        "问题：纯计算不提速",
        "工具：ProcessPoolExecutor",
        "验证：CPU/RSS/speedup"
      ],
      "supports": [
        {
          "title": "先诊断",
          "body": "确认瓶颈真的是 CPU 计算",
          "keywords": [
            "诊断",
            "CPU"
          ]
        },
        {
          "title": "再选型",
          "body": "进程池、原生库、外部命令按执行位置选择",
          "keywords": [
            "进程池",
            "原生库"
          ]
        },
        {
          "title": "控成本",
          "body": "chunksize、合批、传路径、降 RSS",
          "keywords": [
            "chunksize",
            "RSS"
          ]
        },
        {
          "title": "后半段承接",
          "body": "后续把模型连接成队列、流水线、限流和背压",
          "keywords": [
            "队列",
            "流水线"
          ]
        }
      ],
      "narration": [
        "进程池解决的是 CPU 并行，不是所有慢任务。",
        "先确认瓶颈真的是 CPU 计算，再看任务能不能拆分，参数和结果是否适合跨进程传输。",
        "工具上可以选择 ProcessPoolExecutor、原生库、外部命令池或 batch 推理；验证时要同时看 CPU、RSS、序列化和 speedup。",
        "到这里，主要并发模型已经讲完，后面就可以把它们连接成队列、流水线、限流和背压。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 223.678,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 24.274,
      "duration": 24.274,
      "audioDuration": 24.024
    },
    {
      "id": "thread-boundary",
      "sceneIndex": 1,
      "start": 24.274,
      "end": 53.54,
      "duration": 29.266,
      "audioDuration": 29.016
    },
    {
      "id": "process-code",
      "sceneIndex": 2,
      "start": 53.54,
      "end": 81.462,
      "duration": 27.922,
      "audioDuration": 27.672
    },
    {
      "id": "costs",
      "sceneIndex": 3,
      "start": 81.462,
      "end": 108.664,
      "duration": 27.202,
      "audioDuration": 26.952
    },
    {
      "id": "granularity",
      "sceneIndex": 4,
      "start": 108.664,
      "end": 136.298,
      "duration": 27.634,
      "audioDuration": 27.384
    },
    {
      "id": "audio-case",
      "sceneIndex": 5,
      "start": 136.298,
      "end": 164.604,
      "duration": 28.306,
      "audioDuration": 28.056
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 164.604,
      "end": 190.342,
      "duration": 25.738,
      "audioDuration": 25.488
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 190.342,
      "end": 223.678,
      "duration": 33.336,
      "audioDuration": 33.336
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.656,
      "text": "音频特征提取把一个 CPU 核打满，"
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 3.656,
      "end": 5.258,
      "text": "其它核心却很空。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 5.258,
      "end": 7.127,
      "text": "把它放进线程池，"
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 7.127,
      "end": 8.995,
      "text": "任务列表很热闹，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 8.995,
      "end": 11.331,
      "text": "耗时却没有明显下降。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 11.331,
      "end": 13.838,
      "text": "这时问题不在任务数量，"
    },
    {
      "id": "intro_2_1",
      "sceneIndex": 0,
      "start": 13.838,
      "end": 15.434,
      "text": "而在执行模型。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 15.434,
      "end": 20.676,
      "text": "CPU 密集任务要重新看进程池、原生库和外部命令"
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 20.676,
      "end": 20.895,
      "text": "，"
    },
    {
      "id": "intro_3_2",
      "sceneIndex": 0,
      "start": 20.895,
      "end": 23.953,
      "text": "也要把它们的工程成本算进去。"
    },
    {
      "id": "thread-boundary_0_0",
      "sceneIndex": 1,
      "start": 24.324,
      "end": 26.475,
      "text": "默认 CPython 下，"
    },
    {
      "id": "thread-boundary_0_1",
      "sceneIndex": 1,
      "start": 26.475,
      "end": 29.287,
      "text": "线程不一定带来 CPU 多核并行。"
    },
    {
      "id": "thread-boundary_1_0",
      "sceneIndex": 1,
      "start": 29.287,
      "end": 31.8,
      "text": "线程池仍然适合等待型 I/O，"
    },
    {
      "id": "thread-boundary_1_1",
      "sceneIndex": 1,
      "start": 31.8,
      "end": 35.822,
      "text": "但如果任务主要在执行纯 Python 字节码计算"
    },
    {
      "id": "thread-boundary_1_2",
      "sceneIndex": 1,
      "start": 35.822,
      "end": 35.99,
      "text": "，"
    },
    {
      "id": "thread-boundary_1_3",
      "sceneIndex": 1,
      "start": 35.99,
      "end": 39.341,
      "text": "多个线程不一定同时利用多个 CPU 核。"
    },
    {
      "id": "thread-boundary_2_0",
      "sceneIndex": 1,
      "start": 39.341,
      "end": 41.643,
      "text": "所以同样是批量任务，"
    },
    {
      "id": "thread-boundary_2_1",
      "sceneIndex": 1,
      "start": 41.643,
      "end": 43.945,
      "text": "网络请求适合线程池，"
    },
    {
      "id": "thread-boundary_2_2",
      "sceneIndex": 1,
      "start": 43.945,
      "end": 47.168,
      "text": "纯计算任务却常常要看进程池。"
    },
    {
      "id": "thread-boundary_3_0",
      "sceneIndex": 1,
      "start": 47.168,
      "end": 48.084,
      "text": "判断之前，"
    },
    {
      "id": "thread-boundary_3_1",
      "sceneIndex": 1,
      "start": 48.084,
      "end": 52.481,
      "text": "先用 top 或 py-spy 确认它是不是真的"
    },
    {
      "id": "thread-boundary_3_2",
      "sceneIndex": 1,
      "start": 52.481,
      "end": 53.214,
      "text": "在忙算。"
    },
    {
      "id": "process-code_0_0",
      "sceneIndex": 2,
      "start": 53.59,
      "end": 54.731,
      "text": "Python 里常用"
    },
    {
      "id": "process-code_0_1",
      "sceneIndex": 2,
      "start": 54.731,
      "end": 57.469,
      "text": "ProcessPoolExecutor 表达进程"
    },
    {
      "id": "process-code_0_2",
      "sceneIndex": 2,
      "start": 57.469,
      "end": 57.697,
      "text": "池。"
    },
    {
      "id": "process-code_1_0",
      "sceneIndex": 2,
      "start": 57.697,
      "end": 60.926,
      "text": "它把任务交给多个独立进程执行，"
    },
    {
      "id": "process-code_1_1",
      "sceneIndex": 2,
      "start": 60.926,
      "end": 64.586,
      "text": "每个进程有自己的解释器和内存空间。"
    },
    {
      "id": "process-code_2_0",
      "sceneIndex": 2,
      "start": 64.586,
      "end": 68.662,
      "text": "max_workers 通常从 CPU 核心数附"
    },
    {
      "id": "process-code_2_1",
      "sceneIndex": 2,
      "start": 68.662,
      "end": 69.681,
      "text": "近开始测试；"
    },
    {
      "id": "process-code_2_2",
      "sceneIndex": 2,
      "start": 69.681,
      "end": 71.549,
      "text": "任务很多且单个较小时，"
    },
    {
      "id": "process-code_2_3",
      "sceneIndex": 2,
      "start": 71.549,
      "end": 75.116,
      "text": "可以用 chunksize 降低调度成本。"
    },
    {
      "id": "process-code_3_0",
      "sceneIndex": 2,
      "start": 75.116,
      "end": 78.878,
      "text": "结果不要一直攒在父进程内存里，"
    },
    {
      "id": "process-code_3_1",
      "sceneIndex": 2,
      "start": 78.878,
      "end": 81.135,
      "text": "能落盘就及时落盘。"
    },
    {
      "id": "costs_0_0",
      "sceneIndex": 3,
      "start": 81.512,
      "end": 84.188,
      "text": "进程池不是线程池加强版，"
    },
    {
      "id": "costs_0_1",
      "sceneIndex": 3,
      "start": 84.188,
      "end": 85.972,
      "text": "它要为隔离付费。"
    },
    {
      "id": "costs_1_0",
      "sceneIndex": 3,
      "start": 85.972,
      "end": 87.71,
      "text": "进程启动比线程重，"
    },
    {
      "id": "costs_1_1",
      "sceneIndex": 3,
      "start": 87.71,
      "end": 90.028,
      "text": "参数和结果要跨进程传输，"
    },
    {
      "id": "costs_1_2",
      "sceneIndex": 3,
      "start": 90.028,
      "end": 93.119,
      "text": "通常涉及 pickle 序列化。"
    },
    {
      "id": "costs_2_0",
      "sceneIndex": 3,
      "start": 93.119,
      "end": 96.298,
      "text": "每个进程还有独立内存空间，"
    },
    {
      "id": "costs_2_1",
      "sceneIndex": 3,
      "start": 96.298,
      "end": 100.211,
      "text": "模型、缓存、大对象如果重复加载，"
    },
    {
      "id": "costs_2_2",
      "sceneIndex": 3,
      "start": 100.211,
      "end": 102.168,
      "text": "会放大 RSS。"
    },
    {
      "id": "costs_3_0",
      "sceneIndex": 3,
      "start": 102.168,
      "end": 103.652,
      "text": "任务太小时，"
    },
    {
      "id": "costs_3_1",
      "sceneIndex": 3,
      "start": 103.652,
      "end": 108.35,
      "text": "调度和序列化成本可能直接抵消并行收益。"
    },
    {
      "id": "granularity_0_0",
      "sceneIndex": 4,
      "start": 108.714,
      "end": 112.563,
      "text": "任务粒度决定进程池收益能不能跑出来。"
    },
    {
      "id": "granularity_1_0",
      "sceneIndex": 4,
      "start": 112.563,
      "end": 115.077,
      "text": "如果每个任务只有几毫秒，"
    },
    {
      "id": "granularity_1_1",
      "sceneIndex": 4,
      "start": 115.077,
      "end": 117.382,
      "text": "进程池可能比顺序还慢，"
    },
    {
      "id": "granularity_1_2",
      "sceneIndex": 4,
      "start": 117.382,
      "end": 120.525,
      "text": "因为调度和序列化成本占了大头。"
    },
    {
      "id": "granularity_2_0",
      "sceneIndex": 4,
      "start": 120.525,
      "end": 125.223,
      "text": "解决工具包括合批、调 chunksize、减少跨"
    },
    {
      "id": "granularity_2_1",
      "sceneIndex": 4,
      "start": 125.223,
      "end": 126.789,
      "text": "进程大对象传输。"
    },
    {
      "id": "granularity_3_0",
      "sceneIndex": 4,
      "start": 126.789,
      "end": 127.997,
      "text": "很多时候，"
    },
    {
      "id": "granularity_3_1",
      "sceneIndex": 4,
      "start": 127.997,
      "end": 131.139,
      "text": "传文件路径比传大对象更稳；"
    },
    {
      "id": "granularity_3_2",
      "sceneIndex": 4,
      "start": 131.139,
      "end": 133.073,
      "text": "大结果先写文件，"
    },
    {
      "id": "granularity_3_3",
      "sceneIndex": 4,
      "start": 133.073,
      "end": 135.973,
      "text": "父进程只接收路径和状态。"
    },
    {
      "id": "audio-case_0_0",
      "sceneIndex": 5,
      "start": 136.348,
      "end": 138.165,
      "text": "放到音频处理里，"
    },
    {
      "id": "audio-case_0_1",
      "sceneIndex": 5,
      "start": 138.165,
      "end": 140.89,
      "text": "先看计算到底在哪里发生。"
    },
    {
      "id": "audio-case_1_0",
      "sceneIndex": 5,
      "start": 140.89,
      "end": 144.423,
      "text": "ffmpeg 转码主要是外部命令在做事，"
    },
    {
      "id": "audio-case_1_1",
      "sceneIndex": 5,
      "start": 144.423,
      "end": 146.012,
      "text": "更适合有界命令池，"
    },
    {
      "id": "audio-case_1_2",
      "sceneIndex": 5,
      "start": 146.012,
      "end": 149.015,
      "text": "而不一定是 Python 进程池。"
    },
    {
      "id": "audio-case_2_0",
      "sceneIndex": 5,
      "start": 149.015,
      "end": 152.647,
      "text": "纯 Python 特征提取如果可拆分，"
    },
    {
      "id": "audio-case_2_1",
      "sceneIndex": 5,
      "start": 152.647,
      "end": 154.558,
      "text": "才是典型进程池候选。"
    },
    {
      "id": "audio-case_3_0",
      "sceneIndex": 5,
      "start": 154.558,
      "end": 158.313,
      "text": "NumPy、PyTorch 或本地模型推理，"
    },
    {
      "id": "audio-case_3_1",
      "sceneIndex": 5,
      "start": 158.313,
      "end": 161.897,
      "text": "要看它是否释放 GIL、是否已有内部并行，"
    },
    {
      "id": "audio-case_3_2",
      "sceneIndex": 5,
      "start": 161.897,
      "end": 164.287,
      "text": "或者是否应该走 batch。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 164.654,
      "end": 165.919,
      "text": "进程池排查，"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 165.919,
      "end": 169.712,
      "text": "要同时看 CPU、RSS 和序列化。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 169.712,
      "end": 172.973,
      "text": "top 或 Activity Monitor 看"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 172.973,
      "end": 174.604,
      "text": "每个核心是否真的忙起来；"
    },
    {
      "id": "diagnose_1_2",
      "sceneIndex": 6,
      "start": 174.604,
      "end": 177.457,
      "text": "py-spy 看时间是否花在目标计算栈里。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 177.457,
      "end": 181.107,
      "text": "还要记录 pickle 时间、任务耗时、队列等待"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 6,
      "start": 181.107,
      "end": 182.932,
      "text": "和最终 speedup。"
    },
    {
      "id": "diagnose_3_0",
      "sceneIndex": 6,
      "start": 182.932,
      "end": 186.371,
      "text": "如果加速比不高但 RSS 暴涨，"
    },
    {
      "id": "diagnose_3_1",
      "sceneIndex": 6,
      "start": 186.371,
      "end": 188.091,
      "text": "就不是成功优化，"
    },
    {
      "id": "diagnose_3_2",
      "sceneIndex": 6,
      "start": 188.091,
      "end": 190.025,
      "text": "而是换了一种成本。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 7,
      "start": 190.392,
      "end": 193.337,
      "text": "进程池解决的是 CPU 并行，"
    },
    {
      "id": "close_0_1",
      "sceneIndex": 7,
      "start": 193.337,
      "end": 194.907,
      "text": "不是所有慢任务。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 7,
      "start": 194.907,
      "end": 198.194,
      "text": "先确认瓶颈真的是 CPU 计算，"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 7,
      "start": 198.194,
      "end": 200.249,
      "text": "再看任务能不能拆分，"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 7,
      "start": 200.249,
      "end": 203.331,
      "text": "参数和结果是否适合跨进程传输。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 7,
      "start": 203.331,
      "end": 204.404,
      "text": "工具上可以选择"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 7,
      "start": 204.404,
      "end": 208.082,
      "text": "ProcessPoolExecutor、原生库、"
    },
    {
      "id": "close_2_2",
      "sceneIndex": 7,
      "start": 208.082,
      "end": 210.534,
      "text": "外部命令池或 batch 推理；"
    },
    {
      "id": "close_2_3",
      "sceneIndex": 7,
      "start": 210.534,
      "end": 213.599,
      "text": "验证时要同时看 CPU、RSS、序列化和"
    },
    {
      "id": "close_2_4",
      "sceneIndex": 7,
      "start": 213.599,
      "end": 214.825,
      "text": "speedup。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 7,
      "start": 214.825,
      "end": 215.725,
      "text": "到这里，"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 7,
      "start": 215.725,
      "end": 218.201,
      "text": "主要并发模型已经讲完，"
    },
    {
      "id": "close_3_2",
      "sceneIndex": 7,
      "start": 218.201,
      "end": 223.602,
      "text": "后面就可以把它们连接成队列、流水线、限流和背压。"
    }
  ]
};

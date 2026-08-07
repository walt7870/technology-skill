window.PY_EPISODE = {
  "id": "ep08",
  "no": "EP08",
  "title": "同步库与异步系统的边界",
  "subtitle": "写了 async，不代表系统真的异步",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "伪异步：外层都是 await，里面却堵住事件循环",
      "visual": "close",
      "nodes": [
        "requests",
        "time.sleep",
        "CPU 计算",
        "同步文件 I/O"
      ],
      "evidence": "异步系统卡住时，问题常藏在一个没有让出控制权的同步调用里。",
      "detail": [
        "讲什么：async 阻塞边界",
        "为什么需要：避免伪异步",
        "从一批接口请求卡住进入"
      ],
      "supports": [
        {
          "title": "问题",
          "body": "Task 很多，但事件循环没有机会调度",
          "keywords": [
            "Task",
            "事件循环"
          ]
        },
        {
          "title": "信号",
          "body": "loop lag 上升、timeout 变多、吞吐不涨",
          "keywords": [
            "loop lag",
            "timeout"
          ]
        },
        {
          "title": "工具",
          "body": "异步客户端、to_thread、executor、进程池",
          "keywords": [
            "to_thread",
            "executor"
          ]
        },
        {
          "title": "目标",
          "body": "把阻塞调用隔离，让事件循环继续调度",
          "keywords": [
            "阻塞",
            "调度"
          ]
        }
      ],
      "narration": [
        "有些代码看起来全是 async 和 await，但接口还是一批一批卡住。",
        "原因常常藏在一个普通同步函数里：它没有让出控制权，事件循环只能等它结束。",
        "这就是伪异步最常见的形态。",
        "这一集讲怎么识别阻塞边界，以及用什么工具把阻塞调用隔离出去。"
      ]
    },
    {
      "id": "loop-needs-chance",
      "chapter": "机制",
      "title": "事件循环需要机会，才能调度其它任务",
      "visual": "pipeline",
      "nodes": [
        "Task A",
        "blocking call",
        "event loop 等待",
        "Task B 被拖住"
      ],
      "evidence": "await 只有在真正等待非阻塞 I/O 时，才会变成调度机会。",
      "detail": [
        "同步文件/CPU 调用不让出",
        "其它 Task 也被拖住",
        "先定位 async 阻塞点"
      ],
      "supports": [
        {
          "title": "await",
          "body": "await 非阻塞 I/O 时，控制权回到事件循环",
          "keywords": [
            "await",
            "I/O"
          ]
        },
        {
          "title": "阻塞",
          "body": "同步函数执行期间，事件循环没有调度机会",
          "keywords": [
            "阻塞",
            "调度"
          ]
        },
        {
          "title": "表现",
          "body": "所有请求像排队一样一批一批完成",
          "keywords": [
            "排队",
            "请求"
          ]
        },
        {
          "title": "解决",
          "body": "把阻塞函数换成异步库，或隔离到线程/进程",
          "keywords": [
            "异步库",
            "线程"
          ]
        }
      ],
      "narration": [
        "asyncio 的前提，是任务在等待时能让出控制权。",
        "如果协程内部调用同步 HTTP 客户端、大文件同步读取或长时间 CPU 计算，事件循环就没有机会切到其它 Task。",
        "此时外层写了多少 await 都没用，因为真正耗时的地方没有让出。",
        "解决方向也很明确：能换异步库就换异步库，不能换就把阻塞调用隔离出去。"
      ]
    },
    {
      "id": "blocking-map",
      "chapter": "阻塞来源",
      "title": "先识别阻塞来源，再选隔离工具",
      "visual": "table",
      "headers": [
        "阻塞来源",
        "问题表现",
        "解决工具"
      ],
      "rows": [
        [
          "requests",
          "网络等待占住事件循环",
          "httpx/aiohttp 异步客户端"
        ],
        [
          "同步数据库客户端",
          "查询期间其它 Task 卡住",
          "异步驱动或连接池线程"
        ],
        [
          "大文件读写",
          "loop lag 上升",
          "asyncio.to_thread"
        ],
        [
          "CPU 计算",
          "事件循环长时间无响应",
          "ProcessPoolExecutor"
        ]
      ],
      "evidence": "阻塞库不是不能用，但不能直接塞进事件循环的核心路径。",
      "detail": [
        "网络：换异步客户端",
        "文件：to_thread",
        "CPU：进程池"
      ],
      "supports": [
        {
          "title": "HTTP",
          "body": "requests 换成 httpx.AsyncClient 或 aiohttp",
          "keywords": [
            "requests",
            "httpx"
          ]
        },
        {
          "title": "数据库",
          "body": "使用 async 驱动，或把同步驱动隔离到线程池",
          "keywords": [
            "数据库",
            "线程池"
          ]
        },
        {
          "title": "文件",
          "body": "短时间同步文件 I/O 可用 asyncio.to_thread",
          "keywords": [
            "to_thread",
            "文件"
          ]
        },
        {
          "title": "CPU",
          "body": "CPU 密集任务考虑 ProcessPoolExecutor",
          "keywords": [
            "CPU",
            "ProcessPoolExecutor"
          ]
        }
      ],
      "narration": [
        "识别阻塞来源之后，解决工具才会清楚。",
        "同步 requests 等网络，就换 httpx.AsyncClient 或 aiohttp 这类异步客户端。",
        "普通数据库客户端如果没有异步版本，就要用线程池隔离，或换成异步驱动。",
        "大文件同步读写可以用 asyncio.to_thread；CPU 密集计算则更接近 ProcessPoolExecutor。"
      ]
    },
    {
      "id": "to-thread",
      "chapter": "线程隔离",
      "title": "to_thread 适合短时间、等待型同步函数",
      "visual": "code",
      "code": [
        "async def load_meta(path):",
        "    return await asyncio.to_thread(read_json, path)",
        "",
        "async def handle(path):",
        "    meta = await load_meta(path)",
        "    result = await call_api(meta)",
        "    return result"
      ],
      "evidence": "to_thread 把同步函数放到线程里执行，让事件循环继续管理异步任务。",
      "detail": [
        "适合等待型阻塞",
        "不适合重 CPU",
        "仍要限制线程并发"
      ],
      "supports": [
        {
          "title": "to_thread",
          "body": "隔离短时间同步文件读取、轻量阻塞库调用",
          "keywords": [
            "to_thread",
            "文件"
          ]
        },
        {
          "title": "事件循环",
          "body": "同步函数在线程里跑，loop 继续调度其它 Task",
          "keywords": [
            "loop",
            "Task"
          ]
        },
        {
          "title": "限制",
          "body": "线程并发也要有限制，不能无限提交",
          "keywords": [
            "线程",
            "并发"
          ]
        },
        {
          "title": "边界",
          "body": "CPU 密集不靠 to_thread 作为完整答案",
          "keywords": [
            "CPU",
            "边界"
          ]
        }
      ],
      "narration": [
        "对于短时间、等待型的同步阻塞函数，可以用 asyncio.to_thread。",
        "它把同步函数放到线程里执行，让事件循环继续管理其它异步任务。",
        "比如读取一个小 JSON 配置、调用暂时没有异步版本的轻量库，可以先用 to_thread 隔离。",
        "但它不是 CPU 密集任务的完整答案，线程并发本身也要控制上限。"
      ]
    },
    {
      "id": "executor-boundary",
      "chapter": "执行器边界",
      "title": "run_in_executor 更适合明确管理线程池或进程池",
      "visual": "table",
      "headers": [
        "任务类型",
        "工具",
        "为什么"
      ],
      "rows": [
        [
          "同步网络库",
          "ThreadPoolExecutor",
          "主要在等外部响应"
        ],
        [
          "文件批处理",
          "有界线程池",
          "控制磁盘和内存压力"
        ],
        [
          "纯 Python 计算",
          "ProcessPoolExecutor",
          "争取多核并行"
        ],
        [
          "外部命令",
          "有界命令池",
          "按 CPU/磁盘/临时文件限速"
        ]
      ],
      "evidence": "executor 的关键不是 API 名字，而是把不同阻塞资源放到正确的池里。",
      "detail": [
        "线程池：等待",
        "进程池：CPU",
        "命令池：外部工具"
      ],
      "supports": [
        {
          "title": "线程池",
          "body": "等待型同步库用线程池隔离",
          "keywords": [
            "ThreadPoolExecutor",
            "等待"
          ]
        },
        {
          "title": "进程池",
          "body": "纯 Python CPU 计算用进程池候选",
          "keywords": [
            "ProcessPoolExecutor",
            "CPU"
          ]
        },
        {
          "title": "命令池",
          "body": "ffmpeg 等外部命令用有界命令池",
          "keywords": [
            "ffmpeg",
            "命令池"
          ]
        },
        {
          "title": "上限",
          "body": "每个池都要配并发上限和队列边界",
          "keywords": [
            "上限",
            "队列"
          ]
        }
      ],
      "narration": [
        "如果需要更明确地管理资源，可以用 run_in_executor 配合线程池或进程池。",
        "同步网络库主要在等外部响应，适合线程池隔离；纯 Python 计算更适合进程池候选。",
        "ffmpeg 这类外部命令，不一定要放进 Python 进程池，更常见的是有界命令池。",
        "关键不是 API 名字，而是不同阻塞资源要放到正确的池里，并设置并发上限。"
      ]
    },
    {
      "id": "mixed-system",
      "chapter": "混合模型",
      "title": "语音系统可以混合模型，但边界要清楚",
      "visual": "pipeline",
      "nodes": [
        "asyncio 调 API",
        "to_thread 读小文件",
        "ffmpeg 命令池",
        "进程池提特征",
        "Queue 落盘"
      ],
      "evidence": "混合不是坏事，混乱才是坏事；数据要通过队列和状态表流动。",
      "detail": [
        "API：asyncio",
        "文件：to_thread",
        "转码：命令池",
        "CPU：进程池"
      ],
      "supports": [
        {
          "title": "API",
          "body": "ASR/TTS 网络等待用 asyncio 和限流",
          "keywords": [
            "ASR",
            "asyncio"
          ]
        },
        {
          "title": "文件",
          "body": "轻量同步文件读取用 to_thread 隔离",
          "keywords": [
            "to_thread",
            "文件"
          ]
        },
        {
          "title": "转码",
          "body": "ffmpeg 转码用有界命令池控制进程数",
          "keywords": [
            "ffmpeg",
            "命令池"
          ]
        },
        {
          "title": "落盘",
          "body": "结果写入用 Queue 和单写入者",
          "keywords": [
            "Queue",
            "落盘"
          ]
        }
      ],
      "narration": [
        "一个实战语音系统可以混合模型。",
        "ASR API 调用用 asyncio，轻量文件读取用 to_thread，音频转码用 ffmpeg 命令池，CPU 特征提取用进程池。",
        "混合不是坏事，混乱才是坏事。",
        "只要边界清楚，数据通过队列和状态表流动，系统就能保持可控。"
      ]
    },
    {
      "id": "diagnose",
      "chapter": "诊断链路",
      "title": "伪异步排查：loop lag、慢回调、py-spy 一起看",
      "visual": "metrics",
      "nodes": [
        "loop lag",
        "slow callback",
        "py-spy",
        "CPU%",
        "超时",
        "qsize"
      ],
      "evidence": "如果事件循环卡住，要证明是哪个同步调用占住了 loop。",
      "detail": [
        "开启 asyncio debug",
        "记录慢回调",
        "py-spy 看栈"
      ],
      "supports": [
        {
          "title": "debug",
          "body": "asyncio debug 和 slow callback 暴露慢回调",
          "keywords": [
            "debug",
            "slow callback"
          ]
        },
        {
          "title": "loop lag",
          "body": "调度延迟升高说明事件循环没有及时运行",
          "keywords": [
            "loop lag"
          ]
        },
        {
          "title": "py-spy",
          "body": "看 Python 栈，定位 requests、CPU 计算或文件 I/O",
          "keywords": [
            "py-spy",
            "requests"
          ]
        },
        {
          "title": "qsize",
          "body": "队列上涨说明阻塞已经传导到上下游",
          "keywords": [
            "qsize",
            "队列"
          ]
        }
      ],
      "narration": [
        "伪异步排查要把 loop lag、慢回调和 py-spy 放在一起看。",
        "开启 asyncio debug，记录 slow callback，先确认事件循环什么时候被拖住。",
        "再用 py-spy 看 Python 栈，判断是 requests、文件 I/O、CPU 计算，还是某个同步库在占住 loop。",
        "如果 timeout 和 qsize 也在涨，说明阻塞已经传导到上下游。"
      ]
    },
    {
      "id": "close",
      "chapter": "总结",
      "title": "异步系统的边界，是把阻塞放到正确位置",
      "visual": "close",
      "nodes": [
        "异步客户端",
        "to_thread",
        "executor",
        "进程池",
        "命令池"
      ],
      "evidence": "本集总结：asyncio 管等待，阻塞库要隔离；不同问题用不同工具解决。",
      "detail": [
        "同步网络：异步客户端",
        "短阻塞：to_thread",
        "CPU：进程池",
        "ffmpeg：命令池"
      ],
      "supports": [
        {
          "title": "网络等待",
          "body": "优先换异步 HTTP/数据库客户端",
          "keywords": [
            "异步客户端",
            "HTTP"
          ]
        },
        {
          "title": "短阻塞",
          "body": "用 to_thread 或线程池隔离",
          "keywords": [
            "to_thread",
            "线程池"
          ]
        },
        {
          "title": "CPU",
          "body": "CPU 密集进入进程池或原生库方向",
          "keywords": [
            "CPU",
            "进程池"
          ]
        },
        {
          "title": "下集承接",
          "body": "下一集进入进程池与 CPU 密集任务",
          "keywords": [
            "进程池",
            "CPU"
          ]
        }
      ],
      "narration": [
        "异步系统的边界，不是所有东西都写成 async，而是把阻塞放到正确位置。",
        "网络等待优先换异步客户端；短时间同步阻塞用 to_thread 或线程池隔离。",
        "CPU 密集任务看进程池、原生库或外部工具；ffmpeg 这类外部命令更适合有界命令池。",
        "下一集进入进程池与 CPU 密集任务，看什么时候它真的值得用。"
      ]
    }
  ]
};
window.PY_EPISODE_TIMELINE = {
  "duration": 227.974,
  "scenes": [
    {
      "id": "intro",
      "sceneIndex": 0,
      "start": 0,
      "end": 25.666,
      "duration": 25.666,
      "audioDuration": 25.416
    },
    {
      "id": "loop-needs-chance",
      "sceneIndex": 1,
      "start": 25.666,
      "end": 55.724,
      "duration": 30.058,
      "audioDuration": 29.808
    },
    {
      "id": "blocking-map",
      "sceneIndex": 2,
      "start": 55.724,
      "end": 83.814,
      "duration": 28.09,
      "audioDuration": 27.84
    },
    {
      "id": "to-thread",
      "sceneIndex": 3,
      "start": 83.814,
      "end": 113.536,
      "duration": 29.722,
      "audioDuration": 29.472
    },
    {
      "id": "executor-boundary",
      "sceneIndex": 4,
      "start": 113.536,
      "end": 145.658,
      "duration": 32.122,
      "audioDuration": 31.872
    },
    {
      "id": "mixed-system",
      "sceneIndex": 5,
      "start": 145.658,
      "end": 171.324,
      "duration": 25.666,
      "audioDuration": 25.416
    },
    {
      "id": "diagnose",
      "sceneIndex": 6,
      "start": 171.324,
      "end": 198.142,
      "duration": 26.818,
      "audioDuration": 26.568
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 198.142,
      "end": 227.974,
      "duration": 29.832,
      "audioDuration": 29.832
    }
  ],
  "captions": [
    {
      "id": "intro_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 4.192,
      "text": "有些代码看起来全是 async 和 await，"
    },
    {
      "id": "intro_0_1",
      "sceneIndex": 0,
      "start": 4.192,
      "end": 6.263,
      "text": "但接口还是一批一批卡住。"
    },
    {
      "id": "intro_1_0",
      "sceneIndex": 0,
      "start": 6.263,
      "end": 10.176,
      "text": "原因常常藏在一个普通同步函数里："
    },
    {
      "id": "intro_1_1",
      "sceneIndex": 0,
      "start": 10.176,
      "end": 12.377,
      "text": "它没有让出控制权，"
    },
    {
      "id": "intro_1_2",
      "sceneIndex": 0,
      "start": 12.377,
      "end": 15.067,
      "text": "事件循环只能等它结束。"
    },
    {
      "id": "intro_2_0",
      "sceneIndex": 0,
      "start": 15.067,
      "end": 18.328,
      "text": "这就是伪异步最常见的形态。"
    },
    {
      "id": "intro_3_0",
      "sceneIndex": 0,
      "start": 18.328,
      "end": 21.372,
      "text": "这一集讲怎么识别阻塞边界，"
    },
    {
      "id": "intro_3_1",
      "sceneIndex": 0,
      "start": 21.372,
      "end": 25.353,
      "text": "以及用什么工具把阻塞调用隔离出去。"
    },
    {
      "id": "loop-needs-chance_0_0",
      "sceneIndex": 1,
      "start": 25.716,
      "end": 27.982,
      "text": "asyncio 的前提，"
    },
    {
      "id": "loop-needs-chance_0_1",
      "sceneIndex": 1,
      "start": 27.982,
      "end": 30.625,
      "text": "是任务在等待时能让出控制权。"
    },
    {
      "id": "loop-needs-chance_1_0",
      "sceneIndex": 1,
      "start": 30.625,
      "end": 34.943,
      "text": "如果协程内部调用同步 HTTP 客户端、大文件同"
    },
    {
      "id": "loop-needs-chance_1_1",
      "sceneIndex": 1,
      "start": 34.943,
      "end": 37.642,
      "text": "步读取或长时间 CPU 计算，"
    },
    {
      "id": "loop-needs-chance_1_2",
      "sceneIndex": 1,
      "start": 37.642,
      "end": 41.06,
      "text": "事件循环就没有机会切到其它 Task。"
    },
    {
      "id": "loop-needs-chance_2_0",
      "sceneIndex": 1,
      "start": 41.06,
      "end": 44.58,
      "text": "此时外层写了多少 await 都没用，"
    },
    {
      "id": "loop-needs-chance_2_1",
      "sceneIndex": 1,
      "start": 44.58,
      "end": 47.174,
      "text": "因为真正耗时的地方没有让出。"
    },
    {
      "id": "loop-needs-chance_3_0",
      "sceneIndex": 1,
      "start": 47.174,
      "end": 49.357,
      "text": "解决方向也很明确："
    },
    {
      "id": "loop-needs-chance_3_1",
      "sceneIndex": 1,
      "start": 49.357,
      "end": 52.025,
      "text": "能换异步库就换异步库，"
    },
    {
      "id": "loop-needs-chance_3_2",
      "sceneIndex": 1,
      "start": 52.025,
      "end": 55.421,
      "text": "不能换就把阻塞调用隔离出去。"
    },
    {
      "id": "blocking-map_0_0",
      "sceneIndex": 2,
      "start": 55.774,
      "end": 57.937,
      "text": "识别阻塞来源之后，"
    },
    {
      "id": "blocking-map_0_1",
      "sceneIndex": 2,
      "start": 57.937,
      "end": 60.099,
      "text": "解决工具才会清楚。"
    },
    {
      "id": "blocking-map_1_0",
      "sceneIndex": 2,
      "start": 60.099,
      "end": 62.176,
      "text": "同步 requests 等网络，"
    },
    {
      "id": "blocking-map_1_1",
      "sceneIndex": 2,
      "start": 62.176,
      "end": 65.032,
      "text": "就换 httpx.AsyncClient 或"
    },
    {
      "id": "blocking-map_1_2",
      "sceneIndex": 2,
      "start": 65.032,
      "end": 67.109,
      "text": "aiohttp 这类异步客户端。"
    },
    {
      "id": "blocking-map_2_0",
      "sceneIndex": 2,
      "start": 67.109,
      "end": 70.88,
      "text": "普通数据库客户端如果没有异步版本，"
    },
    {
      "id": "blocking-map_2_1",
      "sceneIndex": 2,
      "start": 70.88,
      "end": 72.876,
      "text": "就要用线程池隔离，"
    },
    {
      "id": "blocking-map_2_2",
      "sceneIndex": 2,
      "start": 72.876,
      "end": 74.65,
      "text": "或换成异步驱动。"
    },
    {
      "id": "blocking-map_3_0",
      "sceneIndex": 2,
      "start": 74.65,
      "end": 76.127,
      "text": "大文件同步读写可以用"
    },
    {
      "id": "blocking-map_3_1",
      "sceneIndex": 2,
      "start": 76.127,
      "end": 78.784,
      "text": "asyncio.to_thread；"
    },
    {
      "id": "blocking-map_3_2",
      "sceneIndex": 2,
      "start": 78.784,
      "end": 80.556,
      "text": "CPU 密集计算则更接近"
    },
    {
      "id": "blocking-map_3_3",
      "sceneIndex": 2,
      "start": 80.556,
      "end": 83.509,
      "text": "ProcessPoolExecutor。"
    },
    {
      "id": "to-thread_0_0",
      "sceneIndex": 3,
      "start": 83.864,
      "end": 86.851,
      "text": "对于短时间、等待型的同步阻塞函数，"
    },
    {
      "id": "to-thread_0_1",
      "sceneIndex": 3,
      "start": 86.851,
      "end": 90.716,
      "text": "可以用 asyncio.to_thread。"
    },
    {
      "id": "to-thread_1_0",
      "sceneIndex": 3,
      "start": 90.716,
      "end": 94.064,
      "text": "它把同步函数放到线程里执行，"
    },
    {
      "id": "to-thread_1_1",
      "sceneIndex": 3,
      "start": 94.064,
      "end": 97.89,
      "text": "让事件循环继续管理其它异步任务。"
    },
    {
      "id": "to-thread_2_0",
      "sceneIndex": 3,
      "start": 97.89,
      "end": 102.076,
      "text": "比如读取一个小 JSON 配置、调用暂时没有异步"
    },
    {
      "id": "to-thread_2_1",
      "sceneIndex": 3,
      "start": 102.076,
      "end": 103.297,
      "text": "版本的轻量库，"
    },
    {
      "id": "to-thread_2_2",
      "sceneIndex": 3,
      "start": 103.297,
      "end": 106.436,
      "text": "可以先用 to_thread 隔离。"
    },
    {
      "id": "to-thread_3_0",
      "sceneIndex": 3,
      "start": 106.436,
      "end": 110.453,
      "text": "但它不是 CPU 密集任务的完整答案，"
    },
    {
      "id": "to-thread_3_1",
      "sceneIndex": 3,
      "start": 110.453,
      "end": 113.202,
      "text": "线程并发本身也要控制上限。"
    },
    {
      "id": "executor-boundary_0_0",
      "sceneIndex": 4,
      "start": 113.586,
      "end": 116.011,
      "text": "如果需要更明确地管理资源，"
    },
    {
      "id": "executor-boundary_0_1",
      "sceneIndex": 4,
      "start": 116.011,
      "end": 120.487,
      "text": "可以用 run_in_executor 配合线程"
    },
    {
      "id": "executor-boundary_0_2",
      "sceneIndex": 4,
      "start": 120.487,
      "end": 121.606,
      "text": "池或进程池。"
    },
    {
      "id": "executor-boundary_1_0",
      "sceneIndex": 4,
      "start": 121.606,
      "end": 124.405,
      "text": "同步网络库主要在等外部响应，"
    },
    {
      "id": "executor-boundary_1_1",
      "sceneIndex": 4,
      "start": 124.405,
      "end": 126.004,
      "text": "适合线程池隔离；"
    },
    {
      "id": "executor-boundary_1_2",
      "sceneIndex": 4,
      "start": 126.004,
      "end": 130.003,
      "text": "纯 Python 计算更适合进程池候选。"
    },
    {
      "id": "executor-boundary_2_0",
      "sceneIndex": 4,
      "start": 130.003,
      "end": 132.361,
      "text": "ffmpeg 这类外部命令，"
    },
    {
      "id": "executor-boundary_2_1",
      "sceneIndex": 4,
      "start": 132.361,
      "end": 135.392,
      "text": "不一定要放进 Python 进程池，"
    },
    {
      "id": "executor-boundary_2_2",
      "sceneIndex": 4,
      "start": 135.392,
      "end": 137.245,
      "text": "更常见的是有界命令池。"
    },
    {
      "id": "executor-boundary_3_0",
      "sceneIndex": 4,
      "start": 137.245,
      "end": 139.867,
      "text": "关键不是 API 名字，"
    },
    {
      "id": "executor-boundary_3_1",
      "sceneIndex": 4,
      "start": 139.867,
      "end": 143.581,
      "text": "而是不同阻塞资源要放到正确的池里，"
    },
    {
      "id": "executor-boundary_3_2",
      "sceneIndex": 4,
      "start": 143.581,
      "end": 145.329,
      "text": "并设置并发上限。"
    },
    {
      "id": "mixed-system_0_0",
      "sceneIndex": 5,
      "start": 145.708,
      "end": 149.598,
      "text": "一个实战语音系统可以混合模型。"
    },
    {
      "id": "mixed-system_1_0",
      "sceneIndex": 5,
      "start": 149.598,
      "end": 152.739,
      "text": "ASR API 调用用 asyncio，"
    },
    {
      "id": "mixed-system_1_1",
      "sceneIndex": 5,
      "start": 152.739,
      "end": 155.566,
      "text": "轻量文件读取用 to_thread，"
    },
    {
      "id": "mixed-system_1_2",
      "sceneIndex": 5,
      "start": 155.566,
      "end": 158.235,
      "text": "音频转码用 ffmpeg 命令池，"
    },
    {
      "id": "mixed-system_1_3",
      "sceneIndex": 5,
      "start": 158.235,
      "end": 160.277,
      "text": "CPU 特征提取用进程池。"
    },
    {
      "id": "mixed-system_2_0",
      "sceneIndex": 5,
      "start": 160.277,
      "end": 162.166,
      "text": "混合不是坏事，"
    },
    {
      "id": "mixed-system_2_1",
      "sceneIndex": 5,
      "start": 162.166,
      "end": 164.054,
      "text": "混乱才是坏事。"
    },
    {
      "id": "mixed-system_3_0",
      "sceneIndex": 5,
      "start": 164.054,
      "end": 165.733,
      "text": "只要边界清楚，"
    },
    {
      "id": "mixed-system_3_1",
      "sceneIndex": 5,
      "start": 165.733,
      "end": 168.852,
      "text": "数据通过队列和状态表流动，"
    },
    {
      "id": "mixed-system_3_2",
      "sceneIndex": 5,
      "start": 168.852,
      "end": 171.011,
      "text": "系统就能保持可控。"
    },
    {
      "id": "diagnose_0_0",
      "sceneIndex": 6,
      "start": 171.374,
      "end": 174.624,
      "text": "伪异步排查要把 loop lag、慢回调和"
    },
    {
      "id": "diagnose_0_1",
      "sceneIndex": 6,
      "start": 174.624,
      "end": 176.636,
      "text": "py-spy 放在一起看。"
    },
    {
      "id": "diagnose_1_0",
      "sceneIndex": 6,
      "start": 176.636,
      "end": 178.852,
      "text": "开启 asyncio debug，"
    },
    {
      "id": "diagnose_1_1",
      "sceneIndex": 6,
      "start": 178.852,
      "end": 181.067,
      "text": "记录 slow callback，"
    },
    {
      "id": "diagnose_1_2",
      "sceneIndex": 6,
      "start": 181.067,
      "end": 183.022,
      "text": "先确认事件循环什么时候被拖住。"
    },
    {
      "id": "diagnose_2_0",
      "sceneIndex": 6,
      "start": 183.022,
      "end": 186.02,
      "text": "再用 py-spy 看 Python 栈，"
    },
    {
      "id": "diagnose_2_1",
      "sceneIndex": 6,
      "start": 186.02,
      "end": 189.304,
      "text": "判断是 requests、文件 I/O、CPU"
    },
    {
      "id": "diagnose_2_2",
      "sceneIndex": 6,
      "start": 189.304,
      "end": 189.732,
      "text": "计算，"
    },
    {
      "id": "diagnose_2_3",
      "sceneIndex": 6,
      "start": 189.732,
      "end": 192.016,
      "text": "还是某个同步库在占住 loop。"
    },
    {
      "id": "diagnose_3_0",
      "sceneIndex": 6,
      "start": 192.016,
      "end": 195.732,
      "text": "如果 timeout 和 qsize 也在涨，"
    },
    {
      "id": "diagnose_3_1",
      "sceneIndex": 6,
      "start": 195.732,
      "end": 197.832,
      "text": "说明阻塞已经传导到上下游。"
    },
    {
      "id": "close_0_0",
      "sceneIndex": 7,
      "start": 198.192,
      "end": 199.76,
      "text": "异步系统的边界，"
    },
    {
      "id": "close_0_1",
      "sceneIndex": 7,
      "start": 199.76,
      "end": 202.895,
      "text": "不是所有东西都写成 async，"
    },
    {
      "id": "close_0_2",
      "sceneIndex": 7,
      "start": 202.895,
      "end": 205.247,
      "text": "而是把阻塞放到正确位置。"
    },
    {
      "id": "close_1_0",
      "sceneIndex": 7,
      "start": 205.247,
      "end": 207.824,
      "text": "网络等待优先换异步客户端；"
    },
    {
      "id": "close_1_1",
      "sceneIndex": 7,
      "start": 207.824,
      "end": 212.582,
      "text": "短时间同步阻塞用 to_thread 或线程池隔"
    },
    {
      "id": "close_1_2",
      "sceneIndex": 7,
      "start": 212.582,
      "end": 212.978,
      "text": "离。"
    },
    {
      "id": "close_2_0",
      "sceneIndex": 7,
      "start": 212.978,
      "end": 217.238,
      "text": "CPU 密集任务看进程池、原生库或外部工具；"
    },
    {
      "id": "close_2_1",
      "sceneIndex": 7,
      "start": 217.238,
      "end": 221.497,
      "text": "ffmpeg 这类外部命令更适合有界命令池。"
    },
    {
      "id": "close_3_0",
      "sceneIndex": 7,
      "start": 221.497,
      "end": 225.42,
      "text": "下一集进入进程池与 CPU 密集任务，"
    },
    {
      "id": "close_3_1",
      "sceneIndex": 7,
      "start": 225.42,
      "end": 227.897,
      "text": "看什么时候它真的值得用。"
    }
  ]
};

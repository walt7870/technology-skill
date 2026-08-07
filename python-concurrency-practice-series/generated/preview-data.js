window.PY_CONCURRENCY_EPISODES = [
  {
    "id": "ep00",
    "no": "EP00",
    "title": "Python 并发工程全景图",
    "chapter": "总览",
    "evidence": "一批音频文件从上传到转写，单线程太慢，盲目加并发又会撞上资源边界。",
    "visual": "map",
    "nodes": [
      "真实任务",
      "瓶颈判断",
      "模型选择",
      "工程控制",
      "结果验证"
    ],
    "points": [
      "并发不是启动更多任务",
      "先判断瓶颈，再选择模型"
    ],
    "next": "进入瓶颈判断",
    "narration": [
      "你写了一个 Python 脚本，准备把一批音频文件从上传一路处理到转写。",
      "单线程跑得太慢，直接加并发又会撞上磁盘、接口、内存这些资源边界。",
      "这条路不能从 API 开始背，要先回到真实任务，判断瓶颈，再选择模型，补上工程控制，最后用结果验证。",
      "所以第一步不是开线程，而是进入瓶颈判断。"
    ]
  },
  {
    "id": "ep01",
    "no": "EP01",
    "title": "先判断瓶颈",
    "chapter": "诊断",
    "evidence": "CPU 只有 20%，磁盘在抖，接口开始 429，内存还在慢慢涨。",
    "visual": "dashboard",
    "nodes": [
      "网络",
      "磁盘",
      "CPU",
      "API",
      "GPU",
      "内存"
    ],
    "points": [
      "慢不是一种原因",
      "资源账本决定选型起点"
    ],
    "next": "拆开并发语言",
    "narration": [
      "判断瓶颈时，最容易犯的错，是只看总耗时。",
      "CPU 只有 20%，磁盘在抖，接口开始 429，内存还在慢慢涨，这些都叫慢，但原因完全不同。",
      "网络、磁盘、CPU、API、GPU、内存，谁先到上限，谁就决定选型起点。",
      "瓶颈看清以后，下一步要把并发、并行、异步和流水线这几个词拆开。"
    ]
  },
  {
    "id": "ep02",
    "no": "EP02",
    "title": "并发、并行、异步、流水线",
    "chapter": "概念",
    "evidence": "任务同时挂着，不代表它们真的同时占用多个 CPU 核。",
    "visual": "lanes",
    "nodes": [
      "并发",
      "并行",
      "异步",
      "流水线"
    ],
    "points": [
      "并发是组织，并行是执行",
      "异步让出等待，流水线拆分阶段"
    ],
    "next": "放到 Python 工具地图",
    "narration": [
      "任务同时挂着，不代表它们真的同时占用多个 CPU 核。",
      "并发解决任务组织，并行解决同时执行，异步让等待交出控制权，流水线把复杂任务拆成阶段。",
      "这四个词混在一起，线程池、asyncio 和进程池就会被当成互相替代的东西。",
      "语言先理顺，才能放到 Python 工具地图里判断。"
    ]
  },
  {
    "id": "ep03",
    "no": "EP03",
    "title": "Python 并发工具地图",
    "chapter": "选型",
    "evidence": "threading、asyncio、multiprocessing 不是性能排行榜，而是工具箱。",
    "visual": "matrix",
    "nodes": [
      "线程池",
      "asyncio",
      "进程池",
      "Queue",
      "外部命令池"
    ],
    "points": [
      "按瓶颈选模型",
      "按失败方式加控制"
    ],
    "next": "先落到线程池",
    "narration": [
      "Python 给了很多并发入口，threading、asyncio、multiprocessing、Queue，还有外部命令池。",
      "它们不是性能排行榜，而是工具箱。",
      "线程池、asyncio、进程池和队列，分别对应等待、调度、计算和阶段控制。",
      "最常见的工程入口，通常先落到线程池。"
    ]
  },
  {
    "id": "ep04",
    "no": "EP04",
    "title": "线程与线程池实战",
    "chapter": "线程",
    "evidence": "100 个接口请求放进 16 个线程后明显缩短，纯计算却几乎不动。",
    "visual": "compare",
    "nodes": [
      "顺序等待",
      "线程池",
      "Future",
      "异常收集"
    ],
    "points": [
      "线程池擅长隐藏等待",
      "max_workers 是资源上限"
    ],
    "next": "共享状态会带来新问题",
    "narration": [
      "一百个接口请求顺序等待会很慢，放进十六个线程后可能明显缩短。",
      "但同样的办法放到纯计算上，任务列表很热闹，耗时却未必下降。",
      "线程池擅长隐藏等待，Future 负责收集结果和异常，max workers 是资源上限，不是加速按钮。",
      "线程跑起来以后，新的问题会出现：共享状态。"
    ]
  },
  {
    "id": "ep05",
    "no": "EP05",
    "title": "线程安全与共享状态",
    "chapter": "线程",
    "evidence": "任务都显示完成，结果文件却少了几行；重跑一次，少的又不是同几行。",
    "visual": "queue",
    "nodes": [
      "worker",
      "worker",
      "Queue",
      "single writer",
      "result"
    ],
    "points": [
      "优先减少共享",
      "队列汇聚比到处加锁更清楚"
    ],
    "next": "进入事件循环",
    "narration": [
      "有些并发错误不会直接崩溃，而是任务都完成了，结果文件却少了几行。",
      "多个 worker 同时碰一个结果，很容易让问题变得随机。",
      "更稳的做法是让 worker 只产出结果，通过 Queue 汇聚到 single writer，再写成最终 result。",
      "共享状态处理清楚后，再看另一种组织大量等待任务的方式：事件循环。"
    ]
  },
  {
    "id": "ep06",
    "no": "EP06",
    "title": "asyncio 的事件循环模型",
    "chapter": "协程",
    "evidence": "协程等待网络时交出控制权，事件循环继续推进其它任务。",
    "visual": "loop",
    "nodes": [
      "coroutine",
      "await",
      "event loop",
      "Task",
      "resume"
    ],
    "points": [
      "速度来自让出控制权",
      "async def 不等于自动非阻塞"
    ],
    "next": "管理任务生命周期",
    "narration": [
      "协程等待网络时，不应该占着执行位置干等。",
      "它在 await 处交出控制权，event loop 继续推进其它 Task，等条件满足再 resume。",
      "asyncio 的速度来自这种让出和恢复，不是凭空多出 CPU。",
      "理解这个模型以后，问题就变成：这些 Task 的生命周期怎么管理。"
    ]
  },
  {
    "id": "ep07",
    "no": "EP07",
    "title": "异步任务编排",
    "chapter": "协程",
    "evidence": "十个异步请求一起发出，其中一个超时，其它任务该继续还是取消？",
    "visual": "states",
    "nodes": [
      "pending",
      "success",
      "failed",
      "timeout",
      "cancelled"
    ],
    "points": [
      "启动任务不等于管理任务",
      "部分成功是批处理常态"
    ],
    "next": "识别同步阻塞边界",
    "narration": [
      "十个异步请求一起发出，其中一个超时，其它任务该继续还是取消？",
      "真实批处理里，pending、success、failed、timeout、cancelled 会同时存在。",
      "启动任务不等于管理任务，部分成功才是常态。",
      "任务状态能收敛以后，还要识别一个更隐蔽的问题：同步阻塞边界。"
    ]
  },
  {
    "id": "ep08",
    "no": "EP08",
    "title": "同步库与异步系统的边界",
    "chapter": "协程",
    "evidence": "代码里全是 async 和 await，接口还是一批一批卡住。",
    "visual": "block",
    "nodes": [
      "async task",
      "blocking call",
      "event loop stalled",
      "to_thread",
      "isolated"
    ],
    "points": [
      "伪异步会堵住事件循环",
      "阻塞边界要隔离"
    ],
    "next": "转向 CPU 密集任务",
    "narration": [
      "代码里全是 async 和 await，接口还是一批一批卡住。",
      "问题常常藏在 blocking call 里，它会让 async task 把 event loop stalled。",
      "等待型阻塞可以用 to_thread 隔离出去，但这只是边界处理。",
      "如果真正的瓶颈变成计算，就要转向 CPU 密集任务。"
    ]
  },
  {
    "id": "ep09",
    "no": "EP09",
    "title": "进程池与 CPU 密集任务",
    "chapter": "进程",
    "evidence": "音频特征提取打满一个 CPU 核，线程池任务很多，耗时却没有明显下降。",
    "visual": "processes",
    "nodes": [
      "GIL 边界",
      "ProcessPool",
      "序列化",
      "任务粒度",
      "内存成本"
    ],
    "points": [
      "进程池不是线程池加强版",
      "CPU 并行要计算启动和传输成本"
    ],
    "next": "后半段进入队列与流水线",
    "narration": [
      "音频特征提取打满一个 CPU 核，线程池任务很多，耗时却没有明显下降。",
      "这时要重新看 GIL 边界，考虑 ProcessPool，同时把序列化、任务粒度和内存成本算进去。",
      "进程池不是线程池加强版，它只是用另一组代价换取 CPU 并行的可能。",
      "到这里，主要模型已经铺开；后半段会进入队列与流水线，把这些模型组装成工程系统。"
    ]
  }
];
window.PY_CONCURRENCY_TIMELINE = {
  "duration": 277.926,
  "scenes": [
    {
      "id": "ep00",
      "sceneIndex": 0,
      "start": 0,
      "end": 29.822,
      "duration": 29.822,
      "audioDuration": 29.472
    },
    {
      "id": "ep01",
      "sceneIndex": 1,
      "start": 29.822,
      "end": 60.844,
      "duration": 31.022,
      "audioDuration": 30.672
    },
    {
      "id": "ep02",
      "sceneIndex": 2,
      "start": 60.844,
      "end": 90.018,
      "duration": 29.174,
      "audioDuration": 28.824
    },
    {
      "id": "ep03",
      "sceneIndex": 3,
      "start": 90.018,
      "end": 114.632,
      "duration": 24.614,
      "audioDuration": 24.264
    },
    {
      "id": "ep04",
      "sceneIndex": 4,
      "start": 114.632,
      "end": 142.99,
      "duration": 28.358,
      "audioDuration": 28.008
    },
    {
      "id": "ep05",
      "sceneIndex": 5,
      "start": 142.99,
      "end": 172.404,
      "duration": 29.414,
      "audioDuration": 29.064
    },
    {
      "id": "ep06",
      "sceneIndex": 6,
      "start": 172.404,
      "end": 197.738,
      "duration": 25.334,
      "audioDuration": 24.984
    },
    {
      "id": "ep07",
      "sceneIndex": 7,
      "start": 197.738,
      "end": 223.168,
      "duration": 25.43,
      "audioDuration": 25.08
    },
    {
      "id": "ep08",
      "sceneIndex": 8,
      "start": 223.168,
      "end": 246.294,
      "duration": 23.126,
      "audioDuration": 22.776
    },
    {
      "id": "ep09",
      "sceneIndex": 9,
      "start": 246.294,
      "end": 277.926,
      "duration": 31.632,
      "audioDuration": 31.632
    }
  ],
  "captions": [
    {
      "id": "ep00_0_0",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 2.974,
      "text": "你写了一个 Python 脚本，"
    },
    {
      "id": "ep00_0_1",
      "sceneIndex": 0,
      "start": 2.974,
      "end": 6.63,
      "text": "准备把一批音频文件从上传一路处理到转写。"
    },
    {
      "id": "ep00_1_0",
      "sceneIndex": 0,
      "start": 6.63,
      "end": 8.492,
      "text": "单线程跑得太慢，"
    },
    {
      "id": "ep00_1_1",
      "sceneIndex": 0,
      "start": 8.492,
      "end": 14.076,
      "text": "直接加并发又会撞上磁盘、接口、内存这些资源边界。"
    },
    {
      "id": "ep00_2_0",
      "sceneIndex": 0,
      "start": 14.076,
      "end": 17.223,
      "text": "这条路不能从 API 开始背，"
    },
    {
      "id": "ep00_2_1",
      "sceneIndex": 0,
      "start": 17.223,
      "end": 19.111,
      "text": "要先回到真实任务，"
    },
    {
      "id": "ep00_2_2",
      "sceneIndex": 0,
      "start": 19.111,
      "end": 20.16,
      "text": "判断瓶颈，"
    },
    {
      "id": "ep00_2_3",
      "sceneIndex": 0,
      "start": 20.16,
      "end": 21.418,
      "text": "再选择模型，"
    },
    {
      "id": "ep00_2_4",
      "sceneIndex": 0,
      "start": 21.418,
      "end": 22.887,
      "text": "补上工程控制，"
    },
    {
      "id": "ep00_2_5",
      "sceneIndex": 0,
      "start": 22.887,
      "end": 24.565,
      "text": "最后用结果验证。"
    },
    {
      "id": "ep00_3_0",
      "sceneIndex": 0,
      "start": 24.565,
      "end": 27.225,
      "text": "所以第一步不是开线程，"
    },
    {
      "id": "ep00_3_1",
      "sceneIndex": 0,
      "start": 27.225,
      "end": 29.402,
      "text": "而是进入瓶颈判断。"
    },
    {
      "id": "ep01_0_0",
      "sceneIndex": 1,
      "start": 29.872,
      "end": 31.41,
      "text": "判断瓶颈时，"
    },
    {
      "id": "ep01_0_1",
      "sceneIndex": 1,
      "start": 31.41,
      "end": 33.204,
      "text": "最容易犯的错，"
    },
    {
      "id": "ep01_0_2",
      "sceneIndex": 1,
      "start": 33.204,
      "end": 34.998,
      "text": "是只看总耗时。"
    },
    {
      "id": "ep01_1_0",
      "sceneIndex": 1,
      "start": 34.998,
      "end": 37.326,
      "text": "CPU 只有 20%，"
    },
    {
      "id": "ep01_1_1",
      "sceneIndex": 1,
      "start": 37.326,
      "end": 38.384,
      "text": "磁盘在抖，"
    },
    {
      "id": "ep01_1_2",
      "sceneIndex": 1,
      "start": 38.384,
      "end": 40.288,
      "text": "接口开始 429，"
    },
    {
      "id": "ep01_1_3",
      "sceneIndex": 1,
      "start": 40.288,
      "end": 41.981,
      "text": "内存还在慢慢涨，"
    },
    {
      "id": "ep01_1_4",
      "sceneIndex": 1,
      "start": 41.981,
      "end": 43.251,
      "text": "这些都叫慢，"
    },
    {
      "id": "ep01_1_5",
      "sceneIndex": 1,
      "start": 43.251,
      "end": 44.944,
      "text": "但原因完全不同。"
    },
    {
      "id": "ep01_2_0",
      "sceneIndex": 1,
      "start": 44.944,
      "end": 49.668,
      "text": "网络、磁盘、CPU、API、GPU、内存，"
    },
    {
      "id": "ep01_2_1",
      "sceneIndex": 1,
      "start": 49.668,
      "end": 51.017,
      "text": "谁先到上限，"
    },
    {
      "id": "ep01_2_2",
      "sceneIndex": 1,
      "start": 51.017,
      "end": 53.042,
      "text": "谁就决定选型起点。"
    },
    {
      "id": "ep01_3_0",
      "sceneIndex": 1,
      "start": 53.042,
      "end": 54.705,
      "text": "瓶颈看清以后，"
    },
    {
      "id": "ep01_3_1",
      "sceneIndex": 1,
      "start": 54.705,
      "end": 60.406,
      "text": "下一步要把并发、并行、异步和流水线这几个词拆开。"
    },
    {
      "id": "ep02_0_0",
      "sceneIndex": 2,
      "start": 60.894,
      "end": 62.417,
      "text": "任务同时挂着，"
    },
    {
      "id": "ep02_0_1",
      "sceneIndex": 2,
      "start": 62.417,
      "end": 66.767,
      "text": "不代表它们真的同时占用多个 CPU 核。"
    },
    {
      "id": "ep02_1_0",
      "sceneIndex": 2,
      "start": 66.767,
      "end": 68.933,
      "text": "并发解决任务组织，"
    },
    {
      "id": "ep02_1_1",
      "sceneIndex": 2,
      "start": 68.933,
      "end": 71.099,
      "text": "并行解决同时执行，"
    },
    {
      "id": "ep02_1_2",
      "sceneIndex": 2,
      "start": 71.099,
      "end": 73.747,
      "text": "异步让等待交出控制权，"
    },
    {
      "id": "ep02_1_3",
      "sceneIndex": 2,
      "start": 73.747,
      "end": 76.876,
      "text": "流水线把复杂任务拆成阶段。"
    },
    {
      "id": "ep02_2_0",
      "sceneIndex": 2,
      "start": 76.876,
      "end": 78.704,
      "text": "这四个词混在一起，"
    },
    {
      "id": "ep02_2_1",
      "sceneIndex": 2,
      "start": 78.704,
      "end": 83.578,
      "text": "线程池、asyncio 和进程池就会被当成互相替"
    },
    {
      "id": "ep02_2_2",
      "sceneIndex": 2,
      "start": 83.578,
      "end": 84.594,
      "text": "代的东西。"
    },
    {
      "id": "ep02_3_0",
      "sceneIndex": 2,
      "start": 84.594,
      "end": 85.748,
      "text": "语言先理顺，"
    },
    {
      "id": "ep02_3_1",
      "sceneIndex": 2,
      "start": 85.748,
      "end": 89.593,
      "text": "才能放到 Python 工具地图里判断。"
    },
    {
      "id": "ep03_0_0",
      "sceneIndex": 3,
      "start": 90.068,
      "end": 92.032,
      "text": "Python 给了很多并发入口，"
    },
    {
      "id": "ep03_0_1",
      "sceneIndex": 3,
      "start": 92.032,
      "end": 94.979,
      "text": "threading、asyncio、multip"
    },
    {
      "id": "ep03_0_2",
      "sceneIndex": 3,
      "start": 94.979,
      "end": 96.943,
      "text": "rocessing、Queue，"
    },
    {
      "id": "ep03_0_3",
      "sceneIndex": 3,
      "start": 96.943,
      "end": 97.925,
      "text": "还有外部命令池。"
    },
    {
      "id": "ep03_1_0",
      "sceneIndex": 3,
      "start": 97.925,
      "end": 100.235,
      "text": "它们不是性能排行榜，"
    },
    {
      "id": "ep03_1_1",
      "sceneIndex": 3,
      "start": 100.235,
      "end": 101.621,
      "text": "而是工具箱。"
    },
    {
      "id": "ep03_2_0",
      "sceneIndex": 3,
      "start": 101.621,
      "end": 105.577,
      "text": "线程池、asyncio、进程池和队列，"
    },
    {
      "id": "ep03_2_1",
      "sceneIndex": 3,
      "start": 105.577,
      "end": 109.325,
      "text": "分别对应等待、调度、计算和阶段控制。"
    },
    {
      "id": "ep03_3_0",
      "sceneIndex": 3,
      "start": 109.325,
      "end": 111.771,
      "text": "最常见的工程入口，"
    },
    {
      "id": "ep03_3_1",
      "sceneIndex": 3,
      "start": 111.771,
      "end": 114.216,
      "text": "通常先落到线程池。"
    },
    {
      "id": "ep04_0_0",
      "sceneIndex": 4,
      "start": 114.682,
      "end": 118.006,
      "text": "一百个接口请求顺序等待会很慢，"
    },
    {
      "id": "ep04_0_1",
      "sceneIndex": 4,
      "start": 118.006,
      "end": 121.33,
      "text": "放进十六个线程后可能明显缩短。"
    },
    {
      "id": "ep04_1_0",
      "sceneIndex": 4,
      "start": 121.33,
      "end": 124.448,
      "text": "但同样的办法放到纯计算上，"
    },
    {
      "id": "ep04_1_1",
      "sceneIndex": 4,
      "start": 124.448,
      "end": 126.367,
      "text": "任务列表很热闹，"
    },
    {
      "id": "ep04_1_2",
      "sceneIndex": 4,
      "start": 126.367,
      "end": 128.286,
      "text": "耗时却未必下降。"
    },
    {
      "id": "ep04_2_0",
      "sceneIndex": 4,
      "start": 128.286,
      "end": 130.034,
      "text": "线程池擅长隐藏等待，"
    },
    {
      "id": "ep04_2_1",
      "sceneIndex": 4,
      "start": 130.034,
      "end": 133.006,
      "text": "Future 负责收集结果和异常，"
    },
    {
      "id": "ep04_2_2",
      "sceneIndex": 4,
      "start": 133.006,
      "end": 136.152,
      "text": "max workers 是资源上限，"
    },
    {
      "id": "ep04_2_3",
      "sceneIndex": 4,
      "start": 136.152,
      "end": 137.376,
      "text": "不是加速按钮。"
    },
    {
      "id": "ep04_3_0",
      "sceneIndex": 4,
      "start": 137.376,
      "end": 139.358,
      "text": "线程跑起来以后，"
    },
    {
      "id": "ep04_3_1",
      "sceneIndex": 4,
      "start": 139.358,
      "end": 141.341,
      "text": "新的问题会出现："
    },
    {
      "id": "ep04_3_2",
      "sceneIndex": 4,
      "start": 141.341,
      "end": 142.58,
      "text": "共享状态。"
    },
    {
      "id": "ep05_0_0",
      "sceneIndex": 5,
      "start": 143.04,
      "end": 145.978,
      "text": "有些并发错误不会直接崩溃，"
    },
    {
      "id": "ep05_0_1",
      "sceneIndex": 5,
      "start": 145.978,
      "end": 148.012,
      "text": "而是任务都完成了，"
    },
    {
      "id": "ep05_0_2",
      "sceneIndex": 5,
      "start": 148.012,
      "end": 150.272,
      "text": "结果文件却少了几行。"
    },
    {
      "id": "ep05_1_0",
      "sceneIndex": 5,
      "start": 150.272,
      "end": 153.662,
      "text": "多个 worker 同时碰一个结果，"
    },
    {
      "id": "ep05_1_1",
      "sceneIndex": 5,
      "start": 153.662,
      "end": 155.734,
      "text": "很容易让问题变得随机。"
    },
    {
      "id": "ep05_2_0",
      "sceneIndex": 5,
      "start": 155.734,
      "end": 158.573,
      "text": "更稳的做法是让 worker 只产出结果，"
    },
    {
      "id": "ep05_2_1",
      "sceneIndex": 5,
      "start": 158.573,
      "end": 161.818,
      "text": "通过 Queue 汇聚到 single writ"
    },
    {
      "id": "ep05_2_2",
      "sceneIndex": 5,
      "start": 161.818,
      "end": 162.223,
      "text": "er，"
    },
    {
      "id": "ep05_2_3",
      "sceneIndex": 5,
      "start": 162.223,
      "end": 163.981,
      "text": "再写成最终 result。"
    },
    {
      "id": "ep05_3_0",
      "sceneIndex": 5,
      "start": 163.981,
      "end": 166.478,
      "text": "共享状态处理清楚后，"
    },
    {
      "id": "ep05_3_1",
      "sceneIndex": 5,
      "start": 166.478,
      "end": 170.722,
      "text": "再看另一种组织大量等待任务的方式："
    },
    {
      "id": "ep05_3_2",
      "sceneIndex": 5,
      "start": 170.722,
      "end": 171.97,
      "text": "事件循环。"
    },
    {
      "id": "ep06_0_0",
      "sceneIndex": 6,
      "start": 172.454,
      "end": 174.439,
      "text": "协程等待网络时，"
    },
    {
      "id": "ep06_0_1",
      "sceneIndex": 6,
      "start": 174.439,
      "end": 177.417,
      "text": "不应该占着执行位置干等。"
    },
    {
      "id": "ep06_1_0",
      "sceneIndex": 6,
      "start": 177.417,
      "end": 179.706,
      "text": "它在 await 处交出控制权，"
    },
    {
      "id": "ep06_1_1",
      "sceneIndex": 6,
      "start": 179.706,
      "end": 182.996,
      "text": "event loop 继续推进其它 Task，"
    },
    {
      "id": "ep06_1_2",
      "sceneIndex": 6,
      "start": 182.996,
      "end": 184.999,
      "text": "等条件满足再 resume。"
    },
    {
      "id": "ep06_2_0",
      "sceneIndex": 6,
      "start": 184.999,
      "end": 188.717,
      "text": "asyncio 的速度来自这种让出和恢复，"
    },
    {
      "id": "ep06_2_1",
      "sceneIndex": 6,
      "start": 188.717,
      "end": 190.664,
      "text": "不是凭空多出 CPU。"
    },
    {
      "id": "ep06_3_0",
      "sceneIndex": 6,
      "start": 190.664,
      "end": 192.476,
      "text": "理解这个模型以后，"
    },
    {
      "id": "ep06_3_1",
      "sceneIndex": 6,
      "start": 192.476,
      "end": 193.684,
      "text": "问题就变成："
    },
    {
      "id": "ep06_3_2",
      "sceneIndex": 6,
      "start": 193.684,
      "end": 197.308,
      "text": "这些 Task 的生命周期怎么管理。"
    },
    {
      "id": "ep07_0_0",
      "sceneIndex": 7,
      "start": 197.788,
      "end": 200.156,
      "text": "十个异步请求一起发出，"
    },
    {
      "id": "ep07_0_1",
      "sceneIndex": 7,
      "start": 200.156,
      "end": 201.663,
      "text": "其中一个超时，"
    },
    {
      "id": "ep07_0_2",
      "sceneIndex": 7,
      "start": 201.663,
      "end": 204.246,
      "text": "其它任务该继续还是取消？"
    },
    {
      "id": "ep07_1_0",
      "sceneIndex": 7,
      "start": 204.246,
      "end": 205.144,
      "text": "真实批处理里，"
    },
    {
      "id": "ep07_1_1",
      "sceneIndex": 7,
      "start": 205.144,
      "end": 208.224,
      "text": "pending、success、failed、t"
    },
    {
      "id": "ep07_1_2",
      "sceneIndex": 7,
      "start": 208.224,
      "end": 211.175,
      "text": "imeout、cancelled 会同时存在。"
    },
    {
      "id": "ep07_2_0",
      "sceneIndex": 7,
      "start": 211.175,
      "end": 213.854,
      "text": "启动任务不等于管理任务，"
    },
    {
      "id": "ep07_2_1",
      "sceneIndex": 7,
      "start": 213.854,
      "end": 215.863,
      "text": "部分成功才是常态。"
    },
    {
      "id": "ep07_3_0",
      "sceneIndex": 7,
      "start": 215.863,
      "end": 218.159,
      "text": "任务状态能收敛以后，"
    },
    {
      "id": "ep07_3_1",
      "sceneIndex": 7,
      "start": 218.159,
      "end": 221.144,
      "text": "还要识别一个更隐蔽的问题："
    },
    {
      "id": "ep07_3_2",
      "sceneIndex": 7,
      "start": 221.144,
      "end": 222.751,
      "text": "同步阻塞边界。"
    },
    {
      "id": "ep08_0_0",
      "sceneIndex": 8,
      "start": 223.218,
      "end": 226.481,
      "text": "代码里全是 async 和 await，"
    },
    {
      "id": "ep08_0_1",
      "sceneIndex": 8,
      "start": 226.481,
      "end": 228.276,
      "text": "接口还是一批一批卡住。"
    },
    {
      "id": "ep08_1_0",
      "sceneIndex": 8,
      "start": 228.276,
      "end": 230.538,
      "text": "问题常常藏在 blocking call 里，"
    },
    {
      "id": "ep08_1_1",
      "sceneIndex": 8,
      "start": 230.538,
      "end": 232.898,
      "text": "它会让 async task 把 event l"
    },
    {
      "id": "ep08_1_2",
      "sceneIndex": 8,
      "start": 232.898,
      "end": 234.078,
      "text": "oop stalled。"
    },
    {
      "id": "ep08_2_0",
      "sceneIndex": 8,
      "start": 234.078,
      "end": 238.643,
      "text": "等待型阻塞可以用 to_thread 隔离出去，"
    },
    {
      "id": "ep08_2_1",
      "sceneIndex": 8,
      "start": 238.643,
      "end": 240.355,
      "text": "但这只是边界处理。"
    },
    {
      "id": "ep08_3_0",
      "sceneIndex": 8,
      "start": 240.355,
      "end": 242.901,
      "text": "如果真正的瓶颈变成计算，"
    },
    {
      "id": "ep08_3_1",
      "sceneIndex": 8,
      "start": 242.901,
      "end": 245.871,
      "text": "就要转向 CPU 密集任务。"
    },
    {
      "id": "ep09_0_0",
      "sceneIndex": 9,
      "start": 246.344,
      "end": 249.817,
      "text": "音频特征提取打满一个 CPU 核，"
    },
    {
      "id": "ep09_0_1",
      "sceneIndex": 9,
      "start": 249.817,
      "end": 251.452,
      "text": "线程池任务很多，"
    },
    {
      "id": "ep09_0_2",
      "sceneIndex": 9,
      "start": 251.452,
      "end": 253.495,
      "text": "耗时却没有明显下降。"
    },
    {
      "id": "ep09_1_0",
      "sceneIndex": 9,
      "start": 253.495,
      "end": 255.805,
      "text": "这时要重新看 GIL 边界，"
    },
    {
      "id": "ep09_1_1",
      "sceneIndex": 9,
      "start": 255.805,
      "end": 258.279,
      "text": "考虑 ProcessPool，"
    },
    {
      "id": "ep09_1_2",
      "sceneIndex": 9,
      "start": 258.279,
      "end": 261.579,
      "text": "同时把序列化、任务粒度和内存成本算进去。"
    },
    {
      "id": "ep09_2_0",
      "sceneIndex": 9,
      "start": 261.579,
      "end": 264.044,
      "text": "进程池不是线程池加强版，"
    },
    {
      "id": "ep09_2_1",
      "sceneIndex": 9,
      "start": 264.044,
      "end": 268.563,
      "text": "它只是用另一组代价换取 CPU 并行的可能。"
    },
    {
      "id": "ep09_3_0",
      "sceneIndex": 9,
      "start": 268.563,
      "end": 269.516,
      "text": "到这里，"
    },
    {
      "id": "ep09_3_1",
      "sceneIndex": 9,
      "start": 269.516,
      "end": 271.661,
      "text": "主要模型已经铺开；"
    },
    {
      "id": "ep09_3_2",
      "sceneIndex": 9,
      "start": 271.661,
      "end": 274.758,
      "text": "后半段会进入队列与流水线，"
    },
    {
      "id": "ep09_3_3",
      "sceneIndex": 9,
      "start": 274.758,
      "end": 277.856,
      "text": "把这些模型组装成工程系统。"
    }
  ]
};

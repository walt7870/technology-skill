export default [
  {
    id: "ep00",
    no: "EP00",
    title: "Python 并发工程全景图",
    chapter: "总览",
    evidence: "一批音频文件从上传到转写，单线程太慢，盲目加并发又会撞上资源边界。",
    visual: "map",
    nodes: ["真实任务", "瓶颈判断", "模型选择", "工程控制", "结果验证"],
    points: ["并发不是启动更多任务", "先判断瓶颈，再选择模型"],
    next: "进入瓶颈判断",
    narration: [
      "你写了一个 Python 脚本，准备把一批音频文件从上传一路处理到转写。",
      "单线程跑得太慢，直接加并发又会撞上磁盘、接口、内存这些资源边界。",
      "这条路不能从 API 开始背，要先回到真实任务，判断瓶颈，再选择模型，补上工程控制，最后用结果验证。",
      "所以第一步不是开线程，而是进入瓶颈判断。"
    ]
  },
  {
    id: "ep01",
    no: "EP01",
    title: "先判断瓶颈",
    chapter: "诊断",
    evidence: "CPU 只有 20%，磁盘在抖，接口开始 429，内存还在慢慢涨。",
    visual: "dashboard",
    nodes: ["网络", "磁盘", "CPU", "API", "GPU", "内存"],
    points: ["慢不是一种原因", "资源账本决定选型起点"],
    next: "拆开并发语言",
    narration: [
      "判断瓶颈时，最容易犯的错，是只看总耗时。",
      "CPU 只有 20%，磁盘在抖，接口开始 429，内存还在慢慢涨，这些都叫慢，但原因完全不同。",
      "网络、磁盘、CPU、API、GPU、内存，谁先到上限，谁就决定选型起点。",
      "瓶颈看清以后，下一步要把并发、并行、异步和流水线这几个词拆开。"
    ]
  },
  {
    id: "ep02",
    no: "EP02",
    title: "并发、并行、异步、流水线",
    chapter: "概念",
    evidence: "任务同时挂着，不代表它们真的同时占用多个 CPU 核。",
    visual: "lanes",
    nodes: ["并发", "并行", "异步", "流水线"],
    points: ["并发是组织，并行是执行", "异步让出等待，流水线拆分阶段"],
    next: "放到 Python 工具地图",
    narration: [
      "任务同时挂着，不代表它们真的同时占用多个 CPU 核。",
      "并发解决任务组织，并行解决同时执行，异步让等待交出控制权，流水线把复杂任务拆成阶段。",
      "这四个词混在一起，线程池、asyncio 和进程池就会被当成互相替代的东西。",
      "语言先理顺，才能放到 Python 工具地图里判断。"
    ]
  },
  {
    id: "ep03",
    no: "EP03",
    title: "Python 并发工具地图",
    chapter: "选型",
    evidence: "threading、asyncio、multiprocessing 不是性能排行榜，而是工具箱。",
    visual: "matrix",
    nodes: ["线程池", "asyncio", "进程池", "Queue", "外部命令池"],
    points: ["按瓶颈选模型", "按失败方式加控制"],
    next: "先落到线程池",
    narration: [
      "Python 给了很多并发入口，threading、asyncio、multiprocessing、Queue，还有外部命令池。",
      "它们不是性能排行榜，而是工具箱。",
      "线程池、asyncio、进程池和队列，分别对应等待、调度、计算和阶段控制。",
      "最常见的工程入口，通常先落到线程池。"
    ]
  },
  {
    id: "ep04",
    no: "EP04",
    title: "线程与线程池实战",
    chapter: "线程",
    evidence: "100 个接口请求放进 16 个线程后明显缩短，纯计算却几乎不动。",
    visual: "compare",
    nodes: ["顺序等待", "线程池", "Future", "异常收集"],
    points: ["线程池擅长隐藏等待", "max_workers 是资源上限"],
    next: "共享状态会带来新问题",
    narration: [
      "一百个接口请求顺序等待会很慢，放进十六个线程后可能明显缩短。",
      "但同样的办法放到纯计算上，任务列表很热闹，耗时却未必下降。",
      "线程池擅长隐藏等待，Future 负责收集结果和异常，max workers 是资源上限，不是加速按钮。",
      "线程跑起来以后，新的问题会出现：共享状态。"
    ]
  },
  {
    id: "ep05",
    no: "EP05",
    title: "线程安全与共享状态",
    chapter: "线程",
    evidence: "任务都显示完成，结果文件却少了几行；重跑一次，少的又不是同几行。",
    visual: "queue",
    nodes: ["worker", "worker", "Queue", "single writer", "result"],
    points: ["优先减少共享", "队列汇聚比到处加锁更清楚"],
    next: "进入事件循环",
    narration: [
      "有些并发错误不会直接崩溃，而是任务都完成了，结果文件却少了几行。",
      "多个 worker 同时碰一个结果，很容易让问题变得随机。",
      "更稳的做法是让 worker 只产出结果，通过 Queue 汇聚到 single writer，再写成最终 result。",
      "共享状态处理清楚后，再看另一种组织大量等待任务的方式：事件循环。"
    ]
  },
  {
    id: "ep06",
    no: "EP06",
    title: "asyncio 的事件循环模型",
    chapter: "协程",
    evidence: "协程等待网络时交出控制权，事件循环继续推进其它任务。",
    visual: "loop",
    nodes: ["coroutine", "await", "event loop", "Task", "resume"],
    points: ["速度来自让出控制权", "async def 不等于自动非阻塞"],
    next: "管理任务生命周期",
    narration: [
      "协程等待网络时，不应该占着执行位置干等。",
      "它在 await 处交出控制权，event loop 继续推进其它 Task，等条件满足再 resume。",
      "asyncio 的速度来自这种让出和恢复，不是凭空多出 CPU。",
      "理解这个模型以后，问题就变成：这些 Task 的生命周期怎么管理。"
    ]
  },
  {
    id: "ep07",
    no: "EP07",
    title: "异步任务编排",
    chapter: "协程",
    evidence: "十个异步请求一起发出，其中一个超时，其它任务该继续还是取消？",
    visual: "states",
    nodes: ["pending", "success", "failed", "timeout", "cancelled"],
    points: ["启动任务不等于管理任务", "部分成功是批处理常态"],
    next: "识别同步阻塞边界",
    narration: [
      "十个异步请求一起发出，其中一个超时，其它任务该继续还是取消？",
      "真实批处理里，pending、success、failed、timeout、cancelled 会同时存在。",
      "启动任务不等于管理任务，部分成功才是常态。",
      "任务状态能收敛以后，还要识别一个更隐蔽的问题：同步阻塞边界。"
    ]
  },
  {
    id: "ep08",
    no: "EP08",
    title: "同步库与异步系统的边界",
    chapter: "协程",
    evidence: "代码里全是 async 和 await，接口还是一批一批卡住。",
    visual: "block",
    nodes: ["async task", "blocking call", "event loop stalled", "to_thread", "isolated"],
    points: ["伪异步会堵住事件循环", "阻塞边界要隔离"],
    next: "转向 CPU 密集任务",
    narration: [
      "代码里全是 async 和 await，接口还是一批一批卡住。",
      "问题常常藏在 blocking call 里，它会让 async task 把 event loop stalled。",
      "等待型阻塞可以用 to_thread 隔离出去，但这只是边界处理。",
      "如果真正的瓶颈变成计算，就要转向 CPU 密集任务。"
    ]
  },
  {
    id: "ep09",
    no: "EP09",
    title: "进程池与 CPU 密集任务",
    chapter: "进程",
    evidence: "音频特征提取打满一个 CPU 核，线程池任务很多，耗时却没有明显下降。",
    visual: "processes",
    nodes: ["GIL 边界", "ProcessPool", "序列化", "任务粒度", "内存成本"],
    points: ["进程池不是线程池加强版", "CPU 并行要计算启动和传输成本"],
    next: "后半段进入队列与流水线",
    narration: [
      "音频特征提取打满一个 CPU 核，线程池任务很多，耗时却没有明显下降。",
      "这时要重新看 GIL 边界，考虑 ProcessPool，同时把序列化、任务粒度和内存成本算进去。",
      "进程池不是线程池加强版，它只是用另一组代价换取 CPU 并行的可能。",
      "到这里，主要模型已经铺开；后半段会进入队列与流水线，把这些模型组装成工程系统。"
    ]
  }
];

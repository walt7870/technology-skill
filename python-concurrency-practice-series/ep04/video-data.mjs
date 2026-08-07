export default {
  id: "ep04",
  no: "EP04",
  title: "线程与线程池实战",
  subtitle: "线程池能叠等待，不能制造算力",
  scenes: [
    {
      id: "intro",
      chapter: "整体定位",
      title: "线程池为什么常是 Python 并发第一站",
      visual: "close",
      nodes: ["等待网络", "等待磁盘", "等待外部命令", "收集结果"],
      evidence: "这一集讲线程池：它解决的不是所有慢，而是大量任务在等待时怎样一起推进。",
      detail: ["讲什么：ThreadPoolExecutor", "为什么需要：先处理最常见等待瓶颈", "从批量接口请求进入"],
      supports: [
        { title: "适合", body: "同步阻塞库仍要使用，且任务大部分时间在等", keywords: ["同步", "等待"] },
        { title: "核心 API", body: "submit、Future、as_completed、map", keywords: ["submit", "Future", "as_completed"] },
        { title: "核心参数", body: "max_workers 是资源上限，不是越大越好", keywords: ["max_workers", "worker"] },
        { title: "诊断重点", body: "耗时、错误率、CPU、连接数、队列堆积一起看", keywords: ["耗时", "CPU", "错误率"] }
      ],
      narration: [
        "这一期进入线程和线程池实战。",
        "线程池之所以常是 Python 并发的第一站，不是因为它最高级，而是因为很多工程脚本慢在等待。",
        "批量请求接口、读取小文件、等待外部命令返回，这些任务在等待时，线程池可以让别的任务继续推进。",
        "但这集也会反复强调：线程池能叠等待，不能凭空制造计算能力。"
      ]
    },
    {
      id: "wait-model",
      chapter: "有效场景",
      title: "线程池有效时，CPU 通常不是主角",
      visual: "metrics",
      nodes: ["CPU 低", "wall time 高", "I/O 等待", "外部响应慢"],
      evidence: "如果单任务大部分时间在等，线程池才有机会把总耗时压下来。",
      detail: ["先跑顺序 baseline", "perf_counter 记录每阶段耗时", "看 CPU 是否长期很低"],
      supports: [
        { title: "网络", body: "requests 请求外部 API，大量时间在等响应", keywords: ["requests", "API"] },
        { title: "磁盘", body: "读取很多小文件，系统调用和磁盘等待明显", keywords: ["文件", "磁盘"] },
        { title: "外部命令", body: "等待 ffmpeg、压缩工具或系统命令结束", keywords: ["ffmpeg", "命令"] },
        { title: "证据", body: "CPU 不满，wall time 主要花在等待", keywords: ["CPU", "wall time"] }
      ],
      narration: [
        "线程池有效时，CPU 通常不是主角。",
        "你先跑一个顺序 baseline，用 perf_counter 记录每个阶段耗时，再看 CPU 是否长期很低。",
        "如果单个任务大部分时间在等网络、等磁盘、等外部命令返回，线程池就有机会把这些等待重叠起来。",
        "反过来，如果 CPU 已经打满，线程池通常不是第一选择。"
      ]
    },
    {
      id: "basic-code",
      chapter: "基本写法",
      title: "实战里优先用 ThreadPoolExecutor",
      visual: "code",
      code: [
        "from concurrent.futures import ThreadPoolExecutor, as_completed",
        "",
        "with ThreadPoolExecutor(max_workers=16) as pool:",
        "    futures = [pool.submit(fetch_one, item) for item in items]",
        "    for future in as_completed(futures):",
        "        result = future.result()",
        "        save(result)"
      ],
      evidence: "线程池帮你控制线程数量、提交任务、返回 Future，并在上下文退出时关闭资源。",
      detail: ["submit 提交任务", "as_completed 谁先好先处理", "future.result 读取结果和异常"],
      supports: [
        { title: "with", body: "上下文结束时关闭线程池，避免线程泄漏", keywords: ["with", "关闭"] },
        { title: "submit", body: "逐个提交任务，返回 Future 对象", keywords: ["submit", "Future"] },
        { title: "as_completed", body: "谁先完成就先处理谁，适合流式收集结果", keywords: ["as_completed"] },
        { title: "result", body: "future.result 会重新抛出 worker 里的异常", keywords: ["result", "异常"] }
      ],
      narration: [
        "实战里，优先用 ThreadPoolExecutor，而不是手动创建一堆 Thread。",
        "线程池帮你控制线程数量，submit 负责提交任务，返回的 Future 代表任务的结果。",
        "as_completed 适合谁先完成就先处理谁，特别适合批量接口请求和批量文件处理。",
        "最关键的一点是：future.result 必须被读取，因为 worker 里的异常会在这里重新抛出来。"
      ]
    },
    {
      id: "exception",
      chapter: "异常收集",
      title: "Future 不取结果，异常就可能被你错过",
      visual: "table",
      headers: ["写法", "表面现象", "真实风险"],
      rows: [
        ["只 submit 不 result", "程序跑完", "失败任务无人发现"],
        ["map 不处理异常", "中途停止", "定位不到是哪条输入"],
        ["as_completed + result", "逐个收集", "异常能绑定到任务"],
        ["记录 item_id", "日志可追踪", "失败可重试"]
      ],
      evidence: "线程池不是只看完成数量，结果和异常都要进入收集链路。",
      detail: ["给 Future 绑定输入", "异常写日志", "失败任务进入重试表"],
      supports: [
        { title: "绑定输入", body: "用 future_to_item 保存 Future 和原始任务的关系", keywords: ["Future", "item"] },
        { title: "读异常", body: "future.result 抛出的异常要记录到日志", keywords: ["result", "异常"] },
        { title: "可重试", body: "失败任务写入状态表，不要只打印一行", keywords: ["重试", "状态表"] },
        { title: "可核对", body: "成功数、失败数、跳过数要能对上总输入", keywords: ["成功", "失败"] }
      ],
      narration: [
        "线程池最容易被低估的问题，是异常收集。",
        "如果只 submit 任务，却从不读取 Future 的结果，程序可能表面跑完，但失败任务已经被你错过了。",
        "更稳的写法是保存 future_to_item，future 完成后读取 result，异常发生时能知道是哪条输入失败。",
        "工程里还要把失败任务写入日志或状态表，后面才有重试和恢复的基础。"
      ]
    },
    {
      id: "max-workers",
      chapter: "并发上限",
      title: "max_workers 是资源上限，不是加速按钮",
      visual: "table",
      headers: ["资源", "并发过高的信号", "调参方向"],
      rows: [
        ["外部 API", "429、timeout、重试增加", "限流和退避"],
        ["磁盘", "吞吐抖动、等待升高", "降低 worker 或分批"],
        ["外部命令", "CPU、临时文件、进程数打满", "按核心数限速"],
        ["本机内存", "RSS 持续上涨", "缩小队列和批量"]
      ],
      evidence: "并发数应该和资源瓶颈匹配，盲目加 worker 会把等待变成失败。",
      detail: ["观察吞吐曲线", "错误率一起看", "找到收益拐点"],
      supports: [
        { title: "吞吐", body: "worker 增加后，吞吐不再提升就是拐点", keywords: ["worker", "吞吐"] },
        { title: "错误率", body: "429 和 timeout 上升，说明外部服务已到边界", keywords: ["429", "timeout"] },
        { title: "内存", body: "RSS 上涨说明排队或结果堆积", keywords: ["RSS", "排队"] },
        { title: "退避", body: "对外部 API 要做限流、超时和指数退避", keywords: ["限流", "退避"] }
      ],
      narration: [
        "max_workers 是资源上限，不是加速按钮。",
        "网络请求可以把并发调高一些，但要看 429、timeout 和重试次数有没有一起上升。",
        "磁盘任务、外部命令和本机内存都有自己的边界，worker 太多会让系统抖动，甚至让失败率上升。",
        "实战调参应该画一条吞吐曲线：并发增加、吞吐提升、错误率可控，直到收益开始变平。"
      ]
    },
    {
      id: "bounded-submit",
      chapter: "任务提交",
      title: "不要一次性把所有任务都塞进线程池",
      visual: "queues",
      nodes: ["输入流", "有界提交", "ThreadPool", "结果落盘"],
      evidence: "任务很多时，一次性创建全部 Future 会放大内存和失败恢复成本。",
      detail: ["控制 pending 数", "边完成边 submit", "结果及时落盘"],
      supports: [
        { title: "pending", body: "限制未完成 Future 数量，避免内存堆积", keywords: ["pending", "Future"] },
        { title: "流式", body: "完成一批、提交一批，适合大文件列表", keywords: ["提交", "文件"] },
        { title: "落盘", body: "结果不要全部攒在内存里，尽早写入", keywords: ["落盘", "内存"] },
        { title: "恢复", body: "任务状态表能记录 done、failed、skipped", keywords: ["状态表", "failed"] }
      ],
      narration: [
        "任务很多时，不要一次性把所有任务都 submit 进线程池。",
        "十万条输入会变成十万个 Future，内存会涨，失败恢复也会变复杂。",
        "更稳的做法是控制 pending 数量，边完成边补充，结果尽早落盘。",
        "这其实已经接近生产者消费者模型：线程池负责执行，有界提交负责压力边界。"
      ]
    },
    {
      id: "shared-state",
      chapter: "共享状态",
      title: "线程池里，完成不等于结果一定正确",
      visual: "table",
      headers: ["共享对象", "常见问题", "更稳做法"],
      rows: [
        ["list/dict", "并发写入顺序混乱", "单线程汇总结果"],
        ["计数器", "读改写竞争", "Lock 或队列汇总"],
        ["文件句柄", "交错写入", "每任务独立文件或集中写"],
        ["数据库连接", "连接复用混乱", "连接池或线程内创建"]
      ],
      evidence: "线程池能让任务完成，但共享状态会决定结果是否可信。",
      detail: ["减少共享写", "主线程收集", "必要时加 Lock"],
      supports: [
        { title: "结果列表", body: "优先让 worker 返回结果，由主线程汇总", keywords: ["返回结果", "主线程"] },
        { title: "计数器", body: "读改写不是一个原子动作，需要保护", keywords: ["计数器", "Lock"] },
        { title: "文件", body: "多个线程写同一文件要集中写或加锁", keywords: ["文件", "加锁"] },
        { title: "下集承接", body: "线程安全会单独展开，不在本集硬塞完", keywords: ["线程安全", "下集"] }
      ],
      narration: [
        "线程池里还有一个隐藏问题：任务都完成了，结果不一定正确。",
        "多个线程同时写 list、dict、计数器、文件句柄或数据库连接，可能出现顺序混乱、覆盖写入或连接复用错误。",
        "一个实用原则是：worker 尽量返回结果，主线程集中汇总；必须共享写入时，再考虑 Lock 或线程安全的数据结构。",
        "线程安全会在下一集单独展开，这里先把风险标出来。"
      ]
    },
    {
      id: "cpu-boundary",
      chapter: "边界",
      title: "CPU 密集任务，不要期待线程池自动多核",
      visual: "pool",
      nodes: ["纯 Python 循环", "GIL", "单核忙", "进程池候选"],
      evidence: "默认 CPython 下，线程池不适合把纯 Python CPU 密集代码变成多核并行。",
      detail: ["先用 py-spy 确认", "看 CPU 核心利用", "考虑进程池或原生库"],
      supports: [
        { title: "CPU 证据", body: "py-spy、top、Activity Monitor 先确认线程在忙算", keywords: ["py-spy", "CPU"] },
        { title: "GIL", body: "纯 Python 字节码受默认 CPython GIL 影响", keywords: ["GIL", "CPython"] },
        { title: "例外", body: "部分 C 扩展、I/O 或外部命令可能释放等待", keywords: ["C 扩展", "I/O"] },
        { title: "工具方向", body: "CPU 密集更常看进程池、原生库或外部命令", keywords: ["进程池", "原生库"] }
      ],
      narration: [
        "线程池的边界，最典型就是 CPU 密集任务。",
        "默认 CPython 下，多个线程通常不能让纯 Python 字节码同时跑满多个 CPU 核。",
        "所以不要看到任务慢就先加线程，先用 py-spy 或系统监控确认它是不是在忙算。",
        "如果证据指向 CPU 密集，再考虑进程池、会释放 GIL 的原生库，或者外部命令。"
      ]
    },
    {
      id: "diagnostic-loop",
      chapter: "排查链路",
      title: "线程池优化要一边调参，一边留证据",
      visual: "pipeline",
      nodes: ["baseline", "低并发", "观察指标", "调整 worker", "复测"],
      evidence: "线程池不是一次调到位；每次只改一个变量，观察吞吐、延迟、错误率和资源占用。",
      detail: ["固定输入", "只改一个参数", "保留对比结果"],
      supports: [
        { title: "baseline", body: "先记录顺序版本耗时和阶段分布", keywords: ["baseline", "耗时"] },
        { title: "低并发", body: "从小 worker 开始，确认收益方向", keywords: ["worker", "收益"] },
        { title: "指标", body: "吞吐、P95、错误率、CPU、RSS 一起看", keywords: ["P95", "RSS"] },
        { title: "收敛", body: "收益变平或错误升高时停止加并发", keywords: ["错误", "并发"] }
      ],
      narration: [
        "线程池优化要一边调参，一边留证据。",
        "固定同一批输入，先跑顺序版本，再从低并发开始，每次只改一个参数。",
        "你要同时记录吞吐、P95 延迟、错误率、CPU、RSS 和外部服务状态。",
        "当吞吐不再提升，或者错误率和资源占用开始明显上升，就不要继续加 worker。"
      ]
    },
    {
      id: "close",
      chapter: "总结",
      title: "线程池的正确姿势：叠等待，控上限，收异常",
      visual: "close",
      nodes: ["叠等待", "控 worker", "收 Future", "少共享"],
      evidence: "本集总结：线程池适合等待型阻塞任务，但必须处理异常、并发上限、任务堆积和共享状态。",
      detail: ["能加速：等待型 I/O", "易失效：CPU 密集", "易出错：异常和共享状态"],
      supports: [
        { title: "叠等待", body: "网络、磁盘、外部命令等待可以重叠", keywords: ["等待", "网络"] },
        { title: "控上限", body: "max_workers 要服从 API、磁盘、CPU 和内存边界", keywords: ["max_workers", "CPU"] },
        { title: "收异常", body: "Future result 必须读取，失败任务要能追踪", keywords: ["Future", "失败"] },
        { title: "下集承接", body: "下一集深入线程安全和共享状态", keywords: ["线程安全", "共享状态"] }
      ],
      narration: [
        "这一集我们把线程池从 API 名字拉回到工程用法。",
        "它擅长叠等待：网络、磁盘和外部命令都可能受益；它不擅长制造算力，CPU 密集任务要谨慎。",
        "实战里要控制 max_workers，读取 Future 里的结果和异常，避免一次性提交过多任务，并减少共享状态。",
        "下一集继续往下走，专门处理线程池里最容易被低估的问题：线程安全和共享状态。"
      ]
    }
  ]
};

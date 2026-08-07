export default {
  id: "ep09",
  no: "EP09",
  title: "进程池与 CPU 密集任务",
  subtitle: "多核机会，也有工程成本",
  scenes: [
    {
      id: "intro",
      chapter: "整体定位",
      title: "CPU 密集任务，问题不在任务数量，而在执行模型",
      visual: "close",
      nodes: ["CPU 打满", "线程池不动", "多核空闲", "进程池候选"],
      evidence: "当任务主要在计算，线程池不一定提速；要重新看进程池、原生库和外部工具。",
      detail: ["讲什么：ProcessPoolExecutor", "为什么需要：利用多核", "从音频特征提取进入"],
      supports: [
        { title: "问题", body: "任务很多，线程很多，但纯 Python 计算没有明显变快", keywords: ["线程", "Python"] },
        { title: "信号", body: "一个核心很忙，其它核心空闲，wall time 不下降", keywords: ["核心", "wall time"] },
        { title: "工具", body: "ProcessPoolExecutor、原生库、外部命令", keywords: ["ProcessPoolExecutor", "原生库"] },
        { title: "成本", body: "序列化、启动、通信和内存都要算账", keywords: ["序列化", "内存"] }
      ],
      narration: [
        "音频特征提取把一个 CPU 核打满，其它核心却很空。",
        "把它放进线程池，任务列表很热闹，耗时却没有明显下降。",
        "这时问题不在任务数量，而在执行模型。",
        "CPU 密集任务要重新看进程池、原生库和外部命令，也要把它们的工程成本算进去。"
      ]
    },
    {
      id: "thread-boundary",
      chapter: "线程边界",
      title: "默认 CPython 下，线程不一定带来 CPU 多核并行",
      visual: "table",
      headers: ["任务类型", "线程池表现", "更合适方向"],
      rows: [
        ["等待网络", "等待可重叠", "ThreadPool 或 asyncio"],
        ["等待磁盘", "小文件可能受益", "有界线程池"],
        ["纯 Python 计算", "多线程不一定多核", "ProcessPoolExecutor"],
        ["原生库计算", "要看是否释放 GIL", "测量后决定"]
      ],
      evidence: "同样是批量任务，等待型和计算型的工具方向完全不同。",
      detail: ["先确认 CPU 瓶颈", "再看 GIL 和库实现", "不要盲目加线程"],
      supports: [
        { title: "GIL", body: "默认 CPython 下，纯 Python 字节码受 GIL 影响", keywords: ["GIL", "CPython"] },
        { title: "线程池", body: "仍适合等待型 I/O，不适合期待纯计算多核", keywords: ["线程池", "I/O"] },
        { title: "进程池", body: "独立进程给 CPU 密集任务多核机会", keywords: ["进程池", "CPU"] },
        { title: "测量", body: "先用 top、py-spy 看是不是在忙算", keywords: ["top", "py-spy"] }
      ],
      narration: [
        "默认 CPython 下，线程不一定带来 CPU 多核并行。",
        "线程池仍然适合等待型 I/O，但如果任务主要在执行纯 Python 字节码计算，多个线程不一定同时利用多个 CPU 核。",
        "所以同样是批量任务，网络请求适合线程池，纯计算任务却常常要看进程池。",
        "判断之前，先用 top 或 py-spy 确认它是不是真的在忙算。"
      ]
    },
    {
      id: "process-code",
      chapter: "基本写法",
      title: "ProcessPoolExecutor 把任务交给多个进程",
      visual: "code",
      code: [
        "from concurrent.futures import ProcessPoolExecutor",
        "",
        "def extract_feature(path):",
        "    return heavy_python_work(path)",
        "",
        "with ProcessPoolExecutor(max_workers=4) as pool:",
        "    for item_id, feature in pool.map(extract_feature, paths, chunksize=8):",
        "        save_feature(item_id, feature)"
      ],
      evidence: "进程池用多个独立进程执行任务，有机会利用多个 CPU 核。",
      detail: ["max_workers 对齐核心数", "chunksize 降低调度成本", "结果及时落盘"],
      supports: [
        { title: "进程", body: "每个 worker 是独立 Python 进程", keywords: ["worker", "进程"] },
        { title: "max_workers", body: "通常从 CPU 核心数附近开始测试", keywords: ["max_workers", "CPU"] },
        { title: "chunksize", body: "任务很多且单个较小时，批量分发可减少开销", keywords: ["chunksize"] },
        { title: "落盘", body: "结果及时保存，避免父进程内存堆积", keywords: ["落盘", "内存"] }
      ],
      narration: [
        "Python 里常用 ProcessPoolExecutor 表达进程池。",
        "它把任务交给多个独立进程执行，每个进程有自己的解释器和内存空间。",
        "max_workers 通常从 CPU 核心数附近开始测试；任务很多且单个较小时，可以用 chunksize 降低调度成本。",
        "结果不要一直攒在父进程内存里，能落盘就及时落盘。"
      ]
    },
    {
      id: "costs",
      chapter: "工程成本",
      title: "进程池不是线程池加强版，它要为隔离付费",
      visual: "table",
      headers: ["成本", "表现", "解决方式"],
      rows: [
        ["启动进程", "启动慢，冷启动明显", "复用池，避免频繁创建"],
        ["序列化", "参数和结果传输变慢", "传路径和小对象"],
        ["内存放大", "每个进程加载一份对象", "控制 worker 和模型加载"],
        ["任务太小", "调度成本抵消收益", "增大粒度或 chunksize"]
      ],
      evidence: "进程池能换来多核机会，但启动、pickle、通信和 RSS 都要进入工程账本。",
      detail: ["pickle 成本", "RSS 水位", "任务粒度"],
      supports: [
        { title: "pickle", body: "复杂对象跨进程要序列化，可能很慢", keywords: ["pickle", "序列化"] },
        { title: "RSS", body: "每个进程独立内存，模型和缓存会放大 RSS", keywords: ["RSS", "内存"] },
        { title: "粒度", body: "小任务要合批，否则调度成本过高", keywords: ["粒度", "chunksize"] },
        { title: "复用", body: "进程池要复用，避免每批任务反复启动", keywords: ["复用", "启动"] }
      ],
      narration: [
        "进程池不是线程池加强版，它要为隔离付费。",
        "进程启动比线程重，参数和结果要跨进程传输，通常涉及 pickle 序列化。",
        "每个进程还有独立内存空间，模型、缓存、大对象如果重复加载，会放大 RSS。",
        "任务太小时，调度和序列化成本可能直接抵消并行收益。"
      ]
    },
    {
      id: "granularity",
      chapter: "任务粒度",
      title: "任务粒度决定进程池收益能不能跑出来",
      visual: "table",
      headers: ["现象", "原因", "调整工具"],
      rows: [
        ["进程池更慢", "任务太小，调度成本高", "合批、chunksize"],
        ["CPU 不满", "数据喂不进去", "减少大对象传输"],
        ["RSS 暴涨", "每进程重复加载", "降 worker，延迟加载"],
        ["结果回传慢", "返回对象太大", "写文件，返回路径"]
      ],
      evidence: "进程池调优不是只调 worker，还要调任务粒度、传输对象和结果形态。",
      detail: ["合批", "减少传输和序列化", "返回小结果"],
      supports: [
        { title: "合批", body: "把很多小任务合成一批，减少调度次数", keywords: ["合批", "任务"] },
        { title: "chunksize", body: "map 的 chunksize 可以减少分发开销", keywords: ["chunksize"] },
        { title: "传路径", body: "跨进程传文件路径，比传大对象更稳", keywords: ["路径", "对象"] },
        { title: "返回路径", body: "大结果先写文件，父进程只收路径和状态", keywords: ["返回", "路径"] }
      ],
      narration: [
        "任务粒度决定进程池收益能不能跑出来。",
        "如果每个任务只有几毫秒，进程池可能比顺序还慢，因为调度和序列化成本占了大头。",
        "解决工具包括合批、调 chunksize、减少跨进程大对象传输。",
        "很多时候，传文件路径比传大对象更稳；大结果先写文件，父进程只接收路径和状态。"
      ]
    },
    {
      id: "audio-case",
      chapter: "语音任务",
      title: "音频处理里，先看计算到底在哪里发生",
      visual: "table",
      headers: ["任务", "执行位置", "工具方向"],
      rows: [
        ["ffmpeg 转码", "外部命令", "有界命令池"],
        ["纯 Python 特征提取", "Python 字节码", "ProcessPoolExecutor"],
        ["NumPy/PyTorch", "原生库/GPU", "测 GIL、线程和 batch"],
        ["ASR API", "外部服务等待", "asyncio + 限流"]
      ],
      evidence: "不要看到音频就默认进程池；先看计算是在 Python、原生库、GPU，还是外部服务。",
      detail: ["ffmpeg：命令池", "纯 Python：进程池", "模型推理：batch"],
      supports: [
        { title: "ffmpeg", body: "外部命令自己占 CPU，用有界命令池控制数量", keywords: ["ffmpeg", "命令池"] },
        { title: "纯 Python", body: "纯计算且可拆分，再看进程池", keywords: ["Python", "进程池"] },
        { title: "原生库", body: "NumPy/PyTorch 可能已有内部并行或释放 GIL", keywords: ["NumPy", "PyTorch"] },
        { title: "API", body: "ASR API 等待外部服务，不是 CPU 密集", keywords: ["ASR", "API"] }
      ],
      narration: [
        "放到音频处理里，先看计算到底在哪里发生。",
        "ffmpeg 转码主要是外部命令在做事，更适合有界命令池，而不一定是 Python 进程池。",
        "纯 Python 特征提取如果可拆分，才是典型进程池候选。",
        "NumPy、PyTorch 或本地模型推理，要看它是否释放 GIL、是否已有内部并行，或者是否应该走 batch。"
      ]
    },
    {
      id: "diagnose",
      chapter: "诊断链路",
      title: "进程池排查，要同时看 CPU、RSS 和序列化",
      visual: "metrics",
      nodes: ["CPU/RSS", "pickle 序列化", "队列等待", "任务耗时与加速比"],
      evidence: "进程池是否有效，要用加速比和资源成本一起判断。",
      detail: ["top 看每核 CPU", "py-spy 看计算栈", "记录 pickle、队列等待和任务耗时"],
      supports: [
        { title: "CPU", body: "每核 CPU 都忙，才说明多核机会跑出来", keywords: ["CPU", "核心"] },
        { title: "RSS", body: "RSS 放大说明进程数或对象加载要收敛", keywords: ["RSS", "内存"] },
        { title: "pickle", body: "记录序列化耗时，判断传输成本", keywords: ["pickle", "序列化"] },
        { title: "speedup", body: "对比顺序、线程池、进程池的吞吐和成本", keywords: ["speedup", "吞吐"] }
      ],
      narration: [
        "进程池排查，要同时看 CPU、RSS 和序列化。",
        "top 或 Activity Monitor 看每个核心是否真的忙起来；py-spy 看时间是否花在目标计算栈里。",
        "还要记录 pickle 时间、任务耗时、队列等待和最终 speedup。",
        "如果加速比不高但 RSS 暴涨，就不是成功优化，而是换了一种成本。"
      ]
    },
    {
      id: "close",
      chapter: "总结",
      title: "进程池解决的是 CPU 并行，不是所有慢任务",
      visual: "close",
      nodes: ["先诊断 CPU", "再选进程池", "控制粒度", "核算成本"],
      evidence: "本集总结：进程池适合一部分可拆分 CPU 密集任务，但要控制序列化、启动和内存成本。",
      detail: ["问题：纯计算不提速", "工具：ProcessPoolExecutor", "验证：CPU/RSS/speedup"],
      supports: [
        { title: "先诊断", body: "确认瓶颈真的是 CPU 计算", keywords: ["诊断", "CPU"] },
        { title: "再选型", body: "进程池、原生库、外部命令按执行位置选择", keywords: ["进程池", "原生库"] },
        { title: "控成本", body: "chunksize、合批、传路径、降 RSS", keywords: ["chunksize", "RSS"] },
        { title: "后半段承接", body: "后续把模型连接成队列、流水线、限流和背压", keywords: ["队列", "流水线"] }
      ],
      narration: [
        "进程池解决的是 CPU 并行，不是所有慢任务。",
        "先确认瓶颈真的是 CPU 计算，再看任务能不能拆分，参数和结果是否适合跨进程传输。",
        "工具上可以选择 ProcessPoolExecutor、原生库、外部命令池或 batch 推理；验证时要同时看 CPU、RSS、序列化和 speedup。",
        "到这里，主要并发模型已经讲完，后面就可以把它们连接成队列、流水线、限流和背压。"
      ]
    }
  ]
};

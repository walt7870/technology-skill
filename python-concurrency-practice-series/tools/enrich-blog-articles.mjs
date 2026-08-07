import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const articleDir = path.join(root, "articles");
const genericIntro = "这张图把本集的简要说明展开成工程视角：问题先落到可观察证据，再进入工具选择、控制机制和验证指标。";
const start = "<!-- concurrency-series-engineering-supplement:start -->";
const end = "<!-- concurrency-series-engineering-supplement:end -->";

const supplements = [
  {
    file: "00-python-concurrency-engineering-map.md",
    read: [
      "把自己的任务先写成阶段：输入从哪里来，哪个阶段等待外部资源，哪个阶段真正计算，哪个阶段写结果。",
      "每个阶段只贴一个主要瓶颈，不要一开始就给整个系统贴“异步”或“多线程”的标签。",
      "从总图往下读时，顺序永远是证据、模型、控制、验证；API 名称放在第三步以后。",
    ],
    diagnose: [
      "用 `time.perf_counter` 建立顺序版本 baseline，至少记录总耗时、成功数、失败数和单阶段耗时。",
      "用 `top`、`iostat`、`nvidia-smi`、服务端 429/timeout 日志判断第一个到上限的资源。",
      "改并发数时一次只改一个旋钮，并记录吞吐、p95/p99、错误率和队列长度。",
    ],
    rows: [
      ["阶段很多但写在一个大循环里", "单阶段耗时、失败位置、内存曲线", "拆成流水线，用有界队列连接阶段"],
      ["worker 增加后只增加错误", "429、timeout、retry_count", "加 `Semaphore`、timeout、backoff 和 retry budget"],
      ["CPU 已满但线程数继续加", "CPU util、py-spy、cProfile", "换进程池、外部命令池或释放 GIL 的原生库"],
      ["任务中断后只能重跑", "状态表、已完成输出、失败输入", "加 checkpoint、幂等写入和失败归档"],
    ],
    guardrails: [
      "不要把“总耗时下降”当作唯一结论，尾延迟和错误率恶化时，系统并没有真正变稳。",
      "不要让线程池、进程池、API 请求和 GPU 推理共享一个无边界任务入口。",
    ],
  },
  {
    file: "01-find-the-bottleneck-before-concurrency.md",
    intro: "这张图强调的是证据链：先让慢任务可复现，再拆阶段、采指标、看日志，最后才把结论翻译成线程池、协程、进程池或队列。",
    read: [
      "从左到右读：baseline 解决“到底有多慢”，stage probe 解决“慢在哪一步”，system metrics 解决“哪个资源先满”。",
      "profiler 和日志不是替代关系：`py-spy` 看 Python 在干什么，API 日志看外部服务是否把你挡住。",
      "模型选择只在证据之后发生；没有证据时增加并发数，通常只是把失败更快地制造出来。",
    ],
    diagnose: [
      "先跑 1 worker、2 workers、4 workers 三组小实验，记录每阶段耗时和失败率。",
      "CPU 低但耗时高，优先查网络、磁盘、API 等待；CPU 高且单函数占比高，再考虑进程池或原生库。",
      "如果 p95/p99 上涨快于平均值，说明系统已经出现排队或尾部阻塞。",
    ],
    rows: [
      ["CPU 很低，总耗时很长", "per-stage elapsed、socket/API 等待", "线程池或 `asyncio`，并加 timeout"],
      ["CPU 打满，加线程没收益", "`py-spy top`、`cProfile` 热点", "进程池、外部命令或向量化库"],
      ["并发一上去就 429", "QPS、in-flight、429 频率", "`asyncio.Semaphore`、退避、配额账本"],
      ["GPU 利用率忽高忽低", "`nvidia-smi`、queue_wait、batch_size", "有界队列、batcher、显存水位保护"],
    ],
    guardrails: [
      "诊断脚本要固定输入数据，否则每次实验不具备可比性。",
      "不要只看单次最快结果，要看多次运行的中位数和尾延迟。",
    ],
  },
  {
    file: "02-concurrency-parallelism-async-pipeline.md",
    intro: "这张图用四个问题拆开概念：任务怎么组织、算力是否同时执行、等待时是否让出控制权、阶段之间如何协作。",
    read: [
      "并发和并行不是一组同义词：并发是组织多个未完成任务，并行是多个计算资源同一时刻工作。",
      "异步只说明等待时能让出控制权，不保证 CPU 计算更快，也不保证同步库不会堵住事件循环。",
      "流水线关注阶段边界、队列容量和背压，它经常同时包含线程池、进程池和异步 API。",
    ],
    diagnose: [
      "看到“慢”时先问：它是在等待、计算，还是多个阶段互相拖住。",
      "如果任务是等待型，观察连接数、timeout、响应耗时；如果是计算型，观察 CPU util 和函数热点。",
      "如果阶段之间堆积，观察 `qsize`、每阶段吞吐和最慢 Consumer。",
    ],
    rows: [
      ["把网络等待叫 CPU 并行问题", "CPU 低、请求耗时长", "用线程池或 `asyncio` 管等待"],
      ["把 CPU 计算包进 async", "事件循环卡住、任务成批完成", "用进程池或释放 GIL 的库隔离计算"],
      ["多个阶段共用一个 worker 池", "转码拖住 API，API 拖住落盘", "按阶段拆池，用 Queue 连接"],
      ["只说“我要异步”", "没有资源指标和等待点", "先标注等待点，再选异步库或隔离策略"],
    ],
    guardrails: [
      "写设计文档时把四个词分开用，避免团队在不同问题上争同一个名词。",
      "一个系统可以同时是并发、局部并行、局部异步，并且整体是流水线。",
    ],
  },
  {
    file: "03-python-concurrency-tool-map.md",
    intro: "这张图不是工具排行榜，而是从资源瓶颈到 Python 工具的映射：等待、计算、配额、阶段协作要分别处理。",
    read: [
      "`ThreadPoolExecutor` 适合把阻塞等待叠起来，但要限制提交量和收敛异常。",
      "`asyncio` 适合高并发网络等待，但前提是调用链真的非阻塞。",
      "`ProcessPoolExecutor` 适合 CPU 密集大任务，队列和外部命令池适合多阶段工程流程。",
    ],
    diagnose: [
      "先用顺序版本确认正确性，再对不同工具跑小规模对比，不要从生产规模直接试。",
      "线程池实验看吞吐、连接数、错误率；异步实验看 in-flight、timeout、取消；进程池实验看序列化和 RSS。",
      "工具选型完成后必须再加控制层：并发上限、超时、重试、状态表和压测。",
    ],
    rows: [
      ["阻塞 SDK 不能换成异步库", "调用栈、响应耗时、CPU 低", "`ThreadPoolExecutor` 或 `asyncio.to_thread`"],
      ["HTTP 客户端支持 async", "连接池、QPS、timeout", "`asyncio` + `Semaphore` + timeout"],
      ["纯 Python 计算占满 CPU", "`py-spy`、`cProfile`、CPU util", "进程池或原生扩展"],
      ["任务有扫描、转码、识别、落盘", "阶段耗时、qsize、失败状态", "生产者-消费者流水线"],
    ],
    guardrails: [
      "工具越强，工程约束越不能少；没有边界的并发工具就是更快的失控入口。",
      "不要混用太多模型解决同一个阶段，复杂度通常会超过收益。",
    ],
  },
  {
    file: "04-threadpool-practice.md",
    intro: "这张图把线程池拆成提交、等待、收敛、异常和复盘五步；线程池的难点不在启动线程，而在受控地结束每个任务。",
    read: [
      "提交任务前先确定输入规模和 `max_workers`，不要把几十万任务一次性 `submit` 进内存。",
      "用 `as_completed` 逐个收敛结果，这样失败可以早发现、早归档。",
      "线程池结束后一定复盘吞吐、错误率、资源水位，再决定是否调大或调小并发。",
    ],
    diagnose: [
      "用 1、4、8、16 个 worker 跑同一批输入，观察吞吐是否线性提升、错误是否集中出现。",
      "如果 CPU 低但吞吐提升明显，说明等待可叠加；如果 CPU 或连接数先满，要停下来加限制。",
      "失败任务要记录输入、异常类型和 traceback，避免只在控制台看到一堆 Future 报错。",
    ],
    rows: [
      ["一次性提交全量文件", "RSS、pending future 数", "分批 submit 或用有界队列"],
      ["某个请求永久卡住", "单任务 elapsed、无 timeout", "给外部调用加 timeout"],
      ["异常被吞掉", "结果数量少但程序正常退出", "调用 `future.result()` 并记录 `future.exception()`"],
      ["线程越多越慢", "连接池、磁盘 util、错误率", "降低 `max_workers`，按资源拆池"],
    ],
    guardrails: [
      "线程池适合等待型任务，不适合拿来加速纯 Python CPU 密集循环。",
      "所有外部调用都要有超时，否则一个 worker 可以无限占住池容量。",
    ],
  },
  {
    file: "05-thread-safety-shared-state.md",
    intro: "这张图的核心是先减少共享，再考虑加锁；共享状态越少，线程安全问题越容易定位和复现。",
    read: [
      "优先让 worker 返回结果，由主线程统一合并，这是最容易测试的方案。",
      "需要写文件或数据库时，尽量设计单写入者，让多个 worker 只负责生产消息。",
      "必须共享计数器或缓存时，再用 `Lock` 保护最小临界区，并记录锁等待时间。",
    ],
    diagnose: [
      "如果结果偶发缺失或重复，先查共享列表、共享 dict、文件追加和数据库写入。",
      "用小数据集重复跑几百次，比用大数据跑一次更容易复现竞态。",
      "遇到死锁时记录线程名、锁获取顺序和任务输入，必要时用 `faulthandler.dump_traceback_later`。",
    ],
    rows: [
      ["结果数量偶尔不对", "共享容器写入位置", "改为 worker 返回值，主线程合并"],
      ["日志或结果文件互相覆盖", "写文件路径、打开模式", "单写入者 Queue + writer 线程"],
      ["加锁后吞吐下降明显", "锁保护范围、锁等待时间", "缩小临界区或拆分状态"],
      ["任务互相等待不结束", "锁顺序、线程栈", "统一加锁顺序，避免锁内调用外部函数"],
    ],
    guardrails: [
      "锁是最后一层保护，不是共享状态设计的借口。",
      "越靠近业务结果的写入，越要保持幂等和可重放。",
    ],
  },
  {
    file: "06-asyncio-event-loop-model.md",
    intro: "这张图说明 asyncio 的速度来自等待时让出控制权；它不是让 CPU 计算变快，而是让大量 I/O 等待可以交错推进。",
    read: [
      "Task 运行到 `await` 时才会把控制权还给事件循环，所以 await 点就是异步系统的调度边界。",
      "如果 await 后面包的是同步阻塞函数，事件循环仍然会被占住，代码只是长得像异步。",
      "事件循环要配合 timeout、取消、Semaphore 和连接池一起设计，不能只靠 `gather`。",
    ],
    diagnose: [
      "如果异步任务一批一批完成，优先怀疑中间有同步阻塞调用。",
      "记录每个请求的 start、await_before、response、done 时间，找出真正等待和卡住的位置。",
      "用 `asyncio.all_tasks()`、慢回调日志和 HTTP 客户端连接池指标定位排队。",
    ],
    rows: [
      ["async 后吞吐没有提升", "是否使用同步 SDK、`time.sleep`、阻塞文件调用", "换异步库或 `asyncio.to_thread` 隔离"],
      ["任务全部堆在 gather", "in-flight、连接池大小", "加 `Semaphore` 和连接池上限"],
      ["少数请求拖住整体", "单请求 elapsed、timeout 缺失", "每个 await 边界设置 timeout"],
      ["取消后资源没释放", "finally、连接关闭、临时文件", "用 `try/finally` 收束资源"],
    ],
    guardrails: [
      "不要在事件循环里做长 CPU 计算；这会让所有协程都失去调度机会。",
      "异步系统的排查要保留时间线日志，否则很难看出等待和执行的区别。",
    ],
  },
  {
    file: "07-async-task-orchestration.md",
    intro: "这张图把异步任务看成状态机：启动只是开始，成功、失败、超时、取消都要进入可追踪状态。",
    read: [
      "每个 Task 都应该有输入 id、attempt、timeout、状态和最后错误，方便恢复和复盘。",
      "`TaskGroup` 适合结构化并发，能让一组相关任务更容易一起收束。",
      "`gather`、`as_completed`、队列 Consumer 的选择取决于你要批量等待、逐个消费还是持续处理。",
    ],
    diagnose: [
      "先看 pending、running、failed、cancelled 的数量，而不是只看总任务数。",
      "如果失败率上升，区分 timeout、429、网络错误、业务错误，不同错误走不同策略。",
      "如果任务取消后还有外部副作用，检查 finally、幂等键和状态表更新顺序。",
    ],
    rows: [
      ["一个任务失败导致结果丢失", "异常收敛方式", "用 `TaskGroup` 或显式结果表收束"],
      ["超时任务反复重试", "attempt、next_retry_at", "重试预算 + 指数退避"],
      ["取消后仍占连接", "finally 是否释放资源", "在 finally 里关闭连接和临时文件"],
      ["结果顺序错乱", "任务 id 和结果映射", "按 item_id 写状态，不依赖完成顺序"],
    ],
    guardrails: [
      "异步编排不能只写快乐路径；失败路径才决定系统能不能长期跑。",
      "状态表字段要比日志更可靠，因为日志很难作为恢复依据。",
    ],
  },
  {
    file: "08-sync-blocking-in-async-system.md",
    intro: "这张图把同步阻塞函数隔离到边界外：异步主流程负责调度，阻塞 I/O、CPU 计算和模型推理由专门池或队列承接。",
    read: [
      "判断一个函数是否适合留在事件循环里，看它是否会长时间不让出控制权。",
      "同步 SDK、文件阻塞调用可以用 `asyncio.to_thread` 隔离，CPU 计算更适合进程池或原生库。",
      "GPU 推理不是简单丢到线程池，通常要用有界队列、batch 和显存水位控制。",
    ],
    diagnose: [
      "开启 asyncio debug 或记录慢回调，找出事件循环被阻塞的时间段。",
      "在同步函数前后记录 elapsed，超过几十毫秒的路径都要评估隔离。",
      "如果隔离后线程池被打满，继续查连接池、磁盘、CPU 或 GPU，而不是无限加线程。",
    ],
    rows: [
      ["事件循环突然卡住", "慢回调日志、同步函数耗时", "`asyncio.to_thread` 或换异步库"],
      ["CPU 函数拖慢所有请求", "CPU util、函数热点", "`ProcessPoolExecutor` 或原生库"],
      ["同步 SDK 无法取消", "timeout 是否真正生效", "在线程边界加超时和状态回收"],
      ["模型推理请求排队爆炸", "queue_wait、显存、batch_size", "有界队列 + batcher + 拒绝策略"],
    ],
    guardrails: [
      "不要因为函数声明成 async 就默认它安全，关键看内部有没有阻塞调用。",
      "隔离边界也要有限流，否则只是把阻塞从事件循环转移到另一个池里。",
    ],
  },
  {
    file: "09-processpool-cpu-bound-work.md",
    intro: "这张图提醒你同时计算收益和成本：进程池能利用多核，但启动、序列化和内存放大都可能吃掉收益。",
    read: [
      "进程池适合大粒度 CPU 任务，任务太小时，序列化和调度成本可能比计算本身还高。",
      "如果每个进程都加载大模型或大缓存，RSS 会被放大，机器可能先被内存打满。",
      "音频特征提取、波形计算、CPU 转码前处理可以试进程池；GPU 推理通常要谨慎。",
    ],
    diagnose: [
      "先用 `cProfile` 或 `py-spy` 确认瓶颈真在 CPU 计算，而不是磁盘或 API 等待。",
      "比较不同 `max_workers` 和 `chunksize`，记录吞吐、CPU util、RSS 和单任务耗时。",
      "如果 worker 启动慢，考虑 initializer 预加载；如果参数太大，考虑传路径而不是传大对象。",
    ],
    rows: [
      ["小任务提交特别多", "单任务耗时、pickle 时间", "合并任务或设置 `chunksize`"],
      ["内存突然翻倍", "每进程 RSS、模型加载次数", "减少 worker、共享只读文件或预加载策略"],
      ["CPU 没跑满", "磁盘 util、输入读取耗时", "先优化 I/O 或批量读取"],
      ["结果回传很慢", "返回对象大小", "结果落盘传路径，避免大对象跨进程"],
    ],
    guardrails: [
      "进程池不是线程池的高级版，它是为 CPU 密集和隔离准备的。",
      "生产环境要考虑进程退出、异常重启和中间结果恢复。",
    ],
  },
  {
    file: "10-producer-consumer-task-queue.md",
    intro: "这张图把有界队列放在阶段之间：队列既传递任务，也传递压力，下游慢时上游必须感知并停下来。",
    read: [
      "扫描、转码、ASR、写入最好拆成不同阶段，因为每个阶段的瓶颈和并发上限不同。",
      "`Queue(maxsize)` 是容量预算，不是随手填的数字；它决定系统能承受多少排队。",
      "sentinel、状态表和 checkpoint 决定流水线能不能优雅停止和恢复。",
    ],
    diagnose: [
      "持续记录每个队列的 `qsize`、put 等待时间、get 等待时间和每阶段吞吐。",
      "如果某个队列持续增长，下游就是瓶颈；如果上游频繁 put 等待，背压已经生效。",
      "中断恢复时核对状态表：DONE 跳过、FAILED 重试或隔离、PROCESSING 超时回收。",
    ],
    rows: [
      ["扫描太快撑爆内存", "待处理任务数、RSS", "有界队列 + 分批扫描"],
      ["转码慢拖住 ASR", "转码队列长度、CPU/磁盘 util", "拆独立 worker 池，限制转码并发"],
      ["写入重复或漏写", "状态表、输出文件校验", "单写入者 + 幂等写入"],
      ["停止时丢任务", "sentinel 数量、未完成计数", "`task_done` / `join` / checkpoint"],
    ],
    guardrails: [
      "队列不是越大越好；队列过大只会把问题延迟暴露并放大恢复成本。",
      "每个阶段都要能独立降并发、暂停和重试。",
    ],
  },
  {
    file: "11-rate-limit-backpressure-retry.md",
    intro: "这张图把限流、背压、重试分成三层控制：入口承认配额，中间承认容量，失败路径承认可恢复边界。",
    read: [
      "限流控制的是进入下游的速度和并发窗口，常用 `Semaphore`、token bucket 或连接池上限。",
      "背压控制的是排队容量，有界 Queue 满时让上游等待，而不是继续制造任务。",
      "重试只处理可恢复错误，并且必须有退避、预算和幂等保护。",
    ],
    diagnose: [
      "先看 QPS、in-flight、429、timeout、retry_count 是否一起上涨。",
      "如果队列长度持续增长，先找最慢下游，不要把重试当作吞吐优化。",
      "重试后结果重复时，检查 idempotency_key、任务状态表和写入事务。",
    ],
    rows: [
      ["一加并发就 429", "QPS、服务端配额、in-flight", "Semaphore/token bucket 限流"],
      ["下游慢导致内存堆积", "qsize、put_wait、RSS", "有界 Queue 传递背压"],
      ["失败任务立刻大量重试", "retry_count、错误分类", "指数退避 + retry budget"],
      ["重复扣费或重复写入", "idempotency_key、状态表", "幂等键 + 结果去重"],
    ],
    guardrails: [
      "限流不是保守，而是把服务端边界纳入客户端设计。",
      "背压和重试要一起看，否则重试会绕过背压制造新压力。",
    ],
  },
  {
    file: "12-file-batch-checkpoint.md",
    intro: "这张图把批量文件处理看成状态流转：发现、处理中、完成、失败、跳过，每个状态都要能恢复。",
    read: [
      "manifest 记录输入事实，checkpoint 记录处理进度，failed table 记录无法自动恢复的问题。",
      "文件批处理的目标不是只跑完一次，而是中断后能继续、坏文件能隔离、已完成能跳过。",
      "状态字段要比文件名更可靠，建议记录 path、size、mtime、hash、status、attempt、error。",
    ],
    diagnose: [
      "先确认扫描阶段是否稳定：文件数、重复数、坏路径、权限错误。",
      "处理阶段观察 RSS、每批大小、失败率和 checkpoint 写入频率。",
      "恢复运行时抽样核对 DONE 文件和输出是否一致，避免只看状态不看结果。",
    ],
    rows: [
      ["中断后从头跑", "是否有 checkpoint、DONE 标记", "按文件状态跳过已完成任务"],
      ["坏文件拖垮全局", "error_type、failed_rate", "失败归档，超过阈值隔离"],
      ["内存随文件数增长", "RSS、pending 列表长度", "流式扫描 + 分批处理"],
      ["文件更新后仍被跳过", "mtime、size、hash", "用摘要或版本字段判断是否重跑"],
    ],
    guardrails: [
      "checkpoint 要原子写入，避免程序崩溃时留下半条状态。",
      "输出文件也要可校验，不能只相信状态表里的 DONE。",
    ],
  },
  {
    file: "13-audio-transcode-preprocess.md",
    intro: "这张图把 ffmpeg 转码放进有界命令池：先统一音频规格，再把退出码、stderr 和输出校验纳入状态表。",
    read: [
      "并发 ASR 前先统一采样率、声道、编码和响度，否则后面的问题会混在模型或 API 里。",
      "`ffprobe` 用来读事实，`ffmpeg` 用来执行转换，状态表用来记录每次命令的结果。",
      "命令池要限制进程数，因为转码会同时压 CPU、磁盘和临时目录。",
    ],
    diagnose: [
      "每个输入先记录 duration、sample_rate、channels、codec，再决定是否需要转码。",
      "失败时保留 returncode、stderr 前后关键行、输出文件大小和 duration。",
      "并发调参时观察 CPU util、磁盘 util、tmpdir 剩余空间和单文件转码耗时。",
    ],
    rows: [
      ["转码后 ASR 识别异常", "采样率、声道、duration", "统一 16kHz mono，并校验输出"],
      ["ffmpeg 偶发失败", "returncode、stderr、输入路径", "分类错误，坏文件隔离，可恢复错误重试"],
      ["并发转码让机器卡死", "CPU/磁盘 util、load、tmpdir", "限制命令池大小和临时目录水位"],
      ["输出文件残缺", "输出大小、duration、原子重命名", "先写临时文件，校验后 rename"],
    ],
    guardrails: [
      "不要丢掉 stderr；很多音频问题只能从 ffmpeg 的 stderr 里定位。",
      "转码结果要可复用，避免每次失败重试都重复消耗 CPU。",
    ],
  },
  {
    file: "14-asr-tts-api-concurrency.md",
    intro: "这张图把 ASR/TTS API 当成有配额和费用边界的外部系统：并发窗口、重试预算和费用账本缺一不可。",
    read: [
      "入口先做去重和幂等键，避免同一音频片段被重复提交和重复扣费。",
      "并发窗口控制 in-flight，QPS 控制单位时间请求量，timeout 控制单次等待边界。",
      "费用账本要区分成功收费、失败收费、重试收费和重复请求。",
    ],
    diagnose: [
      "记录 item_id、attempt、provider_request_id、status、latency、cost、error_type。",
      "429 上升时先看 QPS 和 in-flight；timeout 上升时再看音频时长、服务端耗时和网络。",
      "对比 success_rate、p95、cost_total，避免用更高成本换来不稳定吞吐。",
    ],
    rows: [
      ["请求越多失败越多", "429、QPS、in-flight", "降并发，按配额限流"],
      ["超时后不知道是否收费", "provider_request_id、账单字段", "状态表 + 费用账本"],
      ["重试产生重复结果", "idempotency_key、item_id", "去重写入，重试前查状态"],
      ["长音频拖住窗口", "duration、latency p95", "切片、分级队列或单独限流"],
    ],
    guardrails: [
      "外部 API 的并发上限不是客户端自己决定的，必须以服务端配额和错误反馈为准。",
      "任何会扣费的调用都要先设计幂等和账本。",
    ],
  },
  {
    file: "15-local-model-gpu-inference.md",
    intro: "这张图把 GPU 推理拆成入口队列、batcher、模型执行和指标反馈；并发管理的是 batch、显存和等待，而不是线程数量。",
    read: [
      "本地模型通常应该少量常驻 worker 复用模型，而不是为每个请求复制一份模型。",
      "batch_size 提高吞吐，max_wait_ms 控制等待，二者共同决定延迟和 GPU 利用率。",
      "队列长度和显存水位决定是否继续接收任务、降 batch 或拒绝请求。",
    ],
    diagnose: [
      "用 `nvidia-smi`、框架内存指标、queue_wait、infer_time、p95 延迟一起看。",
      "GPU 利用率低但 queue_wait 高，可能是 batcher、前处理或锁在阻塞。",
      "显存接近上限时，不要加 worker，先看模型份数、batch_size 和缓存释放。",
    ],
    rows: [
      ["多开 worker 后 OOM", "显存、模型实例数", "复用模型，减少 worker，限制 batch"],
      ["GPU 利用率低", "preprocess_time、batch_wait", "合并 batch，优化前处理"],
      ["延迟突然变高", "queue_wait、batch_size、max_wait_ms", "按延迟预算调 batcher"],
      ["吞吐高但体验差", "p95/p99、超时率", "设置最大排队时间和拒绝策略"],
    ],
    guardrails: [
      "GPU 并发的目标是稳定吞吐和可控延迟，不是让所有请求同时进入模型。",
      "显存水位要作为硬边界，不能等 OOM 后再靠重启恢复。",
    ],
  },
  {
    file: "16-realtime-audio-pipeline.md",
    intro: "这张图把实时语音拆成每一段延迟预算：采集、VAD、上传、识别、回写任何一段超预算都会影响体验。",
    read: [
      "实时系统要看每片音频的流动，不只看整段录音最终多久完成。",
      "采集线程要保护实时性，网络和 ASR 可以异步，模型推理要用有界队列控制等待。",
      "partial 结果和 final 结果的延迟要分开观察，它们对应不同的用户感知。",
    ],
    diagnose: [
      "为每个 chunk 记录 capture_ts、vad_ts、send_ts、asr_ts、emit_ts。",
      "观察 E2E p95、drop_count、queue_wait、partial_delay 和 final_delay。",
      "如果延迟周期性抖动，检查 batch、网络拥塞、GC、CPU 抢占和音频缓冲区。",
    ],
    rows: [
      ["识别结果总是慢半拍", "partial_delay、queue_wait", "缩短 batch 等待，优化上传和 ASR 窗口"],
      ["音频丢帧或卡顿", "drop_count、capture buffer", "采集线程独立，降低下游反压影响"],
      ["无声片段消耗资源", "VAD 命中率、上传字节数", "VAD 过滤和静音跳过"],
      ["尾延迟偶发很高", "p99、网络 timeout、队列峰值", "限流、降级或分离实时/批处理通道"],
    ],
    guardrails: [
      "实时语音不能用批处理思维无限排队，过期结果即使最终返回也没有价值。",
      "每一段延迟预算都要可观测，否则只能凭感觉调参数。",
    ],
  },
  {
    file: "17-observability-benchmark.md",
    intro: "这张图强调证据闭环：先建 baseline，再做单变量实验，采集指标和资源曲线，最后留下可复现结论。",
    read: [
      "压测不是把并发调到最大，而是找出吞吐、延迟、错误率和成本之间的拐点。",
      "每次只改一个变量，例如 `max_workers`、batch_size、timeout 或重试预算。",
      "实验结论必须带输入数据、环境、参数、指标和回滚建议。",
    ],
    diagnose: [
      "基础指标至少包括 throughput、avg latency、p95/p99、error_rate、qsize、CPU/RSS/GPU。",
      "如果平均值变好但 p99 变差，要优先解释尾部任务为什么变慢。",
      "如果吞吐到某点不再提升，同时错误率上升，这个点就是并发上限附近。",
    ],
    rows: [
      ["只看总耗时", "吞吐、p95/p99、错误率", "建立多指标报告"],
      ["每次改多个参数", "实验记录、diff", "单变量实验，保留 baseline"],
      ["压测无法复现", "数据集、随机种子、环境", "固定输入和运行环境"],
      ["优化后线上更不稳", "资源曲线、队列峰值", "用 canary 和回滚阈值上线"],
    ],
    guardrails: [
      "没有记录的优化等于没有发生，因为无法复盘也无法回滚。",
      "压测数据要和真实任务形态接近，不能只用过小或过干净的样本。",
    ],
  },
  {
    file: "18-gil-free-threading-future.md",
    intro: "这张图把 GIL 和 free-threading 放回工程选型顺序里：运行时会变化，但瓶颈诊断、兼容验证和渐进迁移不会消失。",
    read: [
      "先确认瓶颈属于 I/O、CPU、GPU、API 还是内存，再讨论 free-threaded Python 是否有帮助。",
      "free-threading 可能提高部分多线程 CPU 场景上限，但也会暴露依赖库和共享状态的线程安全问题。",
      "迁移必须小范围验证，保留 fallback，不要把运行时升级当成并发控制的替代品。",
    ],
    diagnose: [
      "用 baseline 比较默认运行时和 free-threaded 运行时的吞吐、延迟、错误率和资源占用。",
      "重点检查 C 扩展、科学计算库、模型库、数据库驱动和 SDK 的兼容状态。",
      "对共享状态密集代码做竞态测试和压力测试，观察偶发错误是否增加。",
    ],
    rows: [
      ["以为升级运行时就能提速", "瓶颈分类、CPU util", "先确认是否 CPU 线程并行受限"],
      ["依赖库不兼容", "安装和运行错误、官方支持状态", "建立兼容清单和 fallback"],
      ["线程安全问题增多", "竞态复现、共享状态", "减少共享、加锁或改为单写入者"],
      ["收益不稳定", "多轮 benchmark、p95/p99", "canary 验证，达标再扩大"],
    ],
    guardrails: [
      "free-threading 是新的工程选项，不是所有并发问题的统一答案。",
      "越接近生产，越要保守地验证依赖、状态和回滚路径。",
    ],
  },
];

function render(item) {
  const list = (items) => items.map((line) => `- ${line}`).join("\n");
  const rows = item.rows.map((row) => `| ${row.join(" | ")} |`).join("\n");
  return `${start}
## 工程补充：怎么把这篇用到项目里

**读图方式**

${list(item.read)}

**排查路径**

${list(item.diagnose)}

**问题、证据和解决动作**

| 问题现场 | 先查什么 | 解决动作 |
| --- | --- | --- |
${rows}

**落地边界**

${list(item.guardrails)}
${end}`;
}

let updated = 0;

for (const item of supplements) {
  const articlePath = path.join(articleDir, item.file);
  let content = fs.readFileSync(articlePath, "utf8");
  if (item.intro && content.includes(genericIntro)) {
    content = content.replace(genericIntro, item.intro);
  }
  const block = render(item);
  const existing = new RegExp(`${start}[\\s\\S]*?${end}\\n?`, "m");
  if (existing.test(content)) {
    content = content.replace(existing, `${block}\n\n`);
  } else {
    const anchors = ["\n## 常见失败模式", "\n## 实战检查清单", "\n## 参考资料"];
    const index = anchors.map((anchor) => content.indexOf(anchor)).find((pos) => pos !== -1);
    if (index === undefined) {
      content = `${content.trimEnd()}\n\n${block}\n`;
    } else {
      content = `${content.slice(0, index)}\n\n${block}\n${content.slice(index)}`;
    }
  }
  fs.writeFileSync(articlePath, content);
  updated += 1;
}

console.log(`Enriched ${updated} articles.`);

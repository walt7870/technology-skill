import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

const episodes = [
  {
    id: "ep11",
    no: "EP11",
    title: "并发控制：限流、背压、重试",
    subtitle: "让系统稳定推进，而不是瞬间冲垮下游",
    article: "11-rate-limit-backpressure-retry.md",
    example: "examples/ep11/async_rate_limit_retry.py",
    scenes: [
      scene("intro", "整体定位", "并发控制是在保护系统边界", "close", ["并发窗口", "背压", "退避重试", "幂等键"], "并发数不是越大越好，稳定推进比瞬时提交更重要。", ["讲什么：限流、背压、重试", "为什么需要：外部配额是系统边界", "示例：ASR API 批量调用"], ["这一集讲并发控制：限流、背压和重试。", "它解决的不是怎么把请求发得更多，而是当下游有配额、延迟和失败时，客户端怎么不把系统推向雪崩。", "把它放进批量 ASR 调用里看，问题会很直观：请求窗口、队列长度、重试次数和幂等键，必须一起设计。"]),
      scene("incident", "问题现场", "一秒提交五百个任务，配额只有每分钟六十个", "table", null, "429、timeout 和重试风暴，常常来自客户端没有承认配额存在。", ["请求太快", "失败集中出现", "重试继续放大压力"], ["ASR 接口每分钟只能处理六十个请求，程序却在一秒内提交了五百个任务。", "第一批请求返回 429，第二批开始超时，随后重试又占住新的并发名额。", "这不是接口突然变差，而是客户端把有限配额当成无限资源。"], [["现象", "根因", "解决工具"], ["429 增多", "请求窗口过大", "Semaphore / token bucket"], ["timeout 增多", "下游延迟拉长", "asyncio.timeout"], ["重复扣费", "重试没有幂等", "idempotency_key"], ["全局变慢", "重试风暴", "backoff + retry budget"]]),
      scene("limit-window", "限流窗口", "Semaphore 控制同时在路上的请求", "code", null, "Semaphore 解决的是并发窗口，不是所有排队和失败问题。", ["限制 in-flight", "配合 timeout", "不要无限创建 Task"], ["第一层工具是 Semaphore。", "它限制的是同时在路上的请求数量，让客户端不会把下游并发窗口打满。", "但是 Semaphore 只管入口，不负责判断失败能不能重试，也不能替你处理超时和幂等。"], null, ["sem = asyncio.Semaphore(8)", "async def call_one(item):", "    async with sem:", "        async with asyncio.timeout(30):", "            return await client.asr(item.path)", "", "tasks = [asyncio.create_task(call_one(x)) for x in batch]", "results = await asyncio.gather(*tasks, return_exceptions=True)"]),
      scene("backpressure", "背压", "有界队列让上游知道下游已经慢了", "table", null, "背压解决的是排队失控：队列满时，上游等待，而不是继续制造任务。", ["maxsize 是容量预算", "put 等待是保护", "qsize 是压力信号"], ["第二层是背压。", "如果上游扫描文件很快，下游 API 很慢，无界队列会把问题藏成内存上涨。", "有界队列用 maxsize 表达容量预算；队列满时，生产者等待，压力就会向上游传回去。"], [["问题", "表现", "解决工具"], ["下游慢", "qsize 持续上涨", "asyncio.Queue(maxsize)"], ["上游太快", "内存上涨", "await queue.put"], ["消费者不足", "尾延迟变差", "调整 worker 数"], ["处理停住", "队列长期不动", "qsize + 阶段日志"]]),
      scene("retry", "重试策略", "重试只应该处理可恢复错误", "table", null, "重试解决的是瞬时失败，不是业务错误，也不是无限试探。", ["错误分类", "指数退避", "重试预算"], ["第三层是重试。", "重试必须先分类：429、网络抖动和临时超时可以退避后再试；坏文件、参数错误和权限错误不应该反复重试。", "重试还要有预算，否则失败会被重试放大成新的压力。"], [["错误", "是否重试", "工具"], ["429", "是", "指数退避 + jitter"], ["timeout", "少量重试", "retry budget"], ["bad request", "否", "状态表 failed"], ["重复提交", "避免", "idempotency_key"]]),
      scene("task-table", "状态表", "幂等键让重试不会变成重复副作用", "table", null, "状态表解决的是恢复和去重：每次调用都要能被追踪。", ["item_id", "attempt", "next_retry_at"], ["并发控制还需要状态表。", "每个任务至少有 item_id、attempt、status、next_retry_at 和 idempotency_key。", "这样重试不是重新扫一遍，也不是盲目再调一次，而是从明确状态继续推进。"], [["字段", "作用", "排查价值"], ["item_id", "唯一任务", "查重复和缺失"], ["attempt", "尝试次数", "限制重试预算"], ["next_retry_at", "下次时间", "避免立即风暴"], ["idempotency_key", "幂等", "避免重复扣费"]]),
      scene("diagnose", "排查链路", "限流问题要同时看配额、队列和错误类型", "table", null, "只看总耗时不够，要看 qps、in-flight、429、timeout、qsize 和 retry_count。", ["记录 in-flight", "统计 429/timeout", "观察 retry_count"], ["排查限流问题时，不要只看平均耗时。", "先看 in-flight 是否超过配置，再看 qps 是否超过服务配额，接着看 429、timeout 和 retry_count 是否一起上涨。", "如果 qsize 也在涨，说明背压已经触发，下一步应该降并发或延长退避，而不是继续加 worker。"], [["指标", "问题信号", "处理动作"], ["in_flight", "接近上限", "调 Semaphore"], ["429_rate", "持续上涨", "降 qps / 退避"], ["retry_count", "集中变高", "收紧重试预算"], ["qsize", "持续堆积", "启用背压 / 降速"]]),
      scene("close", "收束", "并发控制的目标，是让失败可控、压力可见", "close", ["问题：配额有限", "工具：Semaphore / Queue", "重试：backoff", "验证：指标"], "本集总结：限流管入口，背压管排队，重试管瞬时失败，状态表管恢复。", ["限流不是降级体验", "背压不是浪费时间", "重试不是无限再来"], ["最后把这一集收回来。", "我们先看到问题：并发请求打爆配额后，429、timeout 和重试会互相放大。", "解决时分层处理：Semaphore 控制并发窗口，有界 Queue 传递背压，timeout 切断等待，backoff 和 retry budget 控制重试，idempotency_key 避免重复副作用。", "真正上线前，要用 in-flight、qps、429、timeout、qsize 和 retry_count 验证系统是不是稳定推进。"])
    ],
    articleSections: [
      ["这篇解决什么问题", "并发控制不是让程序保守，而是把下游配额、队列容量和失败恢复变成明确规则。没有这些规则，任务越多，错误越集中，重试越容易变成新的流量。"],
      ["工具分层", "Semaphore 管同时在路上的请求；有界 Queue 管排队容量和背压；timeout 管等待边界；backoff 管可恢复错误；幂等键和状态表管重复副作用。"],
      ["排查链路", "先看 in-flight 和 qps，再看 429、timeout、retry_count、qsize。指标同时上涨时，先降并发或拉长退避，不要继续加 worker。"]
    ]
  },
  {
    id: "ep12",
    no: "EP12",
    title: "批量文件处理实战",
    subtitle: "跑几个小时，也要能恢复、能跳过、能定位坏文件",
    article: "12-file-batch-checkpoint.md",
    example: "examples/ep12/file_batch_checkpoint.py",
    scenes: [
      scene("intro", "整体定位", "批量文件处理的难点不是 for 循环", "close", ["分批扫描", "状态文件", "坏文件隔离", "可恢复"], "长时间批处理要解决恢复、观测和内存边界。", ["讲什么：批量文件流水线", "为什么需要：任务会跑很久", "工具：checkpoint / ThreadPoolExecutor"], ["这一集讲批量文件处理。", "它解决的不是怎么遍历目录，而是几十万份文件跑几个小时以后，程序还能恢复、能跳过已完成、能定位坏文件。", "核心工具是分批扫描、checkpoint、状态文件和有界并发。"]),
      scene("wrong", "常见错误", "一次性把所有路径塞进内存，会把任务表变成新瓶颈", "table", null, "批处理最怕任务还没开始，内存和状态就已经失控。", ["全量列表", "重复处理", "坏文件拖垮全局"], ["最常见的写法，是先把所有路径读进一个大列表，然后开线程池处理。", "小目录没问题，大目录会让内存、进度记录和失败恢复都变得困难。", "一旦中途退出，没有 checkpoint，就只能从头开始。"], [["错误写法", "后果", "解决工具"], ["list(all_files)", "内存上涨", "分批生成器"], ["没有状态", "重跑从头开始", "checkpoint"], ["异常直接抛", "坏文件中断批次", "failed 状态"], ["结果散写", "重复和缺失", "单写入者"]]),
      scene("batching", "分批扫描", "扫描器只产生小批次，不持有全量任务", "code", null, "分批解决的是内存边界，也给 checkpoint 留出提交点。", ["batch_size", "生成器", "批次提交"], ["第一步是分批扫描。", "扫描器每次只吐出一小批路径，处理完一批就提交一次状态。", "这样内存不会随文件总量增长，checkpoint 也有自然边界。"], null, ["def iter_batches(root, size=500):", "    batch = []", "    for path in Path(root).rglob('*'):", "        if path.is_file():", "            batch.append(path)", "        if len(batch) == size:", "            yield batch", "            batch = []", "    if batch:", "        yield batch"]),
      scene("checkpoint", "Checkpoint", "状态文件决定程序能不能继续跑", "table", null, "checkpoint 解决的是恢复，不是日志好看。", ["done", "failed", "skipped", "attempt"], ["第二步是 checkpoint。", "状态文件至少要记录 item_id、路径、状态、错误原因和更新时间。", "程序重启时先读状态，done 的跳过，failed 的按策略重试，新的任务继续进入队列。"], [["状态", "含义", "下一步"], ["pending", "等待处理", "进入队列"], ["done", "已完成", "跳过"], ["failed", "已失败", "按策略重试"], ["skipped", "不符合条件", "不再处理"]]),
      scene("executor", "并发处理", "线程池适合等待型文件任务，但提交也要有边界", "code", null, "ThreadPoolExecutor 解决等待叠加；as_completed 负责逐个收敛结果。", ["max_workers", "as_completed", "结果归档"], ["处理阶段可以用 ThreadPoolExecutor。", "注意不要一次提交几十万个 Future，而是按批次提交，配合 as_completed 逐个收敛结果。", "每个结果都写进状态表，批次完成后落盘。"], null, ["with ThreadPoolExecutor(max_workers=16) as pool:", "    futures = {pool.submit(handle_file, p): p for p in batch}", "    for fut in as_completed(futures):", "        path = futures[fut]", "        try:", "            mark_done(path, fut.result())", "        except Exception as exc:", "            mark_failed(path, exc)"]),
      scene("bad-files", "坏文件隔离", "坏文件是任务状态，不是全局失败", "table", null, "坏文件隔离解决的是长任务被单点拖垮。", ["隔离目录", "错误原因", "重试次数"], ["批量文件里一定会有坏文件。", "正确做法不是让它终止全局，而是把错误写成任务状态，并把必要样本复制到隔离目录。", "后续排查看错误分类，不要在主流程里反复卡住同一个坏文件。"], [["问题", "记录", "工具"], ["打不开", "权限/路径", "failed 状态"], ["格式不对", "magic/header", "隔离目录"], ["偶发失败", "attempt", "重试预算"], ["重复文件", "hash/item_id", "去重表"]]),
      scene("diagnose", "排查链路", "批处理排查要看进度速度和失败分布", "table", null, "只显示百分比不够，要知道卡在哪一类文件和哪一段。", ["files/sec", "failed_rate", "RSS", "last_checkpoint"], ["排查批处理时，先看 files per second 是否下降，再看 failed_rate 是否集中在某类扩展名。", "同时观察 RSS、队列长度和 last_checkpoint 时间。", "如果进度不动但 CPU 很低，可能卡在 I/O 或外部服务；如果 RSS 持续上涨，说明任务表或结果缓存没有边界。"], [["指标", "问题信号", "处理动作"], ["files/sec", "持续下降", "看 I/O 或下游"], ["failed_rate", "集中升高", "隔离坏文件"], ["RSS", "持续上涨", "缩小批次"], ["last_checkpoint", "长时间不变", "检查 writer"]]),
      scene("close", "收束", "批量任务要留下可恢复的状态", "close", ["分批", "checkpoint", "坏文件", "指标"], "本集总结：分批控制内存，checkpoint 支持恢复，坏文件隔离保护全局。", ["不是一次跑完才算成功", "能恢复才是工程化", "指标决定下一步优化"], ["最后把这一集收回来。", "批量文件处理真正要解决的是长时间运行：不要一次持有全量任务，用分批扫描控制内存；不要只写日志，用 checkpoint 支持恢复；不要让坏文件中断全局，用状态表和隔离目录收敛失败。", "排查时看 files per second、failed_rate、RSS、队列长度和 last_checkpoint，才能知道该调扫描、处理、写入还是状态落盘。"])
    ],
    articleSections: [
      ["这篇解决什么问题", "批量文件处理的重点是长时间运行后的可恢复性。程序要能跳过 done，隔离 failed，记录 skipped，并且每个批次都有 checkpoint。"],
      ["核心模板", "扫描器按批产出路径，线程池按批提交，as_completed 收敛结果，writer 统一写状态文件。不要一次性提交所有任务。"],
      ["排查链路", "进度停住时看 files/sec、failed_rate、RSS、队列长度和 last_checkpoint。不同指标指向不同问题。"]
    ]
  },
  {
    id: "ep13",
    no: "EP13",
    title: "批量语音转码与预处理",
    subtitle: "用 ffmpeg 有界命令池，把输入先标准化",
    article: "13-audio-transcode-preprocess.md",
    example: "examples/ep13/ffmpeg_command_pool.py",
    scenes: [
      scene("intro", "整体定位", "语音预处理是在稳定输入，也是在控制资源", "close", ["格式标准化", "ffmpeg", "命令池", "临时文件"], "ASR 之前的音频预处理，会同时影响识别质量和并发稳定性。", ["讲什么：批量音频预处理", "为什么需要：输入不一致", "工具：ffmpeg 命令池"], ["这一集讲批量语音转码与预处理。", "它解决的是输入不稳定：格式、采样率、声道、响度和切片方式不一致，会让后面的识别质量和并发稳定性一起波动。", "核心工具是 ffmpeg 有界命令池、临时目录管理和退出码处理。"]),
      scene("input", "问题现场", "mp3、wav、m4a 混在一起，后面每一步都会抖", "table", null, "输入不标准，ASR 阶段的错误和耗时也会变得不稳定。", ["格式混杂", "采样率不一", "响度波动"], ["同一批录音里可能有 mp3、wav、m4a，采样率不一致，声道不一致，响度也不一致。", "如果直接并发上传到 ASR，后面会同时遇到质量波动、耗时波动和失败重试。", "所以预处理的第一目标，是把输入变成可预测的标准格式。"], [["输入问题", "后果", "解决工具"], ["格式混杂", "解码失败", "ffmpeg decode"], ["采样率不一", "模型表现波动", "-ar 16000"], ["多声道", "体积和质量不稳", "-ac 1"], ["响度差异", "识别不稳定", "loudnorm"]]),
      scene("command", "命令模板", "ffmpeg 命令要固定参数，也要保留退出码", "code", null, "命令模板解决标准化，退出码和 stderr 解决定位。", ["固定采样率", "单声道", "覆盖策略"], ["ffmpeg 命令要明确输入、输出和标准化参数。", "例如转成十六千赫兹、单声道、wav，并把 stderr 和退出码记录下来。", "命令失败时，不要吞掉错误，要把它写进任务状态。"], null, ["cmd = [", "  'ffmpeg', '-y', '-i', src,", "  '-ar', '16000', '-ac', '1',", "  '-af', 'loudnorm',", "  dst", "]", "proc = subprocess.run(cmd, capture_output=True, text=True)", "if proc.returncode != 0:", "    raise RuntimeError(proc.stderr[-500:])"]),
      scene("pool", "命令池", "外部命令也需要并发上限", "table", null, "命令池解决的是 CPU、磁盘和进程数边界。", ["Semaphore", "Process count", "磁盘 I/O"], ["ffmpeg 是外部进程，不是普通 Python 函数。", "并发开太多，会同时吃 CPU、磁盘和进程表。", "用 Semaphore 或线程池控制命令数量，让转码阶段独立于网络请求阶段。"], [["资源", "问题信号", "解决工具"], ["CPU", "全核打满", "命令池上限"], ["磁盘", "读写等待升高", "降低并发"], ["进程数", "系统负载变高", "Semaphore"], ["临时文件", "目录膨胀", "tempdir 清理"]]),
      scene("temp", "临时文件", "临时目录要能清理，也要能保留失败现场", "table", null, "临时文件管理解决磁盘膨胀和失败复现。", ["workdir", "atomic rename", "failed samples"], ["预处理会制造临时文件。", "正常完成后可以原子重命名到目标目录，失败时保留必要样本和日志到隔离目录。", "这样磁盘不会无限增长，坏文件也能复现。"], [["阶段", "动作", "工具"], ["开始", "创建 workdir", "TemporaryDirectory"], ["成功", "rename 到目标", "atomic replace"], ["失败", "保留 stderr", "failed dir"], ["结束", "清理临时文件", "finally"]]),
      scene("pipeline", "流水线位置", "转码池不要和 API 请求池混在一起", "table", null, "分池解决的是资源隔离：CPU 密集和网络限流不能抢同一批 worker。", ["scan queue", "ffmpeg pool", "ASR queue"], ["在完整语音流水线里，转码池应该是单独阶段。", "扫描产生文件，ffmpeg 命令池产出标准音频，ASR 阶段再用 asyncio 限流调用接口。", "如果把转码和 API 放进同一个池，CPU 抖动会影响网络阶段，网络限流也会影响转码吞吐。"], [["阶段", "主要资源", "工具"], ["扫描", "磁盘", "批量生成器"], ["转码", "CPU/磁盘/进程", "ffmpeg 命令池"], ["ASR", "网络/API 配额", "asyncio + Semaphore"], ["写入", "文件/DB", "单写入者"]]),
      scene("diagnose", "排查链路", "音频预处理要同时看退出码、耗时和资源水位", "table", null, "只看失败数量不够，要知道失败来自输入、命令、磁盘还是容量。", ["returncode", "stderr", "duration", "disk usage"], ["排查转码阶段时，先看 returncode 分布，再抽样 stderr。", "同时记录每个文件耗时、输出大小、CPU、磁盘等待和临时目录大小。", "如果失败集中在某种格式，先修输入识别；如果耗时整体变慢，再调命令池并发。"], [["指标", "问题信号", "处理动作"], ["returncode", "集中非零", "分类 stderr"], ["duration", "整体上升", "降并发/查磁盘"], ["output_size", "异常为零", "隔离文件"], ["temp_size", "持续上涨", "清理策略"]]),
      scene("close", "收束", "音频预处理要把输入和资源都变可控", "close", ["标准格式", "有界命令池", "失败隔离", "资源水位"], "本集总结：ffmpeg 负责标准化，命令池负责边界，状态表负责恢复。", ["质量稳定", "并发稳定", "失败可定位"], ["最后把这一集收回来。", "音频预处理先解决输入不一致：格式、采样率、声道和响度要标准化。", "实现时用 ffmpeg 命令模板和有界命令池，控制 CPU、磁盘、进程数和临时文件。", "排查时看 returncode、stderr、duration、输出大小和临时目录水位，才能判断是输入坏、命令错、磁盘慢，还是并发开太高。"])
    ],
    articleSections: [
      ["这篇解决什么问题", "音频预处理既是质量步骤，也是并发边界。输入标准化以后，ASR 阶段才更容易稳定；命令池受限以后，CPU、磁盘和进程数才不会失控。"],
      ["ffmpeg 模板", "固定采样率、声道和响度参数；保留 returncode 和 stderr；失败转成任务状态，不在主流程里直接吞掉。"],
      ["排查链路", "看 returncode、stderr、duration、输出大小、CPU、磁盘等待和临时目录大小。"]
    ]
  },
  {
    id: "ep14",
    no: "EP14",
    title: "ASR/TTS API 并发实战",
    subtitle: "把服务端配额当成系统的一部分",
    article: "14-asr-tts-api-concurrency.md",
    example: "examples/ep14/asr_api_task_table.py",
    scenes: [
      scene("intro", "整体定位", "外部 API 并发，核心是尊重配额和恢复成本", "close", ["配额", "timeout", "retry", "费用账本"], "外部服务不是无限资源，客户端必须把限流、幂等和成本放进设计。", ["讲什么：ASR/TTS API", "为什么需要：429 和重复扣费", "工具：asyncio + 状态表"], ["这一集讲 ASR 和 TTS API 的并发实战。", "它解决的是外部服务边界：配额、超时、重试、费用和重复调用。", "核心工具是 asyncio 并发窗口、超时、退避、任务状态表和费用账本。"]),
      scene("incident", "问题现场", "错误率上升，可能是客户端没有控制节奏", "table", null, "API 变慢时，客户端如果继续加压，错误会被自己放大。", ["timeout", "429", "重复生成"], ["转写任务刚开始很快，几分钟后错误率上升，日志里出现 timeout 和 429。", "这时继续加并发，不一定能提高吞吐，反而会让重试和排队继续上升。", "客户端要先把服务配额当成系统容量。"], [["现象", "根因", "解决工具"], ["429", "超过配额", "限流窗口"], ["timeout", "尾延迟变长", "asyncio.timeout"], ["重复扣费", "重复提交", "idempotency_key"], ["成本失控", "无限重试", "费用账本"]]),
      scene("async-call", "调用模板", "每个请求都要有超时、状态和幂等键", "code", null, "调用模板解决的是单次请求边界，状态表解决批量恢复。", ["client", "timeout", "item_id"], ["API 调用模板里，每个任务都要带 item_id 和 idempotency_key。", "请求外面包 timeout，异常转成状态，而不是让一个任务拖垮整批。", "批量调用再通过 Semaphore 控制窗口。"], null, ["async def transcribe(item):", "    headers = {'Idempotency-Key': item.key}", "    async with sem:", "        async with asyncio.timeout(45):", "            data = await client.post('/asr', files=item.file, headers=headers)", "    return {'id': item.id, 'status': 'done', 'text': data['text']}"]),
      scene("state", "状态表", "状态表让部分失败可以继续恢复", "table", null, "状态表解决的是断点恢复和重复调用防护。", ["pending", "running", "done", "failed", "charged"], ["ASR 和 TTS 批处理不要只保存最终文本。", "任务表要记录 pending、running、done、failed、charged、attempt 和 cost。", "这样重启后能跳过已完成，定位已扣费但未落盘的任务。"], [["字段", "作用", "排查价值"], ["status", "生命周期", "恢复入口"], ["attempt", "重试次数", "防重试风暴"], ["charged", "是否计费", "查重复扣费"], ["cost", "成本", "预算控制"]]),
      scene("retry", "恢复策略", "重试要按错误分类，不按情绪分类", "table", null, "恢复策略解决的是哪些任务能再试，哪些任务必须人工处理。", ["429 backoff", "timeout retry", "bad audio failed"], ["错误分类决定恢复方式。", "429 先退避，timeout 可以少量重试，坏音频和权限问题直接 failed。", "TTS 还要特别小心重复生成，幂等键和结果缓存要一起用。"], [["错误", "处理", "工具"], ["429", "延迟重试", "exponential backoff"], ["timeout", "有限重试", "retry budget"], ["bad audio", "标记失败", "failed 状态"], ["duplicate", "读缓存", "result cache"]]),
      scene("cost", "成本控制", "费用账本也是并发控制的一部分", "table", null, "成本控制解决的是批量任务在失败和重试中继续可控。", ["预算", "token/seconds", "重复调用"], ["外部 API 的成本也是资源。", "每个任务要记录音频时长、请求次数、返回状态和估算费用。", "当失败率升高或费用超过预算，系统应该暂停或降速，而不是继续自动重试。"], [["指标", "问题信号", "处理动作"], ["cost_total", "接近预算", "暂停新任务"], ["charged_failed", "已计费未完成", "人工复核"], ["audio_seconds", "异常偏大", "切片/过滤"], ["retry_cost", "持续上涨", "收紧重试"]]),
      scene("diagnose", "排查链路", "API 并发排查要同时看状态、费用和延迟", "table", null, "只看成功率不够，还要看尾延迟、429、费用和重复任务。", ["P95", "429", "cost", "duplicate"], ["排查 API 并发时，先看成功率和错误分类，再看 P95、P99 和 429。", "接着看 charged_failed、duplicate 和 cost_total。", "如果延迟和 429 同时上涨，优先降并发窗口和拉长退避。"], [["指标", "问题信号", "工具"], ["P95/P99", "尾延迟变坏", "timeout 调整"], ["429_rate", "持续上涨", "Semaphore 降窗"], ["duplicate", "重复任务", "幂等键"], ["cost_total", "超过预算", "费用账本"]]),
      scene("close", "收束", "API 并发的关键是配额、状态和成本一起管", "close", ["限流", "状态表", "幂等", "费用账本"], "本集总结：外部服务配额是系统容量，不是异常情况。", ["先控窗口", "再控重试", "最后用账本证明"], ["最后把这一集收回来。", "ASR/TTS API 并发不能只看请求数量。", "先用 Semaphore 和 timeout 控制请求边界，再用 backoff、retry budget 和错误分类控制恢复，接着用状态表、幂等键和缓存避免重复副作用。", "上线前要用成功率、429、P95、duplicate、charged_failed 和 cost_total 验证系统是否真的稳定。"])
    ],
    articleSections: [
      ["这篇解决什么问题", "ASR/TTS API 并发要同时处理配额、错误恢复、幂等和成本。外部服务容量是系统的一部分。"],
      ["任务状态表", "记录 status、attempt、charged、cost、idempotency_key 和结果路径。这样可以恢复，也能查重复扣费。"],
      ["排查链路", "同时看成功率、错误分类、P95/P99、429、duplicate、charged_failed 和 cost_total。"]
    ]
  },
  {
    id: "ep15",
    no: "EP15",
    title: "本地模型/GPU 推理并发",
    subtitle: "管理 batch、显存和等待队列，而不是盲目多开 worker",
    article: "15-local-model-gpu-inference.md",
    example: "examples/ep15/gpu_batch_queue.py",
    scenes: [
      scene("intro", "整体定位", "GPU 并发不是把请求直接扔给显卡", "close", ["请求队列", "batch", "显存水位", "延迟预算"], "本地模型推理要调度 batch、显存和等待时间。", ["讲什么：GPU 推理并发", "为什么需要：显存和延迟冲突", "工具：有界队列 + batcher"], ["这一集讲本地模型和 GPU 推理并发。", "它解决的是资源调度：GPU 利用率、显存水位、batch 大小和请求等待时间之间的平衡。", "核心工具是有界请求队列、batcher、显存监控和延迟预算。"]),
      scene("incident", "问题现场", "GPU 利用率不稳，显存却接近满载", "table", null, "多开 worker 不一定提高吞吐，可能只是复制模型和放大显存。", ["显存满", "请求排队", "延迟上升"], ["GPU 利用率忽高忽低，显存却接近满载。", "请求队列越来越长，单个请求延迟也在上升。", "如果直接多开 worker，可能每个 worker 都加载一份模型，显存先被复制成本打满。"], [["现象", "根因", "解决工具"], ["GPU 空转", "batch 太小", "batcher"], ["显存满", "模型复制", "单模型服务"], ["延迟上升", "等待过久", "max_wait_ms"], ["OOM", "batch 过大", "显存水位"]]),
      scene("queue", "请求队列", "有界队列保护显存和延迟", "table", null, "请求队列解决入口压力，batcher 解决 GPU 吞吐。", ["maxsize", "drop/slowdown", "priority"], ["推理服务入口应该先进入有界队列。", "队列满时，可以拒绝、降级或让上游等待。", "这一步保护的是显存和延迟，而不是让请求无限排队。"], [["策略", "适合场景", "工具"], ["等待", "离线批处理", "Queue(maxsize)"], ["拒绝", "在线服务", "429/降级"], ["优先级", "实时请求", "priority queue"], ["超时", "延迟预算", "deadline"]]),
      scene("batch", "Batch 策略", "batch 提高吞吐，也会增加等待", "code", null, "batcher 解决吞吐，但 max_wait_ms 决定延迟边界。", ["batch_size", "max_wait_ms", "flush"], ["batch 不是越大越好。", "batch 太小，GPU 利用率低；batch 太大，请求等待时间上升，显存也更容易触顶。", "常见做法是同时限制 batch_size 和 max_wait_ms。"], null, ["async def batcher(queue):", "    while True:", "        first = await queue.get()", "        batch = [first]", "        deadline = now_ms() + 25", "        while len(batch) < 16 and now_ms() < deadline:", "            item = await try_get(queue, timeout=deadline)", "            if item: batch.append(item)", "        await run_model(batch)"]),
      scene("memory", "显存水位", "显存决定 batch 上限，也决定是否能多模型共存", "table", null, "显存监控解决 OOM 风险和模型加载成本判断。", ["nvidia-smi", "reserved", "allocated"], ["显存是 GPU 并发里最直接的边界。", "要区分模型常驻显存、batch 临时显存和框架缓存。", "如果显存水位已经很高，继续增大 batch 或多开进程，风险就是 OOM。"], [["指标", "问题信号", "处理动作"], ["used_memory", "接近上限", "降 batch"], ["allocated", "持续上涨", "查缓存/泄漏"], ["model_load", "启动很慢", "常驻模型"], ["OOM", "突然失败", "降并发/降 batch"]]),
      scene("offline-online", "离线与在线", "离线追吞吐，在线守延迟", "table", null, "目标不同，队列和 batch 策略也不同。", ["offline", "online", "deadline"], ["离线批处理和在线服务的策略不同。", "离线可以排队，用更大的 batch 换吞吐。", "在线要守延迟预算，batch 要小一些，还要支持超时、取消和降级。"], [["场景", "目标", "工具"], ["离线", "总吞吐", "大 batch / 队列"], ["在线", "低延迟", "max_wait_ms"], ["混合", "优先级", "优先队列"], ["过载", "保核心请求", "降级/拒绝"]]),
      scene("diagnose", "排查链路", "GPU 并发要同时看利用率、显存和队列等待", "table", null, "GPU 利用率高不等于系统健康，尾延迟和等待队列同样重要。", ["util", "memory", "queue_wait", "batch_size"], ["排查 GPU 推理时，同时看 GPU 利用率、显存、batch_size、queue_wait_ms 和 P95 延迟。", "如果利用率低但队列长，可能是 batcher 或 CPU 预处理卡住。", "如果显存接近满载，先降 batch 或减少模型副本。"], [["指标", "问题信号", "处理动作"], ["gpu_util", "忽高忽低", "调 batcher"], ["memory", "接近上限", "降 batch"], ["queue_wait", "持续上涨", "限流/扩容"], ["P95", "变差", "缩短 max_wait"]]),
      scene("close", "收束", "本地推理并发，是资源调度题", "close", ["队列控入口", "batch 控吞吐", "显存控上限", "指标控调参"], "本集总结：GPU 并发不是多开 worker，而是管理队列、batch、显存和延迟。", ["不要复制模型", "不要无限排队", "用指标调 batch"], ["最后把这一集收回来。", "本地模型并发先要承认 GPU 和显存是硬边界。", "入口用有界队列保护系统，batcher 用 batch_size 和 max_wait_ms 平衡吞吐与延迟，显存水位决定能不能继续加 batch 或多开模型。", "排查时看 gpu_util、memory、queue_wait、batch_size 和 P95，才能知道问题在入口、预处理、batch 还是显存。"])
    ],
    articleSections: [
      ["这篇解决什么问题", "本地模型推理的并发核心是调度 GPU，而不是复制模型或无限排队。"],
      ["Batch 策略", "batch_size 提高吞吐，max_wait_ms 守住延迟，显存水位决定上限。离线和在线策略不同。"],
      ["排查链路", "看 gpu_util、memory、queue_wait_ms、batch_size、P95 和 OOM。"]
    ]
  },
  {
    id: "ep16",
    no: "EP16",
    title: "实时语音流水线",
    subtitle: "把录音、VAD、上传、识别放进延迟预算",
    article: "16-realtime-audio-pipeline.md",
    example: "examples/ep16/realtime_audio_pipeline.py",
    scenes: [
      scene("intro", "整体定位", "实时语音不是离线文件处理的缩短版", "close", ["ring buffer", "VAD", "streaming ASR", "latency budget"], "实时系统要在延迟预算里协作，不能无限排队。", ["讲什么：低延迟流水线", "为什么需要：边录边处理", "工具：ring buffer / asyncio.Queue"], ["这一集讲实时语音流水线。", "它解决的是低延迟协作：录音还在继续，VAD、上传、识别和界面回写已经在同时推进。", "核心工具是 ring buffer、VAD 分片、有界队列、延迟预算和积压降级。"]),
      scene("timeline", "执行轨迹", "每个阶段都只能占用一小段预算", "table", null, "实时语音的问题不是总耗时，而是每一片音频能不能及时通过。", ["采集", "VAD", "上传", "识别", "回写"], ["离线文件可以排队，实时语音不行。", "一段音频如果晚到太久，即使最终识别正确，体验也已经失败。", "所以每个阶段都要有预算：采集、VAD、上传、识别和回写。"], [["阶段", "预算信号", "工具"], ["采集", "buffer_ms", "ring buffer"], ["VAD", "chunk_ms", "短窗口"], ["上传", "network_ms", "async stream"], ["识别", "partial_delay", "streaming ASR"], ["回写", "ui_delay", "增量结果"]]),
      scene("buffer", "Ring Buffer", "采集线程只写入缓冲，不做重活", "code", null, "ring buffer 解决采集稳定性，避免重处理阻塞录音。", ["append audio", "read chunk", "drop policy"], ["采集阶段要尽量轻。", "录音线程只把音频帧写进 ring buffer，不做转码、网络或模型推理。", "后续阶段按时间片读取，避免重任务阻塞采集。"], null, ["class RingBuffer:", "    def push(self, frame):", "        self.frames.append(frame)", "        self.trim_to(max_ms=2000)", "", "async def capture_loop(buffer):", "    while recording:", "        frame = await mic.read(20)", "        buffer.push(frame)"]),
      scene("vad", "VAD 分片", "VAD 决定什么时候把声音变成任务", "table", null, "VAD 解决的是减少无效上传和控制切片边界。", ["speech start", "speech end", "silence"], ["VAD 的作用不是提高并发数，而是决定哪些音频值得进入后续链路。", "它把连续声音切成片段，同时过滤长静音。", "片段太短，上下文不足；片段太长，延迟会升高。"], [["参数", "过小后果", "过大后果"], ["chunk_ms", "调用太频繁", "延迟升高"], ["silence_ms", "切得太碎", "等待太久"], ["max_segment", "上下文不足", "片段过长"], ["energy_threshold", "误触发", "漏语音"]]),
      scene("queues", "有界队列", "实时队列满了，不能只等", "table", null, "实时背压要有降级策略，因为无限等待本身就是失败。", ["drop old", "降采样", "暂停上传"], ["实时系统里的背压和离线批处理不同。", "队列满了不能只等，因为等待会直接增加延迟。", "常见策略是丢弃过旧片段、降低质量、暂停非关键任务或提示上游降速。"], [["积压位置", "问题", "处理动作"], ["VAD 后", "上传慢", "合并/丢旧片"], ["ASR 前", "识别慢", "降级模型"], ["回写前", "UI 慢", "只保留最新"], ["全局", "预算超限", "停止非关键任务"]]),
      scene("mixed", "混合模型", "实时语音通常混合线程、协程和队列", "table", null, "不同阶段选不同工具，目标是延迟预算稳定。", ["线程采集", "async 上传", "模型队列"], ["实时语音不是只用一种并发模型。", "采集可能在独立线程，上传适合 asyncio，本地模型可能用 GPU batch 队列，回写还要考虑 UI 线程。", "关键是阶段边界清楚，数据和状态沿队列流动。"], [["阶段", "适合工具", "原因"], ["采集", "线程/ring buffer", "稳定读音频"], ["上传", "asyncio", "等待网络"], ["本地模型", "batch queue", "管理 GPU"], ["回写", "事件队列", "避免阻塞界面"]]),
      scene("diagnose", "排查链路", "实时排查要看端到端延迟，也要看分段预算", "table", null, "平均延迟没用，P95 和积压时间才暴露体验问题。", ["E2E latency", "chunk lag", "queue_wait", "drop_count"], ["实时语音排查先看端到端延迟，再拆成采集延迟、VAD 延迟、上传延迟、识别延迟和回写延迟。", "同时看 queue_wait、drop_count 和 partial result delay。", "如果 P95 超预算，优先找最长阶段，而不是盲目增加并发。"], [["指标", "问题信号", "处理动作"], ["E2E P95", "超预算", "拆阶段"], ["queue_wait", "持续上涨", "降级/丢旧"], ["drop_count", "升高", "查下游"], ["partial_delay", "变长", "调 ASR/网络"]]),
      scene("close", "收束", "实时语音的目标，是在预算内持续流动", "close", ["采集轻量", "VAD 分片", "队列有界", "过载降级"], "本集总结：实时语音不能无限排队，要在延迟预算内协作。", ["离线追吞吐", "实时守延迟", "过载要降级"], ["最后把这一集收回来。", "实时语音不是离线文件处理的加速版，而是多阶段在延迟预算内协作。", "采集线程保持轻量，ring buffer 保存短窗口；VAD 把声音变成片段；上传和识别通过有界队列推进；过载时要丢旧片、降级或暂停非关键任务。", "排查时看 E2E P95、queue_wait、drop_count 和 partial_delay，才能判断体验问题来自哪一段。"])
    ],
    articleSections: [
      ["这篇解决什么问题", "实时语音的核心是延迟预算。任务不能无限排队，因为等待本身就是失败。"],
      ["流水线结构", "采集线程写 ring buffer，VAD 分片，async 上传，ASR 返回增量结果，UI 回写只保留最新状态。"],
      ["排查链路", "看 E2E P95、分段延迟、queue_wait、drop_count 和 partial_delay。"]
    ]
  },
  {
    id: "ep17",
    no: "EP17",
    title: "性能观测与压测",
    subtitle: "别只看平均耗时，用证据证明并发真的变好",
    article: "17-observability-benchmark.md",
    example: "examples/ep17/concurrency_benchmark.py",
    scenes: [
      scene("intro", "整体定位", "并发优化必须用指标证明", "close", ["throughput", "P95", "error_rate", "resource"], "平均耗时下降，不代表系统变稳。", ["讲什么：观测和压测", "为什么需要：避免只优化好看的数字", "工具：benchmark / 指标面板"], ["这一集讲性能观测与压测。", "它解决的是验证问题：并发改造以后，哪里真的变快，哪里只是把压力挪走了。", "核心工具是 benchmark、吞吐、P95、错误率、队列长度和资源水位。"]),
      scene("bad-metric", "常见误判", "平均耗时下降，P95 和错误率可能变差", "table", null, "单一指标会隐藏尾部延迟、失败和资源占用。", ["avg", "P95", "errors", "CPU/RSS"], ["改成并发后，平均耗时可能下降。", "但如果 P95 变差、错误率上升、内存持续上涨，这次优化就没有完成。", "并发验证不能只看一个好看的数字。"], [["只看", "可能漏掉", "补充指标"], ["avg", "尾部延迟", "P95/P99"], ["throughput", "错误率", "error_rate"], ["成功数", "重试成本", "retry_count"], ["耗时", "资源上限", "CPU/RSS/GPU"]]),
      scene("benchmark", "Benchmark 模板", "压测要有对照组、固定输入和重复运行", "code", null, "benchmark 解决的是可比较，而不是跑一次感觉快。", ["baseline", "variant", "repeat"], ["压测要先有基线。", "固定输入数据、并发参数和运行环境，再对比串行、线程池、asyncio、进程池或队列版本。", "每组要重复运行，记录分布，不只记录一次耗时。"], null, ["def run_case(name, worker_count):", "    started = time.perf_counter()", "    results = execute(worker_count)", "    elapsed = time.perf_counter() - started", "    return {", "        'name': name,", "        'throughput': len(results) / elapsed,", "        'p95': percentile([r.latency for r in results], 95),", "        'errors': sum(r.failed for r in results),", "    }"]),
      scene("metrics", "指标口径", "吞吐、尾延迟、错误率要一起看", "table", null, "指标口径解决的是判断标准：快、稳、省资源必须同时成立。", ["吞吐", "P95/P99", "错误率", "队列长度"], ["并发验证至少有四组指标。", "吞吐看单位时间完成多少任务，P95 和 P99 看尾部体验，错误率看稳定性，队列长度和资源水位看压力是否被转移。", "这些指标要一起看。"], [["指标", "回答的问题", "工具"], ["throughput", "完成速度", "计数/时间"], ["P95/P99", "尾部延迟", "latency list"], ["error_rate", "稳定性", "错误分类"], ["qsize", "压力位置", "队列监控"]]),
      scene("resource", "资源观测", "系统资源告诉你瓶颈有没有被转移", "table", null, "资源观测解决的是并发优化有没有把压力推到别处。", ["CPU", "RSS", "disk I/O", "network", "GPU"], ["如果吞吐变高，但内存持续上涨，优化可能只是延后崩溃。", "如果 CPU 很低但队列很长，可能卡在 I/O、API 或锁。", "资源观测要和业务指标放在同一张表里。"], [["资源", "问题信号", "处理动作"], ["CPU", "低且慢", "查 I/O/锁/API"], ["RSS", "持续上涨", "查队列/缓存"], ["disk", "等待升高", "降文件并发"], ["GPU", "利用率波动", "调 batch"]]),
      scene("experiment", "对照实验", "每次只改一个关键参数", "table", null, "对照实验解决的是因果判断，避免同时改太多无法解释。", ["max_workers", "queue_size", "timeout", "batch_size"], ["调参时一次只改一个关键参数。", "例如固定输入和下游服务，分别调整 max_workers、queue_size、timeout 或 batch_size。", "如果同时改很多东西，即使结果变好，也很难知道原因。"], [["参数", "观察指标", "判断"], ["max_workers", "吞吐/P95", "是否过载"], ["queue_size", "qsize/RSS", "是否积压"], ["timeout", "错误率/P95", "边界是否合适"], ["batch_size", "吞吐/延迟", "GPU 策略"]]),
      scene("diagnose", "排查链路", "压测结果要能指向下一步动作", "table", null, "指标不是摆设，它应该告诉你该降并发、分阶段、限流还是扩容。", ["avg down", "P95 up", "errors up", "RSS up"], ["看压测结果时，把现象翻译成动作。", "平均下降但 P95 上升，说明尾部更差；吞吐上升但错误率上升，说明下游过载；RSS 上升，说明队列或结果缓存没有边界。", "每个指标都要能指向下一步。"], [["现象", "含义", "下一步"], ["avg 降 P95 升", "尾部恶化", "限流/拆阶段"], ["吞吐升错误升", "下游过载", "降并发/退避"], ["RSS 升", "积压失控", "有界队列"], ["CPU 低 qsize 高", "下游慢", "定位阶段"]]),
      scene("close", "收束", "并发优化要用证据闭环", "close", ["基线", "指标", "对照", "动作"], "本集总结：没有观测的并发优化，很容易只优化了平均值。", ["先建立基线", "再做对照", "最后用指标决定动作"], ["最后把这一集收回来。", "并发优化不是改完代码就结束，而是用证据证明系统更快、更稳。", "先建立 baseline，再固定输入做对照实验；同时看 throughput、P95/P99、error_rate、qsize、CPU、RSS、磁盘、网络和 GPU。", "结果必须能指向动作：降并发、加背压、拆阶段、调 batch，或者承认瓶颈在外部服务。"])
    ],
    articleSections: [
      ["这篇解决什么问题", "并发优化需要证据闭环。平均耗时下降不够，必须同时看尾延迟、错误率和资源水位。"],
      ["Benchmark 模板", "固定输入、建立 baseline、重复运行、记录 throughput、P95/P99、error_rate、资源占用。"],
      ["排查链路", "把指标翻译成动作：降并发、限流、拆阶段、调 batch、扩容或优化下游。"]
    ]
  },
  {
    id: "ep18",
    no: "EP18",
    title: "GIL、free-threading 与未来选型",
    subtitle: "运行时会变，工程判断顺序不会变",
    article: "18-gil-free-threading-future.md",
    example: "examples/ep18/runtime_decision_table.py",
    scenes: [
      scene("intro", "整体定位", "讨论 GIL 之前，先回到任务瓶颈", "close", ["GIL", "释放 GIL", "free-threading", "选型顺序"], "Python 运行时在演进，但并发选型仍要先看瓶颈。", ["讲什么：运行时边界", "为什么需要：避免过度简化", "工具：决策表"], ["最后一集讲 GIL、free-threading 和未来选型。", "它解决的是长期判断：Python 运行时会变化，但工程瓶颈不会凭空消失。", "讨论线程能不能并行之前，仍然要先判断任务是在等 I/O、算 Python 字节码、跑 C 扩展，还是调用外部服务。"]),
      scene("gil", "GIL 边界", "默认 CPython 下，纯 Python CPU 线程通常不能多核并行", "table", null, "GIL 影响的是 Python 字节码执行，不等于线程在所有场景都没用。", ["I/O thread", "CPU Python", "C extension"], ["默认 CPython 里，GIL 会让同一时刻通常只有一个线程执行 Python 字节码。", "所以纯 Python CPU 密集任务放进线程池，未必能用上多个核心。", "但 I/O 等待、外部命令和释放 GIL 的 C 扩展，是不同情况。"], [["任务类型", "线程是否有用", "更合适工具"], ["I/O 等待", "有用", "ThreadPool/asyncio"], ["纯 Python CPU", "有限", "ProcessPool"], ["NumPy/音频库", "看是否释放 GIL", "实测"], ["外部命令", "有用但要限流", "命令池"]]),
      scene("released", "释放 GIL 的库", "很多性能来自原生库，不来自 Python 线程本身", "table", null, "释放 GIL 的库要实测，因为不同函数行为不同。", ["NumPy", "PyTorch", "ffmpeg", "native code"], ["很多音频和模型处理并不是纯 Python 在算。", "NumPy、PyTorch、音频编解码和 ffmpeg 可能在原生代码里工作，有些路径会释放 GIL 或使用内部线程池。", "这时不要只凭经验判断，要用 CPU 利用率和 speedup 实测。"], [["工具", "风险", "验证"], ["NumPy", "内部线程池", "CPU/耗时"], ["PyTorch", "GPU/CPU 混合", "显存/吞吐"], ["ffmpeg", "外部进程", "进程数/磁盘"], ["音频库", "行为差异", "小基准"]]),
      scene("free-threading", "Free-threading", "free-threaded 构建提高上限，也带来兼容边界", "table", null, "free-threading 解决一部分线程并行限制，但不替代工程控制。", ["Python 3.13+", "experimental", "compatibility"], ["free-threaded CPython 让线程并行有了新的可能。", "但它不是一个开关就让所有程序自动变快。", "第三方扩展、线程安全、内存模型和部署环境，都需要逐步验证。"], [["变化", "机会", "注意"], ["无 GIL 构建", "CPU 线程并行", "兼容性"], ["扩展生态", "逐步适配", "实测"], ["共享状态", "更真实并行", "锁和数据结构"], ["部署", "版本差异", "灰度验证"]]),
      scene("decision", "选型顺序", "未来选型仍然从瓶颈、库生态和验证开始", "code", null, "决策表解决的是长期迁移：先看瓶颈，再选模型，再压测。", ["bottleneck", "library", "risk", "benchmark"], ["不管运行时怎么演进，选型顺序都应该稳定。", "先判断瓶颈，再看库生态是否支持异步、释放 GIL 或 GPU batch，然后评估失败模型和资源边界，最后用 benchmark 验证。", "不要从工具名字开始倒推架构。"], null, ["def choose_model(task):", "    if task.waits_on_network:", "        return 'asyncio + limit'", "    if task.waits_on_files_or_commands:", "        return 'thread/command pool + queue'", "    if task.cpu_python_heavy:", "        return 'process pool or free-threaded test'", "    if task.gpu_inference:", "        return 'batch queue + gpu metrics'", "    return 'measure first'"]),
      scene("migration", "迁移策略", "新运行时要小范围验证，不要全局赌一把", "table", null, "迁移策略解决的是兼容风险和收益验证。", ["baseline", "canary", "fallback", "compat"], ["尝试新运行时时，先选边界清楚的任务做基线。", "记录当前吞吐、P95、错误率和资源占用，再用小范围 canary 比较。", "如果扩展库、部署镜像或线程安全出现问题，要有回退路径。"], [["步骤", "目标", "工具"], ["建立基线", "知道当前表现", "benchmark"], ["小范围试点", "控制风险", "canary"], ["兼容检查", "发现扩展问题", "依赖清单"], ["回退方案", "降低风险", "feature flag"]]),
      scene("diagnose", "排查链路", "运行时变化也要用指标说话", "table", null, "不要用口号判断 GIL，要用 CPU、speedup、错误和兼容性验证。", ["CPU per core", "speedup", "race", "extension"], ["排查运行时选型时，看每核 CPU、speedup、P95、错误率和扩展兼容。", "如果线程数增加但 speedup 不变，可能仍然卡在 GIL、锁、I/O 或下游服务。", "如果 speedup 变好但错误率上升，要重新审视共享状态。"], [["指标", "问题信号", "处理动作"], ["CPU/core", "未多核", "查 GIL/锁/I/O"], ["speedup", "无提升", "换模型"], ["error_rate", "上升", "查线程安全"], ["compat", "扩展失败", "回退/替换"]]),
      scene("close", "收束", "运行时会变，工程顺序不会变", "close", ["先看瓶颈", "再选模型", "限制压力", "验证结果"], "全系列总结：线程、协程、进程和队列，最终都是资源调度工具。", ["不是记工具名", "而是会判断", "能迁移到真实项目"], ["最后把整个系列收回来。", "GIL、free-threading、子解释器和第三方库都会影响 Python 并发的上限。", "但工程判断的顺序不会变：先看瓶颈，再选模型，再限制压力，再验证结果。", "能把这个顺序走完整，线程、协程、进程、队列、语音流水线和压测指标，就不再是一堆分散技巧，而是一套可以迁移到真实项目里的调度能力。"])
    ],
    articleSections: [
      ["这篇解决什么问题", "GIL 和 free-threading 容易被口号化。文章把它放回工程选型：先看任务瓶颈，再看库生态和运行时边界。"],
      ["选型顺序", "I/O 等待优先考虑 asyncio 或线程池；纯 Python CPU 任务考虑进程池或 free-threaded 验证；GPU 推理考虑 batch queue。"],
      ["迁移验证", "建立 baseline，小范围 canary，检查扩展兼容、线程安全、speedup、P95 和错误率。"]
    ]
  }
];

function scene(id, chapter, title, visual, nodes, evidence, detail, narration, rows, code) {
  const item = { id, chapter, title, visual, evidence, detail, narration };
  if (nodes) item.nodes = nodes;
  if (rows) {
    item.headers = rows[0];
    item.rows = rows.slice(1);
  }
  if (code) item.code = code;
  item.supports = makeSupports(item);
  return item;
}

function makeSupports(item) {
  const candidates = [...(item.nodes || []), ...(item.detail || [])].slice(0, 4);
  while (candidates.length < 4) candidates.push(item.chapter);
  return candidates.map((value) => ({
    title: value,
    body: supportBody(value),
    keywords: value.match(/[A-Za-z0-9_+.()-]+|[\u4e00-\u9fff]{2,}/gu)?.slice(0, 4) || [value]
  }));
}

function supportBody(value) {
  const map = [
    "对应当前问题的判断点和工具边界",
    "用于把失败、等待或资源压力显性化",
    "落到代码时要配合状态记录和指标",
    "排查时先看信号，再决定调参方向"
  ];
  return map[Math.abs(hash(value)) % map.length];
}

function hash(text) {
  return [...String(text)].reduce((sum, char) => sum + char.codePointAt(0), 0);
}

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

function videoDataSource(ep) {
  return `export default ${JSON.stringify(
    { id: ep.id, no: ep.no, title: ep.title, subtitle: ep.subtitle, scenes: ep.scenes },
    null,
    2
  )};\n`;
}

function articleSource(ep) {
  const example = ep.example;
  const sections = ep.articleSections
    .map(([title, body]) => `## ${title}\n\n${body}\n`)
    .join("\n");
  return `# ${ep.title}：${ep.subtitle}\n\n> 对应视频：${ep.no}《${ep.title}》  \n> 本地视频：\`output/${ep.id}.mp4\`  \n> 本地脚本：\`${ep.id}/script.md\`  \n> 最后核验：2026-08-01\n\n这篇文章是视频的工程展开版。视频负责建立问题现场、工具选择和排查链路；文章补充代码模板、状态字段、指标口径和落地检查清单。\n\n${sections}\n## 示例代码\n\n完整示例见：\n\n\`${example}\`\n\n运行：\n\n\`\`\`bash\npython3 ${example}\n\`\`\`\n\n## 问题、解决方式和工具\n\n| 问题 | 解决方式 | 工具 |\n| --- | --- | --- |\n${ep.scenes
    .filter((s) => s.visual === "table")
    .slice(0, 4)
    .map((s) => `| ${s.title} | ${s.evidence} | ${s.detail.join(" / ")} |`)
    .join("\n")}\n\n## 实战检查清单\n\n- 入口是否有容量边界，而不是无限提交。\n- 任务是否有状态字段，失败是否能恢复。\n- 每个重试是否有上限、退避和幂等保护。\n- 是否记录吞吐、P95、错误率、队列长度和关键资源水位。\n- 排查结果是否能指向具体动作：降并发、拆阶段、调 batch、隔离坏文件或回退方案。\n\n## 结尾总结\n\n${ep.scenes.at(-1).narration.join("\n\n")}\n`;
}

const examples = {
  ep11: `import asyncio\nimport random\n\nclass Retryable(Exception):\n    pass\n\nasync def fake_call(item):\n    await asyncio.sleep(0.05)\n    if random.random() < 0.15:\n        raise Retryable('429 or timeout')\n    return {'id': item, 'status': 'done'}\n\nasync def call_with_retry(item, sem, attempts=3):\n    for attempt in range(1, attempts + 1):\n        try:\n            async with sem:\n                async with asyncio.timeout(1):\n                    return await fake_call(item)\n        except Retryable as exc:\n            if attempt == attempts:\n                return {'id': item, 'status': 'failed', 'error': str(exc), 'attempt': attempt}\n            await asyncio.sleep(0.1 * 2 ** (attempt - 1))\n\nasync def main():\n    sem = asyncio.Semaphore(8)\n    results = await asyncio.gather(*(call_with_retry(i, sem) for i in range(30)))\n    print(results[:5], '...', len(results))\n\nasyncio.run(main())\n`,
  ep12: `from concurrent.futures import ThreadPoolExecutor, as_completed\nfrom pathlib import Path\nimport json\nimport time\n\nSTATE = Path('batch_state.json')\n\ndef load_state():\n    return json.loads(STATE.read_text()) if STATE.exists() else {}\n\ndef save_state(state):\n    STATE.write_text(json.dumps(state, ensure_ascii=False, indent=2))\n\ndef iter_batches(root, size=100):\n    batch = []\n    for path in Path(root).rglob('*'):\n        if path.is_file():\n            batch.append(path)\n        if len(batch) >= size:\n            yield batch\n            batch = []\n    if batch:\n        yield batch\n\ndef handle_file(path):\n    time.sleep(0.01)\n    return {'bytes': path.stat().st_size}\n\ndef run(root='.'):\n    state = load_state()\n    with ThreadPoolExecutor(max_workers=8) as pool:\n        for batch in iter_batches(root, 50):\n            todo = [p for p in batch if state.get(str(p), {}).get('status') != 'done']\n            futures = {pool.submit(handle_file, p): p for p in todo}\n            for fut in as_completed(futures):\n                path = futures[fut]\n                try:\n                    state[str(path)] = {'status': 'done', 'result': fut.result()}\n                except Exception as exc:\n                    state[str(path)] = {'status': 'failed', 'error': repr(exc)}\n            save_state(state)\n\nif __name__ == '__main__':\n    run()\n`,
  ep13: `import subprocess\nfrom concurrent.futures import ThreadPoolExecutor, as_completed\nfrom pathlib import Path\n\n\ndef transcode(src, dst_dir='normalized'):\n    src = Path(src)\n    dst = Path(dst_dir) / (src.stem + '.wav')\n    dst.parent.mkdir(exist_ok=True)\n    cmd = ['ffmpeg', '-y', '-i', str(src), '-ar', '16000', '-ac', '1', str(dst)]\n    proc = subprocess.run(cmd, capture_output=True, text=True)\n    if proc.returncode != 0:\n        raise RuntimeError(proc.stderr[-500:])\n    return dst\n\n\ndef run(paths, workers=3):\n    with ThreadPoolExecutor(max_workers=workers) as pool:\n        futures = {pool.submit(transcode, p): p for p in paths}\n        for fut in as_completed(futures):\n            src = futures[fut]\n            try:\n                print('done', src, '->', fut.result())\n            except Exception as exc:\n                print('failed', src, exc)\n`,
  ep14: `import asyncio\nfrom dataclasses import dataclass, asdict\n\n@dataclass\nclass Task:\n    id: str\n    path: str\n    attempt: int = 0\n    status: str = 'pending'\n    charged: bool = False\n    cost: float = 0.0\n\nasync def fake_api(task):\n    await asyncio.sleep(0.05)\n    return {'text': f'transcript for {task.path}', 'cost': 0.01}\n\nasync def transcribe(task, sem):\n    task.attempt += 1\n    task.status = 'running'\n    try:\n        async with sem:\n            async with asyncio.timeout(2):\n                result = await fake_api(task)\n        task.status = 'done'\n        task.charged = True\n        task.cost += result['cost']\n    except Exception:\n        task.status = 'failed'\n    return task\n\nasync def main():\n    sem = asyncio.Semaphore(5)\n    tasks = [Task(str(i), f'audio-{i}.wav') for i in range(20)]\n    done = await asyncio.gather(*(transcribe(t, sem) for t in tasks))\n    print([asdict(x) for x in done[:3]])\n\nasyncio.run(main())\n`,
  ep15: `import asyncio\nimport time\n\nasync def run_model(batch):\n    await asyncio.sleep(0.03 + 0.005 * len(batch))\n    return [f'result:{x}' for x in batch]\n\nasync def batcher(queue, batch_size=8, max_wait_ms=25):\n    while True:\n        item = await queue.get()\n        batch = [item]\n        deadline = time.perf_counter() + max_wait_ms / 1000\n        while len(batch) < batch_size:\n            timeout = max(0, deadline - time.perf_counter())\n            if timeout == 0:\n                break\n            try:\n                batch.append(await asyncio.wait_for(queue.get(), timeout))\n            except asyncio.TimeoutError:\n                break\n        print(await run_model(batch))\n        for _ in batch:\n            queue.task_done()\n\nasync def main():\n    queue = asyncio.Queue(maxsize=64)\n    worker = asyncio.create_task(batcher(queue))\n    for i in range(20):\n        await queue.put(i)\n    await queue.join()\n    worker.cancel()\n\nasyncio.run(main())\n`,
  ep16: `import asyncio\nfrom collections import deque\n\nclass RingBuffer:\n    def __init__(self, max_frames=100):\n        self.frames = deque(maxlen=max_frames)\n    def push(self, frame):\n        self.frames.append(frame)\n    def read_latest(self, n):\n        return list(self.frames)[-n:]\n\nasync def capture(buffer, chunks):\n    for i in range(chunks):\n        await asyncio.sleep(0.02)\n        buffer.push(f'frame-{i}')\n\nasync def vad(buffer, out_q):\n    for _ in range(10):\n        await asyncio.sleep(0.1)\n        chunk = buffer.read_latest(5)\n        if chunk:\n            await out_q.put({'audio': chunk, 'deadline_ms': 500})\n\nasync def uploader(in_q):\n    while True:\n        item = await in_q.get()\n        await asyncio.sleep(0.05)\n        print('partial result', item['audio'][-1])\n        in_q.task_done()\n\nasync def main():\n    buffer = RingBuffer()\n    q = asyncio.Queue(maxsize=4)\n    worker = asyncio.create_task(uploader(q))\n    await asyncio.gather(capture(buffer, 60), vad(buffer, q))\n    await q.join()\n    worker.cancel()\n\nasyncio.run(main())\n`,
  ep17: `import statistics\nimport time\nfrom dataclasses import dataclass\n\n@dataclass\nclass Result:\n    latency: float\n    failed: bool = False\n\ndef percentile(values, p):\n    values = sorted(values)\n    index = int((len(values) - 1) * p / 100)\n    return values[index]\n\ndef execute(worker_count):\n    results = []\n    for i in range(100):\n        started = time.perf_counter()\n        time.sleep(0.001)\n        results.append(Result(time.perf_counter() - started, failed=(i % 37 == 0)))\n    return results\n\ndef run_case(name, worker_count):\n    started = time.perf_counter()\n    results = execute(worker_count)\n    elapsed = time.perf_counter() - started\n    latencies = [r.latency for r in results]\n    return {\n        'name': name,\n        'throughput': len(results) / elapsed,\n        'avg': statistics.mean(latencies),\n        'p95': percentile(latencies, 95),\n        'errors': sum(r.failed for r in results),\n    }\n\nprint(run_case('baseline', 1))\n`,
  ep18: `def choose_model(task):\n    if task.get('waits_on_network'):\n        return 'asyncio + Semaphore + timeout'\n    if task.get('waits_on_files_or_commands'):\n        return 'ThreadPoolExecutor or command pool + Queue'\n    if task.get('cpu_python_heavy'):\n        return 'ProcessPoolExecutor or free-threaded CPython experiment'\n    if task.get('native_library'):\n        return 'measure GIL release and internal thread pool first'\n    if task.get('gpu_inference'):\n        return 'batch queue + GPU metrics'\n    return 'measure bottleneck before choosing'\n\ncases = [\n    {'waits_on_network': True},\n    {'cpu_python_heavy': True},\n    {'gpu_inference': True},\n]\nfor case in cases:\n    print(case, '=>', choose_model(case))\n`
};

for (const ep of episodes) {
  write(path.join(ROOT, ep.id, "video-data.mjs"), videoDataSource(ep));
  write(path.join(ROOT, "articles", ep.article), articleSource(ep));
  write(path.join(ROOT, ep.example), examples[ep.id]);
}

const status = `# 制作状态\n\n## 当前目标\n\n- 全部内容规划：完成。\n- 正式单集视频：EP00-EP18 已完成本地脚本、博客入口、示例代码、视频工程数据和渲染产物。\n- 发布状态：本地制作完成，未上传、未发布。\n\n## 已完成\n\n| 类别 | 范围 | 文件 |\n| --- | --- | --- |\n| 系列规划 | EP00-EP18 | \`series-plan.md\`、\`episode-cards.md\`、\`coverage-matrix.md\` |\n| 图文协同 | EP00-EP18 | \`blog-video-plan.md\` |\n| 全内容蓝图 | EP00-EP18 | \`full-series-content-plan.md\` |\n| 视频脚本 | EP00-EP18 | \`ep00/script.md\` 到 \`ep18/script.md\` |\n| 配套博客 | EP00-EP18 | \`articles/00-*.md\` 到 \`articles/18-*.md\` |\n| 示例代码 | EP00、EP04-EP18 | \`examples/ep*/\` |\n| 本地视频 | EP00-EP18 | \`output/ep00.mp4\` 到 \`output/ep18.mp4\`，EP10 另保留 \`output/ep10-producer-consumer-task-queue.mp4\` |\n| QA 素材 | EP00-EP18 | \`generated/ep*/contact-sheet-midpoints.jpg\`、\`generated/ep*/sync-check/sync-keyword-sheet.jpg\` |\n\n## 内容标准\n\n- 每集开头先说明主题是什么、解决什么问题、为什么需要，再进入示例和概念。\n- 每个问题都配套解决方式和工具：如 Semaphore、Queue、timeout、backoff、checkpoint、ffmpeg、ProcessPoolExecutor、GPU batch、benchmark 等。\n- 博客包含本地视频入口和脚本入口，并比视频补充更多模板、状态字段、排查链路和检查清单。\n\n## 发布状态\n\n当前仅本地完成。发布前还需要单独准备标题、简介、标签、封面、合集顺序和平台上传操作。\n`;

write(path.join(ROOT, "production-status.md"), status);

console.log(`Generated ${episodes.length} remaining episodes`);

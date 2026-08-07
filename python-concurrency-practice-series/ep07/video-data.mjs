export default {
  id: "ep07",
  no: "EP07",
  title: "异步任务编排",
  subtitle: "成功、失败、超时和取消怎么收束",
  scenes: [
    {
      id: "intro",
      chapter: "整体定位",
      title: "异步系统难的不是启动任务，而是收束任务",
      visual: "close",
      nodes: ["success", "failed", "timeout", "cancelled"],
      evidence: "十个请求一起发出，其中一个超时，系统要决定继续、重试、取消还是整组失败。",
      detail: ["讲什么：Task 生命周期", "为什么需要：避免后台异常和悬挂任务", "从批量 ASR 请求进入"],
      supports: [
        { title: "成功", body: "结果要及时落盘，避免全部攒到最后", keywords: ["成功", "落盘"] },
        { title: "失败", body: "异常要被读取，并绑定到输入 item_id", keywords: ["失败", "异常"] },
        { title: "超时", body: "用 asyncio.timeout 或 wait_for 设置边界", keywords: ["超时", "timeout"] },
        { title: "取消", body: "任务已经没有意义时要 cancel 并清理资源", keywords: ["取消", "cancel"] }
      ],
      narration: [
        "异步系统真正复杂的地方，不是把任务启动起来。",
        "十个 ASR 请求一起发出，其中一个超时，另外九个该继续、重试、取消，还是一起失败？",
        "如果只创建 Task，却没有收集结果、读取异常和处理取消，问题就会躲在后台。",
        "这一集把异步任务的成功、失败、超时和取消放到同一条编排链路里。"
      ]
    },
    {
      id: "start-vs-manage",
      chapter: "启动与管理",
      title: "create_task 只负责启动，不负责替你收尾",
      visual: "code",
      code: [
        "tasks = [asyncio.create_task(call_asr(x)) for x in items]",
        "",
        "for task in asyncio.as_completed(tasks):",
        "    try:",
        "        result = await task",
        "        await save_result(result)",
        "    except Exception as exc:",
        "        await mark_failed(exc)"
      ],
      evidence: "create_task 之后，必须有人等待任务、读取异常、保存结果和释放资源。",
      detail: ["create_task 启动 ASR Task", "as_completed 逐个收集成功结果", "异常写入状态表"],
      supports: [
        { title: "create_task", body: "把 coroutine 交给事件循环调度", keywords: ["create_task", "Task"] },
        { title: "as_completed", body: "谁先完成就先处理谁，适合流式落盘", keywords: ["as_completed", "落盘"] },
        { title: "异常", body: "await task 时读取异常，不让异常藏在后台", keywords: ["异常", "await"] },
        { title: "状态表", body: "失败原因和 item_id 写入状态表，方便重试", keywords: ["状态表", "item_id"] }
      ],
      narration: [
        "create_task 只是把协程交给事件循环调度，不负责替你收尾。",
        "任务启动后，还要有人等待它、读取异常、保存结果和释放资源。",
        "批量 ASR 这种独立任务，常用 as_completed 谁先完成就先处理谁。",
        "成功结果可以先落盘；异常也要绑定 item_id 写入状态表，后续才知道该重试哪一条。"
      ]
    },
    {
      id: "tool-map",
      chapter: "工具地图",
      title: "不同编排工具，解决不同收束问题",
      visual: "table",
      headers: ["工具", "解决的问题", "适合场景"],
      rows: [
        ["gather", "等待一组任务汇总结果", "结果要一起返回"],
        ["as_completed", "完成一个处理一个", "批量 API 流式落盘"],
        ["TaskGroup", "结构化生命周期", "同组任务互相关联"],
        ["asyncio.timeout", "限制等待时间", "外部服务可能卡住"]
      ],
      evidence: "编排不是固定套路；先看结果是否独立、失败是否传播、是否需要部分成功。",
      detail: ["gather 汇总", "as_completed 流式", "TaskGroup 结构化", "timeout/wait_for 设边界"],
      supports: [
        { title: "gather", body: "所有任务都完成后再拿结果", keywords: ["gather"] },
        { title: "as_completed", body: "适合谁先好谁先写入", keywords: ["as_completed"] },
        { title: "TaskGroup", body: "一组任务形成清晰生命周期", keywords: ["TaskGroup"] },
        { title: "timeout", body: "避免任务永久等待外部服务", keywords: ["timeout", "外部服务"] }
      ],
      narration: [
        "异步编排不是固定套路，工具要跟业务语义匹配。",
        "gather 适合一组任务都完成后统一拿结果；as_completed 适合谁先完成就先处理谁。",
        "TaskGroup 适合结构化并发，一组任务形成明确生命周期，其中一个任务失败会影响同组任务。",
        "asyncio.timeout 或 wait_for 用来给外部等待设置边界，防止任务永久挂住。"
      ]
    },
    {
      id: "partial-success",
      chapter: "部分成功",
      title: "批量任务里，部分成功是常态",
      visual: "table",
      headers: ["状态", "含义", "处理方式"],
      rows: [
        ["pending", "等待调度", "限制队列和并发"],
        ["running", "正在处理", "记录开始时间"],
        ["success", "已拿到结果", "落盘并标记完成"],
        ["failed/timeout", "失败或超时", "记录原因，进入重试"]
      ],
      evidence: "不要只设计全部成功和全部失败；每条任务都要有独立状态。",
      detail: ["item_id 标识任务", "状态表记录生命周期", "失败可重试", "cancelled 也要入表"],
      supports: [
        { title: "item_id", body: "每个音频文件都有唯一任务标识", keywords: ["item_id"] },
        { title: "状态表", body: "pending、running、success、failed、timeout 可恢复", keywords: ["状态表", "timeout"] },
        { title: "落盘", body: "成功一条写一条，降低重跑成本", keywords: ["落盘", "success"] },
        { title: "重试", body: "失败和超时进入重试队列，保留错误原因", keywords: ["重试", "failed"] }
      ],
      narration: [
        "批量任务里，部分成功是常态。",
        "一千个文件里，可能九百多条成功，几十条超时，还有几条格式错误。",
        "系统不能只设计全部成功和全部失败，而要给每条任务记录 pending、running、success、failed、timeout 和 cancelled。",
        "状态越清楚，重试、恢复和对账越简单。"
      ]
    },
    {
      id: "timeout-cancel",
      chapter: "超时与取消",
      title: "超时是边界，取消是清理动作",
      visual: "code",
      code: [
        "async def guarded(item):",
        "    try:",
        "        async with asyncio.timeout(30):",
        "            return await call_asr(item)",
        "    except TimeoutError:",
        "        await mark_timeout(item.id)",
        "        raise",
        "",
        "# 不再需要的 Task：task.cancel()"
      ],
      evidence: "timeout 防止永久等待；cancel 结束已经没有意义的任务，并触发清理逻辑。",
      detail: ["asyncio.timeout 设边界", "TimeoutError 写状态", "cancel 后处理清理"],
      supports: [
        { title: "timeout", body: "给外部 API 等待设置最长时间", keywords: ["timeout", "API"] },
        { title: "TimeoutError", body: "超时要写入状态表，不要只吞掉异常", keywords: ["TimeoutError", "状态表"] },
        { title: "cancel", body: "任务不再需要时主动取消", keywords: ["cancel", "取消"] },
        { title: "清理", body: "释放连接、临时文件和中间状态", keywords: ["清理", "连接"] }
      ],
      narration: [
        "超时和取消经常混在一起，但它们解决的问题不同。",
        "timeout 是边界：外部服务超过三十秒还没返回，就把这次等待判定为超时。",
        "cancel 是清理动作：任务已经没有意义时，主动取消它，并让资源释放逻辑有机会执行。",
        "两者都要进入状态表，不能只在日志里打印一下。"
      ]
    },
    {
      id: "failure-propagation",
      chapter: "异常传播",
      title: "失败是否传播，取决于任务是否相互独立",
      visual: "table",
      headers: ["业务语义", "失败策略", "工具方向"],
      rows: [
        ["独立文件批处理", "单条失败不影响其它", "as_completed + 状态表"],
        ["同一实时会话", "一个关键任务失败可取消整组", "TaskGroup"],
        ["必须全部成功", "失败则整体回滚", "gather + 显式校验"],
        ["外部服务限流", "失败不扩散，先降速", "Semaphore + 退避"]
      ],
      evidence: "异常传播不是语言细节，而是业务决策：结果是否部分可用。",
      detail: ["独立任务保留部分成功", "关联任务用 TaskGroup", "限流用 Semaphore"],
      supports: [
        { title: "独立任务", body: "批量转写可以保留部分成功", keywords: ["独立", "部分成功"] },
        { title: "TaskGroup", body: "关联任务失败时，整组生命周期一起收束", keywords: ["TaskGroup"] },
        { title: "gather", body: "需要全部结果时统一等待，再做显式校验", keywords: ["gather"] },
        { title: "Semaphore", body: "429 或限流上升时，先限制并发并退避", keywords: ["Semaphore", "429"] }
      ],
      narration: [
        "异常是否传播，取决于任务之间是不是相互独立。",
        "批量转写一千个独立文件，一个失败不应该影响其它文件，适合 as_completed 加状态表。",
        "如果是同一次实时会话里的多个子任务，一个关键任务失败可能就要取消整组，这时 TaskGroup 更合适。",
        "如果外部服务开始限流，不要让失败扩散，先用 Semaphore 和退避把请求降下来。"
      ]
    },
    {
      id: "diagnose",
      chapter: "排查链路",
      title: "异步编排排查，要看任务状态分布",
      visual: "table",
      headers: ["状态", "问题信号", "解决工具"],
      rows: [
        ["pending", "入口提交过快", "Semaphore / 有界队列"],
        ["running", "下游响应慢", "timeout / 慢任务日志"],
        ["failed", "异常集中出现", "状态表 / 重试策略"],
        ["timeout / 429", "外部服务到边界", "限流 / 退避"]
      ],
      evidence: "只看总耗时不够，要看任务卡在哪个状态，以及状态是否能收敛。",
      detail: ["统计状态分布", "记录最慢任务", "跟踪 timeout/超时 和 429"],
      supports: [
        { title: "状态分布", body: "pending 过多看并发入口，running 过久看下游等待", keywords: ["pending", "running"] },
        { title: "慢任务", body: "记录最慢 item_id、耗时和外部请求 ID", keywords: ["item_id", "耗时"] },
        { title: "timeout", body: "timeout 增加要看服务端延迟和本地限流", keywords: ["timeout", "限流"] },
        { title: "429", body: "429 上升时，工具不是加 Task，而是 Semaphore 和退避", keywords: ["429", "Semaphore"] }
      ],
      narration: [
        "异步编排排查，要看任务状态分布。",
        "pending 过多，可能是入口提交太快；running 过久，可能是下游服务慢；timeout 上升，可能是超时边界或外部服务压力问题。",
        "每个慢任务都要能追到 item_id、耗时和外部请求 ID。",
        "如果 429 上升，解决工具不是继续加 Task，而是 Semaphore、限流和退避。"
      ]
    },
    {
      id: "close",
      chapter: "总结",
      title: "异步编排的目标，是让任务生命周期可收敛",
      visual: "close",
      nodes: ["启动", "等待", "收集", "失败", "恢复"],
      evidence: "本集总结：create_task 负责启动，as_completed/gather/TaskGroup 负责收束，timeout/cancel 负责边界。",
      detail: ["问题：后台异常和悬挂任务", "工具：状态表、timeout、cancel、TaskGroup", "结果：超时和取消可恢复"],
      supports: [
        { title: "启动", body: "create_task 只是开始，不是完整管理", keywords: ["create_task"] },
        { title: "收束", body: "gather、as_completed、TaskGroup 按语义选择", keywords: ["gather", "TaskGroup"] },
        { title: "边界", body: "timeout 和 cancel 让任务不永久悬挂", keywords: ["timeout", "cancel"] },
        { title: "下集承接", body: "下一集看同步阻塞库如何拖住异步系统", keywords: ["同步阻塞", "异步"] }
      ],
      narration: [
        "异步编排的目标，是让任务生命周期可收敛。",
        "create_task 负责启动，但结果、异常、超时和取消都要有人接住。",
        "独立批量任务常用 as_completed 加状态表；关联任务看 TaskGroup；等待边界用 timeout，资源收尾靠 cancel 和清理逻辑。",
        "下一集继续看一个常见陷阱：同步阻塞库如何把看起来 async 的系统拖住。"
      ]
    }
  ]
};

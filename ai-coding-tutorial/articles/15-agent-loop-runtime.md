# Agent Loop：从一次模型调用到持续行动的执行循环

> 系列第 15 篇  
> 面向读者：已经使用过 Chat、工具调用或 Coding Agent 的职业开发者  
> 最后核验：2026-07-21  
> 对应视频：第 12 集《Agent Loop：AI Agent 为什么必须循环》

大语言模型最基本的接口仍然很简单：给定输入，生成输出。Chat 应用在外面保存历史，再次调用模型，于是看起来有了连续对话；RAG 在调用前检索资料，于是模型能够利用外部知识；Function Calling 让模型输出结构化工具请求，于是应用可以执行搜索、数据库或代码操作。但这些能力单独存在时，还没有自动形成 Agent。

真正改变系统性质的是控制权。普通应用由程序或用户决定下一步调用什么；Agent 则在一个受控循环中，根据环境返回的事实决定下一步动作。它可能先搜索文件，再读取实现，运行测试后根据错误修改代码，最后重新测试并决定是否结束。这个“获取上下文、采取行动、验证结果、继续或停止”的循环，就是 Agent Loop。

Agent Loop 常被一句 `while not done` 带过，仿佛只要重复调用模型就能获得自治。实际工程中，循环必须回答至少七个问题：当前目标和状态是什么；这一轮模型看见哪些信息；模型可以选择哪些动作；工具结果怎样进入下一轮；失败能否重试；什么证据表示完成；谁能在成本或风险失控前停止。忽略其中任意一项，循环都会从能力放大器变成错误放大器。

本文从传统 AI 调用、Chat、Workflow 和 ReAct 的演进开始，建立生产级 Agent Loop 状态机；随后用代码骨架和 Coding Agent 轨迹说明 Turn、状态、上下文、停止与恢复；最后讨论多 Agent、长任务、失败模式和生产边界。

## 阅读路线：先理解控制权，再理解循环

可以按四层阅读：

1. **概念演进**：区分一次模型调用、Chat、固定 Workflow、ReAct 和 Agent Loop。
2. **运行机制**：拆解 Receive、Observe、Decide、Act、Collect、Verify 与 Stop/Recover。
3. **工程控制**：理解状态、上下文预算、停止条件、重试和无进展检测。
4. **系统扩展**：把单循环扩展到嵌套循环、长任务和多 Agent，同时保持证据边界。

这四层回答不同问题。ReAct 解释模型为什么要交替推理和行动；Agent Loop 解释系统怎样反复调用模型和工具；Harness 则在下一篇回答谁负责组装输入、执行权限、记录状态和约束循环。把三者分开，才能判断问题来自模型决策、循环控制，还是外围运行系统。

## 真实问题：一次“修复测试”为什么会运行十几轮

给 Coding Agent 一个任务：“修复订单取消接口的失败测试。”第一轮它运行测试，看到 `cancel(UUID)` 不存在；第二轮搜索 `OrderService` 和 Controller；第三轮读取领域状态；第四轮补接口；第五轮再次编译，发现 Repository 缺少 `findById`；第六轮补 Port；第七轮测试运行但已支付订单错误返回 `200`；第八轮把状态判断移入 `Order.cancel()`；第九轮全量测试通过；第十轮审查 Diff，确认没有数据库迁移和额外依赖。

如果把这十轮看成十次独立问答，就无法解释为什么上一轮的编译错误会改变下一轮动作，也无法控制重复执行、错误恢复和完成判断。它们其实属于一个共享任务状态下的 Agent Loop：每轮模型读取当前轨迹，选择一个动作，环境返回 Observation，系统再决定是否继续。

同一个模型在 Chat 中可能只给出一段建议，在 Loop 中却能修改多个文件并运行 Shell。差异不主要来自“模型更聪明”，而是模型被放入了一个可以持续观察和行动的控制结构。循环扩大了有效工作长度，也扩大了延迟、成本和真实副作用。

![从传统模型、LLM、Chat、Workflow、ReAct 到 Agent Loop](../visuals/output/ep15/fig-01.png)

图 1 的关键不是时间线，而是控制权迁移。传统监督模型完成一次映射；一次 LLM 调用完成一次生成；Chat 的下一轮由人发起；固定 Workflow 的路径由代码预先定义；ReAct 让推理和行动交替；Agent Loop 让模型根据中间结果动态选择下一步。越向右，路径越灵活，但系统越需要状态、验证、预算和权限。

## 概念演进：Agent Loop 继承了什么，又新增了什么

### 1. 一次模型调用：没有持续状态，也没有真实行动

最简单的 LLM 应用把 System Prompt、用户输入和可选上下文发送给模型，然后取回文本或结构化结果。它可以完成分类、摘要、抽取和局部代码生成，但请求结束后不会自行继续。即使模型在文本中写出“下一步运行测试”，也只是描述动作，除非应用执行它并再次调用模型。

一次调用的优势是边界清晰：延迟、成本和副作用容易预测；错误不会自动进入下一轮。很多任务到这里已经足够，例如把工单分类、将日志转成结构化字段、根据确定模板生成文案。不要因为 Agent 流行，就把每个模型调用都放进循环。

### 2. Chat：有对话循环，但控制者仍然是人

Chat 系统把历史消息带入下一次调用，形成“用户输入、模型回答、用户追问”的循环。它解决的是交互连续性，不等于 Agent Loop。用户决定何时继续、提供什么反馈，并在外部复制代码、运行命令和判断结果。模型没有直接环境反馈，也没有自动工具选择。

Chat 是重要过渡，因为它引入了会话状态和多轮上下文；但把聊天历史保存下来，不会自动产生目标状态、工具状态、预算或完成定义。一个看似多轮的对话仍可能每轮都在重新猜测。

### 3. Workflow：多步执行，但路径主要由代码决定

Prompt Chaining、Routing、Parallelization、Orchestrator-Workers 和 Evaluator-Optimizer 都可以包含多次模型调用。它们属于广义 Agentic System，但不一定是开放式 Agent Loop。固定 Workflow 用程序规定节点和边：先提取，再校验，再写入；分类结果为 A 走流程 A，为 B 走流程 B；生成器输出后固定交给评估器，不达标最多重写三次。

Workflow 的优势是可预测、可测试、易审计。只要步骤能够预定义，就没有必要让模型在每轮重新发明流程。Agent Loop 适用于路径无法提前写死、下一步必须根据环境结果动态选择的任务，例如陌生仓库修复、多轮研究或复杂计算机操作。

### 4. ReAct：把推理和行动交替起来

2022 年的 ReAct 论文提出让模型交替产生推理轨迹与任务动作，再从环境获得 Observation。推理帮助更新计划、跟踪进度和处理异常；行动让模型访问知识库或交互环境，以事实修正推理。

![ReAct 的 Thought、Action、Observation 三元循环](../visuals/output/ep15/fig-02.png)

ReAct 提供了 Agent Loop 最有影响力的认知骨架，但二者不能完全画等号。ReAct 关注模型如何交错推理和行动；生产 Agent Loop 还必须处理工具协议、权限、并发、状态持久化、上下文压缩、错误恢复、审批、预算、停止和 Trace。现代模型也不一定向用户暴露完整 Thought，系统可以使用隐藏推理、计划摘要或结构化动作，循环仍然成立。

因此，更稳妥的表述是：ReAct 是 Agent Loop 的重要历史模式和决策方式，Agent Loop 是把模型决策、工具执行与环境反馈连接起来的运行控制循环。

## 机制：生产级 Agent Loop 的七个阶段

![生产级 Agent Loop 状态机](../visuals/output/ep15/fig-03.png)

一个可诊断的循环可以拆成七个阶段。

**Receive** 接收任务目标、范围、非目标、权限和完成定义。这里不是简单拼接用户 Prompt，而是建立 Task State。任务如果只有“优化一下”，循环没有稳定方向，越运行越可能扩散。

**Observe** 收集当前环境事实。第一次可能读取仓库结构和测试基线；后续轮次主要读取上一动作的结果、变更后的状态和新的错误。Observation 应保留来源、退出码和关键上下文，而不是只告诉模型“失败了”。

**Decide** 由模型根据当前输入选择下一动作。动作可以是调用工具、请求澄清、生成最终输出或主动停止。决定并不等于执行，Harness 仍需校验工具是否存在、参数是否有效、权限是否允许。

**Act** 执行经过批准的工具。执行可能修改文件、启动进程、访问网络或调用业务 API。这里必须设置超时、资源限制和幂等边界，并记录真实副作用。

**Collect** 把工具输出规范化为模型可理解的 Observation。长日志要保留首个根因、退出码和必要上下文；结构化 API 应保留状态码和字段；浏览器工具应返回 URL、可见状态与截图证据。

**Verify** 判断动作是否让任务接近完成。验证可能由确定性测试、规则、另一个模型或人工完成。关键是区分“工具执行成功”和“任务完成”：`apply_patch` 返回成功只证明文件被修改，不证明行为正确。

**Continue / Stop / Recover** 根据验证结果选择继续、完成、请求人工、回退或终止。Stop 不是模型说一句 Done；Recover 也不是对同一失败无限重试。

### 一个 Turn 是循环的最小运行单位

不同 SDK 对 Turn 的计数细节并不完全一致，但工程上可以把一次“模型输出、可选工具执行、结果反馈”看成一个 Turn。OpenAI Agents SDK 的 Runner 会调用当前 Agent 的模型；若得到最终输出则结束，若得到 Handoff 则切换 Agent，若得到工具调用则执行、追加结果并再次运行；超过 `max_turns` 则终止。Claude Agent SDK 同样以消息流暴露模型响应、工具使用、工具结果和最终 Result。

![一次 Turn 中 Harness、Model 与 Tool 的时序](../visuals/output/ep15/fig-04.png)

Turn 边界之所以重要，是因为预算、Trace、错误和恢复都需要可计数单位。只记录用户的一次请求，会把内部十几次模型调用和几十次工具动作压成黑盒；只记录每个 Token，又无法表达任务进展。Turn 提供了适中的观测粒度。

## 一个最小但不草率的循环代码骨架

下面的 Python 伪代码刻意不依赖具体 Agent SDK，展示控制逻辑，而不是复制某个产品 API：

```python
def run_agent(task, model, tools, policy, limits):
    state = RunState.start(task=task, limits=limits)

    while True:
        if state.turns >= limits.max_turns:
            return Result.stopped("max_turns", state.evidence)
        if state.elapsed() >= limits.max_seconds:
            return Result.stopped("timeout", state.evidence)
        if state.no_progress_count >= limits.max_no_progress:
            return Result.stopped("no_progress", state.evidence)

        model_input = build_model_input(
            task=state.task,
            progress=state.progress,
            recent_events=state.recent_events,
            evidence=state.evidence,
            tools=tools.schemas_for(state),
        )
        decision = model.decide(model_input)
        state.record_model_turn(decision)

        if decision.kind == "final":
            verdict = verify_completion(state, decision.output)
            if verdict.passed:
                return Result.completed(decision.output, state.evidence)
            state.add_observation(verdict.as_observation())
            continue

        call = policy.validate(decision.tool_call, state)
        if call.requires_approval:
            approval = request_human_approval(call)
            if not approval.granted:
                state.add_observation(approval.as_observation())
                continue

        outcome = tools.execute(call, timeout=limits.tool_timeout)
        state.add_observation(normalize(outcome))
        state.update_progress(outcome)
```

这段代码包含三个经常被 Demo 省略的事实。第一，最终文本也要经过完成验证，不能直接结束。第二，权限拒绝需要作为 Observation 回到循环，让模型请求授权或选择更安全路径。第三，无进展检测与 Turn、时间上限并列，防止模型在两个失败动作之间来回震荡。

真实系统还需要持久化 Run State、处理并行工具、取消请求、流式事件、模型重试、检查点和 Trace。下一篇会把这些职责放回 Harness。

## 状态：循环不能只依赖聊天记录

![最小循环需要管理的五类状态](../visuals/output/ep15/fig-05.png)

很多原型把所有状态塞进 messages 数组：任务目标、计划、工具结果、错误、成本和完成判断全部以自然语言历史存在。开始几轮看似可行，轮数增加后就会出现重复搜索、忘记约束、误判进度和压缩丢失。

生产循环至少需要五类状态：

- **Task State**：目标、范围、非目标、验收标准、优先级和当前进度。
- **Conversation State**：模型消息、工具请求和 Observation，支持下一轮推理。
- **Environment State**：文件系统、Git Commit、进程、浏览器页面和外部资源的真实状态。
- **Control State**：当前 Agent、Turn、Token、费用、时间、审批和取消信号。
- **Evidence State**：测试结果、HTTP 响应、日志、截图、Diff 和人工结论。

这些状态的生命周期不同。对话可以压缩，Git Commit 不应被摘要替代；工具日志可以截断，退出码和首个根因必须保留；预算每轮累加，任务验收只在阶段完成时更新。把状态分开，才能在恢复时构造最小但充分的上下文。

## 上下文：循环越长，不代表事实越完整

![上下文随循环增长和退化的路径](../visuals/output/ep15/fig-06.png)

每个 Turn 都可能把模型输出、工具参数和工具结果追加到历史。固定规则和工具定义是常驻成本；搜索和读文件增加证据；测试日志可能一次占用大量 Token；错误假设如果没有显式纠正，会在摘要中继续传播。接近窗口上限时，系统常进行 Compaction，但摘要不可避免地损失细节。

因此 Agent Loop 不能采用“历史越多越好”的策略。更合理的做法是让任务契约和关键状态结构化常驻，让代码和文档按需检索，让长日志经过聚焦，让已完成阶段沉淀为检查点和证据摘要。轨迹严重偏离时，创建新上下文并从外部状态重建，通常比继续追加 Prompt 更可靠。

Subagent 也是上下文隔离手段。主 Agent 可以把大范围搜索交给独立上下文，只接收来源明确的摘要和文件位置；但这不自动提高正确性，摘要仍需可追溯，主循环仍需验证结果。

## 停止条件：完成、上限和接管是三类不同事件

![Agent Loop 的停止条件矩阵](../visuals/output/ep15/fig-07.png)

循环停止至少有六种原因。模型生成符合输出类型且没有工具调用，是“模型结束”；测试、构建、截图或业务验收通过，是“确定性完成”；达到 Turn、Token、时间或费用上限，是“资源停止”；用户取消、审批拒绝或 Reviewer 接管，是“人工中断”；模型服务或环境出现不可恢复故障，是“错误停止”；重复动作、越权尝试或长期无进展触发策略，是“策略停止”。

这些原因不能都包装成 Success。一个达到 `max_turns` 的 Agent 可能留下可用部分成果，但状态应是 Stopped，而不是 Completed。生产接口应返回 `status`、`stop_reason`、`evidence`、`changed_resources` 和 `resume_token`，让上层决定继续、回退还是交给人。

完成条件最好外置。编码任务可要求聚焦测试和全量测试通过、Diff 未超范围；数据任务可要求行数、Schema 和质量检查；浏览器任务可要求 URL、元素状态和截图；发布任务还需要远程健康检查与回滚点。模型可以建议结束，Harness 和 Owner 决定是否交付。

## Workflow 与 Agent Loop：不要把灵活性当默认值

![单次调用、固定 Workflow、Evaluator Loop、Agent Loop 与多 Agent](../visuals/output/ep15/fig-08.png)

可以预定义完整路径的任务，应优先使用确定性 Workflow。例如“读取 CSV、验证 Schema、计算指标、生成固定报表”没有必要让模型每轮决定下一步；“生成文案、评估是否满足五条规则、不满足最多改写两次”适合 Evaluator Loop，因为循环结构和停止规则由代码固定。

Agent Loop 适合动作数量和顺序无法提前确定的任务。修复陌生仓库时，不知道需要读哪些文件、会遇到哪种测试失败；深度研究时，不知道哪条证据会产生新的查询；计算机操作时，页面状态决定下一动作。此时模型动态控制路径有价值。

判断标准不是任务“复杂不复杂”，而是路径是否可预定义、环境是否能提供反馈、错误能否及时发现、破坏半径是否可隔离。一个复杂但步骤稳定的财务流程可能更适合 Workflow；一个看似简单却要在陌生 UI 中处理意外弹窗的任务可能需要 Loop。

## 错误恢复：把失败变成 Observation，而不是重试按钮

![工具失败后的受控恢复路径](../visuals/output/ep15/fig-09.png)

工具失败可以分为暂时错误、参数错误、权限错误、业务冲突和永久错误。网络超时可能在退避后重试；文件不存在应重新搜索路径；权限拒绝应请求审批或选择只读方式；订单已支付返回 `409` 是业务事实，不应重试；未知工具名说明模型与工具注册不一致，需要返回可用工具列表或终止。

恢复前必须检查副作用和幂等。一个 Shell 超时不代表命令没有执行；一个 HTTP 连接断开不代表服务端没有完成写入。盲目重试可能重复发送消息、重复扣款或留下两个提交。Harness 应为工具定义超时语义、幂等键、Dry Run、状态查询和补偿方式。

模型可根据清晰错误信息自我修正，但不能独自决定所有重试。策略层应限制同类错误次数、总预算和高风险动作；无进展检测应识别相同工具、相同参数和相同错误的循环。当恢复会扩大影响时，最正确的动作是停止并交接。

## 长任务与嵌套循环

![长任务中的任务、计划、工具、验证和审查循环](../visuals/output/ep15/fig-10.png)

真实 Agent 往往不是一个平坦 `while`。外层任务循环管理从目标到交付；计划循环根据新事实重排子任务；工具循环执行动作；验证循环根据测试修正；审查循环尝试反例并决定是否返工。多 Agent 又让每个 Worker 拥有自己的局部 Loop。

嵌套并不意味着所有历史都汇入一个窗口。每层循环应有明确输入输出：搜索 Subagent 返回带来源的文件清单；实现循环返回 Commit、Diff 和测试；Review 循环返回问题、严重度和证据。共享的是状态工件和证据，不是所有内部消息。

长任务还会跨越多个上下文窗口。压缩只能延长单会话，并不能可靠保存完整项目状态。更稳妥的方式是把进度写入 Feature List、Git、任务 Ledger 和验证记录；新会话从这些外部工件恢复，再继续一个小增量。下一篇会详细解释这种 Harness 设计。

## Coding Agent 案例：取消订单怎样跑完整个 Loop

![Coding Agent 从探索、失败测试到 Review 的循环轨迹](../visuals/output/ep15/fig-11.png)

以本系列订单服务为例，任务契约要求新增 `POST /api/orders/{id}/cancel`，首次取消 `200`、重复取消幂等 `200`、不存在 `404`、已支付 `409`，不修改数据库结构。

循环第一次 Observe 仓库地图、创建订单调用链和 8 个基线测试；Decide 先写行为测试；Act 修改测试；Collect 得到缺少 `cancel(UUID)` 的真实编译错误。下一轮不应该重新解释需求，而应把错误作为当前 Observation，补齐最靠前的契约断点。

初次实现让 Service 直接判断状态，13 个测试通过。Verify 阶段如果只看绿灯，循环会停止；独立 Review 则发现领域不变量放错层，于是产生新的 Observation，触发修正 `Order.cancel()` 和更多保存行为测试。最终全量 16 个测试与 HTTP Smoke 通过，Diff 范围符合非目标，才形成完成证据。

这个案例说明 Agent Loop 的价值不是“多生成几次”，而是允许环境证据改变后续动作。测试失败、Review 反例和真实 HTTP 都是控制信号。没有这些信号，循环只是反复让模型相信自己的上一轮输出。

## 失败模式

### 失败一：把无限重试当成自治

同一工具、同一参数和同一错误反复出现，说明循环没有新信息。加入同类错误计数、动作指纹和无进展阈值；达到阈值后停止或重建上下文。

### 失败二：把最终文本当成完成证明

模型返回“已经修复”只表示它选择了 final。完成仍需测试、Schema、截图、真实请求或人工验收。把 final output 与 completion verdict 分成两个事件。

### 失败三：所有状态都塞进消息历史

历史会压缩、截断和污染，无法替代 Git、任务状态和证据存储。将不同生命周期的状态外置，并在每轮只装载最相关部分。

### 失败四：工具错误只返回一句失败

缺少工具名、参数摘要、退出码、错误分类和替代方式，会诱发猜测和重复。错误应面向下一次决策设计，同时避免回显 Secret。

### 失败五：可以写固定流程却强行使用 Agent

模型动态决策增加成本和不确定性。先实现最简单的单次调用或 Workflow，只有路径确实依赖中间结果时再升级 Loop。

### 失败六：重试忽略副作用

超时后直接重试写操作可能重复执行。工具必须说明幂等性、状态查询、补偿和未知结果处理，循环策略按风险决定是否自动恢复。

### 失败七：多 Agent 共享全部上下文

多个 Loop 把完整轨迹互相转发，会快速耗尽窗口并放大污染。使用任务契约、结构化交接和独立验证，只共享必要证据。

### 失败八：循环只观察成功，没有观察进展

Turn 数增加不代表接近目标。记录完成项、未满足验收、重复动作和证据变化，让系统能够判断“有动作但无进展”。

## 生产边界

Agent Loop 提高的是对未知路径的适应能力，不提供正确性保证。高风险任务需要更短循环、更窄工具、更强审批和更明确停止。涉及资金、身份、隐私、生产基础设施和不可逆外部消息时，默认把 Agent 降级为建议者，或在每个副作用前要求责任人批准。

循环还放大成本。一次用户请求可能对应数十次模型调用、工具执行和验证；需要同时观察 Token、墙钟、主动人工时间、工具费用和返工。`max_turns` 是安全阀，不是成本模型；更有效的优化通常来自减少无关工具、改善检索、缩短测试反馈和让错误信息更可行动。

不要记录模型隐藏推理或敏感工具内容来追求“完全透明”。生产 Trace 应记录模型与版本、输入摘要、工具调用、策略决策、状态变化、用量、验证和停止原因，并对 Secret、个人数据和业务内容进行最小化与脱敏。

Agent Loop 的测试也不能只看最终答案。需要保存代表性任务的轨迹特征：是否选对首个工具、是否在失败后改变策略、是否出现重复动作、是否尊重审批、是否在验收通过前停止。模型升级、工具变更或 Prompt 修改后，使用相同任务集回归。

## 实践清单

- [ ] 能区分一次 LLM 调用、Chat 循环、固定 Workflow、ReAct 与 Agent Loop。
- [ ] 任务进入循环前具有目标、范围、非目标和可观察完成条件。
- [ ] 每个 Turn 都记录模型调用、工具动作、Observation 和状态变化。
- [ ] 工具结果包含退出码、错误分类和必要来源，不只返回成功或失败。
- [ ] Task、Conversation、Environment、Control 与 Evidence State 分开管理。
- [ ] 配置 Turn、Token、时间、费用和无进展上限。
- [ ] 模型最终输出仍经过外部完成验证。
- [ ] 重试前检查幂等、副作用和未知执行状态。
- [ ] 长任务使用 Git、Ledger、Feature List 和证据工件跨上下文恢复。
- [ ] 多 Agent 只交换结构化交接和证据，不复制全部轨迹。
- [ ] 高风险副作用在循环外接受策略和人工审批。
- [ ] 代表性任务对成功轨迹、失败轨迹和停止原因进行回归。

## 读完之后，你应该能完成什么

- 能画出一个生产级 Agent Loop 状态机，而不是只写 `while True`。
- 能判断任务更适合单次调用、固定 Workflow、Evaluator Loop 还是 Agent Loop。
- 能为循环设计显式状态、停止条件、错误恢复和无进展检测。
- 能从 Coding Agent 轨迹中定位模型选择、工具反馈、状态或停止条件问题。
- 能解释 ReAct 与现代 Agent Loop 的继承关系和工程差异。

## 小结

Agent Loop 是把模型从一次生成器变成持续执行体的关键控制结构。ReAct 提供 Thought、Action、Observation 交替的历史模式，现代 Loop 则把任务状态、工具执行、环境反馈、验证、恢复和停止连接成运行系统。循环越长、工具越强，越需要把完成证据、资源上限和权限放在模型之外。

Loop 只回答“这一轮之后怎样进入下一轮”。它不独自负责上下文怎样组装、工具怎样授权、状态怎样持久化、长任务怎样恢复、Trace 怎样记录。下一篇进入 Harness Engineering，讨论包围并控制 Agent Loop 的完整工程系统。

## 参考资料

- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [Anthropic: Building agents with the Claude Agent SDK](https://claude.com/blog/building-agents-with-the-claude-agent-sdk)
- [OpenAI Agents SDK: Running agents](https://openai.github.io/openai-agents-python/running_agents/)
- [深入理解 Agent Loop：从 ReAct 到现代 AI Agent 的核心引擎](https://www.cnblogs.com/itech/p/20424166)

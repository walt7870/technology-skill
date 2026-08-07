# Harness Engineering：模型之外，谁在控制 Agent

> 系列第 16 篇  
> 面向读者：准备构建、选型或治理 Coding Agent 与企业 Agent 的工程师  
> 最后核验：2026-07-21  
> 对应视频：第 13 集《Harness Engineering：决定 Agent 上限的运行系统》

同一个模型接入不同产品，表现可能像两个完全不同的 Agent。一个工具能在大型仓库中稳定搜索、精确修改、运行测试并交付可审查 Diff；另一个工具使用同一模型，却反复读取错误目录、执行失败命令、忘记约束或过早宣布完成。把差异全部归因于 Prompt 或模型版本，会错过真正决定生产表现的系统层。

模型只负责根据当前输入产生下一动作候选。谁把任务契约、仓库规则、检索结果、工具定义和近期轨迹组装成输入？谁执行 Shell、限制路径、申请权限、处理超时？谁保存会话、检查点和预算？谁判断工具失败后能否重试，测试通过后能否结束？谁记录 Trace，并在新上下文中恢复长任务？这些围绕模型和 Agent Loop 的运行、控制与治理能力，构成 Agent Harness。

Harness 原意是挽具或安全带：它既把动力连接到实际工作，也约束动力的方向和边界。在 AI 工程中，Harness 不是某个统一标准，也不是一个固定产品名。不同团队可能使用 Agent Runtime、Runner、Orchestrator、Agent SDK、Control Plane 或 Execution Environment 描述其中一部分。本文采用一个工程化定义：**Harness 是包围模型与 Agent Loop、负责输入组装、工具执行、权限、状态、控制、恢复、观测和验证的运行系统。**

这个定义刻意不把所有东西塞进 Harness。业务目标属于任务契约；模型能力属于 Model；外部事实和副作用存在 Tools/Environment；产品 UI 和协作体验属于 Agent Product；最终交付责任仍属于人和组织。清晰边界比争论术语归属更重要。

本文先与传统 AI、Prompt、RAG、Workflow 和 Agent Framework 对比；再拆解 Harness 的八个控制面；随后用短任务、长任务和 Coding Agent 轨迹解释状态、检查点、预算、恢复与 Trace；最后讨论失败模式、生产边界和团队落地路径。

## 阅读路线：从“模型能做什么”转向“系统允许它怎样做”

建议按四层理解：

1. **概念分层**：区分 Model、Agent Loop、Harness、Framework、SDK 和 Agent Product。
2. **控制面**：理解 Input、Context、Tools、Permission、State、Control、Observability、Evaluation。
3. **长任务能力**：理解 Compaction 为什么不等于记忆，以及检查点和外部工件怎样跨上下文。
4. **生产治理**：把安全、预算、审计、回归和责任放到可执行系统中。

上一篇解释 Agent Loop 怎样从 Observation 进入下一动作。这一篇把视角向外扩一层：Loop 是 Harness 管理的核心循环，但 Harness 还要处理循环开始前、工具执行时、上下文切换后和任务结束后的大量工程问题。

## 真实问题：为什么换模型没有修好重复失败

一个 Coding Agent 被要求修复构建。它先运行 `npm test`，输出数千行日志；模型只看到尾部的二次错误，修改错误文件；再次运行得到相同失败；第三轮继续调整依赖。团队把模型从普通版本换成更强版本，重复失败有所减少，却仍然不稳定。

根因可能在 Harness：日志采集没有保留第一个错误；工具返回缺少工作目录和退出码；上下文组装没有加入仓库构建说明；同一命令重复失败没有触发无进展检测；工具权限允许模型不断修改依赖；停止条件只看模型是否生成最终文本。换模型改善的是候选动作质量，没有修复反馈和控制系统。

另一个例子是长任务。第一会话实现一半功能后达到窗口上限，新会话只收到一段压缩摘要。它不知道哪些测试失败、哪些文件处于中间状态，也不知道剩余验收，于是重新探索甚至覆盖已有实现。问题不是模型“失忆”，而是 Harness 没有把项目状态外置为 Feature List、Git Commit、进度 Ledger 和验证证据。

这些现象说明 Harness Engineering 的目标不是让 Agent 看起来更自治，而是让每一步有正确输入、受控动作、可恢复状态和可核验证据。

## 概念边界：不要把相邻术语混成 Agent

![Agent Product、Harness、Agent Loop、Model 与 Tools 的分层](../visuals/output/ep16/fig-01.png)

### Model：动作决策器，不是完整执行者

模型接收输入并生成文本、结构化数据或工具调用。它可以推理、规划和选择，但不知道当前文件系统的真实状态，除非 Harness 把状态送入上下文；它不能真正运行命令，除非工具执行器接管；它也无法保证完成，因为测试与业务验收存在模型之外。

### Agent Loop：反复决策与反馈的控制循环

Loop 定义每轮从输入到模型、工具、Observation 再回到模型的运行方式。它处理 Continue、Stop、Recover 和 Handoff，但具体输入怎样组装、工具怎样隔离、状态怎样持久化通常由更外层 Harness 实现。

### Harness：让 Loop 可以在真实环境受控运行

Harness 连接模型、工具和环境，管理上下文、权限、状态、预算、恢复、Trace 和验证。它既包含运行时能力，也包含控制策略。优秀 Harness 不替模型写答案，而是提高模型每轮获得正确事实、执行正确动作和及时发现错误的概率。

### Framework 与 SDK：构建 Harness 的代码载体

Framework 或 SDK 提供 Agent、Tool、Runner、Handoff、Guardrail、Session 和 Tracing 等 API，帮助开发者搭建 Loop 与 Harness。它们是实现手段，不自动等于生产 Harness。一个 SDK Demo 即使可以循环调用工具，仍可能缺少组织身份、沙箱、持久状态、成本策略、评估集和运维观测。

### Agent Product：面向用户的完整工作体验

Codex、Claude Code、Cursor、Copilot 等产品在 Harness 之上提供终端、IDE、桌面、云任务、分支、Review 和协作入口。产品能力是 Harness、模型、工具、环境和交互设计共同结果，不能只用模型榜单推断。

## 与以前 AI 概念的关系

### Prompt Engineering 管当前请求，Harness 管整个运行生命周期

Prompt 影响模型如何理解目标、格式和约束；Harness 决定 Prompt 从哪里来、哪些规则常驻、何时加载路径说明、工具结果怎样回流、失败是否重试。更长 Prompt 不能替代权限、检查点和测试。

### RAG 扩展知识入口，Harness 决定检索何时发生和结果怎样治理

RAG 通常在模型调用前检索相关片段。Agentic Search 则可能由模型在 Loop 中多次选择查询、读取文件和收窄范围。Harness 负责检索工具、索引、来源、Token 预算、缓存和权限。RAG 是 Context 控制面中的一种能力，不是 Harness 全部。

### Memory 保存历史，State 表达当前运行事实

对话 Memory 关注用户偏好和消息延续；Run State 还包含当前 Agent、Turn、预算、待审批动作、任务进度、环境快照和证据。只保存聊天记录，无法可靠恢复一个有真实副作用的任务。

### Workflow 固定路径，Harness 同时承载固定流程与动态 Loop

Harness 可以执行一个完全确定性的工作流，也可以运行模型动态控制的 Agent Loop。二者不是竞争产品。成熟系统常把高风险部分固定为 Workflow，把探索和方案选择留给 Agent，再用确定性验证和审批收口。

### MLOps / LLMOps 管模型和应用生命周期，Harness 管一次 Agent Run 的执行控制

MLOps 关注训练、注册、部署和数据；LLMOps 扩展到 Prompt、评估、观测和成本；Agent Harness 更靠近运行时，处理每个任务如何进入、如何调用工具、怎样暂停恢复。组织平台可能把三者整合，但概念层级仍可区分。

## 机制：Harness 的八个控制面

![Harness 的 Input、Context、Tools、Permission、State、Control、Observability 与 Evaluation](../visuals/output/ep16/fig-02.png)

### 1. Input：把愿望变成可执行任务

Input 控制面接收用户 Prompt、Issue、告警或定时触发，将其规范化为目标、背景、范围、非目标、约束、验收和交付物。它还解析组织政策和仓库指令的优先级。任务信息缺失时，Harness 可以要求澄清、降低自治或只允许探索。

输入也是安全边界。网页、Issue、文件和 MCP 返回内容都可能包含 Prompt Injection，应被标记为不可信数据，不能与高优先级指令混为一体。高风险触发器还要验证身份、仓库和环境范围。

### 2. Context：决定每一轮模型依据什么事实

Context 控制面负责检索、排序、去重、渐进加载、压缩、隔离和退出。它组装稳定指令、任务状态、相关代码、工具定义、近期轨迹和证据摘要。正确目标不是填满窗口，而是在当前决策前提供最小充分事实。

它还管理跨 Agent 和跨上下文边界。Subagent 应拥有独立上下文，只返回带来源结果；Compaction 应保留未完成目标、关键约束和证据引用；轨迹污染时应允许新会话从外部状态重建。

### 3. Tools：把模型动作映射为可执行能力

Tools 控制面注册工具名称、描述、Schema、超时、幂等、并发和错误格式。它可能接入本地 CLI、应用 API、浏览器、MCP Server 或代码生成。工具定义本身是 Agent-Computer Interface，需要像 API 一样设计和测试。

工具越多不一定越强。每个定义占用上下文，也增加选择歧义和权限面。Harness 应按任务、路径和阶段提供最小充分工具集；只读探索阶段不必暴露部署和写数据库工具。

### 4. Permission：限制真实能力，而不只提醒模型

Permission 控制面包括工具白名单、参数策略、文件和网络范围、沙箱、身份、短期凭据、审批和组织 Policy。自然语言规则能帮助模型选择，但不能作为唯一安全边界。

审批不是一个弹窗就结束。Harness 要保存请求动作、参数摘要、影响范围、批准人、决定和有效期；批准后再次检查状态，防止等待期间条件变化。拒绝也要作为 Observation 回到 Loop，让模型选择替代方式或停止。

### 5. State：让任务能够暂停、恢复和交接

State 控制面保存 Run、Task、Environment 和 Evidence。短任务可以把部分状态放内存；长任务需要持久化会话 ID、当前 Agent、Turn、预算、任务 Ledger、Git Commit、进程状态、测试结果和 Resume Token。

状态必须有版本和所有权。多个 Worker 并发写同一 Task Ledger 会产生覆盖；恢复旧检查点前要确认外部环境没有变化；会话状态和服务端 Conversation ID 不应重复叠加导致上下文重复。

### 6. Control：预算、重试、并发、取消和停止

Control 控制面驱动 Agent Loop。它限制最大 Turn、Token、时间和费用；处理模型与工具重试；控制并行 Tool Call 数量；接受用户取消；识别无进展；执行 Stop、Handoff、Checkpoint 和 Resume。

控制策略需要区分错误类型和副作用。读取超时可以重试，写入超时可能结果未知；模型 Rate Limit 可退避，业务 `409` 不应重试；审批拒绝应暂停当前动作，而不是换工具绕过。

### 7. Observability：重建发生了什么和为什么

Observability 控制面记录 Run、Turn、Model Call、Tool Call、Policy Decision、Approval、State Change、Verification 和 Stop Reason。Trace 需要连接因果关系：哪条 Observation 导致了哪个动作，哪个动作改变了哪些资源，哪项证据支持完成。

可观测不等于记录全部内容。Prompt、工具输出和文件可能包含 Secret、个人信息和专有代码。Harness 应记录摘要、哈希、引用和必要字段，支持脱敏、保留期限和访问控制。

### 8. Evaluation：判断 Loop 是否真的完成了任务

Evaluation 控制面运行编译、测试、静态扫描、浏览器检查、Schema 校验、规则、模型 Judge 和人工 Review。确定性反馈优先；主观任务才使用带评分标准的模型评估，并保留样本与人工抽查。

评估不仅发生在结尾。探索后可以验证基线，工具执行后检查副作用，阶段结束时运行聚焦测试，交付前运行全量验证。评估结果进入 Evidence State，并影响 Loop 的 Continue 或 Stop。

## Harness 怎样包围 Agent Loop

![用户、组织策略、外部系统和审批包围 Agent Loop](../visuals/output/ep16/fig-03.png)

Loop 的内部逻辑是 Observe、Decide、Act、Verify；Harness 在每个边界提供控制。目标进入前验证身份和任务范围；模型调用前组装上下文；工具执行前经过 Policy 和审批；执行后规范化结果并记录副作用；结束前运行验收；完成后生成交付证据和恢复点。

这也解释了为什么 Harness 不是“模型外壳”的静态包装。它参与每一个 Turn，并根据运行状态改变下一轮输入、工具集合和权限。例如规划阶段只开放搜索；计划批准后开放编辑；测试通过后开放创建提交；生产发布仍保持不可用，直到用户给出独立授权。

## Context Pipeline：每轮输入是怎样被组装的

![稳定指令、任务状态、检索、工具、近期轨迹和压缩摘要组成输入](../visuals/output/ep16/fig-04.png)

一个典型模型输入包含六部分。稳定指令定义组织政策和仓库边界；任务状态说明目标、范围和剩余验收；按需检索提供当前相关代码与文档；工具定义暴露当前阶段可用能力；近期轨迹保留动作与 Observation；压缩摘要连接更早阶段。

顺序和标记很重要。高优先级规则与外部网页不能混成同一段普通文本；工具结果应标记来源和时间；推断与已验证事实要分开；旧摘要中的假设被证伪后应显式撤销。Harness 还应统计每类内容占用，避免工具定义和日志吞掉任务关键事实。

对于 Coding Agent，渐进加载比全仓向量检索更容易调试：先读仓库地图和入口，再搜索符号和调用者，再读取相关实现和测试。向量检索可以加速大规模语义查找，但仍需返回文件路径、版本和可复核片段。

## 工具执行管线：模型请求与真实副作用之间还有五道门

![工具请求经过 Policy、审批、隔离执行和 Trace](../visuals/output/ep16/fig-05.png)

模型输出工具名和参数后，Harness 首先解析 Schema，拒绝未知或畸形调用；Policy 检查工具、路径、域名、身份和任务阶段；必要时向人展示动作和影响；执行器在工作目录、沙箱、超时和资源限制下运行；结果处理器记录退出码、耗时、输出和副作用；最后将精简 Observation 返回模型并写入 Trace。

这个管线不能被一句“自动执行工具”替代。Shell 参数可能发生命令注入；相对路径可能在错误目录运行；浏览器工具可能打开不可信页面；MCP Server 可能接触第三方凭据；并行调用可能竞争同一文件。每类工具需要专门适配和测试。

错误返回也属于接口设计。好的错误说明哪个策略拒绝了什么、当前允许哪些替代、是否产生副作用；差的错误只返回异常堆栈，迫使模型猜测。不要为了帮助模型而回显 Token、Cookie 或完整敏感请求。

## 权限：从自然语言逐层下沉到系统

![权限从自然语言建议下沉到远程门禁](../visuals/output/ep16/fig-06.png)

权限可以分六层。自然语言告诉模型“不要访问生产”；工具白名单不提供生产工具；参数策略拒绝生产域名和工作区外路径；沙箱与身份让进程没有真实能力；人工审批处理高风险例外；CI、分支保护和部署平台在远端阻止未授权交付。

越高风险的边界越要靠下层控制。仓库 `AGENTS.md` 可以要求不读取 `.env`，但文件系统权限和 Secret 代理才是硬边界；Prompt 可以要求运行测试，CI 才能阻止未验证代码合并；Skill 可以说明发布流程，却不自动获得生产授权。

权限还应随任务动态变化。探索时只读，实施时允许工作区编辑，验证时允许测试和本地服务，交付时允许创建本地提交；推送、消息、云资源和生产操作保持单独授权。自治级别不是全局开关，而是工具与阶段的组合。

## 状态、检查点与恢复

![Run State、Task Ledger、Environment Snapshot、Evidence Store 与 Checkpoint](../visuals/output/ep16/fig-07.png)

可恢复 Harness 需要回答：恢复到哪个任务状态、外部环境是否仍一致、哪些动作已经发生、哪些证据仍有效、下一步允许什么。一个 Checkpoint 可以包含任务 Ledger 版本、Git Commit、工作树状态、进程和浏览器摘要、测试结果、预算、待审批动作和上下文摘要。

恢复不是简单重放消息。某些工具有副作用，重放会重复执行；外部 API 状态可能变化；模型版本可能不同。恢复流程先验证 Environment Snapshot，再装载任务与证据，最后让模型重新 Observe。无法确认副作用时，应进入人工对账而不是自动继续。

对短任务，Git Worktree 和会话状态可能足够；对跨小时或跨天任务，应使用持久任务存储、幂等工具、租约和取消机制。多 Worker 还需要乐观锁或所有权，避免同时推进同一检查点。

## 预算与停止：Control Plane 的两条轴

![Turn、Token、时间、费用、无进展与完成门禁](../visuals/output/ep16/fig-08.png)

预算回答“最多允许消耗多少”，完成门禁回答“什么证据允许交付”。两者不能互相替代。达到预算不代表任务完成；测试通过也不意味着可以忽略费用或安全上限。

基础预算包括最大 Turn、Token、墙钟、模型费用、工具费用和并发。更成熟的策略按阶段分配：探索最多读取多少文件，实施最多修改多少范围，验证最多重试几次。无进展检测使用动作指纹、相同错误和证据变化，防止循环在上限前浪费大量资源。

停止原因必须结构化。`completed`、`max_turns`、`budget_exceeded`、`approval_rejected`、`cancelled`、`environment_failure`、`no_progress` 和 `unsafe` 对上层含义完全不同。交付报告应明确状态，不把所有结束都包装成成功。

## Observability：Trace 是因果证据，不是聊天录像

![Harness 应记录的模型、工具、状态、审批、验证和停止事件](../visuals/output/ep16/fig-09.png)

一次 Run 应有稳定 ID，每个 Turn 和 Tool Call 有父子关系。Model Call 记录模型、版本、延迟、用量和输入摘要；Tool Call 记录工具、参数策略、耗时、退出码和副作用摘要；State Change 记录文件、分支和检查点；Approval 记录请求与决定；Verification 记录命令、环境和结果；Stop Event 记录原因和未完成项。

这些事件支持三类问题。调试时回答为什么选错工具；治理时回答谁批准了高风险动作；优化时回答大量任务在哪一步耗时或失败。如果团队只能看到最终回答，就会把所有问题归因于模型；有了 Trace，才能区分检索、工具、权限、环境、验证和模型。

Trace 也有成本和隐私风险。对大输出保存哈希与对象存储引用，对敏感字段脱敏，对组织日志设置权限和期限。不要默认收集开发者所有输入，也不要把 Trace 直接作为模型训练数据而缺少告知和治理。

## 长任务：Compaction 不是完整记忆

![Initializer、增量 Session、Checkpoint、Compaction 与 Handoff](../visuals/output/ep16/fig-10.png)

Anthropic 的长任务 Harness 实验暴露了两个典型失败：Agent 试图一次完成全部应用，在上下文耗尽时留下半实现状态；后续会话看到已有进展后过早宣布完成。仅靠 Compaction 不能解决，因为摘要可能没有完整交接未完成特性和环境状态。

一种有效设计是分离 Initializer 和后续 Coding Session。Initializer 把高层需求展开为结构化 Feature List，建立 `init.sh`、进度文件和初始 Git 状态；每个后续 Session 先读取当前目录、Git Log、进度和失败特性，运行基础端到端测试，再只完成一个增量；结束前测试、提交和更新进度。

核心不是文件名，而是外部化状态。Feature List 防止过早完成；Git 提供可恢复工作点；进度文件解释最近决策；端到端测试确认环境没有被上个会话破坏；单增量限制减少半实现状态。新的上下文不需要“记得”旧会话，只需从可靠工件重新建立态势。

这一模式也适用于研究、数据分析和运营 Agent：先建立任务 Ledger 和证据目录，每次只推进一个可验证单元，结束时留下来源、产物、失败和下一步。长任务能力不是把上下文窗口无限变长，而是把工作变得可接手。

## 从症状定位 Harness，而不是先换模型

![常见失败症状与 Harness 控制面的诊断路径](../visuals/output/ep16/fig-11.png)

Agent 总读错文件，先检查仓库地图、检索入口、路径规则和 Context Pipeline；重复调用失败工具，检查错误格式、动作指纹和无进展策略；出现越权动作，检查工具集合、参数 Policy、沙箱和审批；上下文越跑越差，检查日志聚焦、Compaction、Subagent 隔离和重建机制；过早完成，检查 Feature List、验收和 Stop Gate；无法复盘，检查 Trace 事件和 Evidence Store。

模型当然可能能力不足，但应在控制面合理后再判断。用同一模型比较两个 Harness，或在固定任务集上逐项改变工具和上下文，通常比凭一次体验换模型更有诊断价值。

## 一个 Coding Agent Harness 的最小设计

可以用如下组件描述一个本地 Brownfield 修改 Harness：

```text
Task Intake
  -> 解析目标、范围、非目标、验收
Context Builder
  -> 加载 AGENTS.md、Git 状态、相关代码与测试
Runner / Agent Loop
  -> 调用模型，解释工具请求，推进 Turn
Tool Gateway
  -> rg、read、apply_patch、mvn、browser
Policy
  -> 工作区写入；网络和远程动作需审批
State Store
  -> Task Ledger、事件、Checkpoint、Resume Token
Verifier
  -> 聚焦测试、全量测试、HTTP、Diff Review
Trace Exporter
  -> Run、Turn、Tool、Approval、Evidence、Stop
```

任务开始时先记录 Git 基线并运行测试；探索阶段只开放搜索和读取；计划确认后开放编辑；每次编辑后运行最窄反馈；完成候选出现时执行全量测试和 Diff 检查；需要远程推送或部署时暂停并请求新授权。任务结束输出状态、修改文件、验证、风险和回滚点。

这个最小 Harness 不需要复杂图形化编排器，却具备输入、上下文、工具、权限、状态、控制、观测和评估。框架选型应服务这些职责，而不是反过来把业务流程扭成框架默认抽象。

## 失败模式

### 失败一：把 Harness 理解成 System Prompt

Prompt 只能影响模型选择，不能执行沙箱、超时、持久化和 Trace。把语言约束与系统控制分开设计。

### 失败二：有 Runner 就声称具备生产 Harness

循环调用工具只是起点。检查是否具备身份、权限、状态、恢复、预算、评估、审计和运维；缺失项要由平台或应用补齐。

### 失败三：工具越多越好

过多工具增加上下文、歧义和攻击面。按任务和阶段加载最小充分集合，监控错误选择率和未使用工具。

### 失败四：上下文只做向量检索

向量相似不等于任务相关，也无法表达 Git 状态、失败测试和规则优先级。组合结构化状态、符号搜索、路径规则和来源引用。

### 失败五：权限只做一次会话确认

一次“允许全部”会让后续高风险动作失去边界。审批应针对动作、范围和时间，并在执行前重新校验。

### 失败六：Compaction 被当成长期记忆

摘要可能遗漏未完成项和环境事实。使用 Feature List、Ledger、Git 和 Evidence Store 外置关键状态。

### 失败七：Trace 记录一切

完整 Prompt、工具输出和文件内容会造成 Secret 与隐私泄露。记录因果所需最小字段，使用脱敏、引用和访问控制。

### 失败八：完成条件由模型自己决定

模型可建议结束，但交付必须经过测试、规则、真实路径或人工 Owner。把 Stop Reason 与 Completion Verdict 分开。

### 失败九：错误统一自动重试

业务冲突、权限拒绝和结果未知不能套用网络退避。按错误和副作用分类，定义幂等、补偿与人工对账。

### 失败十：升级模型后不回归 Harness

模型升级会改变工具选择、并行调用、输出格式和停止倾向。使用固定任务集回归轨迹、成本、权限和验收，而不只比较最终答案。

## 生产边界

Harness 能降低失败概率和破坏半径，不能把概率系统变成形式证明。测试覆盖之外的业务取舍、架构方向和伦理责任仍需明确 Owner。自动化程度越高，越需要分支保护、部署审批、监控和可回滚设计。

组织级 Harness 还要处理多租户隔离、身份传播、配额、模型路由、数据驻留、供应链和事件响应。来自仓库的 Rules、Skill、Hook 和 MCP Server 都可能被恶意修改，应版本控制、Review、固定来源并限制权限。

运行环境必须可重建。依赖安装、构建命令、测试数据和浏览器状态如果只能靠个人机器隐式存在，Agent 会产生不可复现结果。Cloud Agent 需要镜像、缓存、Secrets 注入、网络白名单和任务结束清理；本地 Agent 需要工作区边界和用户改动保护。

评估应覆盖成功和失败轨迹。既要测任务完成率，也要测越权尝试、重复动作、错误恢复、人工接管、总成本和交付后缺陷。只优化 Benchmark 最终分数，可能得到一个在演示中聪明、在生产中难以治理的 Harness。

## 实践清单

- [ ] 团队对 Harness 有职责定义，并能区分 Model、Loop、Framework、SDK 和 Product。
- [ ] Input 将请求规范化为目标、范围、约束、验收和交付物。
- [ ] Context Pipeline 管理来源、优先级、预算、压缩、隔离和退出。
- [ ] 工具具有清晰 Schema、超时、幂等、错误和副作用说明。
- [ ] 权限由白名单、参数 Policy、沙箱、身份和审批共同执行。
- [ ] Run、Task、Environment 与 Evidence State 可持久化和恢复。
- [ ] Turn、Token、时间、费用、并发和无进展都有上限。
- [ ] Trace 能连接模型、工具、审批、状态、验证和停止原因。
- [ ] Trace 对 Secret、隐私和专有内容做最小化与访问控制。
- [ ] 最终输出经过确定性验证或责任人验收。
- [ ] 长任务使用 Feature List、Git、Ledger 和端到端基线跨上下文交接。
- [ ] 模型、工具或规则升级后运行代表性轨迹回归。
- [ ] 远程写入、发布和生产操作保留独立授权与回滚点。

## 读完之后，你应该能完成什么

- 能画出 Agent Harness 的八个控制面，并说明每一层的输入输出。
- 能区分 Prompt、RAG、Memory、Workflow、Agent Loop、Framework 和 Harness。
- 能为 Coding Agent 设计受控工具管线、权限、状态、预算和完成门禁。
- 能为跨上下文长任务设计 Initializer、增量 Session、Checkpoint 与 Handoff。
- 能根据失败症状定位 Context、Tools、Permission、State、Control、Observability 或 Evaluation 问题。

## 小结

模型决定候选动作，Agent Loop 让动作和环境反馈反复发生，Harness 则决定循环依据哪些事实、能执行哪些工具、如何受权限和预算约束、怎样保存状态、何时恢复、用什么证据完成。三者共同组成 Agent，但职责不同。

Harness Engineering 的价值不在于堆更多编排组件，而在于缩短真实反馈、外置关键状态、限制最坏结果并留下可复盘证据。模型能力持续提高后，这一层不会消失，反而会因为任务更长、工具更强和并发更多而变得更重要。

## 参考资料

- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [Anthropic: Building agents with the Claude Agent SDK](https://claude.com/blog/building-agents-with-the-claude-agent-sdk)
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [OpenAI Agents SDK: Running agents](https://openai.github.io/openai-agents-python/running_agents/)
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)

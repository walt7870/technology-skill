# Harness Engineering：决定 Agent 上限的运行系统 — Storyboard

| 场 | 章节 | 定位 | 主标题 | 视觉 | 本场落点 |
| --- | --- | --- | --- | --- | --- |
| 01 | 概念与边界 | 全章地图 | Harness 决定模型看见什么、能做什么、怎样恢复以及何时完成 | prompt | 先把 Model、Loop、Harness、Framework 和 Product 分开；再深入输入、上下文、工具、权限、状态、控制、观测与评估 |
| 02 | 概念与边界 | 概念分层 | 模型负责候选动作，Loop 负责循环，Harness 负责运行控制 | figure | Framework 和 SDK 是构建载体，Agent Product 是面向用户的完整体验；同一模型在不同 Harness 中会表现出完全不同的工程能力 |
| 03 | 概念与边界 | 旧概念对比 | Prompt、RAG、Memory、Workflow 和 LLMOps 只覆盖 Harness 的部分职责 | terminal | 这些概念可以组合，但不能互相替代；Harness 的独特边界是一次 Agent Run 的执行、状态和治理 |
| 04 | 概念与边界 | 控制面全景 | Harness 用八个控制面把模型决策连接到真实环境 | figure | Input、Context、Tools 与 Permission 决定这一轮能发生什么；State、Control、Observability 与 Evaluation 决定能否持续和交付 |
| 05 | 概念与边界 | 控制边界 | Agent Loop 在 Harness 内运行，用户、策略、外部系统和审批位于边界处 | figure | Harness 不是静态包装，而是参与每一个 Turn；副作用进入真实系统前必须经过策略和责任边界 |
| 06 | 八个控制面 | Context Pipeline | 稳定指令、任务状态、按需检索、工具和近期轨迹组成每轮输入 | figure | 目标是最小充分事实，不是填满上下文窗口；来源、优先级、推断和已验证事实必须可区分 |
| 07 | 八个控制面 | Tool Gateway | 一次工具调用要经过 Schema、Policy、审批、隔离执行和 Trace | figure | 工具是受控副作用管线，不是模型直接调用函数；错误格式、超时、幂等和并发属于工具接口的一部分 |
| 08 | 八个控制面 | Permission | 越重要的边界越要从提示词下沉到沙箱、身份和远程门禁 | figure | 自然语言提高正确选择概率，硬控制限制最坏结果；权限应按任务阶段动态开放，而不是一次允许全部 |
| 09 | 八个控制面 | 执行策略 | 模型动作先变成 Policy Decision，再变成真实工具副作用 | code | 批准和拒绝都成为可观察事件；执行前后均记录状态，避免未知副作用被盲目重试 |
| 10 | 八个控制面 | State | Run State、Task Ledger、环境快照和证据存储让任务可恢复 | figure | 可恢复性来自外部状态工件，不来自无限延长聊天历史；Checkpoint 必须同时描述任务和真实环境 |
| 11 | 八个控制面 | Control | 预算限制最多运行多久，完成门禁决定何时可以交付 | figure | Turn、Token、时间、费用和无进展是不同控制信号；Stop Reason 与 Completion Verdict 必须分开 |
| 12 | 八个控制面 | Observability | Trace 连接 Model、Tool、State、Approval、Verification 与 Stop | figure | 观测目标是重建因果链，而不是保存完整聊天录像；敏感输入和工具输出需要最小化、脱敏和访问控制 |
| 13 | 八个控制面 | Evaluation | 完成判断优先使用确定性工具，再使用模型 Judge 和人工 Review | terminal | 评估贯穿探索、实现和交付，不只发生在结尾；模型最终文本不能绕过确定性证据和责任人 |
| 14 | 长任务与恢复 | 长任务 | Initializer、增量 Session、Checkpoint 和 Handoff 跨越多个上下文 | figure | Compaction 延长会话，却不能完整保存项目状态；Feature List、Git、进度和端到端测试构成外部记忆 |
| 15 | 长任务与恢复 | 会话协议 | 每个长任务 Session 都先恢复态势，只推进一个可验证增量 | code | 外部工件让新上下文无需记住旧对话；单增量和干净结束减少半实现状态 |
| 16 | 长任务与恢复 | Framework 边界 | Runner 和 SDK 提供构建原语，却不会自动补齐生产 Harness | terminal | Framework 是实现载体，不等于生产能力声明；选型应从控制面缺口开始，而不是从 API 数量开始 |
| 17 | 诊断与生产治理 | 故障诊断 | 从读错文件、重复工具、越权和过早完成定位具体控制面 | figure | 先定位 Input、Context、Tools、Permission、State、Control、Observe 或 Evaluation；控制面合理后再判断模型是否能力不足 |
| 18 | 诊断与生产治理 | Coding Harness | Brownfield 修改需要任务入口、上下文、工具、策略、状态、验证和 Trace 协作 | code | 组件少不代表控制弱，关键是职责完整和边界可测试；远程推送与部署仍需要新的明确授权 |
| 19 | 诊断与生产治理 | 生产边界 | 企业 Harness 还要治理租户、身份、数据、供应链、评估和事件响应 | terminal | Harness 降低失败概率和破坏半径，不能替代业务责任；能力升级必须同时回归轨迹、权限、成本和恢复 |
| 20 | 诊断与生产治理 | 本章总结 | Harness Engineering 把模型能力转化为可控、可恢复、可验证的系统能力 | figure | 模型选动作，Loop 连接反馈，Harness 管运行生命周期；模型越强、任务越长、工具越多，Harness 越重要 |

语音：Edge TTS `zh-CN-YunyangNeural`，rate `+2%`，pitch `+0Hz`。  
章节间隙：0.52 秒数字静音，每段首尾 12 ms fade。  
成片：1920×1080、30fps、H.264、AAC，local-only。

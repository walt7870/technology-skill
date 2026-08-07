# Agent Loop 与 Harness 双篇设计

## 目标

在现有 AI 编程深度系列中新增两篇独立博客和两期本地视频，系统解释 Agent Loop 与 Harness。内容面向职业开发者，既讲概念演进，也讲运行机制、代码骨架、失败恢复、生产边界和 Coding Agent 实例。

## 内容边界

第一篇聚焦 Agent Loop，回答“为什么一次 LLM 调用会变成可持续执行的 Agent”。主线为传统模型调用、Chat、多步 Workflow、ReAct、Agent Loop、长任务与多 Agent。核心状态机采用 `Receive -> Observe -> Decide -> Act -> Collect -> Verify -> Continue/Stop/Recover`，明确 ReAct 是推理与行动交替的模式，Agent Loop 是承载多轮模型调用和环境反馈的运行循环。

第二篇聚焦 Harness Engineering，回答“谁负责让循环安全、稳定、可恢复地运行”。Harness 定义为包围模型与 Agent Loop 的执行和控制系统，负责输入组装、上下文生命周期、工具注册与执行、权限和审批、状态与检查点、预算和停止条件、错误恢复、观测与评估。文章区分 Model、Prompt、RAG、Workflow、Agent Framework、Agent SDK、Harness、Agent Product，避免把相邻概念混成同义词。

## 编号与集成

- 博客新增第 15 篇《Agent Loop：从一次模型调用到持续行动的执行循环》。配图目录 `visuals/output/ep15/`。
- 博客新增第 16 篇《Harness Engineering：模型之外，谁在控制 Agent》。配图目录 `visuals/output/ep16/`。
- 视频新增第 12 集，对应 Agent Loop；新增第 13 集，对应 Harness Engineering。
- 不重排现有 01 至 14 篇和第 01 至 11 集，避免破坏已经发布的路径、封面和 B 站排期。
- 本轮交付本地目录、Studio 预览、成片和 QA，不自动部署 `jd`，不上传 B 站。

## 文章结构

两篇统一采用：真实问题、概念演进、心智模型、内部机制、可运行伪代码或轨迹、与旧概念对比、Coding Agent 实例、失败模式、生产边界、实践清单、能力验证和参考资料。每篇不少于 6000 个非空白字符，至少 10 张 1600x900 技术图。

Agent Loop 篇重点图：能力演进、ReAct 三元循环、生产级状态机、Turn 时序、上下文增长、停止条件、错误恢复、Workflow 对比、嵌套循环、多 Agent 扩展、Coding Agent 轨迹。

Harness 篇重点图：概念分层、Harness 六层架构、Harness 与 Loop 控制关系、上下文管线、工具执行边界、权限审批、状态检查点、预算与停止、观测事件流、长任务跨窗口交接、产品能力映射、失败诊断树。

## 视频结构

每期约 18 至 24 分钟，18 至 22 个场景。开场先说明本章要解决的问题和全章地图，再进入概念演进；结尾统一回收本章机制、边界和落地清单。配音沿用 Edge TTS `zh-CN-YunyangNeural`、`+2%`、`+0Hz`，场间使用 0.52 秒数字静音和 12 ms 淡入淡出。

视频继续采用 1920x1080、30fps、H.264/AAC、浅色编辑型技术画布、深绿章节栏、青绿主流程、蓝色外部系统、黄色当前状态、珊瑚色异常路径。结构图负责解释机制，代码和终端轨迹负责给出事实证据。

## 事实与来源

- 用户提供的博客园文章用于理解其关注点和章节组织，不作为易变产品事实的唯一来源。
- 知乎页面在匿名抓取下返回访问异常；其链接保留在资料登记，正文结论不依赖未读取内容。
- ReAct 起源引用原论文 `arXiv:2210.03629`。
- Workflow 与 Agent 边界引用 Anthropic《Building effective agents》。
- Agent Loop 的实际生命周期引用 OpenAI Agents SDK `Running agents` 和 Anthropic《Building agents with the Claude Agent SDK》。
- 长任务 Harness 的跨上下文设计引用 Anthropic《Effective harnesses for long-running agents》。
- 所有易变产品能力标注最后核验日期 2026-07-21。

## 验收

- 系列门禁更新为 16 篇、至少 152 张正文图，并真实检查两篇新增文章的结构和图片引用。
- 两期视频都通过严格时间轴、HyperFrames check、22 点 inspect、编码、黑帧、长静音和场间音量检查。
- 每场中点和每个转场中点均抽帧，生成联系表并人工检查。
- 交付目录包含文章、可编辑 SVG、PNG、脚本、配置、时间轴、成片、封面和 QA 报告。


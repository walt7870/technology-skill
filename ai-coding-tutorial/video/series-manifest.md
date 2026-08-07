# AI 编程技术科普视频系列

> 制作与发布状态：第 01–11 集已提交 B 站定时队列；第 12–13 集为 2026-07-21 本地补篇，未上传、未排期  
> 统一配音：Edge TTS `zh-CN-YunyangNeural`，`+2% / +0Hz`  
> 总时长：3 小时 27 分 11 秒；总场景：251

| 集 | 标题 | 博客覆盖 | 时长 | 场景 | 成片 |
| --- | --- | --- | ---: | ---: | --- |
| 01 | AI 编程实战：让 Codex 从需求走到可验证交付 | 09–11 | 20:47 | 20 | `ep01/output/ai-coding-codex-verifiable-delivery.mp4` |
| 02 | Coding Agent 到底怎样工作：模型、工具与验证闭环 | 02 | 16:53 | 18 | `ep02/output/coding-agent-internals.mp4` |
| 03 | Context Engineering 实战：让 Agent 读到正确的信息 | 06–07 | 18:12 | 21 | `ep03/output/context-engineering-for-agents.mp4` |
| 04 | Vibe、Agentic 与 Spec-Driven：AI 编程到底该用哪种方法 | 04 | 15:14 | 18 | `ep04/output/vibe-agentic-spec-driven.mp4` |
| 05 | MCP 与工具工程：给 Agent 能力，也要给它边界 | 08 | 16:13 | 19 | `ep05/output/mcp-agent-tool-engineering.mp4` |
| 06 | AI 编程进入 Agent 时代：从代码建议到可验证交付 | 01 | 16:05 | 19 | `ep06/output/ai-coding-agent-era.mp4` |
| 07 | 2026 AI 编程工具生态：不要找最强，先找最合适 | 03 | 14:53 | 19 | `ep07/output/ai-coding-tool-landscape-2026.mp4` |
| 08 | Agent 可执行的任务契约：把需求写成可验证交付 | 05 | 13:03 | 19 | `ep08/output/executable-task-contract.mp4` |
| 09 | Cloud Agent、Worktree 与多 Agent：并行不是复制任务 | 12 | 12:33 | 19 | `ep09/output/cloud-agent-worktree-multi-agent.mp4` |
| 10 | AI 编程安全与团队治理：从 Prompt 到真实副作用 | 13 | 12:37 | 19 | `ep10/output/ai-coding-security-governance.mp4` |
| 11 | AI 编程到底有没有提效：从研究数字到团队净收益 | 14 | 13:10 | 20 | `ep11/output/ai-coding-productivity-evidence.mp4` |
| 12 | Agent Loop：AI Agent 为什么必须循环 | 15 | 18:35 | 20 | `ep12/output/agent-loop-runtime.mp4` |
| 13 | Harness Engineering：决定 Agent 上限的运行系统 | 16 | 18:56 | 20 | `ep13/output/harness-engineering.mp4` |

## 完整覆盖关系

- 基础心智模型：第 6、2、7、4 集覆盖博客 01–04。
- 工程方法：第 8、3、5 集覆盖博客 05–08。
- Brownfield 实战：第 1 集重组博客 09–11，保留真实 Git 节点与验证证据。
- 生产扩展：第 9–11 集覆盖博客 12–14。
- 运行机制补篇：第 12 集覆盖 Agent Loop，第 13 集覆盖 Harness Engineering。

16 篇博客全部进入视频系列，没有只保留文字而缺失视频映射的篇目。

## 本地预览

- 第 1 集：`http://localhost:3019/#project/ep01`
- 第 2 集：`http://localhost:3022/#project/ep02`
- 第 3 集：`http://localhost:3023/#project/ep03`
- 第 4 集：`http://localhost:3024/#project/ep04`
- 第 5 集：`http://localhost:3025/#project/ep05`
- 第 6 集：`http://localhost:3026/#project/ep06`
- 第 7 集：`http://localhost:3027/#project/ep07`
- 第 8 集：`http://localhost:3028/#project/ep08`
- 第 9 集：`http://localhost:3029/#project/ep09`
- 第 10 集：`http://localhost:3030/#project/ep10`
- 第 11 集：`http://localhost:3031/#project/ep11`
- 第 12 集：`http://localhost:3032/#project/ep12`
- 第 13 集：`http://localhost:3033/#project/ep13`

每集包含脚本、分镜、设计系统、扩展制作说明、逐场音频与 SRT、真实时间轴、HyperFrames Composition、3 张封面、最终成片、场景/转场联系表和 QA 报告。

## 统一叙事标准

- 开场先建立整集问题地图，概括章节关系，再用具体案例平滑进入第一章。
- 中段每章只回答一个核心问题，章节切换保留 0.52 秒数字静音，不加入可闻底噪或装饰 SFX。
- 结尾回收各章结论，形成可复用判断顺序，不只重复最后一张图。
- 云扬语音片段首尾使用 12 毫秒淡入淡出，避免拼接爆音。
- 原系列产品能力和研究数据以 `research-verification-2026-07-20.md` 为核验登记；两集补篇以 `research-verification-2026-07-21-agent-loop-harness.md` 为核验登记。

## 统一验收标准

- 时间轴无字幕重叠、跨场或短尾行。
- HyperFrames check 与 22 点 inspect 通过。
- 最终编码为 1920×1080、30fps、H.264、AAC。
- 逐场中点与全部转场均从编码后成片抽取并生成联系表。
- 每个场间音频空隙做分贝检查，排除章节切换的合成噪声。
- 源码、博客与工程仓库仍保留在本地；原 11 个视频成片已按用户授权提交 B 站定时发布，平台登记见 `../publish/bilibili/platform-verification-2026-07-20.md`。第 12、13 集仅本地交付。

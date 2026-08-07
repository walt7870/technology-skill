# Expanded Production Prompt · EP02

## Title + Style

- 标题：《Coding Agent 到底怎样工作：模型、工具与验证闭环》
- 画布：1920×1080，30fps，浅色结构化技术科普。
- 精确配色：纸灰 `#F2F0EA`、墨绿 `#172126`、青绿 `#287E79`、系统蓝 `#4D72A8`、状态黄 `#E7B64D`、异常珊瑚 `#B84A3A`。
- 字体：中文 PingFang SC 的本地等价字库 Hiragino Sans GB；代码与数据使用 SF Mono。
- 密度：每场包含网格、水印、注册标记、章节轨道、主证据、双结论条、进度和字幕，不使用渐变字、装饰球或空洞卡片墙。

## Rhythm

`PUNCH - HOLD - BUILD - BUILD - RESET / BUILD - PEAK - HOLD - RESET / PEAK - HOLD - BUILD / REVIEW - PROOF - RESOLVE`

同章节以 0.42 秒水平 Push 表示论证推进；章节切换以 0.52 秒 Blur Crossfade 表示认知层级变化；场 02 与场 08 使用硬切形成反差。最后一场整体淡出。

## Global Choreography

- BG：58px 结构网格缓慢平移；大号语义水印以 10% 青绿出现；注册标记从左右进入。
- MG：结构图位于带透视阴影的工作台，外框进入后图像在整个场景中 1.0→1.035 缓慢推近。
- FG：标题、章节轨道、双结论条和字幕承担阅读顺序；每场使用 5 种入口模式循环但同一元素只维护一个 Transform 轨迹。
- 每场内容保持可见直到转场接管，不为非最终场添加独立退场。

## Per-Scene Beats

1. **回答与执行**：错误心智世界；Prompt 与 Agent 两块证据产生强反差。BG 网格与 ANSWER 水印；MG 双面板；FG 红色盖章。面板分别从左右 SLIDE，盖章 STAMP。硬切到六层结构。
2. **六层结构**：像拆开一台控制系统。BG LAYERS 水印；MG Agent 六层图；FG 两条结论。外框 LIFT、图片 PUSH。0.42s Push。
3. **工具时序**：一次动作被展开成连续时序。BG SEQUENCE 水印；MG 时序图；FG 注册线。图框 SLIDE、时序保持慢推。0.42s Push。
4. **Harness**：运行时职责占满工作台。BG HARNESS 水印；MG 六职责矩阵；FG 黄色当前职责标签。矩阵 CASCADE。0.52s Blur Crossfade。
5. **工具契约**：错误选择沿管线放大。BG TOOLS 水印；MG 工具选择流程；FG 珊瑚错误节点。管线从左向右 DRAW。0.42s Push。
6. **上下文窗口**：时间轴逐步被信息填满。BG MEMORY 水印；MG 生命周期图；FG 预算结论。时间节点 DROP。0.42s Push。
7. **上下文快照**：深色局部终端像状态调试器。BG SNAPSHOT；MG 六行结构化状态；FG 下一动作。窗口 LIFT，行 CASCADE。硬切。
8. **结构化结果**：失败并非噪声墙，而是可路由证据。BG FEEDBACK；MG 错误终端；FG rootCause 珊瑚高亮。命令 TYPE、根因 PUNCH。0.52s Blur Crossfade。
9. **权限三边界**：工作区被允许、审批和拒绝包围。BG PERMISSION；MG 权限图；FG 边界结论。边界 DRAW。0.42s Push。
10. **不可信输入**：外部文本进入决策链，画面保持警觉而非恐怖。BG TRUST；MG Prompt Injection 路径；FG 红色风险节点。路径 CASCADE。0.42s Push。
11. **提前停止**：一条轨迹在验证之前被截断。BG STOP；MG 提前停止图；FG 停止点黄标。流程 DRAW 后 PUNCH。0.42s Push。
12. **四类门禁**：行为、回归、范围、证据四块编号落定。BG GATE；MG 4 个指标块；FG proof 条。数字 STAMP、证据 CASCADE。0.42s Push。
13. **Plan Mode**：方向决定先于实现。BG PLAN；MG Plan 流程；FG 人工确认节点。阶段逐段 SLIDE。0.52s Blur Crossfade。
14. **任务接口**：任务契约像代码接口展开。BG CONTRACT；MG 深色文本面板；FG验收行黄色高亮。行 TYPE、关键行 FILL。0.42s Push。
15. **轨迹对比**：成功、失败、纠偏并排形成证据。BG TRAJECTORY；MG 三栏图；FG 结论条。三栏 CASCADE。0.42s Push。
16. **只读评估**：六步实验构成安全沙箱。BG EVALUATE；MG 命令清单；FG DO NOT EDIT 标签。行依次 TYPE。0.42s Push。
17. **系统诊断**：失败被路由到搜索、工具、上下文和门禁。BG DEBUG；MG 诊断流程图；FG 第一处偏离黄标。节点 CASCADE。0.42s Push。
18. **系统乘积**：所有机制收束到完成定义。BG EVIDENCE；MG 完成图；FG “证据满足后再交付”。图框稳态 HOLD，最后整体 FADE。

## Recurring Motifs

- 青绿表示主流程，蓝色表示工具与外部系统，黄色表示当前判断，珊瑚表示失败和越权路径。
- 左侧章节轨道持续显示认知位置，顶部进度条持续显示时间位置。
- 所有终端与代码只作为局部深色证据，不改变整片浅色画布。

## Negative Prompt

- 不用产品营销镜头、不用机器人形象、不用霓虹赛博风、不用装饰性粒子。
- 不在字幕安全区放主证据；不长时间展示小字号完整 IDE。
- 不把概念图声称为某个具体产品的内部实现。

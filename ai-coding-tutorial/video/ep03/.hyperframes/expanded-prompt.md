# Expanded Production Prompt · EP03

## Title + Style

- 标题：《Context Engineering 实战：让 Agent 读到正确的信息》
- 画布：1920×1080，30fps，浅色结构化技术科普。
- 精确配色：纸灰 `#F2F0EA`、墨绿 `#172126`、青绿 `#287E79`、系统蓝 `#4D72A8`、状态黄 `#E7B64D`、异常珊瑚 `#B84A3A`。
- 字体：中文使用本地 Hiragino Sans GB；代码与元数据使用 SF Mono。
- 场景密度：固定网格、水印、注册标记、章节轨道、证据工作台、结论条、进度和字幕形成 8～10 个层次元素。

## Rhythm

`PUNCH - HOLD - BUILD - BUILD / SEARCH - BUILD - HOLD - PEAK - PEAK - RESET / LAYERS - BUILD - HOLD - BUILD - BUILD - GATE / CONFLICT - LEARN - BOUNDARY - DEBUG - RESOLVE`

同章节 0.42 秒水平 Push；章节切换 0.52 秒 Blur Crossfade；场 02 与场 08 短硬切；场 21 最终淡出。

## Global Choreography

- BG：浅色网格持续漂移，CONTEXT、RULES、SKILLS、LIFECYCLE 等超大水印建立语义世界。
- MG：18 张博客结构图以工作台方式呈现，外框有 2px 深绿边与 16px 下沉阴影，图片单独慢推。
- FG：章节轨道、标题、双结论条与字幕负责阅读顺序；青绿主流程、蓝色外部输入、黄色当前状态、珊瑚污染与冲突。
- 所有元素用同步 `fromTo` 构建确定性入口；不使用无限动画，不在转场前清空场景。

## Per-Scene Beats

1. **过量输入**：信息像重量压入工作台，信号值反而下降。双面板 SLIDE，红章 STAMP。硬切。
2. **五层上下文**：任务到反馈形成一组不同寿命的信息层。层级 CASCADE，0.42s Push。
3. **Prompt 边界**：Prompt 只占工作空间一角，规则、检索与工具围绕它。边界 DRAW，0.42s Push。
4. **预算时间线**：固定成本、代码、日志、历史依次消耗窗口。节点 DROP，0.52s Blur。
5. **检索管线**：任务实体沿搜索、符号、测试收敛到最小文件集。节点逐段 DRAW，0.42s Push。
6. **渐进披露**：根规则、路径规则、Skill、当前文件由外向内加载。层级 LIFT，0.42s Push。
7. **最小工作集**：深色状态面板列出六个当前证据与排除项。行 TYPE，0.42s Push。
8. **上下文污染**：错误输入穿过假设、引用和修改形成结果偏离。珊瑚路径 PUNCH。硬切。
9. **压缩风险**：保留、丢失、危险结果和缓解四栏对照。四栏 CASCADE，0.42s Push。
10. **Handoff**：交接文件像启动索引展开，关键证据黄色高亮。代码行 TYPE，0.52s Blur。
11. **四类配置**：Instructions、Rules、Skills、Hooks 各自承担一类职责。四栏 CASCADE，0.42s Push。
12. **优先级**：组织到任务形成不可逆覆盖层级。层级 DROP，0.42s Push。
13. **AGENTS.md**：六类适合常驻的信息形成内容矩阵。矩阵 FILL，0.42s Push。
14. **路径作用域**：规则沿后端、前端、迁移和测试路径逐层减噪。层级 LIFT，0.42s Push。
15. **Skill 加载**：发现、读取摘要、加载完整流程、执行、输出证据。流程 DRAW，0.42s Push。
16. **Hook 门禁**：格式、测试、安全、审计与限制像确定性闸门并排。闸门 STAMP，0.52s Blur。
17. **规则冲突**：多层指令合并后产生不一致结果。冲突节点珊瑚 PUNCH，0.42s Push。
18. **错误沉淀**：从重复错误到规则、Skill、Linter 和验证闭环。管线 CASCADE，0.42s Push。
19. **软硬边界**：Agent 工作区被软约束与硬控制分层包围。边界 DRAW，0.42s Push。
20. **Context Debugging**：结果异常沿追溯输入、删除噪声、补证据、重跑小任务收敛。节点逐段 FILL，0.42s Push。
21. **生命周期**：创建、选择、使用、验证、沉淀和丢弃形成闭环。状态机 DRAW，最终 HOLD 后 FADE。

## Recurring Motifs

- 五层结构与生命周期都使用由宽到窄、再回写的空间隐喻。
- 黄色只标记当前决策，珊瑚只标记污染、冲突和硬拒绝，避免一屏多焦点。
- 场 10、场 7 使用深色局部面板，作为结构图之间的视觉呼吸。

## Negative Prompt

- 不把“长上下文”简单描述成更智能，不把 RAG 说成权威事实来源。
- 不把 AGENTS.md、Rules、Skills、Hooks 混为同一优先级，也不把自然语言规则描述成安全边界。
- 不使用同尺寸卡片墙、无意义图标、营销式英雄区或小字号全屏代码。

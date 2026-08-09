# EP04 Storyboard：浏览器 DevTools 技术体系

状态：`planned`（脚本与博客草稿完成，等待真实配音）

## 视频规格

- 标题：《浏览器 DevTools 技术体系：DOM、网络、运行时与性能》
- 画布：1920×1080，30fps。
- 目标时长：5–7 分钟。
- 主视觉：同一个“加载更多”页面在 Elements、Console、Sources、Network 和 Performance 五个证据层上的变化。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 主画面 | 关键标签 | 结束状态 |
| --- | --- | --- | --- | --- |
| S01 本期内容 | DevTools 的五类证据面板和一条调试链 | 五面板证据地图 + 页面问题 | Elements、Console、Sources、Network、Performance | 观众知道本期要看什么 |
| S02 Elements / Computed | 节点是否存在、最终样式是什么 | DOM 树 + Computed 样式表 | display:none、visibility:hidden、opacity:0 | 区分节点不存在和被样式藏住 |
| S03 Console | 运行时异常和表达式验证 | 控制台报错与 REPL | `Cannot read properties of null`、`querySelector` | 先抓运行时错误 |
| S04 Sources | 断点、调用栈、作用域和 source map | 代码窗口 + breakpoint | breakpoint、call stack、scope、source map | 找到具体代码位置 |
| S05 Network | 请求、响应、状态码、缓存与时序 | 请求表 + waterfall | fetch、200、404、304、cache | 分清请求慢、失败和命中缓存 |
| S06 Performance | 主线程、长任务、layout shift 和 paint | flame chart + long task | long task、flame chart、layout shift、paint | 判断卡顿来自哪一步 |
| S07 整体总结 | 五面板的选择顺序和排查路径 | 证据链回收图 | Elements、Console、Sources、Network、Performance | 进入 EP05 HTML 语义 |

## 视觉与证据契约

- S01 直接出现五类面板和它们对应的证据层，不先讲界面装饰。
- S02 必须同时显示 DOM 和 Computed，才能说明“存在”和“可见”不是一回事。
- S03 必须展示一条运行时错误和一个表达式验证输入框。
- S04 必须能看到断点停住、调用栈和 scope 变量。
- S05 必须显示状态码、响应时间和缓存信息。
- S06 必须显示长任务或明显的主线程占用，不只摆一个空火焰图。
- S07 用一句话收束每个面板的职责，再给出下一期入口。
- 所有字幕、场景高亮和进度读取同一份 `assets/data/timeline.json`。

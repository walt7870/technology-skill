# EP03 Storyboard：Web 平台的三门语言

状态：`planned`（脚本与博客草稿完成，等待真实配音）

## 视频规格

- 标题：《Web 平台的三门语言：HTML、CSS 与 JavaScript》
- 画布：1920×1080，30fps。
- 目标时长：5–7 分钟。
- 主视觉：同一小页面在 HTML、CSS、JavaScript 三类责任下的结构、样式和行为变化。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 主画面 | 关键标签 | 结束状态 |
| --- | --- | --- | --- | --- |
| S01 本期内容 | HTML/CSS/JavaScript 的责任、连接关系和三个页面实验 | 三列责任地图 + 实验结果条 | HTML、CSS、JavaScript、DOM、Web API | 观众知道本期要分清三类页面结果 |
| S02 HTML 语义 | 元素语义、DOM 节点、原生行为和可访问性入口 | HTML 代码到 DOM 树，再到原生 button 行为 | button、h1、nav、form、DOM | HTML 产出有语义的文档树 |
| S03 CSS 样式 | 选择器、层叠、继承、Computed Style 和布局 | CSS 规则到 Computed，再到布局卡片 | selector、cascade、computed、Flexbox、Grid | CSS 产出最终样式和布局 |
| S04 JavaScript 运行逻辑 | 事件、DOM 更新、fetch、Storage 和运行时状态 | click 事件流和购物车计数变化 | click、DOM API、fetch、Storage、Promise | JavaScript 产出动态行为和状态 |
| S05 浏览器模型连接 | HTML→DOM，CSS→样式规则，JavaScript↔DOM/Web API | 三层连接图 | DOM、CSSOM、Web API、framework | 三者通过浏览器模型协作 |
| S06 三个实验 | 禁用 CSS、禁用 JavaScript、button 替换 div 的差异 | 三张实验结果面板 | Disable CSS、Disable JavaScript、button vs div | 用现象定位责任边界 |
| S07 整体总结 | 结构语义、表现布局、行为运行逻辑与 DevTools 入口 | 三门语言回收图 + 下一期面板入口 | Elements、Computed、Console、Network、Performance | 进入 EP04 DevTools 证据体系 |

## 视觉与证据契约

- S01 直接出现本期三类技术责任，避免标题式空转。
- S02 的 `<button>` 示例必须同时显示 DOM 节点、键盘焦点和按钮角色。
- S03 使用 `Computed` 面板式结果说明 CSS 已经被计算，不只展示源码。
- S04 使用同一购物车按钮，把事件、DOM 更新和请求能力连到 JavaScript。
- S05 连线从节点外侧通过，不穿过 DOM、CSSOM 或 Web API 标签。
- S06 三个实验要显示“观察结果”，不是只写实验名称。
- S07 用三句短结论收回开头：结构与语义、表现与布局、行为与运行逻辑。
- 所有字幕、场景高亮和进度读取同一份 `assets/data/timeline.json`。

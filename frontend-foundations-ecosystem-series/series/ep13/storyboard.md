# EP13 Storyboard：浏览器事件系统：监听、冒泡、委托与默认行为

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《浏览器事件系统：监听、冒泡、委托与默认行为》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | 事件把用户操作变成可处理的程序入口 | flow | event、addEventListener、bubbling |
| S02 事件监听 | addEventListener 把函数挂到事件上 | code | addEventListener、click、event |
| S03 target | target 是触发源，currentTarget 是监听者 | compare | target、currentTarget |
| S04 事件传播 | 事件会经历捕获、目标和冒泡 | flow | capture、bubble、stopPropagation |
| S05 事件委托 | 事件委托把监听器放在共同父级 | code | delegation、matches、closest |
| S06 默认行为 | 有些事件自带浏览器默认行为 | cards | preventDefault、form、link |
| S07 整体总结 | 事件系统连接用户动作和页面逻辑 | cards | event、event loop |

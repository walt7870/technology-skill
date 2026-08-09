# EP22 Storyboard：组件化 UI 与响应式更新模型

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《组件化 UI 与响应式更新模型》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | 组件把界面拆成可组合的状态单元 | flow | component、props、state、reactivity |
| S02 组件 | 组件把结构、样式和交互放进一个边界 | cards | component、boundary、reuse |
| S03 props/state | props 是外部输入，state 是内部变化 | flow | props、state、data flow |
| S04 声明式 UI | 声明式 UI 用状态描述结果，而不是手动改每个 DOM | code | declarative UI、DOM、render |
| S05 响应式 | 响应式系统追踪状态和界面的依赖关系 | flow | reactivity、dependency、update |
| S06 调度 | 调度器把多次变化合并成更合适的更新 | cards | scheduler、batch、render |
| S07 整体总结 | 组件化和响应式是理解框架的公共底层 | cards | component、reactivity、framework |

# EP32 Storyboard：Vue 深讲：单文件组件、响应式系统、Composition API 与渐进式架构

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《Vue 深讲：单文件组件、响应式系统、Composition API 与渐进式架构》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | Vue 用模板和响应式状态，把页面变化组织成可追踪的组件 | flow | Vue、SFC、reactivity、Composition API |
| S02 单文件组件 | SFC 把结构、逻辑和样式收在同一个组件边界里 | code | SFC、template、style |
| S03 模板指令 | 模板指令把数据绑定、条件、列表和事件写成声明式关系 | cards | v-bind、v-if、v-for、v-on |
| S04 响应式 | Vue 响应式系统会追踪谁读取了状态，再在变化时通知更新 | flow | ref、reactive、tracking |
| S05 派生状态 | computed 适合派生结果，watch 适合同步外部副作用 | compare | computed、watch、watchEffect |
| S06 Composition API | Composition API 按业务逻辑组织代码，而不是按选项分类 | cards | Composition API、Options API、composable |
| S07 组件通信 | Vue 组件通信从 props 和 emit 开始，再扩展到 provide 与状态库 | flow | props、emit、provide、Pinia |
| S08 渐进式 | Vue 的渐进式不是只适合小项目，而是允许从不同入口采用 | flow | progressive、Vue Router、Pinia、Vite |
| S09 生命周期 | 生命周期钩子用来接入组件创建、挂载、更新和卸载时机 | flow | onMounted、onUpdated、onUnmounted |
| S10 Slot | slot 让组件暴露结构插槽，而不是把所有内容写死 | compare | slot、scoped slot、props |
| S11 路由 | Vue Router 把 URL 映射到组件树和页面状态 | flow | Vue Router、route params、guard |
| S12 状态库 | Pinia 适合管理跨页面共享状态，但不该替代局部 state | cards | Pinia、store、state |
| S13 编译优化 | Vue 编译器会利用模板结构，帮助运行时更精确地更新 | flow | compiler、static、patch |
| S14 整体总结 | Vue 的核心是模板可读性、响应式追踪和渐进式应用边界 | cards | Vue、SFC、reactivity |

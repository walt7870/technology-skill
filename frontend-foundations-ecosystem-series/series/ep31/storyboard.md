# EP31 Storyboard：React 深讲：组件函数、Hooks、状态更新与生态边界

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《React 深讲：组件函数、Hooks、状态更新与生态边界》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | React 把界面拆成组件函数，再用状态变化驱动 UI 重新计算 | flow | React、JSX、Hooks、state |
| S02 组件函数 | React 组件本质上是用数据计算界面的函数 | code | component、props、render |
| S03 JSX | JSX 让结构和逻辑靠得更近，但它仍然是 JavaScript 表达式 | compare | JSX、JavaScript、className |
| S04 状态更新 | state 更新不是立刻改变量，而是安排一次新的渲染 | flow | useState、setState、batching |
| S05 Hooks | Hooks 让函数组件拥有状态和生命周期入口 | cards | Hooks、useMemo、useRef |
| S06 Effect | useEffect 用来同步外部系统，不是普通计算的收纳箱 | flow | useEffect、dependency、cleanup |
| S07 数据流 | React 默认用单向数据流组织组件协作 | flow | props、callback、context |
| S08 列表复用 | key 决定列表项的身份，不只是为了消除警告 | compare | key、list、identity |
| S09 提交阶段 | render 阶段计算 UI，commit 阶段才真正改 DOM | flow | render、commit、Strict Mode |
| S10 表单状态 | 受控组件让输入框的值来自 React state | flow | controlled、form、onChange |
| S11 数据请求 | 服务端数据不是普通 UI state，需要处理缓存、重试和失效 | compare | server state、cache、loading |
| S12 性能边界 | React 性能问题通常来自无关渲染、昂贵计算和不稳定引用 | cards | Profiler、memo、useCallback |
| S13 生态边界 | React 应用常常需要框架来补齐路由、数据和渲染架构 | flow | Next.js、Router、SSR、SSG |
| S14 整体总结 | React 的核心不是 API 数量，而是渲染模型和生态边界 | cards | React、Hooks、ecosystem |

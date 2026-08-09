# EP14 Storyboard：事件循环：调用栈、任务队列、微任务与渲染

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《事件循环：调用栈、任务队列、微任务与渲染》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | 事件循环决定异步代码什么时候执行 | flow | event loop、call stack、microtask |
| S02 调用栈 | 调用栈一次只执行一段 JavaScript | cards | call stack、main thread、long task |
| S03 任务队列 | 事件和定时器通常排进任务队列 | code | task、setTimeout、event |
| S04 微任务 | Promise 回调进入微任务队列 | code | Promise、microtask、queueMicrotask |
| S05 渲染时机 | 渲染发生在事件循环的空隙里 | flow | render、requestAnimationFrame、paint |
| S06 async/await | async/await 是 Promise 的语法外衣 | cards | async、await、Promise |
| S07 整体总结 | 事件循环给异步代码排执行顺序 | cards | event loop、Fetch |

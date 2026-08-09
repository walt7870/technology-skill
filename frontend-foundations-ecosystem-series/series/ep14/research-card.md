# EP14 研究卡：事件循环：调用栈、任务队列、微任务与渲染

状态：`planned`

## 中心问题

JavaScript 事件循环怎样安排同步代码、任务、微任务和浏览器渲染？

## 本集回答

- 调用栈和主线程的基本模型。
- 任务队列与 setTimeout、事件回调的关系。
- 微任务与 Promise 的执行时机。
- requestAnimationFrame 和渲染时机的关系。

## 本集不展开

- Node.js 事件循环完整阶段。
- 浏览器调度器源码实现。
- Web Worker 深度并发模型。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 标准 | HTML Event Loop | 浏览器事件循环基线 |
| 规范 | ECMAScript Promise Jobs | 微任务语义 |
| 浏览器文档 | MDN Event loop / requestAnimationFrame | 开发者解释 |

## 内容风险

- 不要把 setTimeout 0 当成立即执行。
- 不要把 async/await 当成新线程。
- 不要忽略长任务对渲染和输入的影响。

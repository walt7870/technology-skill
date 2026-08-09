export default {
  ep: "ep14",
  title: "事件循环：调用栈、任务队列、微任务与渲染",
  shortTitle: "JavaScript 事件循环",
  subtitle: "call stack、task、microtask、Promise 与 render",
  stageLabel: "JavaScript 地基 / 异步模型",
  articleFile: "14-javascript-event-loop.md",
  pronunciation: "保留 event loop、call stack、task、microtask、Promise、setTimeout、requestAnimationFrame、render 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期解释 JavaScript 为什么是单线程执行，但仍能处理点击、定时器、网络回调和页面渲染。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "事件循环决定异步代码什么时候执行", kicker: "event loop", lead: "点击回调、Promise、定时器和渲染都要排队。", text: `这一期看 JavaScript 事件循环。我们会讲调用栈、任务队列、微任务队列、Promise 回调、setTimeout、requestAnimationFrame 和浏览器渲染之间的关系。重点是建立时间模型：同步代码先跑完，微任务在当前任务结束后清空，宏任务一轮一轮进入，浏览器在合适时机渲染页面。`, keywords: ["event loop", "call stack", "microtask"], visual: { type: "flow", steps: [{ title: "同步执行", text: "进入 call stack" }, { title: "任务回调", text: "事件和定时器排队" }, { title: "微任务", text: "Promise 优先清空" }, { title: "渲染", text: "浏览器更新画面" }] } },
    { id: "stack", nav: "调用栈", title: "调用栈一次只执行一段 JavaScript", kicker: "call stack", lead: "函数调用会入栈，执行完再出栈。", text: `JavaScript 在主线程上执行时，调用栈一次只跑当前这段代码。函数 A 调用函数 B，B 会进栈，B 执行完再回到 A。只要调用栈长时间不清空，浏览器就没机会处理点击、滚动和渲染，所以页面会卡住。长任务优化的第一步，就是别让同步代码霸占主线程太久。`, keywords: ["call stack", "main thread", "long task"], visual: { type: "cards", cards: [{ title: "push", text: "函数调用进入栈。", tag: "call" }, { title: "run", text: "当前函数执行。", tag: "execute" }, { title: "pop", text: "执行结束离开栈。", tag: "return" }] } },
    { id: "tasks", nav: "任务队列", title: "事件和定时器通常排进任务队列", kicker: "task queue", lead: "点击回调不是凭空插进正在执行的代码里。", text: `用户点击、计时器到点、网络事件等，会把对应回调排进任务队列。当前同步代码执行完，调用栈清空后，事件循环才会取下一个任务执行。setTimeout(fn, 0) 不是立即执行，而是把 fn 放到后续任务里，至少要等当前任务结束。`, keywords: ["task", "setTimeout", "event"], visual: { type: "code", code: `console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
// A, C, B`, title: "任务排队", points: ["同步日志先执行。", "setTimeout 回调进入后续任务。", "0 毫秒也不是插队。"] } },
    { id: "microtasks", nav: "微任务", title: "Promise 回调进入微任务队列", kicker: "Promise / microtask", lead: "微任务会在当前任务结束后、下一轮任务前执行。", text: `Promise.then、queueMicrotask 这类回调进入微任务队列。当前任务执行完后，浏览器会先清空微任务，再去处理下一个任务。这样 Promise 回调通常比 setTimeout 更早执行。但如果微任务不断追加微任务，也可能拖延渲染和后续事件处理。`, keywords: ["Promise", "microtask", "queueMicrotask"], visual: { type: "code", code: `console.log("A");
Promise.resolve().then(() => console.log("B"));
setTimeout(() => console.log("C"), 0);
console.log("D");
// A, D, B, C`, title: "微任务优先", points: ["同步先完成。", "微任务在任务间隙清空。", "定时器是后续任务。"] } },
    { id: "render", nav: "渲染时机", title: "渲染发生在事件循环的空隙里", kicker: "render / rAF", lead: "DOM 改了不等于屏幕立刻刷新。", text: `浏览器会在合适的事件循环时机更新渲染。你修改 DOM 后，屏幕不一定立刻变化；浏览器会合并样式计算、布局和绘制。requestAnimationFrame 会在下一次绘制前调用，适合做动画读写。理解这个节奏，就能解释为什么大量同步任务会让动画掉帧。`, keywords: ["render", "requestAnimationFrame", "paint"], visual: { type: "flow", steps: [{ title: "任务执行", text: "处理 JS 回调" }, { title: "微任务", text: "清空 Promise 回调" }, { title: "rAF", text: "绘制前执行" }, { title: "paint", text: "更新屏幕" }] } },
    { id: "async_await", nav: "async/await", title: "async/await 是 Promise 的语法外衣", kicker: "async / await", lead: "await 后面的代码会在异步结果回来后继续。", text: `async 函数会返回 Promise。遇到 await 时，函数暂停，把后续逻辑放到 Promise 继续执行的路径里。它让异步代码更像同步写法，但底层仍然遵守事件循环和微任务规则。调试 async/await 时，不要只看代码顺序，还要看哪些部分已经被切到异步延续里。`, keywords: ["async", "await", "Promise"], visual: { type: "cards", cards: [{ title: "async", text: "函数返回 Promise。", tag: "wrapper" }, { title: "await", text: "暂停当前 async 函数。", tag: "pause" }, { title: "continue", text: "结果回来后继续执行。", tag: "microtask" }] } },
    { id: "summary", nav: "整体总结", title: "事件循环给异步代码排执行顺序", kicker: "下一期：Fetch", lead: "知道什么时候执行，才能写稳网络请求和 UI 更新。", text: `这一期总结一下：调用栈执行同步代码；事件、计时器进入任务队列；Promise 回调进入微任务队列；微任务会在当前任务结束后清空；浏览器在合适时机渲染；async/await 仍然建立在 Promise 上。下一期看 Fetch，浏览器怎样发请求、收响应并处理错误。`, keywords: ["event loop", "Fetch"], visual: { type: "cards", cards: [{ title: "同步", text: "call stack。", tag: "now" }, { title: "异步", text: "task 和 microtask。", tag: "later" }, { title: "画面", text: "render 和 rAF。", tag: "paint" }] } }
  ],
  research: { center: "JavaScript 事件循环怎样安排同步代码、任务、微任务和浏览器渲染？", answers: ["调用栈和主线程的基本模型。", "任务队列与 setTimeout、事件回调的关系。", "微任务与 Promise 的执行时机。", "requestAnimationFrame 和渲染时机的关系。"], outOfScope: ["Node.js 事件循环完整阶段。", "浏览器调度器源码实现。", "Web Worker 深度并发模型。"], sources: [["标准", "HTML Event Loop", "浏览器事件循环基线"], ["规范", "ECMAScript Promise Jobs", "微任务语义"], ["浏览器文档", "MDN Event loop / requestAnimationFrame", "开发者解释"]], risks: ["不要把 setTimeout 0 当成立即执行。", "不要把 async/await 当成新线程。", "不要忽略长任务对渲染和输入的影响。"] },
  articleSections: [{ title: "调用栈执行同步代码", body: "主线程一次只执行当前调用栈里的 JavaScript。长时间不清空会阻塞输入和渲染。" }, { title: "任务处理事件和定时器", body: "点击、定时器等回调会排进任务队列，等当前任务结束后再执行。" }, { title: "微任务通常更早", body: "Promise 回调进入微任务队列，会在当前任务结束后、下一个任务前清空。" }, { title: "渲染在空隙里发生", body: "DOM 修改会被浏览器合并到后续渲染时机。`requestAnimationFrame` 适合绘制前更新。" }],
  articleSummary: "事件循环解释了异步代码的执行顺序。同步、任务、微任务和渲染的关系清楚了，网络请求和 UI 更新才不会乱。"
};

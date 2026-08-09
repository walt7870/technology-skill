export default {
  ep: "ep11",
  title: "JavaScript 语言基础：值、函数、对象与作用域",
  shortTitle: "JavaScript 语言基础",
  subtitle: "value、function、object、scope 与 closure",
  stageLabel: "JavaScript 地基 / 语言模型",
  articleFile: "11-javascript-language-model.md",
  pronunciation: "保留 JavaScript、value、function、object、scope、closure、this、prototype、Promise 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期从语言模型角度解释 JavaScript：值怎样流动，函数怎样执行，对象怎样组织数据，作用域怎样决定变量访问。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "JavaScript 负责页面里的逻辑和状态变化", kicker: "value / function / object", lead: "理解语言本身，后面操作 DOM、请求数据和写框架才会稳。", text: `这一期看 JavaScript 语言基础。我们会讲值和类型、变量绑定、函数调用、对象组织、作用域和闭包，再简单点到 this 和 prototype。重点不是背语法清单，而是建立一条思路：JavaScript 程序就是值在函数之间流动，状态在对象里组织，变量访问由作用域决定。`, keywords: ["JavaScript", "value", "function", "object"], visual: { type: "flow", steps: [{ title: "值", text: "数据进入程序" }, { title: "函数", text: "逻辑处理数据" }, { title: "对象", text: "组织状态和行为" }, { title: "作用域", text: "决定变量可见性" }] } },
    { id: "values", nav: "值与类型", title: "值有类型，变量只是绑定名字", kicker: "number / string / boolean", lead: "变量不是盒子本身，更像指向某个值的名字。", text: `JavaScript 里的值有类型，比如 number、string、boolean、null、undefined、symbol、bigint，还有对象类型。let 和 const 创建的是名字到值的绑定。原始值通常按值理解，对象值按引用理解。很多新手问题，比如对象改了以后另一个变量也变了，根源就是没区分变量名和对象值。`, keywords: ["number", "string", "object", "const"], visual: { type: "compare", items: [{ title: "原始值", text: "数字、字符串、布尔值更像不可变数据。", tag: "primitive" }, { title: "对象值", text: "数组、函数、普通对象通过引用访问。", tag: "reference" }] } },
    { id: "functions", nav: "函数", title: "函数把输入变成输出，也能保留上下文", kicker: "function / return", lead: "函数是 JavaScript 组织逻辑的基本单位。", text: `函数接收参数，执行语句，返回结果。它可以作为值传递给另一个函数，也可以被存在对象里作为方法。回调、事件监听、数组 map 和 Promise 都离不开函数是一等值这个特性。写前端时，很多问题其实是在问：这段逻辑什么时候被调用，调用时拿到哪些值。`, keywords: ["function", "return", "callback"], visual: { type: "code", code: `function formatPrice(value) {
  return "¥" + value.toFixed(2);
}

button.addEventListener("click", onClick);`, title: "函数是一等值", points: ["可以命名后调用。", "可以作为回调传递。", "执行时才读取当前输入。"] } },
    { id: "objects", nav: "对象", title: "对象把相关数据和行为放在一起", kicker: "object / array", lead: "数组、DOM 节点、配置项，本质上都在组织对象关系。", text: `对象是键和值的集合，数组是有顺序的对象，函数本身也可以被当成对象。前端项目里的用户信息、组件 props、请求配置、DOM 节点引用，都是对象模型的一部分。理解对象以后，再看解构、展开、浅拷贝和不可变更新，才知道它们真正改变的是哪一层引用。`, keywords: ["object", "array", "props"], visual: { type: "cards", cards: [{ title: "plain object", text: "用键值组织业务数据。", tag: "data" }, { title: "array", text: "用顺序组织列表。", tag: "list" }, { title: "function", text: "既能调用，也能被传递。", tag: "callable" }] } },
    { id: "scope", nav: "作用域", title: "作用域决定变量从哪里找", kicker: "scope / closure", lead: "代码能访问哪些变量，不靠感觉，靠词法作用域。", text: `JavaScript 使用词法作用域。函数在哪里定义，就能记住那里的外层变量。闭包不是神秘技巧，它只是函数和它能访问的外部环境一起被保留下来。事件回调、计时器、模块私有变量和 React Hooks 都大量依赖闭包。调试闭包问题时，要看函数定义位置，而不是只看调用位置。`, keywords: ["scope", "closure", "Hooks"], visual: { type: "code", code: `function createCounter() {
  let count = 0;
  return function add() {
    count++;
    return count;
  };
}`, title: "闭包", points: ["add 记住外层 count。", "count 不在全局暴露。", "多次调用共享同一环境。"] } },
    { id: "this_proto", nav: "this 与原型", title: "this 看调用方式，prototype 负责共享能力", kicker: "this / prototype", lead: "这两块不用一开始钻太深，但要知道它们解决什么问题。", text: `this 的值主要由调用方式决定：作为对象方法调用、普通函数调用、构造调用、箭头函数捕获外层 this，结果都不同。prototype 则让多个对象共享方法。现代前端更多使用 class、模块和函数式写法，但浏览器对象、数组方法和很多库的底层，仍然离不开原型链。`, keywords: ["this", "prototype", "class"], visual: { type: "cards", cards: [{ title: "this", text: "和函数怎么被调用有关。", tag: "call site" }, { title: "arrow", text: "捕获外层 this。", tag: "lexical" }, { title: "prototype", text: "共享方法和查找链。", tag: "lookup" }] } },
    { id: "summary", nav: "整体总结", title: "JavaScript 的核心是值、函数和作用域", kicker: "下一期：DOM", lead: "语言模型清楚了，操作页面才不会乱。", text: `这一期把 JavaScript 语言基础收一下：值有类型，变量是绑定；函数是一等值，负责组织逻辑；对象组织状态；作用域和闭包决定变量访问；this 和 prototype 补上调用方式和共享能力。下一期把 JavaScript 放回浏览器里，看 DOM 怎样让脚本读取和修改页面结构。`, keywords: ["JavaScript", "DOM"], visual: { type: "cards", cards: [{ title: "值", text: "类型和引用。", tag: "value" }, { title: "函数", text: "调用和回调。", tag: "function" }, { title: "作用域", text: "变量查找和闭包。", tag: "scope" }] } }
  ],
  research: { center: "JavaScript 的语言模型如何支撑前端逻辑、状态和后续 Web API 使用？", answers: ["值、类型和变量绑定的区别。", "函数作为一等值如何支撑回调和事件。", "对象、数组和引用如何组织状态。", "作用域、闭包、this 和 prototype 的基本边界。"], outOfScope: ["完整 ECMAScript 规范逐章讲解。", "高级类型体操和编译器实现。", "框架响应式系统，留到框架批次。"], sources: [["规范", "ECMAScript Language Specification", "语言机制基线"], ["浏览器文档", "MDN JavaScript Guide", "开发者解释"], ["实验", "闭包计数器与对象引用示例", "可复现演示"]], risks: ["不要把变量当成存储盒子而忽略引用。", "不要把闭包讲成魔法。", "不要一开始深陷 this 细节，先建立调用方式模型。"] },
  articleSections: [{ title: "变量是名字到值的绑定", body: "原始值和对象值的行为不同。理解引用，是理解数组、对象和状态更新的前提。" }, { title: "函数是一等值", body: "函数可以被传递、保存和返回，所以回调、事件监听和 Promise 都能成立。" }, { title: "对象组织状态", body: "普通对象、数组、函数和 DOM 节点都可以纳入对象模型理解。" }, { title: "作用域和闭包解释变量访问", body: "函数会保留定义处的外部环境，这就是闭包的基础。" }],
  articleSummary: "JavaScript 程序可以先看成值、函数、对象和作用域之间的关系。这个模型越清楚，后面的 DOM、事件和异步越容易理解。"
};

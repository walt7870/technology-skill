export default {
  ep: "ep12",
  title: "DOM 编程：节点、查询、修改与渲染影响",
  shortTitle: "DOM 编程",
  subtitle: "node、querySelector、attribute、classList 与 layout",
  stageLabel: "JavaScript 地基 / DOM",
  articleFile: "12-dom-programming.md",
  pronunciation: "保留 DOM、node、document、querySelector、classList、attribute、layout、MutationObserver 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期解释 DOM 编程怎样让 JavaScript 读取和修改页面结构，以及这些修改怎样影响浏览器渲染。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "DOM 是 JavaScript 操作页面的结构接口", kicker: "document / node", lead: "脚本不是直接改屏幕，而是改浏览器维护的文档树。", text: `这一期看 DOM 编程。我们会讲 document、节点树、querySelector 查询、文本和属性修改、classList 切换样式、创建和插入节点，以及 DOM 修改对样式计算、布局和绘制的影响。理解 DOM，才能知道为什么框架最后还是要把组件结果落到真实页面上。`, keywords: ["DOM", "document", "node"], visual: { type: "flow", steps: [{ title: "查询", text: "找到节点" }, { title: "读取", text: "拿到文本和属性" }, { title: "修改", text: "更新结构和样式入口" }, { title: "渲染", text: "触发后续计算" }] } },
    { id: "tree", nav: "节点树", title: "HTML 会被解析成 DOM 节点树", kicker: "node tree", lead: "元素、文本、注释，都会成为不同类型的节点。", text: `浏览器解析 HTML 后，会得到一棵 DOM 节点树。document 是入口，html、body、div、button 是元素节点，文字内容是文本节点。我们在 JavaScript 里操作的不是 HTML 字符串本身，而是这棵树上的对象。节点有父子、兄弟和属性关系，页面结构也因此能被脚本遍历和修改。`, keywords: ["node", "document", "element"], visual: { type: "cards", cards: [{ title: "document", text: "整棵树的入口。", tag: "root" }, { title: "element", text: "标签对应的节点对象。", tag: "tag" }, { title: "text", text: "标签之间的文字节点。", tag: "content" }] } },
    { id: "query", nav: "查询节点", title: "querySelector 用 CSS 选择器找到元素", kicker: "querySelector", lead: "查节点最好从稳定语义或数据标记开始。", text: `querySelector 和 querySelectorAll 可以用 CSS 选择器查找元素。比如 document.querySelector("[data-submit]") 找到提交按钮。实际项目里，不建议依赖很脆的层级路径；更稳的是用语义元素、id、class 或 data 属性作为查询入口。查到节点以后，才能读取文本、绑定事件或修改状态。`, keywords: ["querySelector", "data attribute"], visual: { type: "code", code: `const button = document.querySelector("[data-submit]");
const items = document.querySelectorAll(".todo-item");`, title: "查询入口", points: ["querySelector 返回第一个匹配元素。", "querySelectorAll 返回静态列表。", "data-* 适合做行为标记。"] } },
    { id: "modify", nav: "修改内容", title: "修改 DOM 要分清文本、属性和结构", kicker: "textContent / attribute", lead: "不同修改入口会影响不同浏览器信息。", text: `修改 DOM 时，要分清修改的是文本、属性、样式类名还是结构。textContent 改文本，setAttribute 改属性，classList 切换类名，append 可以插入新节点。innerHTML 虽然方便，但会重新解析字符串，并带来安全风险。日常优先用明确 API 表达意图。`, keywords: ["textContent", "setAttribute", "classList", "innerHTML"], visual: { type: "cards", cards: [{ title: "textContent", text: "更新可见文字。", tag: "text" }, { title: "setAttribute", text: "更新属性和语义信息。", tag: "attribute" }, { title: "classList", text: "切换 CSS 状态。", tag: "style hook" }] } },
    { id: "create", nav: "创建节点", title: "创建节点比拼字符串更可控", kicker: "createElement", lead: "需要插入结构时，可以显式创建元素和文本。", text: `创建结构可以用 document.createElement，再设置文本、属性和类名，最后 append 到目标容器。这样做比拼接 HTML 字符串更可控，也更容易避免把用户输入当成 HTML 解析。大量插入时，可以先用 DocumentFragment 组装，再一次性放进页面，减少中间状态带来的开销。`, keywords: ["createElement", "append", "DocumentFragment"], visual: { type: "code", code: `const li = document.createElement("li");
li.textContent = title;
li.classList.add("todo-item");
list.append(li);`, title: "创建并插入", points: ["创建元素节点。", "用 textContent 放文本。", "最后插入目标容器。"] } },
    { id: "render", nav: "渲染影响", title: "DOM 修改可能触发样式、布局和绘制", kicker: "style / layout / paint", lead: "脚本改的是树，浏览器还要把变化反映到屏幕上。", text: `DOM 修改之后，浏览器可能重新计算样式、布局和绘制。改 class 可能影响样式，插入节点可能影响布局，读取 offsetWidth 这类布局信息时，浏览器可能被迫先把前面的修改计算完。性能优化不是不改 DOM，而是避免频繁读写交错，尽量把修改批量处理。`, keywords: ["style", "layout", "paint", "offsetWidth"], visual: { type: "flow", steps: [{ title: "DOM 变化", text: "节点或属性改变" }, { title: "样式计算", text: "规则重新匹配" }, { title: "布局", text: "尺寸和位置更新" }, { title: "绘制", text: "画到屏幕上" }] } },
    { id: "summary", nav: "整体总结", title: "DOM 是页面结构的可编程入口", kicker: "下一期：事件系统", lead: "先找到节点，再明确读取和修改什么。", text: `这一期可以这样收：DOM 把 HTML 变成节点树，querySelector 负责找到节点，textContent、attribute、classList 和 createElement 负责明确修改内容、语义、样式入口和结构。DOM 修改会影响后续渲染流程。下一期看事件系统，用户点击、输入和键盘操作怎样进入 JavaScript。`, keywords: ["DOM", "event"], visual: { type: "cards", cards: [{ title: "结构", text: "节点树。", tag: "node" }, { title: "操作", text: "查询、读取、修改。", tag: "API" }, { title: "影响", text: "样式、布局、绘制。", tag: "render" }] } }
  ],
  research: { center: "DOM 编程怎样让 JavaScript 读取、修改页面结构并影响渲染？", answers: ["HTML 如何形成 DOM 节点树。", "查询、读取、修改和创建节点的常用 API。", "innerHTML 与明确 DOM API 的风险差异。", "DOM 修改如何影响样式、布局和绘制。"], outOfScope: ["虚拟 DOM diff 细节，留到框架批次。", "复杂渲染性能剖析，留到性能单集。", "Web Components 深度实践。"], sources: [["标准", "DOM Standard", "节点、文档和 API 基线"], ["浏览器文档", "MDN DOM / Document APIs", "开发者解释"], ["工具", "Chrome DevTools Elements / Performance", "验证修改和渲染影响"]], risks: ["不要把 DOM 当成字符串拼接目标。", "不要忽略 innerHTML 的安全风险。", "不要频繁交错读写布局信息。"] },
  articleSections: [{ title: "DOM 是节点树", body: "浏览器把 HTML 解析成 document 入口下的节点树，JavaScript 操作的是这些节点对象。" }, { title: "查询要稳定", body: "`querySelector` 很方便，但选择器应该基于稳定语义或 data 属性，避免依赖脆弱层级。" }, { title: "修改要明确", body: "文本用 `textContent`，属性用 `setAttribute`，样式状态用 `classList`，结构用 `createElement` 和 `append`。" }, { title: "DOM 修改会影响渲染", body: "节点变化可能触发样式计算、布局和绘制。批量修改通常比读写交错更稳。" }],
  articleSummary: "DOM 是 JavaScript 操作页面的结构接口。查到节点、明确修改、理解渲染影响，是写可靠交互的基础。"
};

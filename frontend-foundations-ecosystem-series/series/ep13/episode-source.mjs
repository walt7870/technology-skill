export default {
  ep: "ep13",
  title: "浏览器事件系统：监听、冒泡、委托与默认行为",
  shortTitle: "浏览器事件系统",
  subtitle: "addEventListener、target、bubbling、delegation 与 preventDefault",
  stageLabel: "JavaScript 地基 / 事件",
  articleFile: "13-browser-event-system.md",
  pronunciation: "保留 event、addEventListener、target、currentTarget、bubbling、capture、delegation、preventDefault 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期解释浏览器事件怎样把用户操作送进 JavaScript，以及冒泡、委托和默认行为为什么重要。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "事件把用户操作变成可处理的程序入口", kicker: "event / listener", lead: "点击、输入、键盘、滚动，都会通过事件进入脚本。", text: `这一期看浏览器事件系统。我们会讲 addEventListener 怎样注册监听，event.target 和 currentTarget 有什么区别，事件捕获和冒泡怎样传播，事件委托为什么常用，以及 preventDefault 和 stopPropagation 分别会改变什么。事件是前端交互的入口，理解它，组件通信和表单交互都会清楚很多。`, keywords: ["event", "addEventListener", "bubbling"], visual: { type: "flow", steps: [{ title: "用户操作", text: "点击、输入、键盘" }, { title: "生成事件", text: "浏览器创建 event" }, { title: "传播", text: "捕获、目标、冒泡" }, { title: "监听器", text: "JavaScript 处理" }] } },
    { id: "listener", nav: "事件监听", title: "addEventListener 把函数挂到事件上", kicker: "addEventListener", lead: "监听器不是立刻执行，而是在事件发生时被调用。", text: `addEventListener 接收事件名和处理函数。比如 button.addEventListener("click", handleClick)，意思是当按钮点击事件发生时，浏览器调用 handleClick。处理函数会拿到 event 对象，里面包含事件类型、目标元素、按键、坐标等信息。调试事件时，先确认监听挂在谁身上，再看事件何时触发。`, keywords: ["addEventListener", "click", "event"], visual: { type: "code", code: `button.addEventListener("click", (event) => {
  console.log(event.type);
  console.log(event.target);
});`, title: "监听点击", points: ["事件发生时调用函数。", "event 保存事件上下文。", "监听对象影响 currentTarget。"] } },
    { id: "target", nav: "target", title: "target 是触发源，currentTarget 是监听者", kicker: "target / currentTarget", lead: "事件委托和嵌套点击，经常卡在这两个属性上。", text: `event.target 指向最初触发事件的节点，currentTarget 指向当前正在执行监听器的节点。一个列表项里有按钮，点击按钮时 target 可能是 button，但如果监听器挂在 ul 上，currentTarget 就是 ul。理解这个区别，才能写对事件委托，也能避免误判到底点中了哪个元素。`, keywords: ["target", "currentTarget"], visual: { type: "compare", items: [{ title: "target", text: "真正被点到的内部元素。", tag: "source" }, { title: "currentTarget", text: "当前监听器挂载的元素。", tag: "listener" }] } },
    { id: "propagation", nav: "事件传播", title: "事件会经历捕获、目标和冒泡", kicker: "capture / bubble", lead: "大多数日常监听发生在冒泡阶段。", text: `事件传播通常分为捕获阶段、目标阶段和冒泡阶段。捕获从外层往目标走，冒泡从目标往外层走。默认 addEventListener 多数监听在冒泡阶段执行，所以子元素触发的点击，会一路冒泡到父元素。stopPropagation 可以阻止继续传播，但不要滥用，否则会让组件之间的事件关系变得很难调试。`, keywords: ["capture", "bubble", "stopPropagation"], visual: { type: "flow", steps: [{ title: "capture", text: "外层到目标" }, { title: "target", text: "事件到达触发节点" }, { title: "bubble", text: "目标向外冒泡" }, { title: "listener", text: "对应阶段执行" }] } },
    { id: "delegation", nav: "事件委托", title: "事件委托把监听器放在共同父级", kicker: "delegation", lead: "列表项很多或动态变化时，委托更省心。", text: `事件委托利用冒泡，把监听器挂在共同父级上，再通过 event.target 判断具体点中了哪个子项。这样新插入的列表项不需要单独绑定监听，也能减少大量重复监听器。委托适合列表、菜单和表格操作，但也要注意选择器判断要准确，避免点到内部图标时识别失败。`, keywords: ["delegation", "matches", "closest"], visual: { type: "code", code: `list.addEventListener("click", (event) => {
  const item = event.target.closest("[data-id]");
  if (!item) return;
  selectItem(item.dataset.id);
});`, title: "事件委托", points: ["监听父级 list。", "closest 找到目标子项。", "动态新增项也能响应。"] } },
    { id: "default", nav: "默认行为", title: "有些事件自带浏览器默认行为", kicker: "preventDefault", lead: "链接跳转、表单提交、输入编辑，都不是脚本凭空实现的。", text: `很多事件有默认行为。点击 a 会跳转，提交 form 会发送数据，键盘输入会改变输入框内容。preventDefault 可以阻止默认行为，比如前端路由拦截链接跳转，或自定义表单提交。但阻止默认行为之前要确定自己真的补上了等价体验，否则会破坏浏览器原生能力。`, keywords: ["preventDefault", "form", "link"], visual: { type: "cards", cards: [{ title: "link", text: "点击默认导航。", tag: "navigation" }, { title: "form", text: "提交默认发送数据。", tag: "submit" }, { title: "input", text: "键盘默认编辑文本。", tag: "editing" }] } },
    { id: "summary", nav: "整体总结", title: "事件系统连接用户动作和页面逻辑", kicker: "下一期：事件循环", lead: "先知道事件怎样进来，再看异步任务怎样排队。", text: `这一期收回来：addEventListener 注册处理函数，event 保存事件上下文，target 和 currentTarget 区分触发源和监听者，捕获与冒泡解释传播路径，事件委托复用父级监听，preventDefault 改变默认行为。下一期看事件循环，浏览器怎样安排事件回调、Promise、计时器和渲染。`, keywords: ["event", "event loop"], visual: { type: "cards", cards: [{ title: "监听", text: "事件发生时调用函数。", tag: "listener" }, { title: "传播", text: "捕获、目标、冒泡。", tag: "flow" }, { title: "默认行为", text: "必要时阻止和替代。", tag: "default" }] } }
  ],
  research: { center: "浏览器事件系统如何把用户操作传给 JavaScript，并通过传播和默认行为影响页面？", answers: ["addEventListener 和 event 对象的基本模型。", "target 与 currentTarget 的区别。", "捕获、目标、冒泡和事件委托。", "preventDefault 与 stopPropagation 的边界。"], outOfScope: ["框架合成事件实现细节。", "Pointer Events 深度实践。", "复杂手势识别和拖拽库。"], sources: [["标准", "DOM Standard Events", "事件传播和监听基线"], ["浏览器文档", "MDN Events", "开发者解释"], ["实验", "列表事件委托示例", "可复现演示"]], risks: ["不要滥用 stopPropagation。", "不要阻止默认行为却不提供替代体验。", "不要混淆 target 和 currentTarget。"] },
  articleSections: [{ title: "监听器是事件入口", body: "`addEventListener` 把处理函数挂到指定事件上，事件发生时浏览器调用它。" }, { title: "target 和 currentTarget 要分清", body: "`target` 是触发源，`currentTarget` 是当前监听器所在节点。" }, { title: "冒泡支撑事件委托", body: "把监听器放在父级，通过 `closest` 判断子项，可以处理动态列表。" }, { title: "默认行为需要谨慎阻止", body: "`preventDefault` 会阻止浏览器原生行为，必须确认替代体验完整。" }],
  articleSummary: "事件系统是前端交互入口。理解监听、传播、委托和默认行为，才能写出稳定的用户操作逻辑。"
};

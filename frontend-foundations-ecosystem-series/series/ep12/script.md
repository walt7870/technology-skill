# EP12 DOM 编程：节点、查询、修改与渲染影响

当前阶段：脚本、博客、真实配音、时间轴、工程和 QA 本地生成

## 01｜DOM 是 JavaScript 操作页面的结构接口

这一期看 DOM 编程。我们会讲 document、节点树、querySelector 查询、文本和属性修改、classList 切换样式、创建和插入节点，以及 DOM 修改对样式计算、布局和绘制的影响。理解 DOM，才能知道为什么框架最后还是要把组件结果落到真实页面上。

## 02｜HTML 会被解析成 DOM 节点树

浏览器解析 HTML 后，会得到一棵 DOM 节点树。document 是入口，html、body、div、button 是元素节点，文字内容是文本节点。我们在 JavaScript 里操作的不是 HTML 字符串本身，而是这棵树上的对象。节点有父子、兄弟和属性关系，页面结构也因此能被脚本遍历和修改。

## 03｜querySelector 用 CSS 选择器找到元素

querySelector 和 querySelectorAll 可以用 CSS 选择器查找元素。比如 document.querySelector("[data-submit]") 找到提交按钮。实际项目里，不建议依赖很脆的层级路径；更稳的是用语义元素、id、class 或 data 属性作为查询入口。查到节点以后，才能读取文本、绑定事件或修改状态。

## 04｜修改 DOM 要分清文本、属性和结构

修改 DOM 时，要分清修改的是文本、属性、样式类名还是结构。textContent 改文本，setAttribute 改属性，classList 切换类名，append 可以插入新节点。innerHTML 虽然方便，但会重新解析字符串，并带来安全风险。日常优先用明确 API 表达意图。

## 05｜创建节点比拼字符串更可控

创建结构可以用 document.createElement，再设置文本、属性和类名，最后 append 到目标容器。这样做比拼接 HTML 字符串更可控，也更容易避免把用户输入当成 HTML 解析。大量插入时，可以先用 DocumentFragment 组装，再一次性放进页面，减少中间状态带来的开销。

## 06｜DOM 修改可能触发样式、布局和绘制

DOM 修改之后，浏览器可能重新计算样式、布局和绘制。改 class 可能影响样式，插入节点可能影响布局，读取 offsetWidth 这类布局信息时，浏览器可能被迫先把前面的修改计算完。性能优化不是不改 DOM，而是避免频繁读写交错，尽量把修改批量处理。

## 07｜DOM 是页面结构的可编程入口

这一期可以这样收：DOM 把 HTML 变成节点树，querySelector 负责找到节点，textContent、attribute、classList 和 createElement 负责明确修改内容、语义、样式入口和结构。DOM 修改会影响后续渲染流程。下一期看事件系统，用户点击、输入和键盘操作怎样进入 JavaScript。

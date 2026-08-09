# EP03 研究卡：HTML、CSS 与 JavaScript 的职责边界

状态：`planned`

## 中心问题

一个网页里，HTML、CSS、JavaScript 分别产生什么浏览器结果，它们怎样通过 DOM、样式模型和 Web API 连接？

## 本集回答

- HTML 如何被解析成有语义的文档结构。
- CSS 如何通过选择器、层叠、继承和布局规则形成最终呈现。
- JavaScript 如何在运行时监听事件、修改 DOM、请求数据和使用浏览器能力。
- DOM、CSSOM、Computed Style、Web API 分别在浏览器里承担什么连接作用。
- 禁用 CSS、禁用 JavaScript、替换语义元素时能观察到哪些差异。

## 本集不展开

- HTML 全部元素、表单模型和文档大纲细节；留到 EP05–EP06。
- CSS 层叠算法、盒模型、Flexbox、Grid 和响应式完整机制；留到 EP07–EP09。
- JavaScript 语言值、作用域、对象、事件循环和模块细节；留到 EP11–EP17。
- React、Vue、Angular、Svelte 的组件更新模型；留到 EP22–EP24。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 规范 | WHATWG HTML Living Standard | HTML 元素语义、解析和浏览器行为基线 |
| 规范 | DOM Standard | DOM 节点、事件和脚本接口基线 |
| 规范 | CSS Cascading and Inheritance、CSS Display、CSSOM | 选择器匹配、层叠、最终样式和 CSSOM API 基线 |
| 规范 | ECMAScript Language Specification | JavaScript 语言语义基线 |
| 浏览器文档 | MDN HTML、CSS、JavaScript、Web API、DevTools 文档 | 术语解释、开发者观察入口和兼容语境 |
| 实验 | 同一页面禁用 CSS、禁用 JavaScript、button/div 替换 | 可复现现象和视觉证据 |

## 最小实验

页面包含：

```html
<main>
  <h1>商品详情</h1>
  <p>库存充足，支持当天发货。</p>
  <button type="button" id="cart">加入购物车</button>
  <p id="count" aria-live="polite">购物车：0</p>
</main>
```

配套 CSS 控制按钮颜色、卡片布局、间距和响应式宽度。配套 JavaScript 监听 `click`，更新 `#count`，并模拟一次 `fetch` 或状态提交。

### 观察结果

1. 禁用 CSS：DOM、文本、链接和原生控件仍存在；布局、颜色、圆角和间距回到默认呈现。
2. 禁用 JavaScript：首屏内容和原生控件仍存在；计数更新、局部请求和脚本增强交互停止。
3. `button` 替换为 `div`：CSS 可以模拟外观；默认焦点、键盘激活、按钮角色和表单关系发生变化。

## 术语与发音风险

| 术语 | 处理 |
| --- | --- |
| HTML / CSS / JavaScript | 保留英文拼写；字幕保持完整 token |
| DOM / CSSOM | 保留英文拼写；第一次出现用“浏览器模型”落地 |
| Web API / DOM API | 保留英文拼写；字幕不得拆成单个字母 |
| button / div / click / fetch / Storage / Promise | 保留英文；字幕分 cue 时完整保留 |
| Flexbox / Grid / Computed Style | 保留英文；结合中文解释 |

## 内容风险

- 不把某个浏览器引擎内部实现说成所有浏览器完全一致。
- CSSOM 在规范与开发者 API 语境中使用；旁白主要讲“样式规则、最终样式和 Computed Style”，避免把内部样式计算简化成单一对象。
- DOM 是浏览器提供的文档模型和 API，不是 JavaScript 语言本身。
- “框架最终落到平台能力”只说明浏览器运行结果，不否认框架在编译、调度和架构上的抽象价值。

# EP04 研究卡：DevTools 的五层证据

状态：`planned`

## 中心问题

同一个页面问题，如何分别从 Elements、Console、Sources、Network 和 Performance 找到证据？

## 本集回答

- Elements / Computed 如何区分 DOM 存在、样式隐藏和布局结果。
- Console 如何暴露运行时错误和表达式结果。
- Sources 如何定位断点、调用栈、作用域和 source map。
- Network 如何证明请求、响应、缓存和耗时。
- Performance 如何解释主线程、长任务、layout shift 和 paint。

## 本集不展开

- HTML、CSS、JavaScript 语言本身的完整机制；留到 EP05 以后。
- 浏览器引擎源码、线程模型和实现细节；本集只讲 DevTools 观察层。
- 性能指标体系和优化方法的完整清单；留到 EP27。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 浏览器文档 | MDN DevTools、DOM、Performance、Network 文档 | 工具面板的开发者语境 |
| 规范 | WHATWG HTML、DOM Standard、Fetch、Performance Timeline 相关规范 | 浏览器行为基线 |
| 实验 | 同一个加载更多页面的五面板调试链 | 可复现证据 |
| 经验 | 页面不显示、点击无效、请求失败、页面卡顿四类常见现象 | 场景化叙事入口 |

## 最小实验

页面结构：

```html
<main>
  <button class="load-more">加载更多</button>
  <ul class="list"></ul>
</main>
```

脚本：

```js
const button = document.querySelector(".load-more");
button.addEventListener("click", async () => {
  const response = await fetch("/api/items?page=2");
  const items = await response.json();
  render(items);
});
```

### 观察结果

1. Elements / Computed：按钮节点还在，但被 `display:none` 藏住时，页面看不见它。
2. Console：`Cannot read properties of null (reading 'textContent')` 或类似错误，说明运行时拿到的是空值。
3. Sources：断点能看到 click handler 的执行路径、call stack 和 scope。
4. Network：`/api/items?page=2` 的状态码、响应头、缓存和耗时一目了然。
5. Performance：`render(items)` 触发长任务、布局和绘制开销时，时间会落在主线程上。

## 术语与发音风险

| 术语 | 处理 |
| --- | --- |
| Elements / Computed / Console / Sources / Network / Performance | 保留英文拼写；字幕保持完整 token |
| breakpoint / call stack / scope / source map | 保留英文；读音统一 |
| `Cannot read properties of null (reading 'textContent')` | 字幕保持完整表达式，不拆字母 |
| fetch / 200 / 304 / 404 / cache | 保留英文或数字语义 |
| long task / flame chart / layout shift / paint | 保留英文术语，加中文解释 |

## 内容风险

- 不把 Console 的报错等同于请求失败；两者分属不同证据层。
- 不把 Network 的请求成功等同于页面已经正确渲染；还要看 DOM、样式和 Performance。
- 不把 Performance 的长任务等同于唯一根因；它只说明时间花在了哪里。
- 不把 DevTools 讲成“一个面板解决一切”；它更像证据拼图。

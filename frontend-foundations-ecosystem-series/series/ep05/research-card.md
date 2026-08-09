# EP05 研究卡：语义 HTML 与 DOM 结构

状态：`planned`

## 中心问题

语义 HTML 怎样通过 DOM 结构、默认行为和可访问性信息影响浏览器理解页面？

## 本集回答

- 元素名如何表达内容角色和文档区域。
- button、a、input 等原生元素如何携带默认交互规则。
- button 与可点击 div 的语义、键盘和辅助技术差异。
- 如何用 DevTools 和键盘操作验证语义结果。

## 本集不展开

- 表单提交、校验和 autocomplete 的完整机制，留到 EP06。
- ARIA 的复杂模式和组件库实践，留到 EP10。
- SEO 排名策略，本集只讲机器可理解的结构基线。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 规范 | WHATWG HTML Living Standard | 元素语义、解析和原生行为基线 |
| 规范 | WAI-ARIA / Accessible Name | role、name 与辅助技术语境 |
| 浏览器文档 | MDN HTML elements / Accessibility | 开发者解释和验证入口 |
| 实验 | button 与 div 的键盘和 Accessibility 对照 | 本集可复现证据 |

## 内容风险

- 不要把语义 HTML 简化成 SEO 技巧；它首先是浏览器和辅助技术理解页面的结构。
- 不要把 ARIA 当成替代 HTML 的常规方案；优先使用原生元素。
- 不要只看视觉外观判断控件是否正确；必须验证键盘和可访问名称。

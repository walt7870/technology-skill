# EP07 研究卡：CSS 层叠、选择器与样式计算

状态：`planned`

## 中心问题

浏览器怎样在多条 CSS 声明冲突时决定最终样式？

## 本集回答

- 层叠如何比较来源、重要性、specificity 和顺序。
- 继承如何影响没有直接声明的属性。
- computed style 为什么是调试 CSS 的关键证据。
- 如何用 DevTools 拆解样式覆盖问题。

## 本集不展开

- CSS 动画和 GPU 合成细节。
- 大型 CSS 架构方法论完整比较。
- Tailwind、CSS Modules 等工程方案，留到工程化和框架部分。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 规范 | CSS Cascading and Inheritance | 层叠、继承和重要性规则 |
| 浏览器文档 | MDN Cascade / Specificity / Computed values | 开发者解释和调试入口 |
| 工具 | Chrome DevTools Styles / Computed | 本集验证方式 |
| 实验 | 按钮颜色覆盖示例 | 可复现演示 |

## 内容风险

- 不要把 CSS 简化成后写覆盖先写；这只在同级规则成立。
- 不要滥用 !important 逃避结构问题。
- 不要只看 Styles 面板，最终结果要看 Computed。

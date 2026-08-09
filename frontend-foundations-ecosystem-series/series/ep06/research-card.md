# EP06 研究卡：HTML 表单模型：label、输入控件与原生校验

状态：`planned`

## 中心问题

HTML 表单怎样把用户输入组织成可提交、可校验、可访问的数据模型？

## 本集回答

- label 如何给控件提供可见和可访问名称。
- name、value、checked、selected 如何影响提交数据。
- 原生约束校验如何覆盖常见输入规则。
- 框架表单为什么仍然建立在原生控件状态之上。

## 本集不展开

- 复杂表单库设计和动态表单引擎。
- 后端安全校验与风控规则。
- 完整 ARIA 表单模式，留到可访问性单集。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 规范 | WHATWG HTML Forms | 表单控件、提交和约束校验 |
| 浏览器文档 | MDN HTML forms / Constraint validation | 开发者解释和示例 |
| 框架文档 | React forms / Vue form input bindings | 框架表单状态对照 |
| 实验 | FormData 与原生校验示例 | 本集可复现证据 |

## 内容风险

- 不要把表单理解成过时技术；现代 Web API 和框架仍然复用它。
- 不要只靠 placeholder 代替 label。
- 不要把前端原生校验当成安全边界；最终校验仍在服务端。

# EP24 研究卡：Web 渲染架构：CSR、SSR、SSG、Hydration 与 Islands

状态：`planned`

## 中心问题

CSR、SSR、SSG、Hydration 和 Islands 分别解决什么渲染问题？

## 本集回答

- CSR 把渲染放到浏览器。
- SSR 提前返回首屏 HTML。
- SSG 构建时生成可缓存页面。
- Hydration 和 Islands 控制交互接管成本。

## 本集不展开

- 具体框架路由实现。
- 边缘渲染平台细节。
- SEO 深度专题。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 框架文档 | Next / Nuxt / Astro 等渲染模型 | 主流渲染术语 |
| Web 平台 | HTML / JavaScript loading | 接管基础 |
| 性能实践 | hydration cost | 主线程和脚本体积 |

## 内容风险

- 不要把 SSR 等同于一定更快。
- 不要忽视可交互时间和服务器成本。

# EP02 研究卡：浏览器导航流程：URL、DNS、HTTP、DOM 与渲染管线

状态：`planned`

## 中心问题

一次浏览器导航如何从 URL 经过网络和渲染管线变成页面？

## 本集回答

- URL 定位资源。
- DNS、连接和 HTTP 完成网络请求。
- HTML 与 CSS 解析为 DOM 和 CSSOM。
- 渲染管线把结构和样式变成屏幕像素。

## 本集不展开

- HTTP/3 底层细节。
- 浏览器进程模型深挖。
- 性能指标完整专题。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 浏览器文档 | MDN Navigation / Rendering | 导航和解析基础 |
| 网络基础 | HTTP / DNS / TLS | 请求链路 |
| 性能文档 | DOMContentLoaded / load / Core Web Vitals | 时机和体验 |

## 内容风险

- 不要把页面显示描述成单一步骤。
- 不要把可见、可用和 load 混为一谈。

# EP02 Storyboard：浏览器导航流程：URL、DNS、HTTP、DOM 与渲染管线

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《浏览器导航流程：URL、DNS、HTTP、DOM 与渲染管线》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | 一次页面打开，会穿过网络、解析、执行和渲染 | flow | URL、DNS、HTTP、DOM |
| S02 URL | URL 先告诉浏览器要找哪个资源 | code | URL、HTTPS、cache |
| S03 DNS/连接 | DNS 和连接建立把域名变成可访问的网络目标 | flow | DNS、TLS、connection |
| S04 HTTP | HTTP 请求和响应决定浏览器拿到什么 | cards | HTTP、Content-Type、Cache-Control |
| S05 解析 | HTML 解析生成 DOM，CSS 解析生成 CSSOM | flow | HTML、DOM、CSSOM、JavaScript |
| S06 渲染管线 | 渲染管线把结构和样式变成屏幕像素 | flow | layout、paint、composite |
| S07 时机 | 页面可见、可用和完全加载不是同一件事 | cards | DOMContentLoaded、load、LCP、INP |
| S08 整体总结 | 浏览器导航是一条从地址到像素的流水线 | flow | navigation、rendering、HTML |

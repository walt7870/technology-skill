# EP16 Storyboard：浏览器存储：Cookie、localStorage、IndexedDB 与 Cache

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《浏览器存储：Cookie、localStorage、IndexedDB 与 Cache》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | 浏览器存储不是一个万能抽屉 | compare | Cookie、localStorage、IndexedDB、Cache API |
| S02 Cookie | Cookie 会自动随请求发送 | cards | Cookie、HttpOnly、SameSite、Secure |
| S03 Web Storage | localStorage 和 sessionStorage 适合少量非敏感数据 | compare | localStorage、sessionStorage、sync |
| S04 IndexedDB | IndexedDB 适合大量结构化数据 | cards | IndexedDB、object store、index |
| S05 Cache API | Cache API 保存的是请求和响应 | flow | Cache API、Service Worker、Request、Response |
| S06 隐私与配额 | 存储会受到配额、清理和隐私策略影响 | cards | quota、privacy、third-party cookie |
| S07 整体总结 | 存储方案要按数据性质选择 | cards | storage、modules |

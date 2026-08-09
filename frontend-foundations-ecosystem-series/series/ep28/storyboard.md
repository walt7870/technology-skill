# EP28 Storyboard：Web 前端安全：XSS、CSRF、CSP 与依赖供应链

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《Web 前端安全：XSS、CSRF、CSP 与依赖供应链》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | 前端安全从不可信输入和用户凭据开始 | flow | XSS、CSRF、CSP、supply chain |
| S02 XSS | XSS 是不可信内容被当成脚本执行 | flow | XSS、innerHTML、sanitize |
| S03 CSRF | CSRF 利用浏览器自动携带凭据发起请求 | cards | CSRF、SameSite、token、Origin |
| S04 CSP | CSP 用浏览器策略限制资源和脚本来源 | flow | CSP、nonce、inline script |
| S05 凭据 | cookie 和 token 要根据威胁模型选择存放方式 | cards | HttpOnly、Secure、SameSite、token |
| S06 供应链 | 依赖供应链风险来自第三方包和构建过程 | flow | npm、lockfile、security audit、CI |
| S07 整体总结 | 前端安全是在输入、凭据、策略和依赖上建立边界 | cards | security、deployment、monitoring |

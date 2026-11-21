# RSI 博客发布报告

日期：2026-10-04（Asia/Shanghai）。状态：`published`。
公网核验时间：2026-10-04 11:10:01（Asia/Shanghai）。

## 线上入口

- 专题导读：https://niuwancheng.cn/blog/docs/ai/rsi/
- 正文：https://niuwancheng.cn/blog/docs/ai/rsi/01-recursive-self-improvement.html
- 两轮回流图：https://niuwancheng.cn/blog/ai/rsi/two-round-feedback.svg

## 部署

在 `/Users/niu/project/blog/docs` 执行现有 `bash dep.sh`。脚本重新运行 `npm run docs:build`，VitePress 1.6.3 构建成功，随后打包、上传并同步至部署服务器上的博客目录，退出码为 0。

采用现有整站部署方式，本次发布的是当前博客工作区构建结果，包括已有页面和共享导航。未执行 Git 提交或推送。旧哈希资源按脚本策略保留，便于缓存页面继续访问。

本次替换前的完整站点备份：`/opt/tmpfile/20261004110937_backup`。发生回退需求时应从该目录恢复站点；没有执行回滚。

## 验证

公网 HTTPS 页面及 SVG 返回 200，导读、正文和图示的 SHA256 与本地本次构建、远程安装文件三者一致：

| 文件 | SHA256 |
| --- | --- |
| `docs/ai/rsi/index.html` | `cfe9d261a267637849f559068c7a825fec9a4166cbaba55ff4b82d51ea660848` |
| `docs/ai/rsi/01-recursive-self-improvement.html` | `17e56ac6ce395aa02e0bb6fe0ef05a388feb6a74ee28562b413441dfc3bc11a3` |
| `ai/rsi/two-round-feedback.svg` | `eb843c634cd71c9fdbc8b4885c743b3a4eec6e53a468775c482d29291eaccaba` |

Chromium 实际访问公网正文，在 1440×1000 与 390×844 视口检查标题、B 站视频链接、图片加载、侧边栏及水平溢出，均通过，页面运行错误为 0。实际查看首页和图示位置的四张截图，未见文字裁切或空白图示。通过专题导读正文链接实际导航到文章，检查通过。

自动化证据：`public-verification.json`。复核命令：

```bash
node tools/verify-blog-deployment.mjs
```

构建保留已有 `ld`、`dts` 高亮回退和大 chunk 提示，构建没有失败。本次核验范围是 RSI 博客页面及入口，未重新核验 B 站视频的审核或公开状态。

# RSI 博客准备记录

日期：2026-10-04（Asia/Shanghai）。状态：`local-only`；已完成内容、目录落地和本地构建，没有执行部署。

后续状态：2026-10-04 已执行部署并核验公网，博客现在为 `published`，见 `publish-report-2026-10-04.md`。下文保留部署前的准备记录。

## 内容与位置

- 原稿：`articles/index.md`、`articles/01-recursive-self-improvement.md`。
- 博客项目：`/Users/niu/project/blog/docs`。
- 导读：`docs/ai/rsi/index.md`。
- 正文：`docs/ai/rsi/01-recursive-self-improvement.md`。
- 图示原稿：`articles/assets/two-round-feedback.svg`。
- 站点资源：`public/ai/rsi/two-round-feedback.svg`；正文引用 `/ai/rsi/two-round-feedback.svg`，VitePress 按站点 base 输出为 `/blog/ai/rsi/two-round-feedback.svg`。
- 导航：共享 AI 侧边栏新增默认折叠的 RSI 分类；AI 总览与智能体页面补充关联入口。

正文约 5,640 字符，涵盖概念、研究动机、系统组成、两轮回流、验收方法、改动层、分角色使用、研究证据、影响与失效方式。表格和接口返回示例补充判断方法，没有宣称交付可运行 RSI 框架或实验复现。

## 事实边界

沿用 `research/content-review.md` 已核验的一手资料范围，未加入未查证的新研究结论。DGM 成绩明确限制为所选 200 道 SWE-bench Verified 任务，基础模型冻结、外部搜索流程固定；工具调用标记投机与修改评分函数分开。文件工具案例是机制示意，产业影响是条件分析。

文章链接使用已核验的 BV `BV1BXHe6nET2` 和合集 `9235646`。记录定时公开时间 2026-10-04 20:30，不把旧的投稿记录当作本日公开状态；此次没有重新核验 B 站或声称已公开。

## 验证

- 原稿与博客副本逐字一致。
- 两个 Markdown 页的内部链接、图示资源存在；公共正文无本机路径和制作语言。
- `node --check tools/prepare-blog-docs.mjs` 通过。
- 博客项目 `npm run docs:build` 成功，VitePress 1.6.3，耗时约 129 秒；已有 `ld`、`dts` 高亮回退及大 chunk 提示，不影响构建。
- Chromium 桌面 1440×1000、手机 390×844 页面检查通过；正文标题、图片和导航正常，页面无横向溢出，运行错误为 0。实际查看两种视口截图与完整 SVG，未见裁切、连线穿字或空白图示。
- 两个项目 `git diff --check` 通过。

原稿是耐久编辑入口，后续同步使用：

```bash
node tools/prepare-blog-docs.mjs /Users/niu/project/blog/docs
```

脚本只同步 RSI 导读、正文和图示；导航入口已添加。目标路由为 `/blog/docs/ai/rsi/` 和 `/blog/docs/ai/rsi/01-recursive-self-improvement.html`。这些是准备好的路由，不是已核验线上地址。

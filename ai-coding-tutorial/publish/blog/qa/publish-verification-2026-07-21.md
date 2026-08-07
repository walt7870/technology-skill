# AI 编程博客系列发布验证

> 发布时间：2026-07-21 09:46（Asia/Shanghai）
> 发布目标：`vspjd`（本地连接别名 `jd`）
> 公开入口：https://niuwancheng.cn/blog/docs/ai/coding-agent-series/

## 发布范围

- 以线上对应的 Git 基线 `a529a0fe0641f31eb112b0d9981102d65a85315e` 构建隔离发布包。
- 新增 1 个系列导读页、14 篇正文和 132 张 PNG 技术图。
- AI 侧边栏新增“AI 编程深度系列”分组及 15 个入口。
- 发布前对比线上与候选包的 HTML 路径：线上独有页面 0，系列外候选新增页面 0。未夹带本地其他未提交文档。
- 候选包共 1452 个文件、368 个 HTML 页面；系列新增页面 15 个。

## 构建与内容门禁

- `node tools/check-series.mjs`：通过，14 篇文章、深度标记、配图数量与 132 张图完整。
- 图片引用扫描：133 处正文引用全部存在，旧的 `../visuals/output/` 路径为 0。
- `npm run docs:build`：通过，隔离发布包构建耗时 46.48 秒。
- 构建仅保留原站已有的 `ld`、`dts` 高亮回退和大 chunk 提示，没有页面渲染错误。

## 线上验证

- 首页、AI 首页、系列导读、第 1 篇和第 14 篇均返回 HTTP `200`。
- 14 篇正文逐页检查：14/14 返回 HTTP `200`。
- 132 张正文图片逐个检查：132/132 返回 HTTP `200`。
- HTTPS 证书校验结果：`0`。
- 线上导读页 SHA-256：`681d8a0000a836e60d81e64df3f9be8c8c2371f02a59693b14f97fbec557355f`。
- 线上样例图 SHA-256：`42f6814636de644f1597aaf7274e92e4eab3403b0576374f77b4045384953254`。
- 两个校验值均与本地隔离发布包一致。

## 浏览器渲染

- 桌面视口 `1440×900`：导读页标题、侧栏分组、14 个文章入口和主图正常；破损图片 0；`scrollWidth = clientWidth = 1440`。
- 手机视口 `390×844`：第 1 篇标题、正文和 9 张技术图正常；破损图片 0；`scrollWidth = clientWidth = 390`。
- 手机端代码行宽于可视区域的节点位于 VitePress 自带的可横向滚动代码容器内，没有造成页面级横向溢出。
- 桌面截图：`publish/blog/qa/series-index-desktop.png`。
- 手机截图：`publish/blog/qa/article-01-mobile.png`。

## 发布与回滚

- 当前线上目录：`/opt/blog/dist`。
- 发布前版本：`/opt/blog/releases/rollback-pre-ai-coding-20260721-094604`。
- 切换后 OpenResty 主进程与 worker 正常，未修改 Nginx 配置，也未触碰服务器上的其他服务。
- 如需回滚，应先保留当前失败现场，再把上述发布前目录原子切回 `/opt/blog/dist`，随后重新执行首页与系列入口检查。

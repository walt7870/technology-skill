# EP06 V2｜app.asar 能读什么，为什么有些文件必须在外面

状态：`rendered`、`local-only`。DeskLab 已完成 ASAR 读取、列目录、写入拒绝与目录切换拒绝实验；V2 配音、真实字幕时间线、HyperFrames 工程与本地审看成片均已建立，完整人工听感复核待完成。

## S01 先看打包后的一个真实文件

这一集检查 DeskLab 打包后 `Contents/Resources/app.asar` 的行为。技术点是：ASAR 为什么能像目录一样被读取，为什么它不能被当作普通目录写入，以及哪些资源必须放在归档外。

重新运行 `npm run package` 后，实验用 Electron 执行 `scripts/asar-observe.js`。它从 `app.asar/package.json` 读到了 `desklab-electron-sample` 和版本 `0.1.0`；这不是解压后的临时目录，而是 Electron 对归档路径提供的读取适配。

## S02 读取成功来自哪一层适配

同一条实验还能列出 `main.js`、`preload.js`、`index.html`、`scripts` 和 `test-fixtures`。Electron 与 Node 的受支持文件 API 能识别 `app.asar/文件名`，按归档索引定位内容，应用不需要在启动时先把源码复制出来。

这不表示所有程序都理解这个路径。调用前先区分它是 Electron 的读取 API、原生模块还是外部进程；只有前者的透明读取能力，不能替后两者提供真实目录句柄。

## S03 写入和切换目录为什么被拒绝

实验向 `app.asar/write-test.txt` 写入时返回 `ENOTDIR`，调用 `process.chdir(app.asar)` 也返回 `ENOTDIR`。这两个失败直接说明归档不是可修改、可进入的物理目录；错误不是应用源码损坏。

日志、缓存、用户文档和数据库应写入 `app.getPath('userData')` 等可写位置。把工作目录、缓存路径或下载目录拼到 `app.asar` 下面，会在交付态暴露这种边界。

## S04 哪些文件需要 app.asar.unpacked

JavaScript、HTML 和静态资源可以留在归档内；需要真实文件路径的原生 `.node`、可执行文件、共享库或某些动态加载资源，应按调用契约配置到 `app.asar.unpacked`。它们仍随 `.app` 分发，但操作系统拿到的是实际路径。

解包只解决真实路径，不解决 ABI 或签名。原生模块还要匹配 Electron ABI，外置二进制也必须进入签名范围；因此先问调用方要字节内容还是目录路径，再决定文件布局。

## S05 Integrity、Fuse 与签名各自验证什么

ASAR Integrity 检查归档内容是否被改动，Fuse 控制应用允许运行哪些加载和调试能力，代码签名证明平台可验证的身份与嵌套文件完整性。三者可以配合，却不是同一个开关。

DeskLab 本轮实验只证明读取适配与只读边界，不把开发态产物写成已启用完整性保护。是否启用 Integrity 或 Fuse，必须针对最终产物读取配置并做篡改前后的启动验证。

## S06 用调用契约决定文件位置

DeskLab 的结果很明确：归档内文件可由受支持 API 读取，写入和切换目录被拒绝，需要真实路径的资源放在 `app.asar.unpacked`。先定位路径在归档内还是外，再判断调用方是否要求真实文件，最后检查 ABI、完整性与签名。

这个顺序能把“开发态能用、打包后失败”定位到具体边界，而不是把所有问题都归为 ASAR。下一步会继续用原生模块实验检查真实路径之外的运行时 ABI 条件。

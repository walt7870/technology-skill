# EP05 打包不是编译：Package、Make、Publish 各做什么

状态：`planned`

## S01 一条命令为什么只生成了可运行目录

### 旁白

这一集讲 Electron Forge 的交付流水线：Package、Make、Publish 分别产出什么，为什么它们不能混成一次“打包成功”。

DeskLab 执行 `npm run package` 后，`out/DeskLab-darwin-arm64/DeskLab.app` 已经能启动，目录里有 Electron 可执行文件、Framework、Helper 和 `app.asar`；但用户要下载的安装文件还不存在。要把这个结果说清楚，得把 bundler、Package、Make、Publish 四个动作的输入和输出分开。它们都可能在终端打印绿色日志，成功对象却不是同一个。

当前 Forge 7.11.2 的配置只有 `@electron-forge/maker-zip`。Package 把 Electron 运行时和应用目录装配成 macOS `.app`，Make 再消费这个 `.app` 生成 ZIP。配置里没有 Publisher，所以 Publish 这一层没有可执行目标。缺少安装包不是 Package 失败，而是流水线还没有进入 Maker 阶段。

### 证据提示

- `examples/desklab/out/DeskLab-darwin-arm64/DeskLab.app` 与 `out/make/zip/darwin/arm64/DeskLab-darwin-arm64-0.1.0.zip`。

## S02 bundler 处理的文件和运行时不是一回事

### 旁白

前端 bundler 处理的是模块依赖、TypeScript、CSS、图片和代码分割。它可以把 Renderer 的入口整理成浏览器加载的 bundle，也可以把 Preload 的依赖收敛到较小文件；但它不会凭空提供 Chromium、Node.js、Electron API 或 macOS 的应用外壳。DeskLab 当前示例没有额外 bundler，源码文件直接进入 `app.asar`，这个事实反而把阶段边界暴露得更清楚。

判断 bundler 是否完成，看输入输出文件树和入口引用，而不是看有没有 `.app`。如果 `renderer.js` 仍在源码目录，页面能加载只说明 Package 把文件带进了运行时；如果 bundle 已生成但 `main.js` 找不到它，问题发生在应用装配或路径配置。两个阶段可以连续执行，却不能互相证明。

### 证据提示

- 对照 `index.html` 的 script 引用、`app.asar` 内文件列表和 `process.versions`。

## S03 Package 具体装配了什么

### 旁白

Package 的输入是应用源码、产品名、版本、平台和架构配置，输出是一个可以在目标机器上启动的目录。DeskLab 的结果包含 `Contents/MacOS/DeskLab`、`Contents/Frameworks`、`Contents/Resources/app.asar`、图标和许可证文件。`app.asar` 只有约 232 KB，而整个 `.app` 约 276 MB，主要体积来自 Electron Framework 和各类 Helper。

这一步解决的是“运行时在哪里、应用代码在哪里、操作系统从哪一个可执行入口启动”。它没有生成 DMG，也没有让 macOS 认可开发者身份。把 `.app` 拷贝到另一台机器进行启动测试，可以证明目录完整和架构匹配；不能证明安装体验、签名或更新 feed 已经成立。

Package 还会把产品名、版本、图标、Info.plist 和目标架构写进应用身份。任何一个字段在这一步落错，后面的 Maker、签名和更新元数据都会沿用错误值。检查产物时同时看目录结构和身份字段，比只看文件体积更容易发现“能开但不能交付”的问题。

### 证据提示

- `find out/DeskLab-darwin-arm64/DeskLab.app -maxdepth 3` 的目录树和体积统计。

## S04 Make 为什么不是重复 Package

### 旁白

Make 读取已经完成 Package 的应用目录，再交给 Maker 生成面向分发的格式。当前配置的 ZIP Maker 输出 `DeskLab-darwin-arm64-0.1.0.zip`，文件约 128 MB；它和 `.app` 的差别是交付形态，不是又编译了一套页面。换成 DMG、Squirrel、DEB 或其他 Maker，输出目录和平台限制都会改变，但输入仍然是 packaged app。

对比 `out/DeskLab-darwin-arm64` 和 `out/make` 最容易定位阶段错误。前者没有安装器，后者才出现压缩包；如果 Make 报图标、架构或签名配置错误，先回到 Package 产物确认输入是否正确。不要因为 ZIP 能解压就把它写成已安装或已签名，用户侧证据还没有出现。

Maker 的配置还会决定文件名、目标架构和安装器中的应用布局。相同的 packaged app 可以交给不同 Maker，得到不同分发入口；反过来，Maker 不能修复 Package 阶段缺失的资源。阶段之间用文件哈希和清单连接，才能知道分发物是否确实来自刚刚检查过的应用目录。

### 证据提示

- `out/make/zip/darwin/arm64/` 文件树；Maker 输出矩阵按当前 Forge 配置记录。

## S05 Publish 上传后谁能看见

### 旁白

Publisher 的职责是把 Make 产物上传到目标服务，并返回远端对象或地址。它不替平台做审核，也不替应用商店创建公开版本，更不保证用户已经能下载。测试环境可以只把 ZIP 放到隔离存储，再用 HTTPS 请求检查对象是否存在；这能证明上传链路，不等于公开发布。

一份可靠的发布记录至少保留本地 SHA、远端对象名、HTTP 状态、可访问 URL 和平台侧公开页面。Forge 的 Publish 日志只覆盖命令执行到服务响应这段链路。若目标服务拒绝凭据、区域或文件格式，状态停在未上传；若对象上传成功但没有公开页面，状态最多是 uploaded，不应写成 published。

在测试环境里，上传对象还要和本地清单逐字比对。文件名相同不代表内容相同，缓存、重试和多架构目录都可能让客户端拿到旧文件。公开页面需要另外检查标题、版本、下载链接和更新时间，不能用服务器目录列表代替用户可见状态。

### 证据提示

- 当前 EP05 不访问外部 Publisher；画面用“本地产物 / 测试对象 / 公开页面”三栏区分证据强度。

## S06 用四个产物回答开场问题

### 旁白

开场看到的“只有可运行目录，没有安装包”，对应的是流水线停在 Package。Bundler 整理代码和资源，Package 装配 Electron 运行时与应用目录，Make 生成 ZIP 或安装器，Publish 把 Make 产物送到目标服务。每一步都要记录输入、输出和成功条件，绿色终端不能替代产物检查。

DeskLab 这次的判断可以落到路径：看 `out/DeskLab-darwin-arm64` 判断 Package，看 `out/make` 判断 Make，看远端对象和规范 HTTPS 页面判断 Publish。能启动、能分发、已上传、已公开是四个不同状态。后面的 ASAR、原生模块、签名和更新，都建立在这条阶段边界上。

### 证据提示

- 结尾回到四阶段流水线图，保留“可运行”“可分发”“已上传”“已公开”的状态标签。

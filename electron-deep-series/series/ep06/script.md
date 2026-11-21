# EP06 app.asar 里装了什么，为什么有些文件必须在外面

状态：`planned`

## S01 app.asar 不是压缩包概念的全部

### 旁白

这一集讲 ASAR 的边界：哪些应用文件可以放进 `app.asar`，哪些文件必须解包，以及运行时怎样定位这些资源。

Package 之后，DeskLab 的源码文件进入 `Contents/Resources/app.asar`，应用仍然可以加载 `index.html`、读取 `package.json` 和调用模块。直接看文件管理器会误以为这里只有一个普通文件；真正起作用的是 Electron 对路径和 Node/Chromium 文件 API 的透明适配。要解释这种“文件在归档里却能像目录一样读”，先看 ASAR 的头和文件索引。

当前测试归档约 232 KB，`asar list` 能列出 `main.js`、`preload.js`、页面文件和依赖目录。归档记录的是文件偏移、大小和元数据，读取时由 Electron 定位归档中的字节范围。它不是操作系统挂载盘，也不是压缩和加密的同义词；读取方便不代表内容被隐藏。

### 证据提示

- `npx @electron/asar list out/.../app.asar` 与 `asar-observe.js` 的读操作日志。

## S02 为什么代码不用手工解压

### 旁白

`fs.readFile('app.asar/package.json')` 这样的路径在 Electron 运行时会被识别，Node 的文件 API 得到的是归档中的对应内容。页面通过 `file://` 加载 `app.asar/index.html`，Renderer 也能继续解析脚本和样式。应用代码不需要在启动前把几百个文件复制到临时目录，这就是 ASAR 对桌面应用装配的主要价值。

透明读取有一个前提：调用必须经过 Electron 能识别的文件路径。把同一个路径交给只接受真实目录的系统工具、原生库或外部进程，结果可能不同。排查时记录调用者是 Node/Electron API 还是操作系统 API，再判断它需要归档读取还是物理文件路径，不能只看字符串里是否包含 `app.asar`。

路径解析还会影响错误信息。开发态的 `__dirname` 指向源码目录，打包后可能落在 `app.asar` 内；`process.resourcesPath` 则指向 Resources 外层。把两者打印出来，再把最终路径交给调用方，才能知道问题是路径拼接错误、归档限制还是外部工具不支持虚拟路径。

### 证据提示

- 同一次运行记录 `read-inside-asar`、页面加载和 `process.resourcesPath`。

## S03 归档限制从哪个调用暴露

### 旁白

ASAR 归档按设计是只读的。DeskLab 对 `app.asar/write-test.txt` 执行写入，返回 `ENOTDIR`；调用 `process.chdir(app.asar)` 也被拒绝。错误并不是文件内容损坏，而是归档路径不能被当作普通目录修改。应用需要写日志、缓存或用户文档时，应当使用 `app.getPath('userData')` 等可写位置。

有些 API 还要求真实路径，例如把文件交给原生模块、执行外部程序或依赖目录句柄的库。此时应用可能需要临时解包、把文件配置到 `app.asar.unpacked`，或者改用读取字节后由调用方处理的接口。解决方案取决于调用契约，不能把所有失败都归因于 ASAR 本身。

### 证据提示

- `asar-observe.js` 的 `write-inside-asar` 和 `chdir-inside-asar` 错误码。

## S04 app.asar.unpacked 解决的是路径问题

### 旁白

`app.asar.unpacked` 与归档并列存在，用来放需要真实文件路径的资源。原生 `.node`、共享库、执行文件或某些动态加载资源可能通过 Forge 配置被放到外面，最终仍随 `.app` 一起分发。读取这类文件时，应用拿到的是操作系统可以打开的路径；读取归档内的 JavaScript 时，仍然走 ASAR 虚拟路径。

解包不是“更安全”，也不是“所有文件都要解包”。外置文件增加目录暴露、签名覆盖和清单维护成本；留在归档里则受只读和真实路径限制。应该从调用方需要什么开始决定位置，再对最终 `.app` 做 `find`、架构和签名范围检查。

原生模块还要同时满足 EP07 的 ABI 和 EP08 的签名要求。把 `.node` 放到 unpacked 目录，只解决真实路径；如果它按错误 Electron 版本编译，仍会在加载时失败；如果签名没有覆盖嵌套文件，平台验签也会拒绝。解包位置不是兼容性和信任的终点。

### 证据提示

- 画面用归档内外双列映射，标出“虚拟读取路径”和“真实文件路径”。

## S05 Integrity 和 Fuses 分别收紧什么

### 旁白

ASAR Integrity 关注归档头和内容在运行时是否被改动；相关 Fuse 可以限制应用只从 ASAR 加载，或关闭开发阶段的 Node CLI、环境变量和调试入口。DeskLab 当前未切换这些生产 Fuse，读取结果显示 `EnableEmbeddedAsarIntegrityValidation` 和 `OnlyLoadAppFromAsar` 都是 Disabled。这个结果说明当前产物仍是开发态边界，不代表完整性能力不存在。

完整性校验解决的是篡改检测，Fuse 解决的是启动能力开关，代码签名解决的是平台可验证身份和嵌套文件完整性。三者互相配合但不是同一件事。要验证生效情况，必须在构建产物上读取 Fuse、修改测试归档再启动，并保留前后结果；不能只在 Forge 配置里写一行选项就宣称用户已经受到保护。

Integrity 的失败也要区分发生阶段：启动时拒绝说明归档校验命中，运行中读取失败可能来自路径或外置文件，平台验签失败则属于签名链。把错误事件和产物哈希绑定，才能判断是发布物被替换、构建时配置错，还是应用代码选错了路径。

### 证据提示

- `@electron/fuses read` 输出；Integrity 实验只使用复制的测试产物。

## S06 回到“文件在一个包里”

### 旁白

DeskLab 能从 `app.asar` 读取页面和模块，是因为 Electron 对归档路径做了透明映射；写入和 `chdir` 失败，是因为归档仍然只读；需要真实路径的二进制，才考虑 `app.asar.unpacked`。这三条判断分别回答了能读什么、不能改什么、为什么要把文件放到外面。

ASAR 不是加密保险箱，Integrity 也不是代码签名。排查打包后“开发态能读、交付态失败”时，先定位路径落在归档内还是外，再确认 API 是否要求真实文件，最后检查完整性、Fuse 和平台签名是否覆盖了最终产物。文件布局、启动策略和信任链必须一起看。

### 证据提示

- 结尾保留归档、解包目录、Integrity/Fuse/签名四个节点及各自证明范围。

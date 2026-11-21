# EP07 一次 ABI mismatch 如何击穿跨平台构建

状态：`planned`

## S01 `.node` 文件为什么不是普通 JavaScript

### 旁白

这一集讲原生模块的 ABI 匹配：为什么普通 Node.js 依赖在 Electron 里会加载失败，跨平台构建又该怎样建立验证矩阵。

DeskLab 在普通 Node 脚本里能加载 `better-sqlite3`，把同一个项目交给 Electron 43.3.0 后却报 `ERR_DLOPEN_FAILED`。错误里写着模块按 `NODE_MODULE_VERSION 137` 编译，而当前 Electron 要求 148。要读懂这条报错，需要把 JavaScript 调用、`.node` 动态库、运行时 ABI 和 macOS arm64 架构放在同一条证据链里。

`.node` 文件是由 C/C++、Rust 或其他原生代码生成的动态库，JavaScript 只负责发起加载和调用。它内部链接了 V8、Node 或 Node-API 的接口，编译目标决定了能否被当前运行时接受。文件名相同不表示二进制兼容；真实判断要读 ABI、Mach-O 架构和依赖库。

`require.resolve()` 只能告诉你入口 JavaScript 在哪里，真正的动态库路径通常由模块自己的加载逻辑决定。把入口、`.node` 路径和 `file` 输出放进同一份证据，才能排除“加载了另一份旧文件”的可能。打包后还要再做一次，因为 ASAR 和 unpacked 会改变相对路径。

### 证据提示

- `scripts/native-observe.js`、`file node_modules/better-sqlite3/build/Release/better_sqlite3.node`。

## S02 普通 Node 能用，Electron 为什么不能

### 旁白

当前机器的 Node 24.7.0 报 `modules: 137`，Electron 43.3.0 内置 Node 24.18.1 报 `modules: 148`。`better-sqlite3` 的预构建文件按普通 Node ABI 137 编译，普通 Node 可以打开；Electron 加载时会在动态库入口拒绝它。JavaScript 源码没有变化，变的是实际承载它的运行时。

还要区分传统 V8/Node ABI 与 Node-API。使用传统 ABI 的模块需要跟随 Electron 版本重建；Node-API 模块通过稳定接口减少重建频率，但仍要核对依赖声明、平台和架构。不能看到包名里有“native”就直接套一种兼容结论，必须看模块实际采用的接口和发布物。

ABI 数字本身不是质量评分，它只是当前运行时拒绝或接受动态库时使用的坐标。升级 Electron、切换架构或换掉依赖版本，都可能让坐标发生变化。锁定 Electron 版本并把 ABI 写入构建日志，是为了让失败能够复现，而不是为了追求某个固定数字。

### 证据提示

- Node 与 Electron 的 `process.versions.modules` 并排日志；Electron 失败报错完整保留。

## S03 重建工具到底改变了什么

### 旁白

`electron-rebuild` 的目标不是重新安装 JavaScript，而是为指定 Electron 版本下载对应头文件，重新运行原生模块的编译流程，最后替换 `.node` 文件。命令会把目标版本写入构建参数，编译器再根据当前 OS 和 CPU 选择输出。成功后要重新检查 ABI 和 `require` 结果，不能只看命令返回码。

DeskLab 选用的 `better-sqlite3@11.10.0` 在 Node ABI 137 下可用，但对 Electron 43 的旧 V8 接口重建时出现 `SetNativeDataProperty`、`External::Value` 等编译错误。这是依赖源码与目标 Electron 组合不匹配的第二层问题，不应被简化成“重建工具坏了”。换用支持目标组合的版本，或选择 Node-API 依赖，才是工程决策。

因此“重建成功”也有范围：它只证明这份源码在当前 runner、当前 headers 和当前架构下完成编译。安装包还要重新运行加载测试，确认最终目录没有带入旧二进制；CI 需要保存编译命令、headers 版本和输出哈希，方便定位本机缓存造成的假成功。

### 证据提示

- `npx @electron/rebuild -f -w better-sqlite3` 的失败日志；重建前后文件与 ABI 对照。

## S04 跨平台构建为什么必须是矩阵

### 旁白

原生模块的目标不是一个版本号，而是一组坐标：Electron 版本、操作系统、CPU 架构、编译器和模块源码。macOS arm64 产物不能假设能在 macOS x64 或 Windows x64 加载；即使 CPU 相同，平台 ABI 和动态库格式也不同。CI 里的构建矩阵因此不是排版，而是产物数量的直接来源。

每个矩阵单元都应保留 Electron 版本、`process.arch`、模块 ABI、二进制架构、哈希和加载结果。一个 job 绿色，只能证明一个坐标；把它复制到 ZIP 的文件名上，不能证明其他目标已经完成。无法取得某个系统实机时，保留矩阵和官方构建约束，明确写出未验证的平台。

矩阵还要覆盖发布方式。macOS arm64 的 `.app`、Windows x64 的安装器和 Linux x64 的 DEB 不是同一种产物，签名工具、文件后缀和验证命令都不同。把矩阵写进 artifact manifest，下载者才能知道某个 ZIP 到底对应哪个运行时和架构。

### 证据提示

- 画面展示 OS × CPU × Electron 的 artifact matrix，当前实证格只填 macOS arm64。

## S05 打包后仍失败从哪里查

### 旁白

如果重建后的模块仍然加载失败，先确认应用实际加载的是哪一个文件：归档内、`app.asar.unpacked`，还是开发目录中的旧副本。再运行 `file` 或平台等价命令检查架构，读取模块需要的 ABI，最后核对签名是否覆盖嵌套动态库。路径、二进制和信任链任何一层不一致，都可能把一个“已重建”误判成“可交付”。

排障日志要把 `require.resolve()`、模块绝对路径、Electron 版本、架构和错误码写在一起。开发态的 `node_modules` 与 Package 之后的目录必须分开采样；如果只在 IDE 里点击成功，仍然不知道安装包里带的是哪份 `.node`。故障树的每个分支都对应一个可执行命令，而不是一句“重新 npm install”。

### 证据提示

- 四步排障树：ABI → OS/CPU → 包内路径 → 签名范围。

## S06 回到那条 ABI mismatch

### 旁白

开场的报错不是 SQLite 查询写错，而是运行时拒绝了一块按另一套 ABI 编译的动态库。普通 Node 的 137 和 Electron 的 148 已经给出直接证据；`better-sqlite3` 的 Electron 重建又暴露了依赖源码与旧 V8 接口的兼容边界。JavaScript 可以跨平台复用，原生依赖不能只看 package.json。

判断一个 Electron 原生模块能否交付，至少要有目标 Electron 版本、OS/CPU、ABI、最终 `.node` 路径和加载结果五项证据。缺少其中一项，最多是开发机可用。签名、公证和更新会继续放大这个矩阵，构建系统必须保存每个目标的清单，而不是只保留一个“构建成功”日志。

### 证据提示

- 结尾回到 ABI、架构、路径、签名四层排障入口，明确 Node-API 与传统 ABI 的边界。

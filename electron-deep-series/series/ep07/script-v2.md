# EP07 V2｜Electron 原生模块：先找二进制，再看 ABI

状态：`rendered`、`local-only`。DeskLab 已完成普通 Node 与 Electron 的原生模块加载实验；V2 配音、真实字幕时间线、HyperFrames 工程与本地审看成片均已建立，完整人工听感复核待完成。

## S01 当前失败发生在 ABI 之前

这一集跟踪 DeskLab 加载 `better-sqlite3` 的完整边界。技术点是原生模块为什么不能只看 JavaScript 包名，以及排障时为什么先检查 `.node` 文件与加载路径，再检查 ABI、架构和签名。

这次实测中，普通 Node 24.7.0 和 Electron 43.3.0 都在寻找 `better_sqlite3.node` 时失败。Node 的 `modules` 是 137，Electron 的 `modules` 是 148；但动态库根本不存在，所以当前证据还不能称为 ABI mismatch。

## S02 .node 是谁加载的

`require('better-sqlite3')` 先执行 JavaScript 入口，再由模块的加载逻辑定位 `.node` 动态库。`require.resolve()` 只能证明入口文件位置；真正要记录的是候选二进制路径、是否存在、`file` 的架构输出，以及最后由哪个运行时加载。

DeskLab 的 `file node_modules/better-sqlite3/build/Release/better_sqlite3.node` 直接报告路径不存在。这个结论比猜测 ABI 更靠前：没有动态库，运行时无从比较 ABI。

## S03 ABI 在什么条件下才成为答案

当 `.node` 存在并被加载时，Node 24 的 ABI 137 与 Electron 43 的 ABI 148 才会进入判断。传统 Node/V8 ABI 模块若为另一套 ABI 编译，Electron 会在动态库入口拒绝它；Node-API 模块则有不同的稳定性边界，仍需验证具体发布物。

ABI 数字不是质量评分，而是二进制与运行时是否能对接的坐标。升级 Electron、切换 CPU 架构或替换依赖版本，都可能改变这组坐标。

## S04 重建解决的是哪一段

`electron-rebuild` 为指定 Electron 版本和目标架构重编译原生模块。它解决的是“有源码、需要目标二进制”的阶段；成功后还要检查生成的 `.node` 路径、架构、ABI 和 Electron 实际加载结果。

如果源码无法针对当前 Electron headers 编译，失败也属于可观察的兼容边界。不能只看重建命令返回码，更不能把缺失二进制、编译失败和 ABI 拒绝写成同一种问题。

## S05 一个构建格只证明一个坐标

原生模块产物对应 Electron 版本、操作系统、CPU 架构、模块源码和编译工具链。DeskLab 当前只实测了 macOS arm64；Windows x64、Linux x64 或 macOS x64 都需要各自构建与加载证据。

CI 的矩阵不是装饰表格。每一个格都要保存 Electron 版本、`process.arch`、ABI、二进制架构、哈希和加载结果，才知道交付包里实际带的是哪份动态库。

## S06 用证据顺序排障

排查顺序是：确认 `.node` 是否存在，确认应用实际加载的路径，检查 OS 和 CPU 架构，再比较 ABI，最后检查包内位置和签名。DeskLab 当前停在第一步，因此结论是“缺少原生二进制”，不是“ABI 不兼容”。

把每一步变成命令和日志，原生模块问题就能从模糊的重新安装，变成一个可复现的交付检查清单。

# EP07 一次 ABI mismatch 如何击穿跨平台构建

状态：`planned`
目标时长：12–14 分钟

## 观众带走什么

能从错误信息追到 Electron ABI、操作系统、CPU 架构和原生模块产物，理解为什么普通 `npm install` 成功不保证 Electron 能加载 `.node`，并能建立可复现的重建与产物核验流程。

## 开场旁白草案

> DeskLab 的 SQLite 在 Node 脚本里能用，放进 Electron 却报“compiled against a different NODE_MODULE_VERSION”；同一份包从 x64 换到 arm64，又变成架构不兼容。要解释这类“JavaScript 项目里的二进制错误”，得同时盯住 Electron ABI、目标 OS/CPU 和 `.node` 文件最后被哪套构建产物带走。

## 场景卡

| 场 | 只回答的问题 | 具体内容 | 画面与证据 |
|---|---|---|---|
| 01 | `.node` 文件到底是什么 | 原生 Node Addon 是动态库，通过 JS 接口装载；内部面向特定 ABI/平台/架构 | JS 调用到动态库的边界剖面 |
| 02 | 为什么普通 Node 可用、Electron 不可用 | Electron 内置 Node/Chromium 组合与普通 Node 运行时不同，目标 ABI 必须匹配 | 两套 `process.versions.modules` 与报错并排 |
| 03 | 重建工具在改变什么 | 针对锁定 Electron 版本和架构下载头文件/重新编译或取预构建产物 | 重建前后文件哈希、架构和加载结果 |
| 04 | “跨平台构建”为什么是矩阵 | macOS/Windows/Linux × x64/arm64 × Electron 版本，每个目标都需真实二进制 | CI artifact matrix，不画“一次构建覆盖全部” |
| 05 | 打包后仍失败从哪里查 | 检查模块是否被裁剪、是否 unpack、架构是否正确、签名是否覆盖嵌套二进制 | 四步排障树与真实失败日志 |

## 实验与素材

- 选择维护活跃且有原生二进制的 SQLite 依赖，版本在研究卡锁定。
- 保存失败模块的 `file`/架构检查、ABI 值、重建命令与最终包位置。
- 若无法取得某目标平台实机证据，只保留构建矩阵和官方资料，不伪造成功画面。

## 结尾旁白草案

> 开场的报错不是 SQLite API 写错，而是运行时在拒绝一块为另一套 ABI 或架构编译的动态库。Electron 项目里的 JavaScript 可以复用，原生依赖却必须按目标运行时重新确认。排查顺序固定下来：先看 ABI，再看 OS/CPU，接着看重建结果，最后看打包和签名有没有把正确的 `.node` 带进去。

## 事实复核与不展开项

- 不把 Node-API 与传统 V8/Node ABI 模块混成一种兼容策略；按选用依赖说明。
- 重建工具与命令参数按锁定版本验证。
- 签名政策留给 EP08，但要保留嵌套二进制进入签名范围的事实入口。

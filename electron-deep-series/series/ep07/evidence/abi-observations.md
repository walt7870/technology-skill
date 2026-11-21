# EP07 ABI observations

环境：DeskLab，Electron 43.3.0，macOS arm64，2026-08-09。

普通 Node 24.7.0 的 `process.versions.modules` 为 137；Electron 43.3.0 内置 Node 24.18.1 的 modules 为 148。`better-sqlite3@11.10.0` 在普通 Node 中成功建表、写入并读取 `ABI fixture`；同一份 `.node` 在 Electron 中被拒绝，错误为 `ERR_DLOPEN_FAILED`，提示编译版本 137、当前要求 148。

随后执行 `npx @electron/rebuild@3.7.2 -f -w better-sqlite3`，编译阶段因 Electron 43 头文件与该依赖源码的 V8 API 不匹配失败，出现 `SetNativeDataProperty`、`External::Value` 等错误。这是“ABI 不匹配”之后的依赖源码兼容边界，不把失败写成工具通用故障。

模块文件为 macOS arm64 Mach-O；本次只验证 macOS arm64，其他 OS/架构留在 artifact matrix 的未验证格。

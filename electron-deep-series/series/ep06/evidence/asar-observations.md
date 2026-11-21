# EP06 ASAR observations

环境：DeskLab 打包产物，Electron 43.3.0，macOS arm64，2026-08-09。

- `asar list` 能列出 `main.js`、`preload.js`、`index.html`、`package.json`、`node_modules` 和测试夹具。
- Electron 运行时读取 `app.asar/package.json` 成功，返回 `name=desklab-electron-startup-evidence`、`version=0.1.0`。
- 写入 `app.asar/write-test.txt` 被拒绝：`ENOTDIR`。
- `process.chdir(app.asar)` 被拒绝：`ENOTDIR`。
- 当前 Fuse 读取结果：`EnableEmbeddedAsarIntegrityValidation=Disabled`、`OnlyLoadAppFromAsar=Disabled`；同时 `RunAsNode`、`EnableNodeOptionsEnvironmentVariable`、`EnableNodeCliInspectArguments` 为 Enabled。

这些结果只描述当前未切换生产 Fuse 的测试产物。归档透明读取、归档只读和 Fuse/Integrity/签名的证明范围分别记录，不能合并成“ASAR 已加密”或“应用已防篡改”。

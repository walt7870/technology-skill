# EP05 Build lifecycle observations

环境：DeskLab，Electron 43.3.0，Electron Forge 7.11.2，macOS arm64，2026-08-09。

## 实际产物

`npm run package` 与 `npm run make` 均退出码 0。Package 产物为 `out/DeskLab-darwin-arm64/DeskLab.app`，Make 产物为 `out/make/zip/darwin/arm64/DeskLab-darwin-arm64-0.1.0.zip`。

| 阶段 | 产物 | 观测值 |
|---|---|---:|
| Package | `.app` | 276 MB |
| Package | `Contents/Resources/app.asar` | 232 KB |
| Make | arm64 ZIP | 128 MB，119,923,785 bytes |

当前 `forge.config.js` 只配置 `@electron-forge/maker-zip`，没有 Publisher。此次实验没有访问外部上传服务，因此只证明 Package/Make 成功，不证明 Publish 或公开发布。

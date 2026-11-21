# EP01 架构流程图

三张图都来自 `DeskLab` 的真实源码与打包态证据：

- `startup-chain.mmd`：从双击到可用窗口，包含 `app ready` 和 `did-finish-load` 失败分支。
- `main-renderer-events.mmd`：Main PID 46720 与 Renderer PID 46825 的事件泳道；PID 只属于一次采样。
- `main-renderer-sequence.mmd`：同一证据的时序版，补充 Preload、页面脚本和 DOM 探针之间的调用关系。
- `package-to-app.mmd`：Forge/Packager 到 macOS `.app` 的产物关系，并把 Windows/Linux 标成 EP01 未验证分支。

Mermaid 源文件是可编辑的耐久资产。渲染图只用于 storyboard 和抽帧参考，不替代最终视频画面。

当前工具集没有 Mermaid Chart MCP，因此使用 `@mermaid-js/mermaid-cli@11.12.0` 本地渲染 SVG，并对启动链、双泳道、时序图和打包图做了人工检查。

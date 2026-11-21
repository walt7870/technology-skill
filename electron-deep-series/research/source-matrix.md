# Electron 深度科普一手资料矩阵

检索日期：2026-08-09（Asia/Shanghai）
原则：技术事实优先采用 Electron、Electron Forge 与操作系统厂商官方资料；正式脚本开写前重新核验易变化页面。

| 来源 | 用于锁定的事实 | 对应分集 | 变化风险 |
|---|---|---|---|
| [Electron Process Model](https://www.electronjs.org/docs/latest/tutorial/process-model) | 单一 Main、每个 `BrowserWindow`/Web 内容的 Renderer、Preload、Utility Process 的职责 | 01、02、03、10 | 中 |
| [Electron IPC](https://www.electronjs.org/docs/latest/tutorial/ipc) | Renderer→Main 单向/请求响应、Main→Renderer 模式；同步 IPC 会阻塞 Renderer | 03、04 | 低 |
| [Context Isolation](https://www.electronjs.org/docs/latest/tutorial/context-isolation) | Preload 与页面处于不同上下文；应按消息暴露窄接口而非整个 `ipcRenderer` | 03、08 | 低 |
| [Process Sandboxing](https://www.electronjs.org/docs/latest/tutorial/sandbox) | Renderer 沙箱限制系统资源访问；特权操作经 IPC 委托；Node integration 会改变沙箱边界 | 02、03、08 | 中 |
| [Security](https://www.electronjs.org/docs/latest/tutorial/security) | 远程内容、Node integration、Context Isolation、Sandbox、CSP、权限、IPC sender 等安全清单 | 03、08 | 中 |
| [Electron Fuses](https://www.electronjs.org/docs/latest/tutorial/fuses) | 构建时切换运行能力；ASAR integrity、onlyLoadAppFromAsar 等可在产物中验证 | 06、08 | 高：选项会新增/调整 |
| [Distribution Overview](https://www.electronjs.org/docs/latest/tutorial/distribution-overview) | Packaging、code signing、publishing、updating 是不同阶段 | 05、08、09 | 低 |
| [Application Distribution](https://www.electronjs.org/docs/latest/tutorial/application-distribution) | 手工应用目录、预构建 Electron 二进制、`resources/app` 与 `app.asar` 的基本布局 | 01、05、06 | 中 |
| [ASAR Archives](https://www.electronjs.org/docs/latest/tutorial/asar-archives) | ASAR 被 Node/Chromium API 透明读取；归档只读；部分 API/原生模块需要 unpack | 06、07 | 低 |
| [ASAR Integrity](https://www.electronjs.org/docs/latest/tutorial/asar-integrity) | 运行时校验归档头/内容；需与相关 Fuse 和构建工具配置配合 | 06、08 | 高：平台支持与工具最低版本会变 |
| [Electron Forge Build Lifecycle](https://www.electronforge.io/core-concepts/build-lifecycle) | Package 使用 Packager 生成可运行应用；Make 生成安装器/分发格式；Publish 上传 Make 产物 | 05、08、09 | 中 |
| [Forge Makers](https://www.electronforge.io/config/makers) | Maker 决定 DMG、Squirrel、ZIP、DEB 等目标分发产物 | 05、08 | 高：Maker 能力会变化 |
| [Forge Publishers](https://www.electronforge.io/config/publishers) | Publisher 负责把构建产物上传到目标服务，不等同平台发布核验 | 05、09 | 高 |
| [Electron Code Signing](https://www.electronjs.org/docs/latest/tutorial/code-signing) | macOS/Windows 签名基本要求；macOS 公证与自动更新前置关系 | 08、09 | 高：平台政策会变 |
| [Forge macOS Code Signing](https://www.electronforge.io/guides/code-signing/code-signing-macos) | Forge 在 Package 阶段通过相关工具完成 macOS 签名与公证配置 | 08 | 高 |
| [Forge Windows Code Signing](https://www.electronforge.io/guides/code-signing/code-signing-windows) | Windows 安装器签名位置、SignTool/证书及 Forge 配置边界 | 08 | 高 |
| [Apple Code Signing Services](https://developer.apple.com/documentation/security/code-signing-services) | Apple 平台代码签名用于验证代码身份与完整性；签名要求与平台安全服务关联 | 08 | 高：平台政策会变 |
| [Apple Notarizing macOS Software](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution) | macOS 直接分发软件的公证流程与平台侧检查边界 | 08、09 | 高 |
| [Microsoft SignTool](https://learn.microsoft.com/en-us/windows/win32/seccrypto/signtool) | Windows 文件签名、验签和时间戳工具的官方命令边界 | 08 | 高 |
| [Azure Artifact Signing](https://learn.microsoft.com/en-us/azure/artifact-signing/overview) | Microsoft 云端代码签名服务的定位；是否采用需按账号、区域和当期资格重新确认 | 08 | 高 |
| [Updating Applications](https://www.electronjs.org/docs/latest/tutorial/updates) | `autoUpdater`、静态存储元数据、Squirrel 格式、更新事件与自建服务边界 | 09 | 高 |
| [Forge Auto Update](https://www.electronforge.io/advanced/auto-update) | GitHub、静态存储、自建更新服务的 Forge 集成路径；macOS 更新需要签名 | 09 | 高 |
| [Native Node Modules](https://www.electronjs.org/docs/latest/tutorial/using-native-node-modules) | Electron ABI 与普通 Node.js ABI 可能不同；原生模块需针对 Electron 目标重建 | 07 | 高：工具参数/版本会变 |
| [Native Code and Electron](https://www.electronjs.org/docs/latest/tutorial/native-code-and-electron) | `.node` 动态库、C/C++/Rust 等原生扩展与 Electron 的关系 | 07 | 中 |
| [Performance](https://www.electronjs.org/docs/latest/tutorial/performance) | 先测量；避免无意引入重模块、过早加载、阻塞 Main/Renderer；应 bundle 代码 | 02、10 | 中 |
| [Electron Versioning](https://www.electronjs.org/docs/latest/tutorial/electron-versioning) | Electron 遵循 SemVer 并按 Chromium 节奏进行固定周期发布；旧分支会退出支持 | 全系列版本注记 | 高：周期/支持策略会变 |

## 脚本阶段必须再次核验

1. Electron/Forge 的固定版本、Node/Chromium 版本组合与支持状态。
2. Renderer 沙箱、Context Isolation、Node integration 的当前默认值。
3. ASAR Integrity 的平台支持、最低工具版本和 Fuse 配置。
4. Apple 公证、证书、Entitlements 与自动更新要求。
5. Windows 签名服务、证书存储要求和 SmartScreen 相关表述。
6. 各 Maker/Publisher 的目标格式、宿主平台限制和产物命名。

## 资料使用纪律

- 官方文档的示例代码只作为机制入口，旁白必须由 `DeskLab` 的真实运行证据支撑。
- 不把 Forge 的 `publish` 命令成功写成应用已经公开发布；外部状态仍需平台侧核验。
- 第三方博客只可用于发现问题，不作为 ABI、安全或平台政策的最终证据。

# EP01 Storyboard：双击 Electron 应用，系统到底启动了什么

状态：`draft`
时间说明：当前没有真实语音，不填写伪造时间码。正式配音后由语义 cue 生成统一时间轴。

## 视觉基线

- 画幅：1920×1080，30 fps。
- 主色：深蓝黑背景、运行时蓝、应用代码青绿、故障橙红。
- 字体层级：中文正文 42–48 px；技术标签 30–36 px；代码不低于 30 px。
- 底部保留 150 px 字幕安全带。
- 主视觉使用真实目录、JSON 事件、代码和进程表，不使用人物插画或装饰性芯片背景。

流程图源文件：`diagrams/startup-chain.mmd`、`diagrams/main-renderer-events.mmd`、`diagrams/main-renderer-sequence.mmd`、`diagrams/package-to-app.mmd`。

## S01 源码与 276 MB 应用

问题：源码为什么变成 276 MB 的应用？

画面：

1. 左侧出现 7 个源码文件，右侧是 `DeskLab.app`。
2. `.app` 展开成 `MacOS`、`Frameworks`、`Resources`。
3. 标注实验产物 276 MB，`app.asar` 227 KB。
4. 中央建立四节点主链：`OS → Main → BrowserWindow → Renderer`。

证据同步：旁白读到版本和平台限定时，限定标签保持可见；不能只突出 276 MB。

## S02 `.app` 内部结构

问题：操作系统实际执行哪个文件？

画面：

1. 文件树聚焦 `Contents/MacOS/DeskLab`。
2. 右侧终端显示 `Mach-O 64-bit executable arm64`。
3. `Frameworks` 展开 Electron Framework 与 Helper 应用。
4. `Resources/app.asar` 展开应用源码条目。

连线：可执行文件、运行时、应用资源使用三条独立水平通道，不穿过目录文字。

## S03 Main 启动

问题：窗口出现之前，谁在执行应用代码？

画面：

1. Main 泳道显示 PID 46720。
2. JSON 事件依次进入：`main-module-loaded`、`app-ready-event`、`when-ready-resolved`、`create-window-start`。
3. 版本卡显示 Electron 43.3.0、Chromium 150.0.7871.212、Node.js 24.18.1。
4. 代码窗口只显示与当前事件对应的 8–12 行。

约束：毫秒值旁固定显示“单次事件顺序样本”，避免被理解为基准测试。

## S04 窗口与 Renderer

问题：窗口和页面是不是同一个进程？

画面：

1. Main 泳道调用 `new BrowserWindow()` 与 `loadFile('index.html')`。
2. Renderer 泳道从 `renderer-navigation-start` 开始。
3. 页面地址明确指向 `Resources/app.asar/index.html`。
4. Main PID 46720 与 Renderer PID 46825 并排。
5. DOM 版本行从窗口中被测试探针读取，回到日志中的 `smoke-ui-observed`。

重点转场：窗口轮廓保持不动，内部 Web 内容切换到独立 Renderer 泳道，表达“窗口壳”和“页面进程”的边界。

## S05 运行时分工与选型成本

问题：Electron 具体交付了哪些能力和成本？

画面：

1. Chromium：渲染、Web 标准、DevTools。
2. Node.js：Main 的模块与系统能力。
3. Electron API：窗口、菜单、托盘、对话框、生命周期。
4. 应用代码落在三层能力之上。
5. 网站/Electron/原生框架比较表只保留运行时来源、UI 来源、桌面 API、交付责任四行。

禁止画面：绿色对勾式“优点卡”和红色叉号式“缺点卡”。

## S06 启动链闭环

问题：双击到页面出现的完整顺序是什么？

画面：

1. 用真实证据替换四节点抽象图：Mach-O 文件、Main 事件、BrowserWindow 代码、ASAR 页面地址。
2. 下方出现四位置排障表：可执行文件、Main、导航、Renderer。
3. 最后一帧切换到真实进程样本：Main、GPU、Network Utility、Renderer。

结束画面只保留进程表与问题：“一个窗口为什么需要这些进程？”不出现关注、点赞、下集预告模板。

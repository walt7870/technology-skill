# EP05 打包不是编译：Package、Make、Publish 各做什么

状态：`planned`
目标时长：12–14 分钟

## 观众带走什么

能区分前端 bundling、Electron packaging、Maker 生成分发物和 Publisher 上传产物四层工作，知道每一步的输入、输出与成功证据。

## 开场旁白草案

> `npm run package` 成功后，DeskLab 已经能在本机启动，但目录里没有给用户双击安装的 DMG 或安装程序。再跑 Make，才出现平台分发物；Publish 又只是把这些文件送到目标服务。要避免把“构建成功”写成“已经发布”，得把 bundling、Package、Make、Publish 四段产物逐一对上。

## 场景卡

| 场 | 只回答的问题 | 具体内容 | 画面与证据 |
|---|---|---|---|
| 01 | 前端 bundler 在处理什么 | TS/模块/资源变成 Main、Preload、Renderer 可加载的 bundle；不生成桌面运行时 | `src` 到 bundle 的输入输出图 |
| 02 | Package 具体装配了什么 | Forge 调用 Packager，把 Electron 运行时、应用代码、元数据和资源组合成可运行目录/应用 | Package 前后文件树 diff |
| 03 | Make 为什么不是重复打包 | Maker 消费 packaged app，生成 DMG、Squirrel/MSI、ZIP、DEB 等分发格式 | `out/make` 与平台目标矩阵 |
| 04 | Publish 成功能证明什么 | Publisher 上传 Make 产物；上传成功不自动证明商店审核、公开可见或合集状态 | 本地日志、远程对象、平台公开状态三栏证据 |
| 05 | 哪些配置决定应用身份 | 名称、版本、图标、bundle/app ID、目标平台/架构、Maker 配置贯穿后续签名和更新 | 一份 Forge 配置沿流水线高亮 |

## 实验与素材

- 连续保存 `bundle`、`package`、`make` 三阶段文件清单与大小，不用估算。
- 故意用缺失图标/错误 app ID 构建一次，展示问题如何传到签名/更新链。
- 所有 Publisher 演示只面向本地或测试目标；本轮不上传外部服务。

## 结尾旁白草案

> 开场缺少安装包，不是 Package 失败，而是任务只走到“可运行应用”。Bundler 整理代码，Package 装配运行时，Make 生成交付格式，Publish 负责上传。以后看到流水线绿灯，先问绿的是哪一段、产物在哪里、用户或平台是否真的看得到；这三项证据不能互相替代。

## 事实复核与不展开项

- Forge 生命周期和实际输出路径按锁定版本记录。
- 不做 Forge/electron-builder 的泛化优劣排名。
- ASAR 内部结构在 EP06 展开，签名在 EP08 展开。

# EP05 V2｜打包不是编译：Package、Make、Publish 各做什么

状态：`built`。DeskLab 已在 macOS arm64 实测 `npm run package` 和 `npm run make`；V2 旁白、Edge TTS 配音、真实字幕时间线和 HyperFrames 工程已建立，成片待渲染。

## S01 一条命令到底交付了什么

DeskLab 刚刚执行 `npm run package`，终端完成 `Packaging for arm64 on darwin`，目录里出现 `DeskLab.app`。这一集解释的技术点是：Package、Make、Publish 的输入和输出不同，绿色成功日志不能替代产物判断。

这次实际测到的 `.app` 是 277MB，其中 `Contents/Resources/app.asar` 只有 1.1MB。它已经是可启动的 macOS 应用目录，但还不是给用户下载的 ZIP 或安装器。先看产物，再给命令命名，打包过程才不会混成一句“已经发布”。

## S02 Package：把运行时与应用装进可启动目录

Forge 的 Package 阶段读取产品名、版本、平台、架构和应用源码，然后把 Electron 运行时与 DeskLab 组装到 `out/DeskLab-darwin-arm64/DeskLab.app`。目录中的可执行入口、Frameworks、Helpers 和 Resources 分工不同；应用自己的代码放在 `app.asar`，大部分体积来自 Electron 运行时而不是业务 JavaScript。

DeskLab 的 `forge.config.js` 显式设置 `asar: true`。所以“源码已进入应用”和“应用能从系统入口启动”都属于 Package 的证据。它不证明安装体验、签名、远端可下载性或更新服务已经存在。

## S03 Make：把可运行目录转换成分发物

接着执行 `npm run make`，日志先写出 `Running package command`，随后才是 `Making a zip distributable for darwin/arm64`。这说明 Make 不是跳过 Package 的另一套编译，而是消费已经装配好的应用目录，换成面向分发的文件形态。

DeskLab 当前只配置了 `@electron-forge/maker-zip`，所以实际生成 `DeskLab-darwin-arm64-0.1.0.zip`，大小 129MB。换成 DMG、MSI 或 DEB，Maker 和目标平台会变；但“先有 packaged app、再有分发物”的边界不变。

## S04 Bundler 在这条链路中的位置

Bundler 处理 Renderer 的模块、样式和资源，把浏览器要加载的文件整理成 bundle。DeskLab 当前没有额外 bundler，`index.html` 直接加载源码；Package 将这些文件带进 `app.asar`。这让边界更清楚：页面能显示，可能是源码被带入运行时，不代表发生过前端编译。

判断 bundler，查看入口引用和 bundle 文件；判断 Package，查看 `.app` 的运行时和 `app.asar`；判断 Make，查看 `out/make` 中的 ZIP 或安装器。它们可以连续执行，但每一段都要检查自己的输出。

## S05 Publish：远端对象和公开页面是两层证据

Publisher 的工作是把 Make 产物传到配置的目标服务。DeskLab 当前没有 Publisher 配置，运行结果只有本地 `.app` 与 ZIP，没有远端对象名、HTTP 响应或公开下载页。因此这一轮实验的准确状态是“可运行、可分发”，不是“已上传”或“已发布”。

即使以后上传成功，也要记录本地 SHA、远端对象名和访问状态；公开发布还需要核对用户真正能看到的版本页面。对象存在、排期完成和公开可见是不同状态，不能互相替代。

## S06 用产物状态判断下一步

DeskLab 的四层判断可以落到具体证据：源码和 bundle 是构建输入，`DeskLab.app` 证明 Package，ZIP 证明 Make，远端对象证明上传，公开页面证明发布。本集的命令已经走到 ZIP，后面的签名、ASAR、原生模块和更新会继续检查交付物内部是否适合真正分发。

当终端显示成功时，先问“它新生成了哪一个文件，谁可以使用它”。这个问题能把编译、可运行、可分发、已上传和已公开拆开，也能直接决定下一步应该查配置、产物还是平台记录。

#!/usr/bin/env bash
set -euo pipefail

: "${BILIUP_BIN:=biliup}"
: "${BILIUP_COOKIE_FILE:?Set BILIUP_COOKIE_FILE to your Bilibili cookie file path}"
UPLOAD_SLEEP_SECONDS="${UPLOAD_SLEEP_SECONDS:-90}"
LOG_DIR="${LOG_DIR:-$(pwd)/logs}"
mkdir -p "$LOG_DIR"

echo 'Uploading 13 episode(s). Publish range: 2026-08-17 09:30 -> 2026-08-21 09:30'
echo "Using BILIUP_BIN=$BILIUP_BIN"
echo "Cookie file path is set; cookie contents will not be printed."

echo 'Uploading prologue: 2026-08-17 09:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/prologue.jpg' --title '新手先导｜Electron 基础使用：网页如何变成桌面应用' --desc '本集用 DeskLab 完成 Electron 的最小闭环：运行桌面窗口、通过受控桥读取本地示例文档、生成可双击启动的应用。

配套博客（阅读路线与十篇工程文章）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/

学习方式：先看视频理解 Main、Renderer、Preload 的分工；再打开博客按命令、文件和产物复盘；然后继续 EP00 建立全系列工程地图。' --dynamic 'Electron 深度科普从基础使用开始：网页怎样成为桌面应用？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1786930200' '/Users/niu/project/AI/技术科普/electron-deep-series/series/prologue/hyperframes/renders/electron-prologue-basic-use-final-local-v1.mp4' 2>&1 | tee "$LOG_DIR/01-prologue.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep00: 2026-08-17 14:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep00.jpg' --title 'EP00｜Electron 全系列总览：从代码到交付' --desc '本集建立 Electron 工程地图：运行模型、进程与权限、打包产物、签名更新、性能观测怎样串成一条交付链。DeskLab 会贯穿全系列。

配套博客（系列导读与问题索引）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/

学习方式：先用本集确定每个问题所在的工程层；观看具体分集后回到对应文章，按代码、命令、日志和产物交叉验证。' --dynamic 'Electron 十个工程问题如何连成从代码到交付的一条链？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1786948200' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep00/hyperframes/renders/electron-ep00-final-local-v1.mp4' 2>&1 | tee "$LOG_DIR/02-ep00.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep01: 2026-08-17 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep01.jpg' --title 'EP01｜双击 Electron 应用，系统启动了什么' --desc '本集追踪从双击图标到窗口显示的启动链：操作系统装载可执行文件，Main 接管入口，BrowserWindow 让 Renderer 加载页面；同时对照源码目录和打包后的运行时。

配套博客（目录、版本信息与启动证据）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/01-electron-startup-runtime.html

学习方式：先看视频建立启动边界，再在文章中对照命令输出、包目录与诊断入口。' --dynamic '双击 Electron 图标以后，系统、Main 与窗口分别做了什么？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1786969800' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep01/hyperframes/renders/electron-ep01-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/03-ep01.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep02: 2026-08-18 09:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep02.jpg' --title 'EP02｜一个窗口为什么带出一串进程' --desc '本集拆解 Electron 的多进程模型：Main、Renderer、GPU、Utility 等进程分别负责什么；出现卡顿或崩溃时，怎样按进程职责定位。

配套博客（进程表、指标与定位方法）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/02-electron-process-model.html

学习方式：视频先解释进程边界，文章再按指标和进程表复盘一次真实观测。' --dynamic '一个 Electron 窗口背后，为什么会出现多类进程？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787016600' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep02/hyperframes/renders/electron-ep02-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/04-ep02.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep03: 2026-08-18 14:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep03.jpg' --title 'EP03｜网页按钮怎样安全读取本地文件' --desc '本集解释 Renderer、Preload、Main 的安全分工：网页按钮如何经由窄能力桥和 IPC 校验读取本地文件，以及为什么不能把通用 Node 能力暴露给页面。

配套博客（桥接接口与 IPC 契约）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/03-electron-preload-ipc-security.html

学习方式：视频先走完整调用链，文章再逐项检查配置、接口和错误边界。' --dynamic '页面按钮怎样经 Preload 与 IPC 安全读取本地文件？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787034600' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep03/hyperframes/renders/electron-ep03-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/05-ep03.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep04: 2026-08-18 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep04.jpg' --title 'EP04｜关闭窗口为什么不一定退出应用' --desc '本集梳理桌面应用生命周期：关闭、隐藏、重新激活、明确退出和第二次启动分别触发哪些事件，Main 应怎样管理窗口与原生资源。

配套博客（生命周期事件与单实例处理）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/04-electron-lifecycle-single-instance.html

学习方式：先用视频分清窗口状态与应用状态，再在文章中按事件顺序定位问题。' --dynamic '窗口关闭后应用为何仍可能运行？生命周期怎样管理？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787056200' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep04/hyperframes/renders/electron-ep04-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/06-ep04.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep05: 2026-08-19 09:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep05.jpg' --title 'EP05｜打包不是编译：Package、Make、Publish' --desc '本集区分 Electron Forge 的 bundling、Package、Make、Publish：为什么 npm run package 能产出可运行目录，却不等于已经有可下载安装包或完成发布。

配套博客（Forge 命令、产物目录和边界）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/05-electron-forge-build-release.html

学习方式：视频先建立流水线，再按博客中的命令和 out 目录检查自己的项目。' --dynamic 'Package、Make、Publish 的输入输出为什么不能混成一次“打包成功”？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787103000' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep05/hyperframes/renders/electron-ep05-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/07-ep05.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep06: 2026-08-19 14:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep06.jpg' --title 'EP06｜app.asar 里装了什么，哪些文件必须解包' --desc '本集分析 ASAR 的边界：归档怎样被 Electron 透明读取、可执行二进制为什么要放进 app.asar.unpacked、ASAR 与加密和签名分别是什么关系。

配套博客（asar list、资源定位与 unpack 规则）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/06-electron-asar-unpack-fuses.html

学习方式：视频先把机制画清，再用文章中的命令检查自己的 asar 内容与路径。' --dynamic 'app.asar 是什么？为什么某些二进制文件必须留在归档外？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787121000' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep06/hyperframes/renders/electron-ep06-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/08-ep06.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep07: 2026-08-19 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep07.jpg' --title 'EP07｜ABI mismatch 如何击穿跨平台构建' --desc '本集从一次 .node 加载失败出发，解释 Electron ABI、CPU 架构与原生模块重建：为什么 Node.js 能加载的依赖，进入 Electron 后仍可能报 ERR_DLOPEN_FAILED。

配套博客（错误信息、重建步骤与架构检查）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/07-electron-native-module-abi.html

学习方式：先看视频建立二进制兼容模型，再按文章的命令验证 ABI、Mach-O 架构和产物路径。' --dynamic '原生模块为什么会出现 ABI mismatch？跨平台构建该检查什么？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787142600' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep07/hyperframes/renders/electron-ep07-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/09-ep07.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep08: 2026-08-20 09:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep08.jpg' --title 'EP08｜为什么“能运行”仍不等于“能交付”' --desc '本集讲桌面应用的信任链：macOS 签名与公证、Windows 签名、目标架构和用户侧验证分别回答什么问题；开发机能运行为何不代表可交付。

配套博客（codesign、spctl 与交付验证）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/08-electron-signing-notarization.html

学习方式：视频先分清运行、身份和平台信任，文章再根据命令输出逐项核验。' --dynamic '能运行的应用，为什么还可能无法交给用户？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787189400' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep08/hyperframes/renders/electron-ep08-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/10-ep08.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep09: 2026-08-20 14:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep09.jpg' --title 'EP09｜自动更新不是下载一个 ZIP' --desc '本集拆解自动更新状态机：客户端怎样根据版本、平台、架构、通道和元数据选择候选包，下载后如何校验、应用和回滚。

配套博客（更新元数据与排错路径）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/09-electron-auto-update-state-machine.html

学习方式：视频先理解状态转换，文章再用元数据和日志区分网络、版本与签名问题。' --dynamic '更新接口返回 200，为什么客户端仍可能没有可安装更新？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787207400' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep09/hyperframes/renders/electron-ep09-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/11-ep09.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep10: 2026-08-20 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep10.jpg' --title 'EP10｜Electron 为什么卡、占内存，应该怎么测' --desc '本集给出 Electron 性能排查方法：把“慢”和“占内存”拆成启动、交互、Main 阻塞、Renderer 阻塞和多窗口进程指标，用固定用户路径和时间线测量。

配套博客（观测点、指标与优化对照）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/10-electron-performance-measurement.html

学习方式：视频先建立测量框架，文章再按观测点、命令和原始指标复现一次。' --dynamic 'Electron 卡顿和内存问题，怎样从“感觉慢”变成可验证的指标？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787229000' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep10/hyperframes/renders/electron-ep10-final-local-v5.mp4' 2>&1 | tee "$LOG_DIR/12-ep10.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep11: 2026-08-21 09:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep11.jpg' --title 'EP11｜Electron 系列总结：从网页代码到可交付桌面应用' --desc '本集把整套系列收束为一条工程链：启动、进程与能力边界，打包与二进制边界，签名与更新信任，最后用性能观测持续验证。

配套博客（系列导读、十篇文章与问题索引）：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/

学习方式：回看视频中遇到的故障，再从导读进入对应文章，用代码、命令、日志和产物定位到具体工程层。' --dynamic '从网页代码到可交付 Electron 桌面应用：十个工程问题怎样连成完整链路？' --tag 'Electron,桌面应用,前端开发,Node.js,软件开发,编程' --dtime '1787275800' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep11/hyperframes/renders/electron-ep11-final-local-v1.mp4' 2>&1 | tee "$LOG_DIR/13-ep11.log"

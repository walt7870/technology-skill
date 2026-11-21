#!/usr/bin/env bash
set -euo pipefail

: "${BILIUP_BIN:=biliup}"
: "${BILIUP_COOKIE_FILE:?Set BILIUP_COOKIE_FILE to your Bilibili cookie file path}"
UPLOAD_SLEEP_SECONDS="${UPLOAD_SLEEP_SECONDS:-90}"
LOG_DIR="${LOG_DIR:-$(pwd)/logs}"
mkdir -p "$LOG_DIR"

echo 'Uploading 13 episode(s). Publish range: 2026-08-18 12:38 -> 2026-08-30 10:52'
echo "Using BILIUP_BIN=$BILIUP_BIN"
echo "Cookie file path is set; cookie contents will not be printed."

echo 'Uploading prologue: 2026-08-18 12:38'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/prologue.jpg' --title '新手先导｜Electron 基础使用：做出第一个可操作窗口' --desc '本集用 DeskLab 完成 Electron 的最小闭环：执行 npm run start 创建桌面窗口；点击按钮，经由 Preload 和 Main 读取固定 Markdown；执行 npm run package 生成本地 DeskLab.app。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/' --dynamic 'Electron 基础使用从一个真实窗口、一次受控读取和一个打包产物开始。' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787027880' '/Users/niu/project/AI/技术科普/electron-deep-series/series/prologue/hyperframes-v2/renders/electron-prologue-v2-review-v4.mp4' 2>&1 | tee "$LOG_DIR/01-prologue.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep00: 2026-08-19 20:07'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep00.jpg' --title 'Electron 学习地图｜看什么证据，解决什么问题' --desc '围绕同一份 DeskLab 应用，把运行、能力、产物、信任、观测五类问题对应到命令、点击、日志、进程和产物目录。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

系列博客导读：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/' --dynamic 'Electron 的运行、能力、产物、信任与观测怎样形成一条学习路径？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787141220' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep00/hyperframes-v2/renders/hyperframes-v2_2026-08-15_11-44-23.mp4' 2>&1 | tee "$LOG_DIR/02-ep00.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep01: 2026-08-20 09:54'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep01.jpg' --title 'Electron 启动链｜从 npm run start 到页面出现' --desc '跟踪 DeskLab 的一次真实启动：从 npm run start、Main、BrowserWindow、loadFile 到 Renderer 页面出现，用事件日志和 PID 找到启动故障的下一步。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/01-electron-startup-runtime.html' --dynamic '从 npm run start 到页面出现，Electron 启动链有哪些可验证节点？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787190840' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep01/hyperframes-v2/renders/hyperframes-v2_2026-08-15_11-54-16.mp4' 2>&1 | tee "$LOG_DIR/03-ep01.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep02: 2026-08-21 18:29'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep02.jpg' --title 'Electron 进程模型｜一个窗口的四类进程' --desc '读取 DeskLab 的真实进程快照，把 Browser、Tab、GPU、Utility 与 Main、页面、任务职责对应，用 PID 和影响范围缩小故障定位。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/02-electron-process-model.html' --dynamic '一个 Electron 窗口背后，Browser、Tab、GPU、Utility 分别做什么？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787308140' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep02/hyperframes-v2/renders/hyperframes-v2_2026-08-15_11-59-44.mp4' 2>&1 | tee "$LOG_DIR/04-ep02.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep03: 2026-08-22 11:23'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep03.jpg' --title 'Electron IPC 安全｜一次点击怎样受控读取文件' --desc '跟踪 DeskLab 点击“打开示例文档”的真实调用：Renderer、Preload、固定 IPC channel、Main 验证、fixture 读取和页面结果逐段对照。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/03-electron-preload-ipc-security.html' --dynamic '一个页面按钮怎样经 Preload 与固定 IPC 通道读取本地文件？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787368980' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep03/hyperframes-v2/renders/hyperframes-v2_2026-08-15_12-03-57.mp4' 2>&1 | tee "$LOG_DIR/05-ep03.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep04: 2026-08-23 20:42'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep04.jpg' --title 'Electron 生命周期｜关闭窗口以后，应用还剩下什么' --desc '跟踪 DeskLab 由关闭窗口到退出进程的真实事件顺序，并分清窗口资源、应用资源、单实例唤醒和重启意图。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/04-electron-lifecycle-single-instance.html' --dynamic '关闭窗口后，为什么 Electron 应用仍可能保持运行？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787488920' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep04/hyperframes-v2/renders/hyperframes-v2_2026-08-15_16-41-55.mp4' 2>&1 | tee "$LOG_DIR/06-ep04.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep05: 2026-08-24 13:11'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep05.jpg' --title 'Electron 打包｜Package、Make、Publish 到底差在哪' --desc '用 DeskLab 实测的 npm run package 与 npm run make，对照 .app、app.asar 和 ZIP 产物，分清 Package、Make、Publish 的边界。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/05-electron-forge-package-make-publish.html' --dynamic 'Package、Make、Publish 的输入和产物为什么不能混成一次打包成功？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787548260' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep05/hyperframes-v2/renders/hyperframes-v2_2026-08-15_16-50-26.mp4' 2>&1 | tee "$LOG_DIR/07-ep05.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep06: 2026-08-25 19:48'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep06.jpg' --title 'Electron ASAR｜为什么有些文件必须放在归档外' --desc '通过 DeskLab 对 app.asar 的实际读取、列目录、写入拒绝和 chdir 拒绝，分清归档读取、真实路径与 app.asar.unpacked 的适用边界。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/06-electron-asar-unpacked.html' --dynamic '为什么 app.asar 可以读取，而二进制资源还需要真实路径？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787658480' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep06/hyperframes-v2/renders/hyperframes-v2_2026-08-15_17-00-03.mp4' 2>&1 | tee "$LOG_DIR/08-ep06.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep07: 2026-08-26 10:16'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep07.jpg' --title 'Electron 原生模块｜先找二进制，再看 ABI' --desc '通过 DeskLab 分别在 Node 与 Electron 中加载 better-sqlite3 的实际日志，按二进制存在性、加载路径、架构、ABI 与签名的顺序排查原生模块。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/07-electron-native-modules-abi.html' --dynamic '原生模块加载失败时，为什么要先确认 .node 二进制存在？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787710560' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep07/hyperframes-v2/renders/hyperframes-v2_2026-08-15_17-08-18.mp4' 2>&1 | tee "$LOG_DIR/09-ep07.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep08: 2026-08-27 18:57'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep08.jpg' --title 'Electron 交付｜为什么能运行仍不等于能交付' --desc '从 DeskLab 的真实 codesign 输出与严格递归验签失败出发，分清开发态运行、签名、公证、安装格式和目标机器验证。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/08-electron-signing-notarization-delivery.html' --dynamic '能启动的桌面应用，为什么仍未达到面向用户的交付条件？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787828220' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep08/hyperframes-v2/renders/hyperframes-v2_2026-08-15_17-15-47.mp4' 2>&1 | tee "$LOG_DIR/10-ep08.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep09: 2026-08-28 11:46'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep09.jpg' --title 'Electron 自动更新｜为什么不是下载一个 ZIP' --desc '运行 DeskLab 的本地更新选择器，分别观察稳定 arm64 候选被选中、错误架构被拒绝、beta 通道被拒绝，并分清选择、下载、校验与安装状态。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/09-electron-auto-update.html' --dynamic '自动更新从选择候选到下载、校验和安装，哪些状态不能跳过？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787888760' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep09/hyperframes-v2/renders/hyperframes-v2_2026-08-15_17-21-56.mp4' 2>&1 | tee "$LOG_DIR/11-ep09.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep10: 2026-08-29 14:27'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep10.jpg' --title 'Electron 性能｜为什么卡、占内存，应该怎么测' --desc '通过 DeskLab 的实际启动事件、窗口就绪时间、受控 IPC 与 app.getAppMetrics()，建立启动、进程、内存和任务位置的性能观测链。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/10-electron-performance-observability.html' --dynamic 'Electron 卡顿和内存问题，怎样从感觉慢变成可对比的进程数据？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1787984820' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep10/hyperframes-v2/renders/hyperframes-v2_2026-08-15_17-29-12.mp4' 2>&1 | tee "$LOG_DIR/12-ep10.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep11: 2026-08-30 10:52'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/electron-deep-series/publishing/bilibili/covers/ep11.jpg' --title 'Electron 总结｜从网页交互到可交付桌面应用' --desc '用 DeskLab 已验证的启动日志、受控 IPC、Package/ASAR、原生模块、签名与更新选择、进程指标，收束 Electron 从网页交互到可交付桌面应用的工程链与排障顺序。

示例代码与复现操作：
https://github.com/walt7870/DeskLab

配套文章：
https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/11-electron-series-summary.html' --dynamic '从启动到交付，Electron 的工程问题怎样回到同一条排障路径？' --tag 'Electron,桌面应用,IPC,应用打包,前端开发' --dtime '1788058320' '/Users/niu/project/AI/技术科普/electron-deep-series/series/ep11/hyperframes-v2/renders/hyperframes-v2_2026-08-15_17-35-53.mp4' 2>&1 | tee "$LOG_DIR/13-ep11.log"

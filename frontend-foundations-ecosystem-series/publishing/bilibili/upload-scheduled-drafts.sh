#!/usr/bin/env bash
set -euo pipefail

COOKIE_FILE="${COOKIE_FILE:-/Users/niu/project/AI/技术科普/git-science/publish_bilibili/cookies.json}"
BILIUP_DIRECT="${BILIUP_DIRECT:-/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct}"
SLEEP_SECONDS="${SLEEP_SECONDS:-60}"
LOG_DIR="${LOG_DIR:-$(cd "$(dirname "$0")" && pwd)/logs}"

mkdir -p "$LOG_DIR"

if [[ ! -f "$COOKIE_FILE" ]]; then
  echo "Missing Bilibili cookie file: $COOKIE_FILE" >&2
  exit 1
fi

echo "Target collection/合集: 前端全链路：从浏览器基础到现代生态"
echo "Upload interval: ${SLEEP_SECONDS}s. Public schedule: 3 episodes/day at 09:30, 14:30, 20:30 +0800."
echo "This script uploads scheduled drafts only. Collection membership must be verified after upload."

echo "Uploading EP01: 2026-08-10 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep01.jpg' --title 'EP01 现代前端技术全景：Web 平台、工程化与框架生态' --desc '前端全链路：从浏览器基础到现代生态｜EP01

这期用一张技术地图说明本系列会怎样从浏览器、三件套、Web API、工程化、框架到质量交付逐层展开。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/01-modern-frontend-overview.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP01 现代前端技术全景：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786325400 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep01/output/ep01-draft.mp4' 2>&1 | tee "$LOG_DIR/ep01.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP02: 2026-08-10 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep02.jpg' --title 'EP02 浏览器导航流程：URL、DNS、HTTP、DOM 与渲染管线' --desc '前端全链路：从浏览器基础到现代生态｜EP02

这期拆开一次浏览器导航，从输入 URL 到页面显示，说明网络、解析、执行和渲染如何串起来。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/02-browser-navigation-pipeline.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP02 浏览器导航流程：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786343400 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep02/output/ep02-draft.mp4' 2>&1 | tee "$LOG_DIR/ep02.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP03: 2026-08-10 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep03.jpg' --title 'EP03 Web 平台的三门语言：HTML、CSS 与 JavaScript' --desc '前端全链路：从浏览器基础到现代生态｜EP03

把 HTML、CSS 与 JavaScript 的结构、表现和行为边界拆清楚。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/03-html-css-javascript-responsibilities.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP03 HTML/CSS/JavaScript 分工：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786365000 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep03/output/ep03-draft.mp4' 2>&1 | tee "$LOG_DIR/ep03.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP04: 2026-08-11 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep04.jpg' --title 'EP04 浏览器 DevTools 技术体系：DOM、网络、运行时与性能' --desc '前端全链路：从浏览器基础到现代生态｜EP04

把 Elements、Console、Sources、Network 和 Performance 放进同一条排查证据链。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/04-devtools-evidence-chain.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP04 DevTools 证据链：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786411800 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep04/output/ep04-draft.mp4' 2>&1 | tee "$LOG_DIR/ep04.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP05: 2026-08-11 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep05.jpg' --title 'EP05 语义 HTML 与 DOM 结构' --desc '前端全链路：从浏览器基础到现代生态｜EP05

这期解释 HTML 元素语义怎样进入 DOM，并影响默认行为、键盘操作、搜索和辅助技术。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/05-semantic-html-dom-structure.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP05 语义 HTML 与 DOM：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786429800 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep05/output/ep05-draft.mp4' 2>&1 | tee "$LOG_DIR/ep05.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP06: 2026-08-11 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep06.jpg' --title 'EP06 HTML 表单模型：label、输入控件与原生校验' --desc '前端全链路：从浏览器基础到现代生态｜EP06

这期解释表单为什么不是一堆输入框，而是一套浏览器内置的数据收集、状态管理和校验模型。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/06-html-form-model.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP06 HTML 表单模型：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786451400 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep06/output/ep06-draft.mp4' 2>&1 | tee "$LOG_DIR/ep06.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP07: 2026-08-12 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep07.jpg' --title 'EP07 CSS 层叠、选择器与样式计算' --desc '前端全链路：从浏览器基础到现代生态｜EP07

这期解释 CSS 为什么会覆盖来覆盖去，以及浏览器最终怎样算出一个元素的 computed style。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/07-css-cascade-specificity.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP07 CSS 层叠规则：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786498200 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep07/output/ep07-draft.mp4' 2>&1 | tee "$LOG_DIR/ep07.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP08: 2026-08-12 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep08.jpg' --title 'EP08 CSS 布局系统：盒模型、Flex 与 Grid' --desc '前端全链路：从浏览器基础到现代生态｜EP08

这期把 CSS 布局从盒模型讲到 Flex 和 Grid，解释页面元素怎样占空间、排队、对齐和分区。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/08-css-layout-flex-grid.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP08 CSS 布局系统：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786516200 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep08/output/ep08-draft.mp4' 2>&1 | tee "$LOG_DIR/ep08.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP09: 2026-08-12 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep09.jpg' --title 'EP09 响应式设计：视口、媒体查询与容器查询' --desc '前端全链路：从浏览器基础到现代生态｜EP09

这期解释响应式设计怎样让同一套页面适应不同屏幕、窗口、输入方式和组件容器。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/09-responsive-design.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP09 响应式设计：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786537800 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep09/output/ep09-draft.mp4' 2>&1 | tee "$LOG_DIR/ep09.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP10: 2026-08-13 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep10.jpg' --title 'EP10 Web 可访问性基础：语义、键盘与可感知界面' --desc '前端全链路：从浏览器基础到现代生态｜EP10

这期把可访问性从抽象口号落到页面检查：语义、键盘、焦点、颜色、文本和 ARIA。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/10-web-accessibility-basics.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP10 Web 可访问性：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786584600 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep10/output/ep10-draft.mp4' 2>&1 | tee "$LOG_DIR/ep10.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP11: 2026-08-13 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep11.jpg' --title 'EP11 JavaScript 语言基础：值、函数、对象与作用域' --desc '前端全链路：从浏览器基础到现代生态｜EP11

这期从语言模型角度解释 JavaScript：值怎样流动，函数怎样执行，对象怎样组织数据，作用域怎样决定变量访问。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/11-javascript-language-model.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP11 JavaScript 语言基础：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786602600 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep11/output/ep11-draft.mp4' 2>&1 | tee "$LOG_DIR/ep11.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP12: 2026-08-13 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep12.jpg' --title 'EP12 DOM 编程：节点、查询、修改与渲染影响' --desc '前端全链路：从浏览器基础到现代生态｜EP12

这期解释 DOM 编程怎样让 JavaScript 读取和修改页面结构，以及这些修改怎样影响浏览器渲染。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/12-dom-programming.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP12 DOM 编程：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786624200 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep12/output/ep12-draft.mp4' 2>&1 | tee "$LOG_DIR/ep12.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP13: 2026-08-14 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep13.jpg' --title 'EP13 浏览器事件系统：监听、冒泡、委托与默认行为' --desc '前端全链路：从浏览器基础到现代生态｜EP13

这期解释浏览器事件怎样把用户操作送进 JavaScript，以及冒泡、委托和默认行为为什么重要。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/13-browser-event-system.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP13 浏览器事件系统：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786671000 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep13/output/ep13-draft.mp4' 2>&1 | tee "$LOG_DIR/ep13.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP14: 2026-08-14 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep14.jpg' --title 'EP14 事件循环：调用栈、任务队列、微任务与渲染' --desc '前端全链路：从浏览器基础到现代生态｜EP14

这期解释 JavaScript 为什么是单线程执行，但仍能处理点击、定时器、网络回调和页面渲染。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/14-javascript-event-loop.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP14 JavaScript 事件循环：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786689000 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep14/output/ep14-draft.mp4' 2>&1 | tee "$LOG_DIR/ep14.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP15: 2026-08-14 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep15.jpg' --title 'EP15 Fetch 与网络请求：Request、Response、CORS 与错误处理' --desc '前端全链路：从浏览器基础到现代生态｜EP15

这期解释前端怎样用 Fetch 发起网络请求，怎样读取响应，以及为什么 CORS 和错误处理经常让人困惑。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/15-fetch-network-requests.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP15 Fetch 网络请求：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786710600 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep15/output/ep15-draft.mp4' 2>&1 | tee "$LOG_DIR/ep15.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP16: 2026-08-15 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep16.jpg' --title 'EP16 浏览器存储：Cookie、localStorage、IndexedDB 与 Cache' --desc '前端全链路：从浏览器基础到现代生态｜EP16

这期解释浏览器里几种常见存储各自适合放什么，以及安全、容量和隐私边界在哪里。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/16-browser-storage.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP16 浏览器存储：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786757400 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep16/output/ep16-draft.mp4' 2>&1 | tee "$LOG_DIR/ep16.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP17: 2026-08-15 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep17.jpg' --title 'EP17 JavaScript 模块系统：import、export、依赖图与加载策略' --desc '前端全链路：从浏览器基础到现代生态｜EP17

这期解释 JavaScript 模块怎样拆分代码、建立依赖图，并影响浏览器加载和工程化打包。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/17-javascript-modules.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP17 JavaScript 模块系统：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786775400 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep17/output/ep17-draft.mp4' 2>&1 | tee "$LOG_DIR/ep17.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP18: 2026-08-15 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep18.jpg' --title 'EP18 TypeScript 静态类型系统：推断、收窄、泛型与类型擦除' --desc '前端全链路：从浏览器基础到现代生态｜EP18

这期解释 TypeScript 怎样在运行前检查代码，以及它和 JavaScript 运行时的边界。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/18-typescript-static-types.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP18 TypeScript 静态类型系统：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786797000 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep18/output/ep18-draft.mp4' 2>&1 | tee "$LOG_DIR/ep18.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP19: 2026-08-16 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep19.jpg' --title 'EP19 Node.js 与包管理：npm、pnpm、依赖树和 Lockfile' --desc '前端全链路：从浏览器基础到现代生态｜EP19

这期解释前端项目为什么离不开 Node.js 和包管理，以及 lockfile 怎样保证依赖可复现。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/19-node-package-management.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP19 Node.js 与包管理：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786843800 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep19/output/ep19-draft.mp4' 2>&1 | tee "$LOG_DIR/ep19.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP20: 2026-08-16 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep20.jpg' --title 'EP20 Vite 构建流水线：原生 ESM、HMR、转换与打包' --desc '前端全链路：从浏览器基础到现代生态｜EP20

这期解释 Vite 开发时为什么快，以及生产构建怎样从模块图输出可部署资源。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/20-vite-build-pipeline.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP20 Vite 构建流水线：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786861800 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep20/output/ep20-draft.mp4' 2>&1 | tee "$LOG_DIR/ep20.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP21: 2026-08-16 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep21.jpg' --title 'EP21 前端代码质量工具链：Formatter、Lint、类型检查与测试' --desc '前端全链路：从浏览器基础到现代生态｜EP21

这期解释前端代码提交前通常要经过哪些检查，以及每类工具负责什么边界。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/21-frontend-quality-toolchain.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP21 前端代码质量工具链：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786883400 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep21/output/ep21-draft.mp4' 2>&1 | tee "$LOG_DIR/ep21.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP22: 2026-08-17 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep22.jpg' --title 'EP22 组件化 UI 与响应式更新模型' --desc '前端全链路：从浏览器基础到现代生态｜EP22

这期解释组件化 UI 为什么出现，以及状态驱动更新和直接 DOM 操作有什么区别。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/22-component-reactive-ui.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP22 组件化与响应式：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786930200 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep22/output/ep22-draft.mp4' 2>&1 | tee "$LOG_DIR/ep22.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP23: 2026-08-17 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep23.jpg' --title 'EP23 前端框架架构比较：React、Vue、Angular 与 Svelte' --desc '前端全链路：从浏览器基础到现代生态｜EP23

这期用统一维度比较四类主流前端框架，重点看更新模型、约束程度和生态边界。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/23-framework-architecture-comparison.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP23 前端框架架构比较：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786948200 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep23/output/ep23-draft.mp4' 2>&1 | tee "$LOG_DIR/ep23.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP24: 2026-08-17 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep24.jpg' --title 'EP24 Web 渲染架构：CSR、SSR、SSG、Hydration 与 Islands' --desc '前端全链路：从浏览器基础到现代生态｜EP24

这期解释页面 HTML 在哪里生成，JavaScript 怎样接管，以及不同渲染架构的取舍。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/24-web-rendering-architecture.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP24 Web 渲染架构：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1786969800 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep24/output/ep24-draft.mp4' 2>&1 | tee "$LOG_DIR/ep24.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP25: 2026-08-18 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep25.jpg' --title 'EP25 前端应用层架构：路由、数据获取、状态管理与表单' --desc '前端全链路：从浏览器基础到现代生态｜EP25

这期解释 UI 框架之外，前端应用还需要哪些应用层能力，以及它们怎样协作。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/25-frontend-application-architecture.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP25 前端应用层架构：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787016600 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep25/output/ep25-draft.mp4' 2>&1 | tee "$LOG_DIR/ep25.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP26: 2026-08-18 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep26.jpg' --title 'EP26 前端测试分层：单元、组件、集成、E2E 与视觉回归' --desc '前端全链路：从浏览器基础到现代生态｜EP26

这期解释前端测试为什么要分层，以及不同测试层分别提供什么证据。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/26-frontend-testing-layers.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP26 前端测试分层：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787034600 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep26/output/ep26-draft.mp4' 2>&1 | tee "$LOG_DIR/ep26.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP27: 2026-08-18 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep27.jpg' --title 'EP27 Web 性能工程：加载、渲染、交互与 Core Web Vitals' --desc '前端全链路：从浏览器基础到现代生态｜EP27

这期解释 Web 性能不是单个分数，而是加载、渲染和交互组成的用户体验链路。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/27-web-performance-engineering.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP27 Web 性能工程：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787056200 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep27/output/ep27-draft.mp4' 2>&1 | tee "$LOG_DIR/ep27.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP28: 2026-08-19 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep28.jpg' --title 'EP28 Web 前端安全：XSS、CSRF、CSP 与依赖供应链' --desc '前端全链路：从浏览器基础到现代生态｜EP28

这期解释前端安全里最常见的输入、凭据、浏览器策略和依赖风险。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/28-web-frontend-security.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP28 Web 前端安全：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787103000 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep28/output/ep28-draft.mp4' 2>&1 | tee "$LOG_DIR/ep28.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP29: 2026-08-19 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep29.jpg' --title 'EP29 前端交付与可观测性：构建产物、CDN、缓存、Source Map 与监控' --desc '前端全链路：从浏览器基础到现代生态｜EP29

这期解释前端从构建产物到线上监控的交付链路，以及如何定位和回滚问题。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/29-frontend-delivery-observability.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP29 前端交付与可观测性：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787121000 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep29/output/ep29-draft.mp4' 2>&1 | tee "$LOG_DIR/ep29.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP30: 2026-08-19 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep30.jpg' --title 'EP30 AI 辅助前端工程与学习路线：生成、验证与质量边界' --desc '前端全链路：从浏览器基础到现代生态｜EP30

这期收束全系列，解释 AI 在前端工程中的合适位置，以及从基础到生态的学习路线。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/30-ai-assisted-frontend-learning-path.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP30 AI 辅助前端工程与学习路线：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787142600 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep30/output/ep30-draft.mp4' 2>&1 | tee "$LOG_DIR/ep30.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP31: 2026-08-20 09:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep31.jpg' --title 'EP31 React 深讲：组件函数、Hooks、状态更新与生态边界' --desc '前端全链路：从浏览器基础到现代生态｜EP31

这期把 React 单独拆开，具体说明组件函数如何描述 UI，状态更新如何触发重新渲染，Hooks、effect、列表 key 和生态边界分别解决什么问题。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/31-react-components-hooks-state.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP31 React 深讲：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787189400 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep31/output/ep31-draft.mp4' 2>&1 | tee "$LOG_DIR/ep31.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP32: 2026-08-20 14:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep32.jpg' --title 'EP32 Vue 深讲：单文件组件、响应式系统、Composition API 与渐进式架构' --desc '前端全链路：从浏览器基础到现代生态｜EP32

这期把 Vue 单独拆开，具体说明单文件组件如何组织界面，响应式系统怎样追踪依赖，Composition API 如何复用逻辑，以及 Vue 的渐进式边界在哪里。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/32-vue-sfc-reactivity-composition.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP32 Vue 深讲：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787207400 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep32/output/ep32-draft.mp4' 2>&1 | tee "$LOG_DIR/ep32.log"
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP33: 2026-08-20 20:30 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/publishing/bilibili/covers/ep33.jpg' --title 'EP33 Angular 深讲：完整框架、组件模板、依赖注入、Signals 与大型应用结构' --desc '前端全链路：从浏览器基础到现代生态｜EP33

这期把 Angular 单独拆开，具体说明完整框架如何组织大型应用，组件模板、依赖注入、service、signals、路由和表单分别承担什么责任。

视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。

配套博客：https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/33-angular-di-signals-application-structure.html
合集：前端全链路：从浏览器基础到现代生态' --dynamic 'EP33 Angular 深讲：把前端知识放回浏览器、工程化和真实交付链路里理解。' --tag '前端,Web,JavaScript,HTML,CSS,TypeScript,React,Vue,Angular,程序员' --dtime 1787229000 '/Users/niu/project/AI/技术科普/frontend-foundations-ecosystem-series/series/ep33/output/ep33-draft.mp4' 2>&1 | tee "$LOG_DIR/ep33.log"

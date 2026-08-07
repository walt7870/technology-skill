#!/usr/bin/env bash
set -euo pipefail

COOKIE_FILE="${COOKIE_FILE:-cookies.json}"
BILIUP_DIRECT="${BILIUP_DIRECT:-/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct}"
SLEEP_SECONDS="${SLEEP_SECONDS:-90}"

if [[ ! -f "$COOKIE_FILE" ]]; then
  echo "Missing Bilibili cookie file: $COOKIE_FILE" >&2
  echo "Run: biliup login -u $COOKIE_FILE" >&2
  exit 1
fi

echo "Target collection/合集: Python 并发实战：从基础模型到语音工程"
echo "Upload interval: ${SLEEP_SECONDS}s. Public schedule: two episodes per day at random non-sleep hours +0800."

echo "Uploading EP00: 2026-08-08 10:36 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep00.jpg' --title 'EP00 Python 并发工程全景图：先看资源边界，再谈工具选择' --desc 'Python 并发实战系列第 00 集：Python 并发工程全景图

先看资源边界，再谈工具选择

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP00 Python 并发工程全景图。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786156560 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep00.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP01: 2026-08-08 20:18 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep01.jpg' --title 'EP01 先判断瓶颈：I/O、CPU、API、GPU、内存' --desc 'Python 并发实战系列第 01 集：先判断瓶颈

I/O、CPU、API、GPU、内存

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP01 先判断瓶颈。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786191480 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep01.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP02: 2026-08-09 11:08 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep02.jpg' --title 'EP02 并发、并行、异步、流水线：四个词不要混着用' --desc 'Python 并发实战系列第 02 集：并发、并行、异步、流水线

四个词不要混着用

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP02 并发、并行、异步、流水线。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786244880 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep02.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP03: 2026-08-09 19:42 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep03.jpg' --title 'EP03 Python 并发工具地图：先诊断瓶颈，再选择工具' --desc 'Python 并发实战系列第 03 集：Python 并发工具地图

先诊断瓶颈，再选择工具

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP03 Python 并发工具地图。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786275720 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep03.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP04: 2026-08-10 09:54 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep04.jpg' --title 'EP04 线程与线程池实战：线程池能叠等待，不能制造算力' --desc 'Python 并发实战系列第 04 集：线程与线程池实战

线程池能叠等待，不能制造算力

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP04 线程与线程池实战。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786326840 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep04.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP05: 2026-08-10 16:27 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep05.jpg' --title 'EP05 线程安全与共享状态：别让任务完成但结果写错' --desc 'Python 并发实战系列第 05 集：线程安全与共享状态

别让任务完成但结果写错

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP05 线程安全与共享状态。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786350420 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep05.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP06: 2026-08-11 10:21 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep06.jpg' --title 'EP06 asyncio 的事件循环模型：速度来自等待时让出控制权' --desc 'Python 并发实战系列第 06 集：asyncio 的事件循环模型

速度来自等待时让出控制权

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP06 asyncio 的事件循环模型。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786414860 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep06.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP07: 2026-08-11 20:56 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep07.jpg' --title 'EP07 异步任务编排：成功、失败、超时和取消怎么收束' --desc 'Python 并发实战系列第 07 集：异步任务编排

成功、失败、超时和取消怎么收束

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP07 异步任务编排。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786452960 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep07.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP08: 2026-08-12 11:34 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep08.jpg' --title 'EP08 同步库与异步系统的边界：写了 async，不代表系统真的异步' --desc 'Python 并发实战系列第 08 集：同步库与异步系统的边界

写了 async，不代表系统真的异步

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP08 同步库与异步系统的边界。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786505640 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep08.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP09: 2026-08-12 18:49 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep09.jpg' --title 'EP09 进程池与 CPU 密集任务：多核机会，也有工程成本' --desc 'Python 并发实战系列第 09 集：进程池与 CPU 密集任务

多核机会，也有工程成本

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP09 进程池与 CPU 密集任务。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786531740 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep09.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP10: 2026-08-13 09:47 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep10.jpg' --title 'EP10 生产者-消费者与任务队列：从一个并发池，走向可观察流水线' --desc 'Python 并发实战系列第 10 集：生产者-消费者与任务队列

从一个并发池，走向可观察流水线

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP10 生产者-消费者与任务队列。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786585620 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep10.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP11: 2026-08-13 21:12 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep11.jpg' --title 'EP11 并发控制：限流、背压、重试：让系统稳定推进，而不是瞬间冲垮下游' --desc 'Python 并发实战系列第 11 集：并发控制：限流、背压、重试

让系统稳定推进，而不是瞬间冲垮下游

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP11 并发控制：限流、背压、重试。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786626720 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep11.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP12: 2026-08-14 10:58 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep12.jpg' --title 'EP12 批量文件处理实战：跑几个小时，也要能恢复、能跳过、能定位坏文件' --desc 'Python 并发实战系列第 12 集：批量文件处理实战

跑几个小时，也要能恢复、能跳过、能定位坏文件

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP12 批量文件处理实战。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786676280 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep12.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP13: 2026-08-14 17:36 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep13.jpg' --title 'EP13 批量语音转码与预处理：用 ffmpeg 有界命令池，把输入先标准化' --desc 'Python 并发实战系列第 13 集：批量语音转码与预处理

用 ffmpeg 有界命令池，把输入先标准化

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP13 批量语音转码与预处理。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786700160 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep13.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP14: 2026-08-15 11:19 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep14.jpg' --title 'EP14 ASR/TTS API 并发实战：把服务端配额当成系统的一部分' --desc 'Python 并发实战系列第 14 集：ASR/TTS API 并发实战

把服务端配额当成系统的一部分

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP14 ASR/TTS API 并发实战。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786763940 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep14.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP15: 2026-08-15 20:23 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep15.jpg' --title 'EP15 本地模型/GPU 推理并发：管理 batch、显存和等待队列，而不是盲目多开 worker' --desc 'Python 并发实战系列第 15 集：本地模型/GPU 推理并发

管理 batch、显存和等待队列，而不是盲目多开 worker

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP15 本地模型/GPU 推理并发。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786796580 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep15.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP16: 2026-08-16 10:14 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep16.jpg' --title 'EP16 实时语音流水线：把录音、VAD、上传、识别放进延迟预算' --desc 'Python 并发实战系列第 16 集：实时语音流水线

把录音、VAD、上传、识别放进延迟预算

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP16 实时语音流水线。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786846440 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep16.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP17: 2026-08-16 19:08 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep17.jpg' --title 'EP17 性能观测与压测：别只看平均耗时，用证据证明并发真的变好' --desc 'Python 并发实战系列第 17 集：性能观测与压测

别只看平均耗时，用证据证明并发真的变好

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP17 性能观测与压测。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786878480 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep17.mp4'
echo "Sleeping before next upload..."
sleep "$SLEEP_SECONDS"

echo "Uploading EP18: 2026-08-17 11:06 scheduled publish"
"$BILIUP_DIRECT" -u "$COOKIE_FILE" upload --submit web --copyright 1 --tid 231 --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/publishing/bilibili/covers/ep18.jpg' --title 'EP18 GIL、free-threading 与未来选型：运行时会变，工程判断顺序不会变' --desc 'Python 并发实战系列第 18 集：GIL、free-threading 与未来选型

运行时会变，工程判断顺序不会变

这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。

本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。

合集：Python 并发实战：从基础模型到语音工程' --dynamic 'EP18 GIL、free-threading 与未来选型。先看问题和资源边界，再看并发工具怎么落到工程里。' --tag 'Python,并发编程,asyncio,线程池,进程池,性能优化,音频处理,工程实践,编程教学,后端开发' --dtime 1786935960 '/Users/niu/project/AI/技术科普/python-concurrency-practice-series/output/ep18.mp4'


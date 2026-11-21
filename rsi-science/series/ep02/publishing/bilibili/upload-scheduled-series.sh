#!/usr/bin/env bash
set -euo pipefail

: "${BILIUP_BIN:=biliup}"
: "${BILIUP_COOKIE_FILE:?Set BILIUP_COOKIE_FILE to your Bilibili cookie file path}"
UPLOAD_SLEEP_SECONDS="${UPLOAD_SLEEP_SECONDS:-90}"
LOG_DIR="${LOG_DIR:-$(pwd)/logs}"
mkdir -p "$LOG_DIR"

echo 'Uploading 1 episode(s). Publish range: 2026-10-06 20:30 -> 2026-10-06 20:30'
echo "Using BILIUP_BIN=$BILIUP_BIN"
echo "Cookie file path is set; cookie contents will not be printed."

echo 'Uploading ep02: 2026-10-06 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --line tx --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/rsi-science/series/ep02/publishing/bilibili/ep02-cover.jpg' --title 'EP02 AI 系统、Agent 与“自己”改了什么？' --desc 'RSI 递归自我改进系列第 02 集。

把一次文件修改拆开：目标、模型、控制程序、工具、状态和验收分别做什么？解释 Agent 的观察—决定—行动—验证循环，以及提示与上下文、工具程序、训练方法、模型权重四类改动对象。

从文件诊断的机制示意出发，说明候选补丁、沙箱、外部评测、版本档案、回滚和独立任务怎样组成最小闭环。答案修订、长期记忆、重试和版本更新不自动等于 RSI。

章节：
00:00 一次工具调用里，谁在做决定
01:00 Agent 为什么要不断观察和行动
02:03 “改自己”究竟可以改什么
03:07 为什么改工具也可能算系统自我改进
04:18 最小的改进闭环怎样搭起来
05:25 怎样证明改进真的回流了
06:30 哪些演示还不够称为 RSI
07:36 开发者怎样做一次有边界的尝试

资料：
Self-Refine：https://arxiv.org/abs/2303.17651
DGM：https://arxiv.org/abs/2505.22954
AlphaEvolve：Google DeepMind 官方介绍。' --dynamic 'EP02 拆开一次 Agent 工具调用，讲清 AI 系统到底改了什么，以及怎样用外部证据判断递归回流。' --tag 'RSI,递归自我改进,人工智能,AI,智能体,大模型,AGI,技术科普' --dtime '1791289800' '/Users/niu/project/AI/技术科普/rsi-science/series/ep02/output/rsi-ep02.mp4' 2>&1 | tee "$LOG_DIR/02-ep02.log"

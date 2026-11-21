#!/usr/bin/env bash
set -euo pipefail

: "${BILIUP_BIN:=biliup}"
: "${BILIUP_COOKIE_FILE:?Set BILIUP_COOKIE_FILE to your Bilibili cookie file path}"
UPLOAD_SLEEP_SECONDS="${UPLOAD_SLEEP_SECONDS:-90}"
LOG_DIR="${LOG_DIR:-$(pwd)/logs}"
mkdir -p "$LOG_DIR"

echo 'Uploading 1 episode(s). Publish range: 2026-10-04 20:30 -> 2026-10-04 20:30'
echo "Using BILIUP_BIN=$BILIUP_BIN"
echo "Cookie file path is set; cookie contents will not be printed."

echo 'Uploading ep01: 2026-10-04 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '231' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/rsi-science/publishing/bilibili/ep01-cover.jpg' --title 'EP01 RSI 递归自我改进：AI 如何改进自己，又会改变什么？' --desc 'RSI 递归自我改进系列第 01 集。

从文件工具反复失败的例子出发，解释 AI 系统如何提出修改、验证收益，并把改进用于下一轮改进。覆盖研究动机、模型与工具的区别、普通用户与开发者的使用方式，以及软件、科研、企业和用户可能受到的影响。

对照 Self-Refine、AlphaEvolve 与 Darwin Gödel Machine。两轮文件工具案例为机制示意；DGM 的 20%→50% 指论文所选 200 道任务上的实验结果。RSI 不自动等于 AGI 或智能爆炸。

章节：
00:00 谁来改进 AI
00:53 模型之外还有什么
02:08 为什么研究自动改进
03:18 递归发生在哪里
04:22 一轮怎样验收
05:37 第一轮留下什么
06:47 第二轮怎样接力
08:00 反思答案算不算
09:05 哪些部分可以改
10:19 不同的人怎么用
11:35 研究证据到哪一步
13:13 与智能爆炸什么关系
14:27 软件和 AI 研发会怎样变
15:42 谁还会受影响
17:01 什么会让改进走偏
18:16 怎样判断自我升级

资料：
DGM：https://arxiv.org/abs/2505.22954
Self-Refine：https://arxiv.org/abs/2303.17651
AlphaEvolve：Google DeepMind 官方介绍与技术报告。' --dynamic 'RSI 递归自我改进：从两轮机制看清 AI 怎样改进自己、收益如何验证、影响有哪些边界。' --tag 'RSI,递归自我改进,人工智能,AI,智能体,大模型,AGI,技术科普' --dtime '1791117000' '/Users/niu/project/AI/技术科普/rsi-science/output/rsi-science.mp4' 2>&1 | tee "$LOG_DIR/01-ep01.log"

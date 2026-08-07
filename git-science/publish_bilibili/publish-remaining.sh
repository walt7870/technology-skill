#!/usr/bin/env bash
set -euo pipefail

ROOT="/Users/niu/project/AI/技术科普/git-science"
WRAPPER="/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct"
COOKIES="$ROOT/publish_bilibili/cookies.json"
LOG_DIR="$ROOT/publish_bilibili/logs"
INTERVAL_SECONDS=90
TAGS="Git,版本控制,软件开发,编程,开发工具,计算机基础"
COMMON="《Git 从原理到协作》共 18 集，从快照、对象、引用和三棵树开始，逐步讲清分支合并、远程协作、历史整理、仓库安全、CI/CD 与灾难恢复。每集都把命令放回状态变化和工程边界中解释。"

titles=(
  "Git 从原理到协作 02｜安装、配置与第一个仓库"
  "Git 从原理到协作 03｜暂存区、差异与提交边界"
  "Git 从原理到协作 04｜分支、切换、Stash 与 Worktree"
  "Git 从原理到协作 05｜Merge、三方合并与冲突处理"
  "Git 从原理到协作 06｜Rebase、Cherry-pick 与历史整理"
  "Git 从原理到协作 07｜撤销、恢复与 Reflog"
  "Git 从原理到协作 08｜Remote、Fetch、Pull、Push 与 Refspec"
  "Git 从原理到协作 09｜团队分支、评审与主干协作"
  "Git 从原理到协作 10｜Tag、语义版本与发布追踪"
  "Git 从原理到协作 11｜对象存储、Packfile 与仓库维护"
  "Git 从原理到协作 12｜大型仓库、Sparse、Partial Clone 与 LFS"
  "Git 从原理到协作 13｜Submodule、Subtree 与 Monorepo"
  "Git 从原理到协作 14｜Log、Blame、Bisect 与故障定位"
  "Git 从原理到协作 15｜签名、凭据、Hooks 与仓库安全"
  "Git 从原理到协作 16｜Git 与 CI/CD 自动化发布"
  "Git 从原理到协作 17｜仓库损坏、误删与灾难恢复"
  "Git 从原理到协作 18｜完整项目协作与故障恢复实战"
)

descs=(
  "Git 客户端可以来自系统包管理器、开发工具套件或官方安装包。真正需要确认的不是桌面图标，而是终端执行的 git 路径和版本。多套 Git 并存时，配置和行为可能来自不同程序。"
  "一个文件可能在 HEAD、索引和工作区里同时拥有不同内容。工作区继续修改后，即使之前执行过 add，也只暂存了当时的版本。理解这三份内容，才能看懂 staged 和 unstaged。"
  "本地分支只是记录提交标识的可移动引用，创建分支不会复制项目历史。本集进一步解释 switch、Stash 与 Worktree 分别怎样改变工作状态。"
  "Git 合并会寻找共同祖先，把共同祖先到两侧的变化组合起来。合并比较的是三份状态，不是简单把一个文件覆盖到另一个文件上。"
  "Rebase 不是移动原提交，而是在新基线上重放补丁并创建新提交。本集对比 Rebase、Cherry-pick 与历史整理的适用边界。"
  "撤销可能针对工作区、暂存区、当前分支引用或已经共享的历史。先确认状态再选择 restore、reset、revert 或 Reflog，才能避免二次丢失。"
  "远程仓库不会直接修改本地工作区，本地也不会自动拥有服务器刚产生的提交。本集从引用交换解释 Fetch、Pull、Push 与 Refspec。"
  "团队流程要同时降低冲突、缩短反馈时间、保留审计信息并支持发布。分支数量不是成熟度指标，关键是控制分叉时间和集成风险。"
  "标签通常用于标记发布提交。本集解释轻量标签、附注标签、语义版本，以及怎样让源码提交与发布制品保持可追踪。"
  "Blob、Tree、Commit 和 Tag 使用同一对象库，对象名由内容决定。本集进一步解释松散对象、Packfile、Delta 与仓库维护。"
  "文件数量、历史深度、对象体积和大文件修改会形成不同瓶颈。先测量增长维度，再选择稀疏工作区、部分克隆或 Git LFS。"
  "项目依赖另一个源码仓库时，需要选择不同的所有权和版本边界。本集对比 Submodule、Subtree、Monorepo 与多仓协作。"
  "历史排查可能是在找版本形成过程、某行来源、字符串变化或故障引入提交。先定义问题，再选择 Log、Blame、Grep 或 Bisect。"
  "Git 的哈希完整性不能覆盖所有安全问题。本集拆解推送权限、提交签名、凭据保护、敏感信息、Hooks 与供应链风险。"
  "Git 事件为流水线提供提交、分支、Tag 和 Pull Request 上下文，但流水线仍要验证取得的提交、权限和制品。本集讲清从提交到发布的追踪链路。"
  "分支误删、Reset 错误、对象损坏和远端不可用是不同故障，需要不同证据和恢复路径。本集建立从止损、诊断到恢复验证的流程。"
  "从创建仓库、保护主线、配置 CI，到分支协作、发布追踪和故障恢复，本集把前17集的状态模型放进一条完整工程链路中复核。"
)

videos=(
  "$ROOT/series/ep02/output/第02集-安装、配置与第一个仓库.mp4"
  "$ROOT/series/ep03/output/第03集-暂存区、差异与提交边界.mp4"
  "$ROOT/series/ep04/output/第04集-分支、切换、Stash 与 Worktree.mp4"
  "$ROOT/series/ep05/output/第05集-Merge、三方合并与冲突处理.mp4"
  "$ROOT/series/ep06/output/第06集-Rebase、Cherry-pick 与历史整理.mp4"
  "$ROOT/series/ep07/output/第07集-撤销、恢复与 Reflog.mp4"
  "$ROOT/series/ep08/output/第08集-Remote、Fetch、Pull、Push 与 Refspec.mp4"
  "$ROOT/series/ep09/output/第09集-团队分支、评审与主干协作.mp4"
  "$ROOT/series/ep10/output/第10集-Tag、语义版本与发布追踪.mp4"
  "$ROOT/series/ep11/output/第11集-对象存储、Packfile 与仓库维护.mp4"
  "$ROOT/series/ep12/output/第12集-大型仓库、Sparse、Partial Clone 与 LFS.mp4"
  "$ROOT/series/ep13/output/第13集-Submodule、Subtree 与 Monorepo.mp4"
  "$ROOT/series/ep14/output/第14集-Log、Blame、Bisect 与故障定位.mp4"
  "$ROOT/series/ep15/output/第15集-签名、凭据、Hooks 与仓库安全.mp4"
  "$ROOT/series/ep16/output/第16集-Git 与 CI-CD 自动化发布.mp4"
  "$ROOT/series/ep17/output/第17集-仓库损坏、误删与灾难恢复.mp4"
  "$ROOT/series/ep18/output/第18集-完整项目协作与故障恢复实战.mp4"
)

mkdir -p "$LOG_DIR"

for index in "${!titles[@]}"; do
  ep=$((index + 2))
  printf -v ep2 "%02d" "$ep"
  title="${titles[$index]}"
  desc="${descs[$index]}"
  video="${videos[$index]}"
  cover="$ROOT/publish_bilibili/covers/ep${ep2}.jpg"

  current="$($WRAPPER -u "$COOKIES" list --max-pages 2 2>&1)"
  if grep -Fq "$title" <<<"$current"; then
    printf '[SKIP] EP%s already exists: %s\n' "$ep2" "$title"
    continue
  fi

  printf '[UPLOAD] EP%s %s\n' "$ep2" "$title"
  if ! "$WRAPPER" -u "$COOKIES" upload \
      --submit web --copyright 1 --tid 231 \
      --cover "$cover" \
      --title "$title" \
      --desc "$desc

$COMMON" \
      --dynamic "Git 从原理到协作 EP${ep2}：${title#*｜}" \
      --tag "$TAGS" \
      --no-reprint 1 \
      "$video" >"$LOG_DIR/ep${ep2}.log" 2>&1; then
    printf '[STOP] EP%s upload command failed.\n' "$ep2"
    sed -n '1,200p' "$LOG_DIR/ep${ep2}.log"
    exit 1
  fi

  # B站稿件列表存在数秒级入库延迟；只等待后查询，不重传。
  sleep 8
  verified="$($WRAPPER -u "$COOKIES" list --max-pages 1 2>&1)"
  result_line="$(grep -F "$title" <<<"$verified" || true)"
  if [[ -z "$result_line" ]]; then
    printf '[STOP] EP%s submission could not be verified; no retry.\n' "$ep2"
    exit 2
  fi
  printf '[VERIFIED] %s\n' "$result_line"

  if (( ep < 18 )); then
    printf '[WAIT] %s seconds before next submission.\n' "$INTERVAL_SECONDS"
    sleep "$INTERVAL_SECONDS"
  fi
done

printf '[DONE] EP02-EP18 processing finished.\n'

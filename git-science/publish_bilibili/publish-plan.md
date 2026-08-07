# Git 从原理到协作：B站发布计划

## 发布设置

- 发布方式：18 集分别投稿，按集数顺序提交。
- 目标合集：`Git 从原理到协作`
- 分区：科技 / 计算机技术
- 类型：自制
- 转载：禁止转载
- 标签：`Git`、`版本控制`、`软件开发`、`编程`、`开发工具`、`计算机基础`
- 发布节奏：本次连续提交，逐集等待上传完成后再提交下一集；不设置定时发布。
- 封面：每集成片开场标题帧，1920×1080。
- AI 辅助声明：不添加。

## 统一简介尾部

《Git 从原理到协作》共 18 集，从快照、对象、引用和三棵树开始，逐步讲清分支合并、远程协作、历史整理、仓库安全、CI/CD 与灾难恢复。每集都把命令放回状态变化和工程边界中解释。

## 分集元数据

### EP01

- 标题：`Git 从原理到协作 01｜Git 是什么：代码历史如何被保存与协作`
- 简介：一份代码修改几十处以后突然出错，真正困难的是确认哪次修改引入问题、当时整个项目是什么状态，以及怎样在保留新工作的同时恢复。Git 保存的不是零散备份，而是一段可以检查、比较、分叉和合并的项目历史。
- 视频：`../output/第01集-Git是什么-代码历史如何被保存与协作.mp4`
- 封面：`covers/ep01.jpg`

### EP02

- 标题：`Git 从原理到协作 02｜安装、配置与第一个仓库`
- 简介：Git 客户端可以来自系统包管理器、开发工具套件或官方安装包。真正需要确认的不是桌面图标，而是终端执行的 git 路径和版本。多套 Git 并存时，配置和行为可能来自不同程序。
- 视频：`../series/ep02/output/第02集-安装、配置与第一个仓库.mp4`
- 封面：`covers/ep02.jpg`

### EP03

- 标题：`Git 从原理到协作 03｜暂存区、差异与提交边界`
- 简介：一个文件可能在 HEAD、索引和工作区里同时拥有不同内容。工作区继续修改后，即使之前执行过 add，也只暂存了当时的版本。理解这三份内容，才能看懂 staged 和 unstaged。
- 视频：`../series/ep03/output/第03集-暂存区、差异与提交边界.mp4`
- 封面：`covers/ep03.jpg`

### EP04

- 标题：`Git 从原理到协作 04｜分支、切换、Stash 与 Worktree`
- 简介：本地分支只是记录提交标识的可移动引用，创建分支不会复制项目历史。本集进一步解释 switch、Stash 与 Worktree 分别怎样改变工作状态。
- 视频：`../series/ep04/output/第04集-分支、切换、Stash 与 Worktree.mp4`
- 封面：`covers/ep04.jpg`

### EP05

- 标题：`Git 从原理到协作 05｜Merge、三方合并与冲突处理`
- 简介：Git 合并会寻找共同祖先，把共同祖先到两侧的变化组合起来。合并比较的是三份状态，不是简单把一个文件覆盖到另一个文件上。
- 视频：`../series/ep05/output/第05集-Merge、三方合并与冲突处理.mp4`
- 封面：`covers/ep05.jpg`

### EP06

- 标题：`Git 从原理到协作 06｜Rebase、Cherry-pick 与历史整理`
- 简介：Rebase 不是移动原提交，而是在新基线上重放补丁并创建新提交。本集对比 Rebase、Cherry-pick 与历史整理的适用边界。
- 视频：`../series/ep06/output/第06集-Rebase、Cherry-pick 与历史整理.mp4`
- 封面：`covers/ep06.jpg`

### EP07

- 标题：`Git 从原理到协作 07｜撤销、恢复与 Reflog`
- 简介：撤销可能针对工作区、暂存区、当前分支引用或已经共享的历史。先确认状态再选择 restore、reset、revert 或 Reflog，才能避免二次丢失。
- 视频：`../series/ep07/output/第07集-撤销、恢复与 Reflog.mp4`
- 封面：`covers/ep07.jpg`

### EP08

- 标题：`Git 从原理到协作 08｜Remote、Fetch、Pull、Push 与 Refspec`
- 简介：远程仓库不会直接修改本地工作区，本地也不会自动拥有服务器刚产生的提交。本集从引用交换解释 Fetch、Pull、Push 与 Refspec。
- 视频：`../series/ep08/output/第08集-Remote、Fetch、Pull、Push 与 Refspec.mp4`
- 封面：`covers/ep08.jpg`

### EP09

- 标题：`Git 从原理到协作 09｜团队分支、评审与主干协作`
- 简介：团队流程要同时降低冲突、缩短反馈时间、保留审计信息并支持发布。分支数量不是成熟度指标，关键是控制分叉时间和集成风险。
- 视频：`../series/ep09/output/第09集-团队分支、评审与主干协作.mp4`
- 封面：`covers/ep09.jpg`

### EP10

- 标题：`Git 从原理到协作 10｜Tag、语义版本与发布追踪`
- 简介：标签通常用于标记发布提交。本集解释轻量标签、附注标签、语义版本，以及怎样让源码提交与发布制品保持可追踪。
- 视频：`../series/ep10/output/第10集-Tag、语义版本与发布追踪.mp4`
- 封面：`covers/ep10.jpg`

### EP11

- 标题：`Git 从原理到协作 11｜对象存储、Packfile 与仓库维护`
- 简介：Blob、Tree、Commit 和 Tag 使用同一对象库，对象名由内容决定。本集进一步解释松散对象、Packfile、Delta 与仓库维护。
- 视频：`../series/ep11/output/第11集-对象存储、Packfile 与仓库维护.mp4`
- 封面：`covers/ep11.jpg`

### EP12

- 标题：`Git 从原理到协作 12｜大型仓库、Sparse、Partial Clone 与 LFS`
- 简介：文件数量、历史深度、对象体积和大文件修改会形成不同瓶颈。先测量增长维度，再选择稀疏工作区、部分克隆或 Git LFS。
- 视频：`../series/ep12/output/第12集-大型仓库、Sparse、Partial Clone 与 LFS.mp4`
- 封面：`covers/ep12.jpg`

### EP13

- 标题：`Git 从原理到协作 13｜Submodule、Subtree 与 Monorepo`
- 简介：项目依赖另一个源码仓库时，需要选择不同的所有权和版本边界。本集对比 Submodule、Subtree、Monorepo 与多仓协作。
- 视频：`../series/ep13/output/第13集-Submodule、Subtree 与 Monorepo.mp4`
- 封面：`covers/ep13.jpg`

### EP14

- 标题：`Git 从原理到协作 14｜Log、Blame、Bisect 与故障定位`
- 简介：历史排查可能是在找版本形成过程、某行来源、字符串变化或故障引入提交。先定义问题，再选择 Log、Blame、Grep 或 Bisect。
- 视频：`../series/ep14/output/第14集-Log、Blame、Bisect 与故障定位.mp4`
- 封面：`covers/ep14.jpg`

### EP15

- 标题：`Git 从原理到协作 15｜签名、凭据、Hooks 与仓库安全`
- 简介：Git 的哈希完整性不能覆盖所有安全问题。本集拆解推送权限、提交签名、凭据保护、敏感信息、Hooks 与供应链风险。
- 视频：`../series/ep15/output/第15集-签名、凭据、Hooks 与仓库安全.mp4`
- 封面：`covers/ep15.jpg`

### EP16

- 标题：`Git 从原理到协作 16｜Git 与 CI/CD 自动化发布`
- 简介：Git 事件为流水线提供提交、分支、Tag 和 Pull Request 上下文，但流水线仍要验证取得的提交、权限和制品。本集讲清从提交到发布的追踪链路。
- 视频：`../series/ep16/output/第16集-Git 与 CI-CD 自动化发布.mp4`
- 封面：`covers/ep16.jpg`

### EP17

- 标题：`Git 从原理到协作 17｜仓库损坏、误删与灾难恢复`
- 简介：分支误删、Reset 错误、对象损坏和远端不可用是不同故障，需要不同证据和恢复路径。本集建立从止损、诊断到恢复验证的流程。
- 视频：`../series/ep17/output/第17集-仓库损坏、误删与灾难恢复.mp4`
- 封面：`covers/ep17.jpg`

### EP18

- 标题：`Git 从原理到协作 18｜完整项目协作与故障恢复实战`
- 简介：从创建仓库、保护主线、配置 CI，到分支协作、发布追踪和故障恢复，本集把前17集的状态模型放进一条完整工程链路中复核。
- 视频：`../series/ep18/output/第18集-完整项目协作与故障恢复实战.mp4`
- 封面：`covers/ep18.jpg`

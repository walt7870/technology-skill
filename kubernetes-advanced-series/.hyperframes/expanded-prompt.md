# Kubernetes 进阶系列完整制作提示

## 风格

使用 `design.md` 的冷灰纸面 `#EDF2F4`、白色内容卡 `#FAFCFC`、墨黑蓝 `#17232D`、石板灰 `#5E6D78`、编辑绿 `#239A78`，并保留 Kubernetes 蓝 `#326CE5`、调谐绿 `#49C17D`、等待黄 `#F2C14E`、故障珊瑚 `#F06A6A` 和扩展紫 `#9B7AE8`。中文使用 PingFang SC，字段、命令和数据使用 SF Mono。整体感觉是“技术杂志信息图 + 系统机制图”：浅色、克制、编辑感强，不是深色控制台，也不是普通网页仪表盘。

## 节奏

全系列统一节奏：`问题钩子—建立模型—逐层推进—故障转折—证据收束`。单集 9–10 个场景，目标 8–12 分钟。场景之间以 0.45 秒平滑交叉淡化为主；机制转折可用一次轻度推移或聚焦转换；结尾使用较慢的淡出收束。

## 全局画面规则

- 左侧章节导航持续存在，当前项使用白色浮卡和章节色细边；右侧画面只讲当前句子。
- BG：冷灰纸面、极淡章节色光晕与少量编辑刻度；避免霓虹和大面积深色。
- MG：状态节点、对象卡、时序线、控制流、数据路径、容量模型或决策树。
- FG：当前状态环、原因码、资源版本、命令证据、故障标记、统计卡和进度线。
- 对照类画面优先使用淡红/淡绿双栏；流程类画面使用横向编号卡与细箭头；关键比例或数量使用独立大数字卡。
- 每个场景至少两个视觉焦点、三层深度和八个有效元素；装饰元素必须具有技术含义或轻微环境运动。
- 每个场景依次进入 kicker、标题、摘要、结构线、节点与证据标签，使用至少三种不同缓动与方向。
- 不做逐字高亮；字幕按 edge-tts 的真实 SRT 语义块切换，最多两行，并在结束点强制隐藏。
- 所有动效由同步、暂停的 GSAP 时间轴注册到 HyperFrames；无随机、无无限循环、无异步构建。

## 分集世界与关键视觉

1. 控制系统：Deployment→ReplicaSet→Pod 多级齿轮式收敛；故障节点被替换但服务目标保持。
2. API 请求：请求像通过多道门禁，认证、授权、准入、校验、存储逐层盖章；Webhook 超时让整条写路径变红。
3. API 一致性：etcd 修订线、resourceVersion、Watch 水位和 409 冲突形成时间轴；SSA 用字段所有权分区。
4. 控制器发现变化：List 建立快照、Watch 追加变化、Informer 更新缓存、WorkQueue 合并键、Reconcile 读取当前状态。
5. Pod 生命周期：从 Pending 沿 scheduler、kubelet、CRI、CNI、CSI 进入 Running/Ready，再经过终止和回收。
6. 网络数据面：外部入口、Service VIP、EndpointSlice、节点转发和 Pod 网卡形成端到端路径；故障排查从两端收敛。
7. 存储数据面：PVC 请求、调度拓扑、CSI Provision/Attach/Mount 与应用 I/O 分层；备份位于卷之外。
8. 高可用：节点、机架、可用区同心故障域；副本分布和 PDB 在维护与真实故障间产生不同结果。
9. 容量弹性：请求流量推动 HPA，再推动 Pending Pod 与节点扩容；慢启动和错误 requests 造成反馈振荡。
10. 发布周期：KEP 从定义进入实现、冻结、发布和补丁支持；Alpha/Beta/GA 与集群小版本分成两条轴。
11. 升级：兼容矩阵、控制面优先、节点灰度、API 弃用与回滚边界组成升级跑道。
12. 扩展体系：替换实现、增加 API、拦截请求、持续自动化四象限映射 CRI/CNI/CSI/CRD/Admission/Operator。
13. CRD 设计：从一个松散 YAML 收束为结构化 API，展示 Schema、CEL、Spec、Status、Conditions 和 Scale。
14. CRD 版本：v1alpha1/v1beta1/v1 像多入口映射到 storage version；Conversion Webhook 位于读写关键路径。
15. Operator 模型：Manager 启动 Cache、Client、Watch、Queue、Reconcile 与 Leader Election；重复事件仍收敛到同一结果。
16. Reconcile 生产化：正常、重试、删除三条状态机并行；Finalizer、冲突退避、外部 API 失败与状态条件清晰分层。
17. AppRelease：一个平台 API 展开为 Deployment、Service、PDB、HPA 与外部域名；再与 CloudNativePG、Strimzi 能力层次比较。
18. Gateway API：基础设施、集群运维、应用开发三种角色分别控制 GatewayClass、Gateway 和 HTTPRoute。
19. Cilium/eBPF：数据包从 Socket/cgroup 到 TC/XDP 钩子，展示 Service 转发、身份策略和 Hubble 证据流。
20. Istio：Sidecar 与 Ambient 两条数据路径对照，ztunnel 提供 L4 安全覆盖，Waypoint 按需提供 L7。
21. GitOps：Git/OCI 期望状态经控制器与集群比较；漂移、同步、健康评估和回滚形成另一套控制循环。
22. 策略安全：身份、授权、准入、运行时和供应链五层闸门；fail-open/fail-close 用故障树表达。
23. 可观测：指标、日志、追踪、事件、审计五类证据汇聚到同一服务版本；从告警沿对象链回到业务 Trace。
24. 平台化：平台团队用组合资源向开发者暴露稳定 API，底层连接集群、网络、交付、策略和观测；最后留下源码系列地图。

## 负面提示

不要生成 Kubernetes Logo 墙、云厂商图标拼贴、泛化科技背景、无含义六边形网格、穿过文字的连线、静态网页卡片、逐字卡拉 OK、提前展示未来场景、孤立标点字幕或函数级源码滚屏。

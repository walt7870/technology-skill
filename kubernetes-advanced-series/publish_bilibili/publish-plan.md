# Kubernetes 进阶系列：B站发布计划

## 发布设置

- 发布方式：24 集分别投稿，严格按 EP01 到 EP24 顺序提交。
- 目标合集：`Kubernetes 进阶：机制、扩展与云原生生态`（投稿完成后在创作中心归集）。
- 分区：科技 / 计算机技术（分区 ID：231）。
- 类型：自制；禁止转载。
- 发布节奏：单线程上传；每集核验后等待 90 秒再提交下一集。
- 封面：1920×1080 浅色技术杂志信息图，按四阶段使用不同强调色。
- AI 生成声明：不添加。

## 分集标题、摘要与文件

### EP01 为什么它是分布式控制系统

- 标题：`Kubernetes 进阶 01｜为什么它是分布式控制系统`
- 摘要：从声明式 API、多级控制器到最终一致，建立整套进阶课程的核心模型。本集从“机器会坏，服务目标为什么还能保持”切入，重点讲清：对象只记录状态，不执行动作、Deployment、ReplicaSet、Pod 多级控制和调谐是层级驱动而非一次性事件。实验验证：删除一个 Deployment 管理的 Pod，连续观察 Deployment、ReplicaSet、Pod 与 Events。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`控制器`、`分布式系统`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep01/output/kubernetes-advanced-ep01.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep01.jpg`

### EP02 一次 API 请求经历了什么

- 标题：`Kubernetes 进阶 02｜一次 API 请求经历了什么`
- 摘要：从 kubectl 到 etcd，拆开认证、授权、准入、校验和异步控制。本集从“apply 成功不等于应用已经运行”切入，重点讲清：发现 API 与 REST 请求、授权判断能做什么和Schema 与 Validating Admission 拒绝风险。实验验证：用 --v=8、kubectl auth can-i、审计日志与无效字段请求定位不同失败阶段。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`APIServer`、`Webhook`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep02/output/kubernetes-advanced-ep02.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep02.jpg`

### EP03 etcd 与 API 一致性

- 标题：`Kubernetes 进阶 03｜etcd 与 API 一致性`
- 摘要：理解对象版本、Watch 水位、乐观并发和 Server-Side Apply。本集从“两个客户端同时修改为何不能后写覆盖”切入，重点讲清：etcd 保存 Kubernetes API 状态、resourceVersion 是不透明标识和Watch 从水位继续变化。实验验证：并发修改同一 ConfigMap，观察 409 Conflict、managedFields 与 Watch 事件。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`etcd`、`ServerSideApply`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep03/output/kubernetes-advanced-ep03.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep03.jpg`

### EP04 控制器如何持续发现变化

- 标题：`Kubernetes 进阶 04｜控制器如何持续发现变化`
- 摘要：List、Watch、Informer、缓存、队列与 Reconcile 如何组成可靠控制循环。本集从“只靠事件回调为什么会漏状态”切入，重点讲清：List 先建立完整快照、Reflector 维护连续水位和索引器降低查询成本。实验验证：编写最小 Watch 客户端并主动断开连接，观察重新 List 与资源版本恢复。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`Informer`、`Reconcile`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep04/output/kubernetes-advanced-ep04.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep04.jpg`

### EP05 Pod 从提交到运行

- 标题：`Kubernetes 进阶 05｜Pod 从提交到运行`
- 摘要：沿 scheduler、kubelet、CRI、CNI、CSI 还原一个 Pod 的落地过程。本集从“Pod Pending 不是单一故障”切入，重点讲清：API 保存未绑定 Pod、Score 与 Bind 写入 nodeName和CRI 创建 Sandbox 和容器。实验验证：创建带 PVC 和就绪探针的 Pod，按时间查看 Events、PodConditions 与容器状态。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`Scheduler`、`Kubelet`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep05/output/kubernetes-advanced-ep05.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep05.jpg`

### EP06 网络数据面完整路径

- 标题：`Kubernetes 进阶 06｜网络数据面完整路径`
- 摘要：从入口到 Pod，理解 Service、EndpointSlice、转发实现和排障证据。本集从“Pod Running 为什么仍然访问失败”切入，重点讲清：每个 Pod 获得可路由地址、EndpointSlice 保存后端集合和ClusterIP、NodePort、LoadBalancer 分层。实验验证：从集群内分别访问 Service IP 与 Pod IP，检查 EndpointSlice、DNS 和转发规则。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`容器网络`、`Service`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep06/output/kubernetes-advanced-ep06.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep06.jpg`

### EP07 存储数据面完整路径

- 标题：`Kubernetes 进阶 07｜存储数据面完整路径`
- 摘要：拆开供应、调度、挂载、I/O 与备份的责任边界。本集从“PVC Bound 为什么应用仍可能无法启动”切入，重点讲清：PVC 是需求而不是磁盘、WaitForFirstConsumer 协调拓扑和Attach 把卷连接到节点。实验验证：使用 WaitForFirstConsumer StorageClass，观察 PVC、PV、节点选择与 VolumeAttachment。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`CSI`、`容器存储`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep07/output/kubernetes-advanced-ep07.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep07.jpg`

### EP08 高可用不只是增加副本

- 标题：`Kubernetes 进阶 08｜高可用不只是增加副本`
- 摘要：从故障域、容量余量、PDB 到恢复时间建立生产级可用性模型。本集从“三个副本为何可能一起消失”切入，重点讲清：节点、机架、可用区是不同故障域、PDB 只约束自愿中断和滚动发布同时消耗冗余。实验验证：三副本应用配置 topology spread 与 PDB，模拟 drain 和节点失联的差异。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`高可用`、`PDB`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep08/output/kubernetes-advanced-ep08.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep08.jpg`

### EP09 弹性与容量规划

- 标题：`Kubernetes 进阶 09｜弹性与容量规划`
- 摘要：把 requests、limits、HPA、VPA、KEDA 和节点扩容连成一个反馈系统。本集从“自动扩容为何仍会在流量峰值失效”切入，重点讲清：requests 决定调度与容量预留、QoS 影响压力驱逐和VPA 调整资源需求。实验验证：压测一个有 requests 和 HPA 的服务，记录利用率、Pending Pod、节点扩容与尾延迟。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`HPA`、`容量规划`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep09/output/kubernetes-advanced-ep09.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep09.jpg`

### EP10 Kubernetes 版本如何产生

- 标题：`Kubernetes 进阶 10｜Kubernetes 版本如何产生`
- 摘要：读懂 KEP、SIG、Feature Gate、冻结阶段和特性成熟度。本集从“升级小版本不等于所有新能力都稳定”切入，重点讲清：SIG 定义领域责任、Alpha 默认风险边界和GA 稳定 API 与行为承诺。实验验证：选择一个 KEP，沿 issue、实现 PR、Feature Gate 和发布说明还原成熟路径。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`KEP`、`版本发布`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep10/output/kubernetes-advanced-ep10.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep10.jpg`

### EP11 生产集群如何安全升级

- 标题：`Kubernetes 进阶 11｜生产集群如何安全升级`
- 摘要：用兼容矩阵、弃用扫描、灰度和恢复验证控制升级风险。本集从“升级失败通常不是二进制启动失败”切入，重点讲清：先确认支持窗口与目标补丁、先升级控制面再升级节点和Webhook、CNI、CSI、Operator 都要核对。实验验证：建立相邻小版本 Kind 测试矩阵，扫描废弃 API 并验证 Webhook 与 CRD。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`集群升级`、`运维`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep11/output/kubernetes-advanced-ep11.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep11.jpg`

### EP12 Kubernetes 扩展体系

- 标题：`Kubernetes 进阶 12｜Kubernetes 扩展体系`
- 摘要：从替换实现、增加 API、拦截请求到持续自动化理解扩展边界。本集从“安装一个插件可能改动哪条关键路径”切入，重点讲清：CRI 替换容器运行时、CSI 接入存储系统和Admission 拦截 API 写请求。实验验证：列出集群中的 APIService、CRD、Webhook、CSI Driver 和 RuntimeClass，建立扩展清单。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`CRI`、`扩展机制`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep12/output/kubernetes-advanced-ep12.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep12.jpg`

### EP13 设计真正可用的 CRD

- 标题：`Kubernetes 进阶 13｜设计真正可用的 CRD`
- 摘要：从资源边界、Schema、CEL 到 Status 与 Conditions 设计平台 API。本集从“能被 kubectl 创建不代表 API 设计合格”切入，重点讲清：先判断问题是否适合声明式资源、结构化 Schema 防止脏数据和CEL 表达跨字段约束。实验验证：定义 AppRelease CRD，验证未知字段裁剪、CEL 规则、status 与 scale 子资源。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`CRD`、`平台工程`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep13/output/kubernetes-advanced-ep13.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep13.jpg`

### EP14 CRD 版本演进与兼容

- 标题：`Kubernetes 进阶 14｜CRD 版本演进与兼容`
- 摘要：served、storage、Conversion Webhook 和存储迁移如何共同工作。本集从“改 apiVersion 不能自动迁移历史对象”切入，重点讲清：served 决定哪些入口可访问、多版本读取需要转换和Webhook 处理真实结构变化。实验验证：让 AppRelease 从 v1alpha1 演进到 v1beta1，验证转换、存储版本和旧客户端。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`CRD`、`版本迁移`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep14/output/kubernetes-advanced-ep14.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep14.jpg`

### EP15 Operator 的运行模型

- 标题：`Kubernetes 进阶 15｜Operator 的运行模型`
- 摘要：Manager、Cache、Watch、WorkQueue 与 Reconcile 如何组成持续自动化。本集从“Operator 不是监听事件后执行脚本”切入，重点讲清：Manager 统一管理进程生命周期、Cache 通过 List/Watch 建立本地视图和WorkQueue 合并、退避和重试。实验验证：运行最小 AppRelease Controller，重复修改和删除对象，观察队列、状态与 Leader Election。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`Operator`、`Reconcile`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep15/output/kubernetes-advanced-ep15.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep15.jpg`

### EP16 生产级 Reconcile

- 标题：`Kubernetes 进阶 16｜生产级 Reconcile`
- 摘要：用幂等、状态机、Finalizer、Conditions 和退避应对真实故障。本集从“第一次成功不代表控制器可运营”切入，重点讲清：每次调谐都从当前状态出发、OwnerReference 处理集群内依赖和Status 条件表达可解释状态。实验验证：注入外部 DNS 失败、API 冲突和进程重启，验证 AppRelease 最终收敛。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`Operator`、`控制器`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep16/output/kubernetes-advanced-ep16.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep16.jpg`

### EP17 Operator 生命周期管理

- 标题：`Kubernetes 进阶 17｜Operator 生命周期管理`
- 摘要：从 AppRelease 到 CloudNativePG、Strimzi，理解 Operator 的能力层级。本集从“模板安装与持续运维是两类问题”切入，重点讲清：AppRelease 展开底层资源、版本升级需要状态机和Strimzi 管理 Kafka 拓扑与升级。实验验证：部署 AppRelease 样例，对比 Helm 渲染结果与 Operator 持续调谐行为。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`Operator`、`CloudNativePG`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep17/output/kubernetes-advanced-ep17.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep17.jpg`

### EP18 Gateway API 下一代入口

- 标题：`Kubernetes 进阶 18｜Gateway API 下一代入口`
- 摘要：用角色化资源模型替代注解堆叠，并规划 Ingress 迁移。本集从“Ingress 为什么被注解拖成实现私有 API”切入，重点讲清：GatewayClass 表示实现能力、HTTPRoute 归应用团队管理和ReferenceGrant 控制跨命名空间引用。实验验证：把一条 Ingress 转换成 Gateway、HTTPRoute 与 ReferenceGrant，并验证跨命名空间授权。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`GatewayAPI`、`Ingress`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep18/output/kubernetes-advanced-ep18.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep18.jpg`

### EP19 Cilium 与 eBPF 网络

- 标题：`Kubernetes 进阶 19｜Cilium 与 eBPF 网络`
- 摘要：理解内核钩子、Service 转发、身份策略和可观测能力的收益与代价。本集从“更换 CNI 实际上是在更换数据面”切入，重点讲清：eBPF 程序运行在内核钩子、Cilium Agent 把 API 状态编程到节点和身份化策略减少 IP 依赖。实验验证：在测试集群观察 Cilium Service、BPF Map 与 Hubble Flow，记录替换 kube-proxy 前后路径。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`Cilium`、`eBPF`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep19/output/kubernetes-advanced-ep19.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep19.jpg`

### EP20 Istio 服务网格深入

- 标题：`Kubernetes 进阶 20｜Istio 服务网格深入`
- 摘要：从 xDS、Envoy 与 mTLS 到 Sidecar 和 Ambient 的数据面选择。本集从“服务网格解决的是跨服务治理而非部署”切入，重点讲清：Istiod 计算并下发配置、xDS 持续更新监听、路由与集群和Sidecar 把代理放进每个 Pod。实验验证：对同一服务比较无网格、Sidecar 与 Ambient 的流量路径、资源占用和策略范围。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`Istio`、`服务网格`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep20/output/kubernetes-advanced-ep20.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep20.jpg`

### EP21 GitOps 控制循环

- 标题：`Kubernetes 进阶 21｜GitOps 控制循环`
- 摘要：理解 Argo CD、Flux、漂移修复、环境晋级与故障边界。本集从“kubectl apply 无法持续证明环境状态”切入，重点讲清：Git 或 OCI 保存期望状态、Sync 把差异应用到集群和自动修复处理手工漂移。实验验证：在 Git 修改副本并手工制造集群漂移，观察同步、健康评估、回滚和来源故障。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`GitOps`、`ArgoCD`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep21/output/kubernetes-advanced-ep21.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep21.jpg`

### EP22 策略、安全与供应链

- 标题：`Kubernetes 进阶 22｜策略、安全与供应链`
- 摘要：把身份、授权、准入、运行时和制品可信连成多层防线。本集从“集群管理员权限不是唯一安全边界”切入，重点讲清：ServiceAccount 表示工作负载身份、Pod Security 限制运行权限和CEL 适合内置声明式校验。实验验证：建立最小 RBAC、Pod Security 与 ValidatingAdmissionPolicy，验证允许、拒绝和策略不可用场景。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`Kubernetes安全`、`供应链安全`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep22/output/kubernetes-advanced-ep22.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep22.jpg`

### EP23 Kubernetes 可观测体系

- 标题：`Kubernetes 进阶 23｜Kubernetes 可观测体系`
- 摘要：用指标、日志、追踪、事件和审计建立跨层证据链。本集从“Pod 日志无法解释所有 Kubernetes 故障”切入，重点讲清：指标发现趋势和触发告警、追踪连接跨服务延迟和审计记录谁改了 API。实验验证：制造一次慢请求与 Pod 重启，从告警沿 Deployment、Pod、Node 和 Trace 还原原因。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`可观测性`、`OpenTelemetry`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep23/output/kubernetes-advanced-ep23.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep23.jpg`

### EP24 从集群到内部开发平台

- 标题：`Kubernetes 进阶 24｜从集群到内部开发平台`
- 摘要：组合 CRD、Operator、GitOps、Gateway、策略和观测，设计稳定的平台 API。本集从“平台不是给 Kubernetes 再套一层门户”切入，重点讲清：先定义开发者需要的稳定意图、Composition 与 Operator 展开基础设施和Gateway 与策略定义共享边界。实验验证：为订单服务设计一个平台资源，映射环境、发布、入口、策略、可观测和集群生命周期。最后给出排障顺序、生产边界与源码阅读入口。
- 标签：`Kubernetes`、`K8s`、`云原生`、`DevOps`、`平台工程`、`Crossplane`
- 视频：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/series/ep24/output/kubernetes-advanced-ep24.mp4`
- 封面：`/Users/niu/project/AI/技术科普/kubernetes-advanced-series/publish_bilibili/covers/ep24.jpg`


# Kubernetes 进阶系列一手资料矩阵

更新时间：2026-07-16。易变版本事实在每批制作前重新核对。

| 主题 | 主要一手资料 | 内容使用方式 |
| --- | --- | --- |
| 控制器 | https://kubernetes.io/docs/concepts/architecture/controller/ | 控制循环、期望状态与副作用边界 |
| API 语义 | https://kubernetes.io/docs/reference/using-api/api-concepts/ | list/watch、resourceVersion、分页、冲突和 SSA |
| CRI | https://kubernetes.io/docs/concepts/containers/cri/ | kubelet 与运行时的 gRPC 边界 |
| Service / EndpointSlice | https://kubernetes.io/docs/concepts/services-networking/service/ | Service 数据路径、EndpointSlice 与 Endpoints 弃用 |
| 存储 | https://kubernetes.io/docs/concepts/storage/storage-classes/ | WaitForFirstConsumer、拓扑和动态供应 |
| HPA / 弹性 | https://kubernetes.io/docs/concepts/workloads/autoscaling/ | HPA、VPA、KEDA 与节点扩缩容的职责 |
| 节点扩缩容 | https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/ | Provisioning、Consolidation、Cluster Autoscaler、Karpenter |
| 发布周期 | https://kubernetes.io/releases/release/ | KEP、冻结阶段与约三次年度发布 |
| 支持版本 | https://kubernetes.io/releases/ | 当前受支持小版本与 EOL |
| 1.37 发布计划 | https://github.com/kubernetes/sig-release/blob/master/releases/release-1.37/README.md | 2026-07-16 快照：已进入 Beta 阶段，目标发布日期 2026-08-26 |
| 版本偏差 | https://kubernetes.io/releases/version-skew-policy/ | 组件兼容范围和升级顺序 |
| 弃用 | https://kubernetes.io/docs/reference/using-api/deprecation-policy/ | GA/Beta/Alpha API 生命周期 |
| CRD | https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/ | CRD、聚合 API、存储和安全边界 |
| CRD 版本 | https://kubernetes.io/docs/tasks/extend-kubernetes/custom-resources/custom-resource-definition-versioning/ | served/storage、转换与存储迁移 |
| CEL | https://kubernetes.io/docs/reference/using-api/cel/ | CRD 与准入策略的服务端表达式 |
| Operator | https://kubernetes.io/docs/concepts/extend-kubernetes/operator/ | Operator 模式与控制循环 |
| controller-runtime | https://pkg.go.dev/sigs.k8s.io/controller-runtime | Manager、Cache、Client、Builder、Reconcile |
| Finalizer | https://kubernetes.io/docs/concepts/overview/working-with-objects/finalizers/ | 删除状态机与清理边界 |
| Admission Webhook | https://kubernetes.io/docs/concepts/cluster-administration/admission-webhooks-good-practices/ | 延迟、幂等、依赖环和 failurePolicy |
| Gateway API | https://gateway-api.sigs.k8s.io/docs/introduction/ | 角色模型、Ingress 迁移与 Mesh API |
| Cilium | https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/ | eBPF Service 转发与迁移风险 |
| Istio Ambient | https://istio.io/latest/docs/ambient/overview/ | ztunnel、Waypoint、L4/L7 分层 |
| Argo CD | https://argo-cd.readthedocs.io/en/stable/ | GitOps、漂移修复与 Application CRD |
| Flux | https://fluxcd.io/flux/concepts/ | Git/OCI 来源与控制器组合 |
| Prometheus | https://prometheus.io/docs/introduction/overview/ | 拉取模型、PromQL 和告警链路 |
| OpenTelemetry | https://opentelemetry.io/docs/platforms/kubernetes/ | Collector、DaemonSet/Gateway 和 Operator |
| Crossplane | https://docs.crossplane.io/ | 组合资源与平台 API；制作 EP24 前再次核对版本 |
| Cluster API | https://cluster-api.sigs.k8s.io/ | 声明式集群生命周期；制作 EP24 前再次核对版本 |

## 当前版本快照

- Kubernetes 官方维护最近三个小版本：1.36、1.35、1.34。
- 1.36.0 于 2026-04-22 发布；2026-07-16 时最新补丁为 1.36.2。
- 1.37.0 官方计划日期为 2026-08-26；当前仍属于发布周期中的预发布阶段。
- 版本快照只进入 EP10、EP11 和附录，不散落到所有长期正文。

## 已识别的高风险表述

- Endpoints API 自 1.33 起弃用，应以 EndpointSlice 为主要对象。
- Service `.spec.externalIPs` 在 1.36 进入弃用路径，不作为推荐暴露方案。
- VPA、KEDA、Karpenter 不是 kube-controller-manager 内置控制器。
- Admission Webhook 位于 API 写路径上；错误范围、超时和依赖环会影响集群可用性。
- CRD Conversion Webhook 失败可能阻断对应 CR 的读写和删除，不能把转换失败当作校验手段。

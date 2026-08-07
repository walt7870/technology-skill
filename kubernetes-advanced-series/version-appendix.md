# 版本与兼容性附录

> 核对日期：2026-07-16。此文件集中维护易变信息；正文只解释长期稳定机制。

## Kubernetes 发布快照

| 项目 | 当前快照 | 制作前检查 |
|---|---|---|
| 官方维护分支 | 1.36、1.35、1.34 | `kubernetes.io/releases/` |
| 当前最新小版本线 | 1.36 | 发布页与变更日志 |
| 下一小版本 | 1.37.0 计划 2026-08-26；2026-07-16 位于 Beta 阶段 | SIG Release 1.37 日程；计划可能变化 |
| 发布节奏 | 每年约 3 个小版本 | SIG Release 日历 |
| 维护周期 | 每个小版本约 1 年补丁支持 | Patch release 页面 |

## 升级兼容检查顺序

1. 目标版本仍在官方支持窗口内，并选择当前补丁版本。
2. 对照版本偏差策略确认 kube-apiserver、controller-manager、scheduler、kubelet、kube-proxy 与 kubectl 顺序。
3. 扫描废弃 API、准入 Webhook、CRD served/storage 版本和转换服务。
4. 核对 CNI、CSI、Ingress/Gateway、Service Mesh、Operator、监控栈的官方兼容矩阵。
5. 备份 etcd，并在隔离环境完成实际恢复；备份文件存在不等于恢复能力成立。
6. 测试控制面升级、节点池灰度、业务探针、PDB、卷重挂载和回滚边界。

## 生态核对表

| 主题 | 需要锁定 | 易变风险 |
|---|---|---|
| Gateway API | CRD bundle、实现与 conformance profile | 标准版本和实现支持度不同 |
| Istio | control plane、proxy、Ambient profile | ztunnel/Waypoint 能力与升级路径变化 |
| Cilium | Cilium、内核、Kubernetes、kube-proxy 模式 | 内核特性、连接迁移、回退路径 |
| Argo CD / Flux | 控制器与 CRD 版本 | CRD 升级和健康判断变化 |
| Operator | CRD storage 版本、镜像、外部依赖 API | 转换失败、Finalizer、旧 Status |
| OpenTelemetry | Collector distribution、receiver/exporter | 组件稳定级别和配置迁移 |

## 官方入口

- Kubernetes Releases: https://kubernetes.io/releases/
- Kubernetes 1.37 Schedule: https://github.com/kubernetes/sig-release/blob/master/releases/release-1.37/README.md
- Version Skew Policy: https://kubernetes.io/releases/version-skew-policy/
- Deprecation Policy: https://kubernetes.io/docs/reference/using-api/deprecation-policy/
- CRD Versioning: https://kubernetes.io/docs/tasks/extend-kubernetes/custom-resources/custom-resource-definition-versioning/
- Gateway API: https://gateway-api.sigs.k8s.io/
- Istio Ambient: https://istio.io/latest/docs/ambient/overview/

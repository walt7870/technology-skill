# AppRelease Operator 实验

这是 EP13–EP17 共用的最小可运行案例。它把一个 `AppRelease` 调谐为 Deployment、Service、PDB 与 HPA，并用 Status、Conditions、OwnerReference 和 Finalizer 展示生产控制器的关键合同。

## 固定兼容基线

- Go 1.25
- controller-runtime 0.23.1
- Kubernetes Go modules 0.35.0（对应 Kubernetes 1.35）
- Kind 集群建议固定到 1.35 的 node image digest

## 运行

```bash
make install
make run
# 另一个终端
make sample
kubectl get apprelease,deploy,service,pdb,hpa
kubectl get apprelease demo -o yaml
```

## 必做故障注入

1. 连续 Patch 同一 AppRelease，确认子资源 UID 不变化。
2. 在创建 Deployment 后、写 Status 前终止 Controller，再启动并观察收敛。
3. 删除 AppRelease，观察 `deletionTimestamp`、Finalizer 与级联删除。
4. 手工修改 Deployment 镜像，确认 Owner Watch 触发并恢复期望状态。
5. 两个客户端并发 Update，观察 `resourceVersion` 冲突。

## 版本迁移实验

`config/versioning/` 提供独立的 `v1alpha1 → v1beta1` 演进实验，覆盖 `served/storage`、弃用警告、旧客户端读取和 `storedVersions`。案例使用同构 Schema 与 `None` 转换；真实字段变化的 Conversion Webhook 只列验证边界，不在当前系列展开框架源码。

## 有意保留的边界

- 外部域名只写入 URL，清理位置以注释标出，不连接真实 DNS 服务。
- Ready 表示底层对象已调谐，不等于应用健康；EP16 实验再把 Deployment 可用副本映射为状态。
- 示例不包含 Webhook、证书、镜像发布和生产 RBAC，避免案例盖过控制循环本身。

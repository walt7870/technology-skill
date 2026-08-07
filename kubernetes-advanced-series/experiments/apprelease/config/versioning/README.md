# AppRelease v1alpha1 → v1beta1 迁移实验

这个实验专门服务 EP14，演示 `served`、`storage`、弃用警告与 `status.storedVersions`。两个版本故意保持同构，因此可使用 `conversion.strategy: None`；它不能替代真实结构变化所需的 Conversion Webhook。

建议在独立 Kind 集群执行，避免覆盖主案例 CRD。

```bash
kubectl apply -f 01-v1alpha1.yaml
kubectl get appreleases.platform.example.io migration-demo -o yaml
kubectl get crd appreleases.platform.example.io -o jsonpath='{.status.storedVersions}'

kubectl apply -f 02-dual-version.yaml
kubectl get appreleases.v1beta1.platform.example.io migration-demo -o yaml
kubectl get appreleases.v1alpha1.platform.example.io migration-demo -o yaml
kubectl get crd appreleases.platform.example.io -o jsonpath='{.status.storedVersions}'
```

切换 `storage: true` 只影响后续写入，不会自动重写 etcd 中的旧对象。实验中用一次无语义变化的更新触发新存储版本：

```bash
kubectl get appreleases.v1beta1.platform.example.io migration-demo -o yaml \
  | kubectl replace -f -
kubectl get crd appreleases.platform.example.io -o jsonpath='{.status.storedVersions}'
```

生产环境应使用 Kubernetes Storage Version Migrator 或经过审计的批量迁移流程。只有确认所有对象已重写、`storedVersions` 不再包含旧版本、旧客户端已经退出后，才停止服务 `v1alpha1`。

## Conversion Webhook 故障实验边界

如果 `v1alpha1` 与 `v1beta1` 存在字段改名或语义变化，应实现 Hub/Spoke 转换并把 CRD `conversion.strategy` 改为 `Webhook`。随后至少验证：

1. Webhook 超时期间，跨版本读取、更新和删除怎样失败。
2. Webhook 恢复后，对象能否继续读取和迁移。
3. Conversion Review 版本、证书轮换、Service DNS 和失败告警是否可运营。

本系列只保留这条实验路径；函数级转换调用链留到后续源码系列。

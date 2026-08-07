# 实验与故障注入矩阵

## 固定环境

- 本地编排：Kind；镜像 digest 固定，不使用浮动 `latest`。
- 客户端：kubectl 与集群版本记录在每次实验输出顶部。
- 采集：对象 YAML、Events、控制器日志、节点日志、指标和时间戳。
- 清理：每个实验提供 namespace 或 Kind 集群级清理命令。

## 六类必测异常

| 场景 | 注入方式 | 预期系统行为 | 必须保存的证据 |
|---|---|---|---|
| 重复 Reconcile | 多次更新同一无关字段、主动 Requeue | 不重复创建副作用 | 子资源 UID、外部幂等键、调谐计数 |
| API 冲突 | 两个写入者并发 Patch/Update | 409 后重读并收敛 | resourceVersion、managedFields、错误日志 |
| 删除中断 | Finalizer 清理过程中杀 Controller | 重启后继续清理 | deletionTimestamp、finalizers、外部资源状态 |
| 控制器重启 | 在创建子资源与写 Status 之间终止进程 | 从中间状态安全恢复 | OwnerReference、Conditions、重复资源检查 |
| 外部依赖失败 | DNS/HTTP stub 返回 429、500、超时 | 指数退避、可解释状态、恢复后收敛 | 队列重试、延迟、Condition reason |
| 版本转换失败 | 停止 Conversion Webhook 或返回无效对象 | 读取/更新失败可被明确定位 | API 错误、Webhook 日志、storedVersions |

## 升级专项

| 检查 | 成功条件 |
|---|---|
| 废弃 API 扫描 | 清单、CRD、Webhook 和客户端无阻断项 |
| 版本偏差 | 组件顺序符合官方策略，节点逐池升级 |
| etcd 恢复 | 新隔离控制面能从备份恢复并读取对象 |
| Webhook/CRD | 旧对象、新对象、转换、删除均成功 |
| CNI/CSI | 新旧节点混跑期网络与卷操作正常 |
| 灰度回滚 | 明确哪些二进制可回退、哪些数据迁移不可逆 |

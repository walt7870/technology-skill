# Operator 的运行模型

> CRD 与 Operator · 15｜视频目标时长 8–12 分钟｜实际旁白 487 秒

## 01｜Operator 不是事件触发脚本

生产控制器必须在重复、丢失、重启和并发下，仍把系统推向期望状态。

很多人第一次写 Operator，会把它理解成：监听到 CR 创建事件，然后按顺序创建 Deployment 和 Service。这个版本通常能演示，却扛不住生产。事件会重复，Watch 会断线，进程会在执行一半时重启，用户会手工修改子资源，外部 API 也可能超时。成熟 Operator 保存的是声明式意图，并通过持续 Reconcile 修正偏差。今天我们拆开 controller-runtime 的 Manager、Cache、Watch、WorkQueue、Reconcile 和 Client，看一条对象变化怎样变成一次可靠调谐。

> 工程证据：验收条件：进程在任意一步被杀掉，重启后仍能继续收敛。

## 02｜Manager 管理共同生命周期

配置、缓存、客户端、Webhook、健康检查和选主共享统一启动与停止边界。

Manager 是控制器进程的总装配层。它读取集群配置，创建共享 Cache 和 Client，注册一个或多个 Controller、Webhook、健康检查和指标服务，并统一处理启动、Leader Election 与优雅退出。Manager 不包含具体业务调谐逻辑；它解决的是多个控制器重复需要的基础设施和生命周期。如果 Manager 的 Cache 尚未同步，就不应该让依赖缓存的 Worker 开始处理，否则第一次 Reconcile 可能建立在不完整视图上。

> 工程证据：项目入口：main.go 负责组装；业务逻辑放在 controllers 或 internal/controller。

## 03｜Scheme 让 Go 对象对应 API 资源

Group、Version、Kind 与 Go 类型之间的映射，是序列化和客户端工作的基础。

Scheme 经常被忽略，但它决定进程能否理解对象类型。Kubernetes API 在线上传输的是带 apiVersion 和 kind 的 JSON；控制器代码处理的是 Go 结构体。Scheme 注册两者的映射，也让 Client 知道请求哪个资源路径、怎样编码和解码。内置资源和自定义 AppRelease 都要加入同一个 Scheme。漏注册时，控制器甚至还没进入业务逻辑，就会因为无法识别类型而失败。版本转换同样依赖清晰的类型边界。

> 工程证据：常见错误：no kind is registered for the type —— 先查 AddToScheme。

## 04｜Cache 用 List/Watch 建立可查询镜像

大多数 Get/List 读取本地缓存，换取吞吐与解耦，也接受短暂陈旧。

控制器不应为每次调谐都把所有读取压到 API Server。Cache 启动时先 List 建立对象快照，再用 Watch 接收变化，并通过索引器支持按命名空间、名称或字段查询。多个控制器可以共享这份缓存。代价是它不是实时数据库：写入 API 成功后，新的对象可能还没回流到 Cache。生产逻辑必须允许短暂陈旧，不能假设刚创建的子资源下一次缓存读取一定已经可见；少数强一致场景才直接使用 API Reader。

> 工程证据：边界：缓存提升规模能力，但 Read-after-Write 需要显式设计。

## 05｜Watch 把对象变化映射成调谐键

控制器关注的不只是主资源，还包括它拥有或依赖的对象。

Watch 的职责不是执行操作，而是把变化映射成调谐请求。主资源 AppRelease 变化，通常直接入队它的 namespace 和 name。Deployment、Service 这类子资源变化，可以通过 OwnerReference 找回拥有它的 AppRelease，再把主资源键入队。外部配置或跨命名空间依赖，则需要显式 MapFunc 或索引关系。Predicate 可以过滤无意义更新，但过滤过度会让真实偏差失去触发。即便没有事件，周期性 Requeue 或重新同步也能提供恢复机会。

> 工程证据：关键判断：发生变化的对象，最终应该让哪个主资源重新计算？

## 06｜WorkQueue 合并、限速并重试对象键

队列传递“需要检查谁”，不传递“必须执行什么”。

WorkQueue 位于事件和 Worker 之间。短时间内同一个对象产生多次变化时，队列可以去重和合并，避免每个边沿事件都触发完整工作。Worker 取出 reconcile.Request，执行结束后根据结果决定 Forget、立即 Requeue，或带延迟重试。错误通常进入指数退避，防止外部依赖故障时形成热循环。队列深度、处理时延和重试次数是 Operator 的核心运行指标。永远返回错误却没有上限或告警，会把失败隐藏成无休止重试。

> 工程证据：生产故障：外部 API 持续 500；没有退避的控制器会同时压垮自己与依赖。

## 07｜Reconcile 每次都从当前状态开始

读取主资源、处理删除、构造期望、比较差异、幂等写入，再更新状态。

Reconcile 是业务核心，但它的输入通常只有 namespace 和 name。第一步重新 Get 主资源；NotFound 往往表示对象已删除，可以结束。随后检查 deletionTimestamp 和 Finalizer，计算当前阶段；再构造 Deployment、Service 等期望对象，比较实际并使用 Create、Patch 或 Update 修正差异。所有步骤都应可重入：已经存在就更新，已经删除就不重复删除，外部资源要使用稳定幂等键。最后更新 Status 和 Conditions，让用户知道本次处理的是哪个 generation、失败在哪里。

> 工程证据：伪代码原则：Observe → Diff → Act → Report；任何一步重跑都安全。

## 08｜Client 写 API，状态与对象分开更新

缓存读、直连写是常见默认；冲突与状态子资源必须显式处理。

controller-runtime 的默认 Client 通常从 Cache 读取、直接向 API Server 写入。创建子资源后要设置 OwnerReference，既表达归属，也让垃圾回收和 Watch 映射生效。修改共享对象时应优先 Patch，缩小字段冲突；Update 遇到 resourceVersion 已变化会返回 409，需要重新读取再计算。Status 使用独立子资源更新，避免业务状态写入覆盖用户 Spec。不要在一次 Reconcile 中假设所有写入都组成事务，任何一条成功、下一条失败，下一轮都必须能从中间状态恢复。

> 工程证据：故障注入：在写 Status 前杀掉进程；重启后不应重复创建外部资源。

## 09｜OwnerReference 能做什么，不能做什么

所有权适合表达 Kubernetes 对象生命周期，不适合替代跨系统事务。

OwnerReference 让子资源指向控制器拥有的主资源，垃圾回收器可以在主资源删除后级联清理，Controller Watch 也能把子资源变化映射回主资源。但它有明确边界：命名空间对象不能拥有集群级对象，也不能跨命名空间建立非法所有权；外部 DNS、数据库账号和云资源更不在 Kubernetes 垃圾回收范围内。它们必须由 Finalizer 驱动显式清理，并记录外部资源标识。删除流程要允许重试，也要防止永久 Finalizer 把对象卡死。

> 工程证据：删除故障：对象长期 Terminating，先查 deletionTimestamp、finalizers 与控制器错误。

## 10｜Operator 自己也必须可观测、可升级

业务资源 Ready 不够，还要证明控制循环健康。

一个能创建资源的控制器，还不等于可运营的 Operator。至少要暴露 Reconcile 次数、错误率、队列深度、处理时延、外部 API 延迟和 Leader 状态；日志使用稳定对象键与调谐标识，Events 只记录用户需要看到的离散变化，Conditions 表达持久状态。升级控制器时还要验证旧 CR、旧 Status 和进行中的 Finalizer。若新版本无法理解旧状态，滚动升级期间两个版本交替接管，可能产生行为震荡，这就是 API 兼容与控制器升级必须一起设计的原因。

> 工程证据：上线门槛：故障可注入、状态可解释、重试可度量、升级可回退。

## 11｜多副本靠选主提升可用性，不提升单键并发

一条变化从 API 到缓存、队列、调谐，再回到 API，构成闭环。

部署多个 Operator 副本时，Leader Election 通常保证同一组控制器只有一个活跃实例，其余实例等待租约，在进程或节点故障后接管。它提高进程可用性，却不会让同一个对象被更多 Worker 安全地并发处理；水平扩展收益取决于对象数量、队列分片和外部依赖。完整流程是：API 对象变化进入 Cache，Watch 映射对象键，WorkQueue 去重限速，Worker 调用 Reconcile，Client 写回子资源和 Status，新的变化再次触发观察。源码系列后续再展开 Builder、Controller 与队列的函数调用链。

> 工程证据：源码提示：main.go → ctrl.NewManager → SetupWithManager → Reconcile。

## 实验清单

- 固定 Kind 节点镜像与 kubectl 版本。
- 同时记录对象 YAML、Conditions、Events 与组件日志。
- 保存失败前、失败中、恢复后三个时间点。

## 源码阅读提示

本集只定位模块职责、处理流程和关键数据结构，不展开函数级调用链；源码专题后续独立制作。

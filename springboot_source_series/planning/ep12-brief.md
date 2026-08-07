# EP12 制作简报：自动配置候选怎样进入解析链

## 本集回答的问题

只引入一个 starter，Spring Boot 为什么就能找到 Web、JSON 等大量自动配置？这些配置又为什么不会全部无条件生效？

## 源码边界

- 自动配置入口：`@EnableAutoConfiguration` 与 `AutoConfigurationImportSelector`
- 候选发现：`ImportCandidates`
- 排除与替换：`exclude`、`excludeName`、`spring.autoconfigure.exclude` 与 `AutoConfigurationReplacements`
- 快速预筛：`AutoConfigurationImportFilter`
- 延迟分组与排序：`AutoConfigurationGroup` 与 `AutoConfigurationSorter`
- 版本：Spring Boot 4.1.0、Spring Framework 7.0.8

本集追踪候选类名从依赖包资源进入 Framework 配置解析链的过程。条件注解怎样按环境、类路径和 Bean 状态判定，留到 EP13。

## 初学者主线

1. 先区分“候选类名”“选中的配置类”和“最终创建的 Bean”。
2. 用一张全局地图说明入口、发现、整理、预筛、分组、回流六段流程。
3. 解释多个依赖包怎样共同提供同名 `.imports` 资源。
4. 按源码顺序讲清去重、排除、快速过滤和事件通知。
5. 说明延迟导入组为什么还要合并、移除排除项并排序。
6. 回到 Framework 的 `processImports`，为下一集的条件判断留出清晰边界。

## 不跨越的边界

- 不把 `.imports` 中的类名说成已经创建的对象或已经生效的配置。
- 不把 `AutoConfigurationImportFilter` 说成全部条件注解的最终判定器。
- 不把 `DeferredImportSelector` 的延后处理说成异步执行。
- 不把候选列表的文件顺序直接说成最终导入顺序。
- 不在本集展开单个 `@ConditionalOn...` 的匹配算法。

## 下一集衔接

EP13 进入条件注解与 `ConditionEvaluator`，解释一个候选自动配置为什么在当前应用中生效、退让或被跳过。

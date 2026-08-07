# EP08｜refresh 十三个关键动作总览

## 本集要回答的问题

`ApplicationContext.refresh()` 为什么能把上一集登记好的初始 `BeanDefinition`，变成具备处理器、消息、事件、生命周期、WebServer 钩子和非懒加载单例的可用容器。

## “十三步”的准确口径

Spring Framework 7.0.8 的正常 `refresh()` 主路径直接调用 12 个具名模板方法。本集为了呈现并发与生命周期边界，把最外层 `startupShutdownLock` 和刷新线程登记作为第 1 个关键动作，再接 12 个模板方法，共 13 个关键动作。这是讲解编号，不是 Spring 官方编号。失败回滚作为旁路单独说明。

## 小白先行的讲解顺序

1. 从 refresh 前后容器能力的巨大差异进入。
2. 先用五类职责建立全局地图，再展开十三个动作。
3. 解释锁、Context 状态、环境校验和内部 BeanFactory。
4. 区分 BeanFactory 准备、子类钩子、工厂后处理器与 Bean 后处理器。
5. 用“先改图纸、再登记造对象时的检查器”解释两类 Processor。
6. 串起消息源、事件广播器、子类 onRefresh 与监听器。
7. 明确 `finishBeanFactoryInitialization()` 才批量创建非懒加载单例。
8. 区分 WebServer 创建、`ContextRefreshedEvent`、Boot started 与 `ApplicationReadyEvent`。
9. 补充 refresh 的失败清理与异常回抛路径。
10. 回到一条主线，并过渡到 EP09 的 `prepareBeanFactory()`。

## 源码基线

- Spring Boot 4.1.0 `SpringApplication.refreshContext()` 与 `refresh()`
- Spring Framework 7.0.8 `AbstractApplicationContext.refresh()`
- `prepareRefresh()`、`obtainFreshBeanFactory()`、`prepareBeanFactory()`
- `invokeBeanFactoryPostProcessors()`、`registerBeanPostProcessors()`
- `initMessageSource()`、`initApplicationEventMulticaster()`、`onRefresh()`、`registerListeners()`
- `finishBeanFactoryInitialization()`、`finishRefresh()`、`cancelRefresh()`

## 画面和验收约束

- 片名页只出现一次，零秒显式初始化子元素透明度。
- 不使用左侧目录、扫描线或贯穿内容的装饰线。
- 长方法名放在标题、代码或宽卡片中；窄流程节点只用短职责名。
- 片头和全部九处正文边界按 0.1 秒密度抽取 16 帧检查。

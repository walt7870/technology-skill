# EP06｜ApplicationContext 如何选择和创建

## 本集要回答的问题

同样调用 `SpringApplication.run()`，为什么普通任务、Spring MVC 应用和 WebFlux 应用会得到不同的 `ApplicationContext`，而且只有 Web 应用会继续启动对应的服务器。

## 小白先行的讲解顺序

1. 用“同一段 main，加不同依赖却出现三种上下文”的现象引入。
2. 先解释 `ApplicationContext` 是即将承载 Bean 和生命周期的容器外壳，此时尚未 `refresh`。
3. 建立“判定应用类型 → 选择工厂 → 创建上下文 → 准备上下文”的全局地图。
4. 解释 Spring Boot 4.1 的 `WebApplicationType.Deducer` 顺序和类路径证据。
5. 说明 MVC 与 WebFlux 同时存在时 MVC 优先，以及显式配置如何覆盖自动判定。
6. 展示 Servlet、Reactive、NONE 与三类上下文的准确映射。
7. 解释默认工厂怎样从 `spring.factories` 中寻找第一个非空结果，并在非 Web 场景回退。
8. 补充普通 JVM 与 AOT 生成产物模式下的上下文类型差异。
9. 明确“创建完成”不等于“容器可用”，随后还要注入 Environment、执行 Initializer 和加载来源。
10. 用运行时类名形成证据闭环，过渡到 EP07 的 BeanDefinition 加载。

## 源码基线

- `SpringApplication` 构造方法与 `run()`
- `WebApplicationType.deduce()`
- `WebMvcWebApplicationTypeDeducer`
- `WebFluxWebApplicationTypeDeducer`
- `DefaultApplicationContextFactory`
- `ServletWebServerApplicationContextFactory`
- `ReactiveWebServerApplicationContextFactory`
- `SpringApplication.createApplicationContext()` 与 `prepareContext()`

## 画面和验收约束

- 片名页只出现一次，不回插。
- 不使用左侧目录、扫描线或贯穿画面的装饰线。
- 第一次出现 Context、Factory、Servlet、Reactive 时先解释职责，再给类名。
- 三种应用类型使用单一映射图，不让观众在多个表格之间来回找关系。
- 片头和全部九处正文边界按 0.1 秒密度抽帧检查。

# EP04｜Environment 与配置源准备

## 本集要回答的问题

在任何业务 `Bean` 创建之前，Spring Boot 如何把命令行参数、JVM 系统属性、操作系统环境变量和 `application` 配置组成一个可查询、有优先级的 `Environment`。

## 小白先行的讲解顺序

1. 先用同一个 `server.port` 出现在多个位置的冲突现象引入问题。
2. 先说明 `Environment` 是“带优先级的配置查询视图”，再介绍 `PropertySource`。
3. 画出 `prepareEnvironment` 的全局顺序，避免一开始就钻进具体配置文件。
4. 分别解释命令行、系统属性、环境变量和默认属性的加入时机。
5. 再解释 `environmentPrepared` 为什么会触发 `EnvironmentPostProcessor`。
6. 仅介绍 `ConfigData` 在本集的位置，`application.yml` 的详细加载留给 EP05。
7. 通过一次 `getProperty("server.port")` 回收“按顺序找到第一个命中值”。
8. 解释 Profile 如何参与配置选择，但不把 Profile 误说成单独的配置容器。
9. 补充绑定回 `SpringApplication` 与附加 `ConfigurationPropertySource` 的边界。
10. 用命令行覆盖配置文件的小实验完成证据闭环，并过渡到 EP05。

## 画面和验收约束

- 继续使用全宽顶部章节模板，不加左侧目录和扫描线。
- 配置源优先级必须用单一纵向栈表达，不同时滚动多个面板。
- 旁白第一次说到 `Environment`、`PropertySource`和 Profile 时必须给出中文解释。
- 正式生成前，逐项对照 Spring Boot 4.1.0 源码确认方法名和实际优先级，不用历史版本印象代替证据。

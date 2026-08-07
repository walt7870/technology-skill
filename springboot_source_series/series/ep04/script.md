# Spring Boot 源码全流程 04｜Environment 与配置源准备

看懂配置值在 Bean 创建前如何汇入并决定优先级

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜server.port 同时出现在四个地方，最终会监听哪个端口

application.yml 里写着 server.port 等于八零八零。部署机器又设置了 SERVER_PORT 等于八零八一。启动命令还带着 JVM 系统属性和命令行参数，它们给出的端口也不一样。应用不能同时监听四个结果。它必须先把这些配置来源组织起来，再按明确顺序查找。这次启动最终会选中命令行里的九零九零。要理解为什么，需要先看清 Environment 内部的有序配置视图。

## 02｜Environment 是配置查询视图，PropertySource 是其中一层来源

Environment 不是操作系统环境变量的另一种叫法。它是 Spring 对当前应用配置的统一查询视图。Environment 里面排列着多个 PropertySource。这个词可以直接理解为一层配置来源。命令行参数是一层，JVM 系统属性是一层，操作系统环境变量也是一层。当代码查询 server.port 时，解析器会按顺序查找这些来源。找到第一个有值的来源后，查询就得到结果。

## 03｜prepareEnvironment 先组装配置源，再让扩展处理 Environment

Spring Boot 四点一的 prepareEnvironment 有一条清楚主链。它先获取或创建 ConfigurableEnvironment。然后调用 configureEnvironment，配置转换服务、初始配置源和 Profile。紧接着附加配置绑定视图，再通知 environmentPrepared。后续处理器会在这个事件中加入 Config Data 等新来源。事件返回后，Boot 把默认属性移到最后，再绑定 spring.main 配置。如果环境类型需要转换，还会完成转换并再次附加绑定视图。

## 04｜系统属性和环境变量已在底层，Boot 再加入默认值与命令行

创建出来的 ApplicationEnvironment 继承 StandardEnvironment。因此，JVM 系统属性和操作系统环境变量已经是初始配置源。SpringApplication 随后执行 configurePropertySources。通过 setDefaultProperties 传入的默认值，会被加到队尾。它们是最后的兜底。如果允许命令行属性，并且参数不为空，命令行来源就会被加到队首。源码中使用的是 addFirst。这就是命令行能覆盖已有配置的直接证据。

## 05｜ConfigurationPropertySources.attach 不是再复制一份配置

prepareEnvironment 会两次调用 ConfigurationPropertySources.attach。这个方法不是把配置再复制一份。它会在 Environment 前面附加一个适配器，把各层 PropertySource 转成配置绑定可用的视图。这层视图会动态跟踪底层来源的增加和删除。它也让 server.port 和 SERVER_PORT 这类不同写法，能按配置名规则参与绑定。第二次 attach 发生在可能的环境类型转换之后，确保返回的 Environment 仍然拥有正确适配视图。

## 06｜environmentPrepared 事件会启动一组 EnvironmentPostProcessor

environmentPrepared 不是一个空通知。EventPublishingRunListener 会把它转成 ApplicationEnvironmentPreparedEvent。一个专门的监听器接到事件后，会从 spring.factories 加载环境后处理器。然后它按顺序调用每个 postProcessEnvironment。这里要分清两个职责。监听器负责把启动事件转成后处理时机。EnvironmentPostProcessor 才负责检查和修改 Environment。这个机制使日志、JSON、随机值和 Config Data 都能在正式容器创建前介入。

## 07｜application.yml 由 ConfigDataEnvironmentPostProcessor 加入现有配置栈

ConfigDataEnvironmentPostProcessor 是这组后处理器中的关键成员。它创建 ConfigDataEnvironment，并调用 processAndApply。这个过程根据配置位置、文件名和 Profile 找到配置数据。随后，它把这些数据作为 PropertySource 加回现有 Environment。因此，application.yml 不是 Environment 的代名词。它只是配置栈中的一类来源。命令行、系统属性和环境变量早已存在，Config Data 是在这个基础上继续完成配置文件和 Profile 合并。

## 08｜常见运行配置从上往下查找，命令行优先级高于配置文件

把常用运行来源简化成一个从高到低的栈，最上面是命令行参数。其下是 SPRING_APPLICATION_JSON、JVM 系统属性和操作系统环境变量。再向下是 application 配置等 Config Data。最底部是 SpringApplication 的 defaultProperties。官方完整顺序还包括 Servlet 参数、JNDI、测试属性和 Devtools 设置。它们不是这个普通启动例子的重点。另外，配置类上的 PropertySource 要到 refresh 时才会加入，对日志和 spring.main 这些早期配置来说已经太晚。

## 09｜Environment 准备完后，spring.main 会绑定回 SpringApplication

Environment 加工完成后，Boot 还会调用 bindToSpringApplication。Binder 会从当前 Environment 读取 spring.main 配置。然后，它把这些值绑定到 ApplicationProperties。这些值会影响后续启动行为，例如是否允许 BeanDefinition 覆盖、是否懒加载，以及 Web 应用类型等。这说明配置不只在 Bean 创建之后被业务代码读取。它会在 ApplicationContext 创建之前，反过来决定 SpringApplication 将怎样继续启动。

## 10｜一次端口覆盖实验，可以把配置栈和真实运行结果对齐

回到开头的端口冲突。application.yml 给出八零八零，JVM 系统属性给出八零八二，命令行参数给出九零九零。commandLineArgs 位于更高优先级。Environment 查询 server.port 时，会先命中九零九零。启动日志和端口检查会给出相同结果。Actuator 的 env 端点还能帮助定位属性来源。现在我们已经知道 Config Data 在整个配置栈中的位置。下一步继续追踪 processAndApply。看看 application.yml 和外部配置怎样被找到。再看 Profile 文件如何加载和合并。

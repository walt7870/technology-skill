# Spring Boot 源码全流程 05｜application.yml 加载源码

看懂配置位置、Profile 与覆盖顺序如何共同决定最终结果

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜包内、外部目录和 prod 文件都写了端口，最后谁生效

一个已经打包的应用，包内 application.yml 把端口写成八零八零。部署时，外部 config 目录又放了一份 application.yml，端口是九零九零。启动参数还激活了 prod，外部 application-prod.yml 写着八零八八。最终应用会监听八零八八。这个结果不是碰巧读到了最后一个文件。Spring Boot 会先确定去哪里找，再把位置解析成资源，把资源读成配置来源，最后根据 Profile 和优先级合并。今天我们就把这条完整链路走一遍。

## 02｜Config Data 不是一次读文件，而是一条四层转换管线

先记住一个全局模型。Location 是位置描述，例如 classpath 根目录或当前目录下的 config。Resolver 可以理解为位置解析器，它把位置展开成具体 Resource，也就是候选配置资源。Loader 再读取资源。一个 YAML 文件还可能包含多个文档，每个文档都能带激活条件。只有当前条件成立的文档，才会成为有效 PropertySource，进入 Environment。于是，所谓加载 application.yml，实际是位置、资源、文档、配置来源四层连续转换。

## 03｜ConfigDataEnvironmentPostProcessor 在容器创建前接管配置文件加载

上一集已经看到，environmentPrepared 事件会触发一组环境后处理器。其中，关键的 Config Data 后处理器专门负责配置文件。它创建 ConfigDataEnvironment，然后调用 processAndApply。这个方法结束时，application 配置和 Profile 已经写回 Environment。之后，SpringApplication 才会继续绑定 spring.main，并创建 ApplicationContext。这个时序很关键。配置文件之所以能影响日志、上下文类型和 Bean 创建，是因为它们在正式容器出现之前就已经加载完成。

## 04｜processAndApply 分四段处理，Profile 在中途确定而不是预先写死

Spring Boot 四点一的 processAndApply 可以压缩成四段。第一段处理初始导入，让基础配置先进入贡献者集合。第二段创建激活上下文，并在尚未确定完整 Profile 时处理普通资源。第三段从已有环境和配置文档中推导 active、include 等 Profile。然后带着这些 Profile 再处理一次导入，补上 application-prod 这类资源。第四段跳过未激活文档，把有效 PropertySource 应用到 Environment。最后再设置默认 Profile 和活动 Profile。Profile 是在加载过程中逐步确定的，不是进方法前就全部写死。

## 05｜默认位置先看包内，再看当前目录和 config 外部目录

如果没有显式指定位置，源码里的默认搜索位置分成两组。第一组是包内的 classpath 根目录和 classpath config 目录。第二组是应用当前目录、当前目录下的 config，以及 config 下面的一级子目录。后面的外部位置可以覆盖前面的包内位置，所以 jar 里可以保存通用默认值，部署机器再用外部文件修改。所有默认位置都带 optional，文件不存在时不会让应用直接失败。config 星号目录则方便把数据库、消息队列等配置分开放置。

## 06｜name 改文件名，location 替换默认位置，additional-location 追加位置

默认文件名是 application。spring.config.name 可以把它改成其他名字。spring.config.location 更激进，它会替换整套默认搜索位置。如果只想保留默认位置并补充一个运维目录，应使用 spring.config.additional-location。位置前加 optional 冒号，表示缺失时继续启动。还要注意，这三个参数非常早就参与定位，应该通过环境变量、系统属性或命令行提供。把 spring.config.location 写进它本来要寻找的 application.yml，逻辑上已经太晚。

## 07｜Resolver 负责找到候选资源，Loader 负责把资源读成 PropertySource

具体工作由两类扩展分开完成。位置解析器负责判断位置类型，并把一个位置解析成候选资源。标准实现会根据 application 这个文件名、支持的扩展名和当前 Profile，寻找 properties、XML、YAML 等资源。数据加载器只接收已经确定的资源。它再调用对应的文件加载器，把内容读成 PropertySource。这样拆分以后，classpath 文件、文件系统目录，甚至自定义的远程配置中心，都可以复用同一套导入和激活流程。

## 08｜普通文件先提供基础值，Profile 文件和激活文档再做定向覆盖

Profile 参与两种常见选择。第一种是文件名约定。激活 prod 后，解析器会在同一批位置寻找 application-prod。第二种是一个 YAML 中用三条横线分开的多个文档。文档可以声明 on-profile 激活条件。条件匹配当前 Profile 时，文档才生效。普通 application 文件提供基础值，Profile 专用文件通常覆盖同位置的普通文件。如果同时激活多个 Profile，后列出的 Profile 对同名属性优先。这里不是把所有文件简单拼起来，而是先判断文档是否激活，再按配置顺序形成最终栈。

## 09｜三份端口配置依次进入栈，prod 的八零八八成为第一个命中值

现在回到开头的例子。包内 application.yml 先提供八零八零。外部 config 目录的 application.yml 处在更高优先级，覆盖成九零九零。prod 激活后，同一外部位置又加载 application-prod.yml，它再覆盖成八零八八。最终这些有效文档作为有序 PropertySource 写回 Environment。后续查询 server.port 时，从高优先级向下查找，第一个命中值就是八零八八。注意，如果命令行还传了 server.port，它仍会在 Config Data 之上继续覆盖这个结果。

## 10｜启动日志、配置来源和监听端口可以共同验证 Config Data 链路

验证时不要只看文件内容。先确认启动参数确实激活 prod，再用调试日志观察 Config Data 的位置解析和加载记录。应用启用 Actuator 后，还可以通过 env 端点定位属性来自哪一层，并与实际监听端口交叉检查。到这里，application.yml 的完整路径已经闭合。先解析位置和加载资源，再判断文档激活，最后按优先级应用到 Environment。下一集继续沿启动主链前进。我们会看应用上下文工厂怎样选择并创建真正的 ApplicationContext。

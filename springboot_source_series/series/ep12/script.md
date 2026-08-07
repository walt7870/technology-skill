# Spring Boot 源码全流程 12｜自动配置候选怎样进入解析链

追踪 .imports、排除、预筛与延迟分组的完整路径

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜引入一个 starter，为什么应用里会出现整批自动配置

在项目里加入一个 Web starter 后，我们并没有逐个导入 MVC、JSON 和服务器配置。Spring Boot 却能把这些能力准备出来。关键不是 Boot 扫描了依赖中的每一个类，而是依赖包主动提供了一份自动配置候选清单。先记住三个层次：清单里只是候选类名。经过排除和预筛后，留下的是准备交给框架解析的配置。等条件判断和 Bean 注册完成，相关能力才真正生效。本集先追踪前两个层次。

## 02｜入口、发现、整理、预筛、分组和回流，构成自动配置导入链

先看完整流程。Spring Boot 的组合注解启用 EnableAutoConfiguration。它通过 Import 接入 AutoConfigurationImportSelector。因为这个 Selector 是延迟导入选择器，所以首批配置解析完后才集中处理。Selector 从各个依赖包读取 imports 资源，得到候选类名。随后依次去重、处理排除项、执行快速预筛，并发布导入事件。延迟导入组再合并结果、排序，最后把类名送回 Spring Framework 的配置解析链。

## 03｜EnableAutoConfiguration 把延迟 Selector 接入 Framework

常见启动类上的 SpringBootApplication 间接启用了 EnableAutoConfiguration。这个注解同时负责登记自动配置包，并通过 Import 引入 AutoConfigurationImportSelector。Selector 实现 DeferredImportSelector，所以它不是异步执行，也不是遇到主配置类就立即展开。它沿用上一集看到的延迟导入机制，等首批配置候选解析完成后，再进入分组处理。这样 Boot 能在较完整的配置集合上统一选择自动配置。

## 04｜getAutoConfigurationEntry 按固定顺序整理一批候选

真正整理候选的是 getAutoConfigurationEntry。源码先确认自动配置没有被全局关闭，再读取 EnableAutoConfiguration 的属性。然后加载候选配置，按出现顺序去掉重复项。接下来收集排除项，检查排除目标是否有效，并从候选中移除。之后 ConfigurationClassFilter 执行快速过滤。最后，Boot 把保留下来的配置和排除项包装成事件，通知自动配置导入监听器。这个顺序决定了每一步看到的数据范围。

## 05｜ImportCandidates 汇总类路径上所有同名 .imports 文件

getCandidateConfigurations 会调用 ImportCandidates。目标注解是 AutoConfiguration。它据此拼出固定资源位置：META-INF、spring 目录，再加 AutoConfiguration 的完整类名和 imports 后缀。类加载器的 getResources 会返回类路径上所有同名资源。因此，不同 starter 和自动配置模块都能贡献候选。Boot 使用 UTF 八逐行读取，去掉井号后的注释，忽略空行并合并剩余类名。这里读取的是清单，不是扫描整个依赖包。

## 06｜候选列表只保存类名，去重后仍未创建 BeanDefinition

imports 文件中的每一行只是自动配置类的完整类名。加载结束后，多个模块可能贡献同一个类，所以 Selector 使用保持插入顺序的集合去重。去重不会实例化这些类，也不会在此刻创建 BeanDefinition。它只是得到一份没有重复名称的候选列表。自动配置类通常标注 AutoConfiguration，本质上仍是配置类。只有它们之后回到 Framework 的 Parser，才会继续经历配置类解析、条件判断和定义写回。

## 07｜注解、类名和配置属性，共同组成自动配置排除集合

用户可以从三个入口排除自动配置。第一个是 EnableAutoConfiguration 的 exclude 属性。第二个是 excludeName 属性。第三个是 spring.autoconfigure.exclude 配置项。Boot 会把它们合并成一个集合。四点一版本还会经过 AutoConfigurationReplacements。它把迁移前的旧类名映射到新的自动配置类名。这既兼容旧排除配置，也让后面的排序引用保持一致。如果某个排除类确实存在，却根本不在候选清单中，默认处理会报告无效排除。这样可以避免拼写或理解错误被悄悄忽略。

## 08｜AutoConfigurationImportFilter 用元数据批量剔除明显不匹配项

排除之后，ConfigurationClassFilter 开始快速预筛。它通过 SpringFactoriesLoader 找到 AutoConfigurationImportFilter。随后，Boot 向需要的过滤器提供类加载器、资源加载器、BeanFactory 和 Environment。过滤器接收全部候选名称与自动配置元数据，返回一组布尔结果。false 对应的候选会被移除。这个扩展点的目标，是在读取候选类字节码之前快速淘汰明显不匹配项。它不是所有 Conditional 注解的最终判定，完整条件流程留到下一集。

## 09｜AutoConfigurationGroup 合并、排除并按依赖关系排序

AutoConfigurationImportSelector 还提供 AutoConfigurationGroup。组的 process 会对每个 Selector 调用 getAutoConfigurationEntry，并保存来源元数据。统一选择时，它先合并所有排除项和配置项，再次移除排除项。随后 AutoConfigurationSorter 读取 before、after 和 order 等元数据。它还会结合替换映射，计算最终顺序。最后，每个类名和它的导入来源被包装成 Group Entry，交回 Spring Framework。这里的排序结果才是后续解析使用的导入次序。

## 10｜候选发现到此结束，是否生效还要经过条件与配置解析

现在把整条链收回来。EnableAutoConfiguration 接入延迟 Selector。ImportCandidates 从类路径上的 imports 资源汇总候选类名。Selector 按顺序去重、处理显式排除，并执行快速预筛。AutoConfigurationGroup 再合并结果、移除排除项并按依赖元数据排序。最终类名回到 Framework 的 processImports，作为配置候选继续解析。到这里，候选只是进入了赛道，并不代表一定生效。下一集进入条件判断，看一个自动配置为什么命中、退让或被跳过。

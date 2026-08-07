# Spring Boot 源码全流程 11｜ComponentScan、Import 与配置类递归

看懂 Parser 怎样把一个入口展开成完整配置图

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜主配置类只有一个，为什么解析后会多出整批 BeanDefinition

一个 Spring Boot 应用进入配置类解析阶段时，注册表里可能只有主配置类和少量基础设施定义。但这个类上既有组件扫描，又可能间接携带 Import。扫描到的类也可能继续导入其他配置。ConfigurationClassParser 做的，就是沿着这些关系不断展开。它不是当场创建所有业务对象，而是把一个候选入口变成一张可以继续写回注册表的配置图。

## 02｜Parser 按固定顺序处理类本身、扫描、导入、Bean 方法和父类

先看整体顺序。processConfigurationClass 先判断这个候选在解析阶段是否应被跳过，并处理它和已有模型之间的关系。随后 doProcessConfigurationClass 按源码顺序处理成员配置类和属性源。然后它处理 ComponentScan、Import、ImportResource 和 Bean 方法。它还会检查接口上的默认 Bean 方法，最后继续处理父类。这是一张顺序地图：扫描和导入负责找到新节点，模型负责记住结果。

## 03｜processConfigurationClass：先确认候选，再沿父类递归

processConfigurationClass 先调用条件评估器。如果候选在 PARSE_CONFIGURATION 阶段应该跳过，就不再向下展开。如果同一配置类之前已被扫描或导入发现，Parser 会根据新的发现方式决定是合并来源、替换模型，还是直接返回。它然后将类转成 SourceClass。源码优先使用元数据读取，尽量避免为了看注解就提前加载类。doProcessConfigurationClass 返回父类时，外层循环继续用同一流程解析。

## 04｜显式包名优先，没写时就从声明扫描的类所在包开始

遇到 ComponentScan 后，Parser 先读取注解参数。随后交给 ComponentScanAnnotationParser。它先创建 ClassPathBeanDefinitionScanner。然后设置 Bean 名称生成器、作用域策略和资源模式。包含与排除过滤器，以及可选的懒加载标记，也在这里配置。扫描根包可以来自 basePackages，也可以由 basePackageClasses 提供标记类。如果两者都没写，默认使用声明这个扫描的类所在包。这也解释了为什么主启动类通常放在项目顶层包。

## 05｜doScan 先登记候选定义，其中的配置候选还会再送回 Parser

ComponentScan 在这里有一个特殊点。普通配置模型稍后才由 Reader 写回，但扫描必须立即把找到的候选 BeanDefinition 登记进注册表。doScan 返回 BeanDefinitionHolder 集合后，Parser 会逐个检查这些定义。如果某个类自身又是配置类候选，它就被送回 parse 递归处理。于是，A 扫描到 B，B 上的 Import 又引入 C，这条链可以继续展开。注意，此时增加的仍是定义，不是 B 和 C 的业务实例。

## 06｜同一个 @Import 入口，根据目标类型走向四条不同路径

处理 Import 之前，Parser 会递归收集当前类以及它的组合注解上携带的 Import。processImports 再把每个目标分流。普通配置类会登记导入关系，然后当成新候选继续递归。ImportSelector 会被实例化，它返回的类名再回到 processImports。ImportBeanDefinitionRegistrar 则会保存进 ConfigurationClass 模型。稍后由 Reader 调用它登记定义。如果 Selector 还实现 DeferredImportSelector，它会先进队列。这一刻不会直接展开。

## 07｜Selector 扩展配置图，Registrar 稍后写入定义

普通 ImportSelector 的作用，是根据当前注解元数据选出一组类名。Parser 还会取它提供的排除过滤器，然后把选中的类重新交给 processImports。因此 Selector 返回的不是 Bean 实例，而是新的配置候选。ImportBeanDefinitionRegistrar 则不同。Parser 会使用框架提供的实例化策略创建 Registrar，并把它与当前导入元数据一起保存在配置模型中。等 Reader 消费配置模型时，Registrar 才开始工作。它会向注册表写入自定义定义。

## 08｜DeferredImportSelector：首批解析后再排序分组

DeferredImportSelector 的关键不是异步，而是延后到首批配置候选解析完之后。parse 先把这些 Selector 包装成 holder 存入队列。普通候选处理完后，延迟导入处理器开始工作。它先按顺序整理 Selector，再按 getImportGroup 返回的 Group 类型分组。每组先收集候选，再统一 selectImports。最终的 Group Entry 被送回 processImports，重新进入配置类链。Spring Boot 的自动配置导入正是借助这条桥进入 Parser，候选从哪里来、如何过滤，下一集再展开。

## 09｜ConfigurationClass 保存结果，ImportStack 阻止循环导入

ConfigurationClass 是这个阶段的中间模型。它保存配置类来源、Bean 方法、导入资源、Registrar、导入者以及已知父类等信息。Reader 之后会依靠这些数据生成或补充 BeanDefinition。Parser 还使用 ImportStack 记录当前导入链。如果 A 导入 B，B 又沿同一链导回 A，循环会被检测并报告，而不是让递归无限继续。解析结束后还会 validate，在写回注册表前阻止不符合配置规则的模型。

## 10｜扫描立即登记定义，Import 扩展模型，延迟导入在首批解析后回流

现在可以把整条链收回来。ConfigurationClassParser 从一个配置候选出发，按固定顺序检查类内结构。ComponentScan 根据包范围找到候选并立即登记 BeanDefinition，其中的配置候选会重新进入 Parser。Import 按目标类型继续递归、调用 Selector，或把 Registrar 保存到模型。DeferredImportSelector 则在首批解析完后分组选择，再把结果送回 Import 链。到这里仍然主要是定义和模型的扩展。下一集进入 AutoConfigurationImportSelector。我们看 Boot 怎样找到大批候选，并将它们送进延迟导入链。

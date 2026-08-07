# Spring Boot 源码全流程 10｜BeanFactoryPostProcessor 与配置类解析

看懂处理器怎样在对象创建前扩展 BeanDefinition，并把配置类模型写回容器

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜主类刚进入容器时只有一份定义，为什么刷新途中会展开出更多 BeanDefinition

prepareBeanFactory 返回以后，业务 Bean 仍没有批量创建。但如果此时记录 BeanDefinition 数量，执行下一个 refresh 动作后，数量往往已经明显增加。主类上的配置注解、Bean 方法和导入声明，被展开成了新的对象说明书。这个变化不是扫描到类就立即发生，也不是创建业务对象时才发生。真正的入口是 invokeBeanFactoryPostProcessors。它先让一组工厂级处理器修改注册表和定义，再把更新后的图纸交给后续创建阶段。

## 02｜发现处理器、扩展注册表、写回定义、整理工厂，四段完成后才进入 BeanPostProcessor

整段流程可以分成四段。第一段，找到由 Context 直接加入以及由 BeanDefinition 声明的工厂处理器。第二段，优先调用能操作注册表的处理器，而且要重复发现新处理器，直到注册表稳定。第三段，ConfigurationClassPostProcessor 解析配置类，并把解析模型写回新的 BeanDefinition。第四段，再调用面向 BeanFactory 的回调，最后清理可能已经失效的合并元数据缓存。完成这些动作后，refresh 才会进入 BeanPostProcessor 的登记阶段。

## 03｜BeanFactoryPostProcessor 能修改已有定义，RegistryPostProcessor 还能继续登记新定义

这里先区分三个名字相近的接口。BeanFactoryPostProcessor 面向 BeanFactory。它可以读取或修改已经存在的 BeanDefinition。注册表后处理器是它的子接口。它多了注册表回调。于是能继续登记或删除定义。它自己的注册表回调先执行，之后仍会收到 postProcessBeanFactory 回调。BeanPostProcessor 则属于下一阶段，参与每个 Bean 的创建与初始化。当前处理的是图纸和工厂规则，不是普通业务对象。

## 04｜PriorityOrdered、Ordered、普通处理器分批发现，新增的 RegistryPostProcessor 还要继续执行

PostProcessorRegistrationDelegate 没有把所有处理器一次取出再统一排序。它先执行 PriorityOrdered，再执行 Ordered，最后处理没有顺序接口的注册表处理器。普通组使用循环。某个处理器如果又登记了新的 RegistryPostProcessor，下一轮就把新成员找出来并执行。循环直到不再出现新处理器。查询类型时 allowEagerInit 为 false，避免为了识别处理器而初始化普通 FactoryBean。源码中的多轮扫描是执行契约，不是可以随意合并的重复代码。

## 05｜ConfigurationClassPostProcessor 早已作为基础设施定义登记，并位于 PriorityOrdered 分组

ConfigurationClassPostProcessor 并不是这一刻凭空出现。创建注解型 Context 时，AnnotationConfigUtils 已经提前登记它。对应的 BeanDefinition 属于基础设施。它实现注册表后处理接口和 PriorityOrdered，因此会进入最早一组。它在这一组内返回最低优先级。也就是先尊重同组中更靠前的基础设施处理器，但仍早于 Ordered 和普通处理器。这样，其他工厂处理器读取定义时，Bean 方法与导入结果已经有机会被补齐。

## 06｜processConfigBeanDefinitions 扫描现有定义，筛出配置候选并交给 Parser 验证

进入 processConfigBeanDefinitions，源码先遍历当前全部 BeanDefinition 名称。ConfigurationClassUtils 逐份检查候选特征，并跳过已经处理的定义。候选再按配置类上的顺序信息排序。随后创建 ConfigurationClassParser。它读取注解元数据，并执行 parse 和 validate。这里得到的是 ConfigurationClass 模型。它记录配置类、Bean 方法、导入来源和相关资源，仍不是业务 Bean 实例。具体注解如何递归展开，下一集再进入 Parser 内部。

## 07｜BeanDefinitionReader 把配置模型翻译成定义，新增候选会触发下一轮解析

解析完成后，定义读取器才负责写回。对应类名已经显示在画面上。导入的配置类可以获得自己的 BeanDefinition。每个未被条件跳过的 Bean 方法，都会生成一份带工厂方法信息的定义。导入资源和注册器也在这里向注册表补充定义。写回以后，处理器比较新的定义名称与解析前快照。如果新增定义里还有未解析的配置候选，就再次调用 Parser。解析与写回交替进行，直到没有新的候选。

## 08｜实例 Bean 方法记录 factoryBeanName，静态 Bean 方法则直接记录配置类和工厂方法

以一个普通 Bean 方法为例。Reader 先读取 Bean 注解里的名称和别名，没有显式名称就使用方法名。对于实例方法，定义会记录 factoryBeanName，表示将来先取得配置类对象，再调用它的工厂方法。对于静态方法，定义直接记录配置类和唯一工厂方法名。作用域、懒加载、初始化与销毁方法等属性也会写入定义。重要的是，Reader 现在只登记调用方案；Bean 方法尚未执行，userService 对象也还没有创建。

## 09｜部分完整配置类会被增强，随后统一清理可能过期的 BeanDefinition 合并缓存

注册表阶段结束后，已处理的处理器还会进入工厂回调。其中，配置类处理器会增强需要代理 Bean 方法的完整配置类，并加入支持 ImportAware 的处理器。增强后的配置类即使在内部直接调用另一个 Bean 方法，也能转向容器取得受管理对象。关闭 Bean 方法代理的配置类和不需要这项语义的轻量候选，不必按同样方式增强。所有工厂处理器执行完，Delegate 清理合并 BeanDefinition 缓存，因为原始元数据可能已经被修改。

## 10｜定义数量已经增长，配置类可能已增强，但普通单例池还没有进入批量创建高峰

断点验证这一阶段，可以看三组证据。第一，BeanDefinitionNames 在配置类处理前后明显变化，新名称来自 Bean 方法、导入配置和注册器。第二，processedBeans 能说明哪些工厂处理器已经完成注册表与工厂回调。第三，单例名称还不会快速增长。普通业务对象仍未批量创建。到这里，注解配置已经从入口类变成可执行的定义图。下一步进入配置类解析器内部。我们分别追踪 ComponentScan、Import 和延迟导入，看看它们怎样递归扩展这张图。

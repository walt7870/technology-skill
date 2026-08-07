# Spring Boot 源码全流程 15｜依赖注入与循环依赖边界

从注入点解析到早期单例引用

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜@Autowired 不是按类型随便拿一个对象

UserController 只声明了一个 UserService 字段，启动后却能直接调用它。这个值不是反射看到类型后随便塞进来的。Spring 要先把字段、方法参数或构造参数描述成注入点。它再搜集类型兼容且具备候选资格的 Bean，并结合 Primary、名称与 Priority 做决定。只有得到明确结果，容器才会调用 getBean 取出或创建对象。

## 02｜发现注入点、描述需求、搜索候选、选中 Bean，最后写入

先看完整流程。注入处理器发现构造器、字段和方法上的注解。每个位置都会变成 DependencyDescriptor。BeanFactory 先处理 Optional、ObjectProvider 和懒代理等特殊需求，再按类型找候选。如果多个 Bean 都符合，就继续裁决。选定后通过 getBean 获取实例，写入目标，并记录 Bean 之间的依赖关系。循环依赖正是这个 getBean 再次进入创建链时出现的时序问题。

## 03｜构造器在实例化时解析，字段和方法在属性填充时注入

三种常见注入方式的执行时机不同。AutowiredAnnotationBeanPostProcessor 会在 createBeanInstance 调用前提供候选构造器。ConstructorResolver 必须先解决构造参数，才能创建原始对象。字段和方法注入则在 populateBean 阶段工作。此时原始对象已经出现，处理器可以把解析后的依赖写入字段，或作为参数调用方法。这个时间差，也是后面循环依赖边界的根源。

## 04｜InjectionMetadata 记录注入元素，DependencyDescriptor 描述每一个需求

注解处理器不会每次都重新扫描整个类。处理合并 BeanDefinition 时，它就查找类和父类中的注入成员。静态字段和静态方法不支持这种注入。结果被整理为 InjectionMetadata。到 postProcessProperties 阶段，metadata.inject 遍历这些元素。每个字段或方法参数都生成 DependencyDescriptor。它保存需要的类型、注入点名称、是否必需和泛型信息。元数据可以缓存，但候选 Bean 仍要对当前注册表实时解析。

## 05｜resolveDependency 先区分立即获取与延迟获取

DefaultListableBeanFactory 的 resolveDependency 会先识别特殊需求。Optional 需要封装可有可无的结果。ObjectFactory、ObjectProvider 和常见 Provider 返回一个可以稍后查找的入口。支持懒解析的注入点，可以先拿到代理。其他需求才立即进入 doResolveDependency。数组、Collection、Map 和 Stream 还会收集多个候选。这些分支改变获取时机或结果形式，但底层仍然要按候选资格和类型规则找 Bean。

## 06｜先找 Primary，再看名称和 Priority，仍无法唯一就报错

doResolveDependency 会先按目标类型和 autowire candidate 资格收集候选。只有一个时可以直接选定。多个候选时，determineAutowireCandidate 先找 Primary。如果没有明确结果，就尝试用注入点名称匹配 Bean 名称。候选解析器还可以提供建议名称。然后才比较 Priority，数值越小优先级越高。最后还可能选唯一默认候选。如果必需注入点仍无法确定唯一对象，容器会抛出非唯一定义异常，不会随机挑一个。

## 07｜A 填充属性时请求 B，B 又请求尚未完成的 A

现在看一个字段注入循环。容器先实例化 A，进入属性填充后发现它需要 B。于是 getBean B 开始创建 B。B 的原始实例也出现后，它的注入点又需要 A。此时 A 还没有完成属性填充和初始化，所以不在完整单例缓存里。如果容器只能查完成对象，这里就只能再次创建 A，然后触发正在创建异常。早期引用机制正是为这个时间窗口提供有限的回路。

## 08｜完整单例、早期引用和引用工厂，分别对应三种状态

DefaultSingletonBeanRegistry 有三个关键存储角色。singletonObjects 保存已完成单例。earlySingletonObjects 保存已经生成的早期引用。singletonFactories 保存可以生成早期引用的 ObjectFactory。doCreateBean 在原始单例出现后、属性填充前登记这个工厂。B 回头请求 A 时，容器允许工厂调用 getEarlyBeanReference。Smart 实例化感知处理器因此能参与早期暴露。生成的引用再进入早期缓存，后续请求可以复用同一引用。

## 09｜构造器循环、prototype、代理不一致和 Boot 默认策略都会限制结果

早期引用并不能解决所有循环。构造器 A 和 B 互相依赖时，A 在原始实例出现之前就需要 B，根本没有可暴露的 A。prototype 不使用这套单例早期缓存。如果依赖方拿到 raw object，但最终 Bean 又被包装成另一个代理，Framework 默认也不接受这种不一致。Framework 底层允许循环引用的开关默认为 true。这个开关叫 allowCircularReferences。Spring Boot 的应用级开关则默认为 false。因此现代 Boot 应用默认会更早拒绝循环，促使代码重构。

## 10｜依赖注入的本质是描述需求、选定候选，并递归获取 Bean

现在把主线收回来。AutowiredAnnotationBeanPostProcessor 发现构造器、字段和方法注入点。DependencyDescriptor 把每个需求变成 BeanFactory 可理解的描述。resolveDependency 处理特殊类型，并搜集候选。多候选再按 Primary、名称和 Priority 等规则裁决。选定后，getBean 把依赖创建链串起来。早期单例引用只能在特定时序和开关下帮助部分字段或方法循环。下一集继续看 BeanPostProcessor，理解这些处理器怎样在 Bean 创建前后按类型和顺序介入。

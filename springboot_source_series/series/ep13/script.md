# Spring Boot 源码全流程 13｜条件注解如何决定配置是否生效

从两阶段判断到 ConditionalOnMissingBean 的退让逻辑

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜用户声明一个 Bean 后，Boot 为什么不再创建自己的默认实现

Spring Boot 经常提供默认 Bean。可是一旦用户声明了同类型实现，默认 Bean 就不再出现。这不是两个对象创建后再比较，也不是 Boot 覆盖了用户代码。自动配置进入解析链时，条件系统会读取当前元数据、类路径、Environment 和已经登记的 BeanDefinition。条件匹配，配置或 Bean 方法才继续注册；任一必要条件不匹配，就直接跳过。默认能力因此能随依赖出现，也能在用户接管时主动退让。

## 02｜读取条件、选择阶段、准备上下文、计算结果，再决定是否注册

先看完整流程。ConditionEvaluator 接收配置类或 Bean 方法的注解元数据。它先确认其中是否存在 Conditional，再收集对应的 Condition 实现并排序。随后只执行属于当前阶段的条件。ConditionContext 向条件提供注册表、BeanFactory 和 Environment。它还提供资源加载器和类加载器。每个 Condition 返回匹配或不匹配。只要当前阶段有一个必要条件不匹配，shouldSkip 就返回 true。当前配置或 Bean 方法不再进入后续注册。

## 03｜条件注解最终都由 @Conditional 连接实现类

Boot 提供 ConditionalOnClass 等条件注解。ConditionalOnMissingBean 也是其中之一。它们都是便于阅读的组合入口，并通过 Framework 的 Conditional 指向具体实现类。类路径条件交给 OnClassCondition。Bean 条件交给 OnBeanCondition。ConditionEvaluator 不需要认识每个 Boot 注解的业务含义。它只读取 Conditional 中声明的实现类，实例化并排序，然后调用 matches。这样，Framework 提供统一协议。Boot 在协议之上扩展类路径、属性、Bean 和 Web 应用等判断。

## 04｜配置类在解析阶段判断，Bean 方法在注册定义阶段判断

条件判断分成两个关键阶段。ConfigurationClassParser 处理配置类时，使用 PARSE_CONFIGURATION。此时可以根据注解和类路径决定是否值得继续展开一个配置类。配置类定义读取器写回定义时，使用 REGISTER_BEAN。Bean 方法和依赖注册表状态的条件会在这里判断。OnBeanCondition 明确要求注册阶段，因为它需要查看 BeanFactory 中已经处理的定义。两个阶段避免为了判断一个早期条件，就提前依赖尚未准备完整的容器信息。

## 05｜OnClassCondition 检查名称能否解析，不会扫描项目里的所有类

OnClassCondition 先从注解元数据取得必需类名。它使用当前 ClassLoader 判断名称能否解析。如果 ConditionalOnClass 要求的类缺失，结果就是不匹配。对于 ConditionalOnMissingClass，如果本不希望出现的类实际存在，同样不匹配。这里不是扫描所有业务类，而是检查注解列出的目标名称。配置类上的 Class 类型参数可以通过 ASM 元数据安全读取，避免为了判断条件就先加载自动配置类。也可以使用字符串 name 明确提供类名。

## 06｜SpringBootCondition 把布尔判断扩展成可解释的 ConditionOutcome

Boot 的条件实现通常继承 SpringBootCondition。它的 matches 不直接只算一个布尔值，而是调用 getMatchOutcome 得到 ConditionOutcome。Outcome 同时保存是否匹配和原因，例如找到了必需类，或者缺少某个 Bean。SpringBootCondition 会先记录日志。当 BeanFactory 可用时，它还会写入 ConditionEvaluationReport。记录完成后才返回 isMatch。这个设计让自动配置失败不只是静默消失。调试时还能追查究竟是哪条条件没有通过。

## 07｜OnBeanCondition 查询已经处理的定义，没有匹配 Bean 才允许默认定义注册

ConditionalOnMissingBean 最常见的用法，是放在自动配置的 Bean 方法上。如果注解没有显式指定类型、名称或注解，OnBeanCondition 就以这个 Bean 方法的返回类型作为目标。它查询 BeanFactory 当前已经处理的 BeanDefinition。没有符合条件的候选，MissingBean 才匹配，Reader 可以登记默认定义。如果用户定义已经存在，条件不匹配，默认定义直接跳过。这里比较的核心仍是注册信息，不需要先把两个业务对象都创建出来。

## 08｜类型、名称、注解、层级和候选资格共同决定 Bean 条件结果

Bean 条件并不只是检查一个名称。注解可以按类型、Bean 名称或 Bean 上的注解查询。search 决定只看当前 BeanFactory，还是把父工厂也纳入。parameterizedContainer 还能识别容器泛型中的目标类型。对于 MissingBean，非 autowire candidate 的定义不会阻止默认实现。非 default candidate 也不会阻止。被 ignored 或 ignoredType 指定的类型同样会被排除。这些规则让退让逻辑针对真正可作为默认依赖的候选，而不是注册表里任何同类型条目。

## 09｜MissingBean 只看已处理定义，因此配置顺序会影响判断

这里有一个重要边界。ConditionalOnMissingBean 只能看到当前已处理的 BeanDefinition。它不能预知未来还会登记什么。因此，Boot 的官方说明建议把它用于自动配置。如果另一个自动配置可能提供候选 Bean，就要确保提供者先运行。依赖 MissingBean 的配置应排在后面。上一集看到的 before、after 和排序元数据，在这里就产生实际意义。顺序错误可能让两个默认定义都误以为目标还不存在。

## 10｜条件决定定义是否进入注册表，下一步才轮到 Bean 创建

现在把主线收回来。组合条件注解通过 Conditional 接入 ConditionEvaluator。配置解析和 Bean 定义注册使用不同阶段。OnClassCondition 根据明确的类名检查类路径，OnBeanCondition 根据当前注册表判断 Bean 条件。SpringBootCondition 把结果和原因记录到 ConditionEvaluationReport。调试日志或启动报告能验证哪些配置命中、哪些被跳过。条件阶段结束时，得到的仍然是是否登记 BeanDefinition 的决定。下一集进入 getBean 和 doCreateBean，看一份获准登记的定义怎样真正变成对象。

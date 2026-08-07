# Spring Boot 源码全流程 16｜BeanPostProcessor 与代理入口

从处理器注册到初始化前后增强

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜同一个普通对象，为什么进入容器后会多出生命周期和代理能力

一个普通业务类放进 Spring 容器后，可以使用 PostConstruct。它可以被自动注入，还可能在调用方法时经过事务或日志增强。业务类本身却没有写这些框架代码。关键在 BeanPostProcessor。它不是某一个固定组件，而是一类容器扩展接口。容器创建 Bean 时，会让已经注册的处理器依次查看当前对象。处理器可以执行回调，也可以把当前引用替换成包装对象。

## 02｜先注册处理器，再让每个 Bean 依次经过创建、填充和初始化链

先看完整流程。refresh 前半段先从 BeanDefinition 中找到 BeanPostProcessor。容器按规则排序，再把它们注册到 BeanFactory。之后创建普通 Bean。构造完成得到原始对象，属性填充解决依赖。进入 initializeBean 后，容器先执行 Aware。然后调用初始化前处理器，接着执行初始化方法，最后调用初始化后处理器。每一站的返回对象都会传给下一站。链尾的引用，才是容器准备对外暴露的 Bean。

## 03｜refresh 先运行工厂处理器，再登记拦截 Bean 创建的处理器

回到 refresh 主线。容器先执行 BeanFactoryPostProcessor。因为它们处理的是 BeanDefinition 和工厂。随后 registerBeanPostProcessors 把对象处理器登记进 BeanFactory。消息源、事件广播器和上下文特有组件在后面准备。剩余非懒加载单例，最后才集中创建。对应的方法是 finishBeanFactoryInitialization。所以大多数业务 Bean 出现之前，处理器链已经就位。这也解释了工厂处理器和 Bean 处理器不能混成一个概念。

## 04｜处理器按优先级分批注册，内部处理器最后再排一次

PostProcessorRegistrationDelegate 先按类型取得所有处理器名称。实现 PriorityOrdered 的处理器先实例化、排序并注册。实现 Ordered 的排在下一批。没有顺序接口的处理器随后注册。内部处理器还会统一排序，并重新登记到链尾。这里的内部类型叫 MergedBeanDefinitionPostProcessor。ApplicationListenerDetector 最后加入。源码特意保留多轮扫描，避免提前实例化错误的一批处理器。直接向 BeanFactory 编程式添加时，只看注册次序，不重新解释这些排序接口。

## 05｜每个回调接收上一站的结果，再把自己的结果交给下一站

BeanPostProcessor 的两个基础方法都接收 bean 和 beanName。BeanFactory 从当前引用开始，依次调用列表中的处理器。处理器可以原样返回，也可以返回包装对象。后一种情况下，下一个处理器看到的是新引用。它看到的已经不是最初对象。如果某个处理器返回 null，当前阶段会停止继续调用，并保留上一个非空结果。这是一条对象引用的传递链。并不是所有处理器各自拿一份原始对象并行工作。

## 06｜初始化前回调发生在属性填充和 Aware 之后，初始化方法之前

initializeBean 先调用 Aware 方法。随后，只要定义不是 synthetic，就进入 postProcessBeforeInitialization。此时属性已经填好，对象可以使用依赖。InitializingBean 和自定义 init 还没有执行。生命周期注解处理器会提前缓存相关元数据。对应源码类是 InitDestroy 注解处理器。它在初始化前回调中执行检测到的初始化方法。常见的 PostConstruct 就沿着这类机制进入生命周期。可见，初始化前增强不等于创建代理。它也可以完成一次有明确时序的普通回调。

## 07｜初始化完成后，处理器仍可返回另一个引用作为容器中的 Bean

初始化方法执行完后，容器进入 postProcessAfterInitialization。BeanPostProcessor 接口允许这里返回原始对象的包装。假设处理器返回代理，单例缓存和后续依赖通常会拿到代理引用。真正的业务调用，再由代理转交给目标对象。因此业务类无需主动调用框架。这里先只建立入口概念：after 回调提供了替换最终引用的机会。哪些 Bean 需要代理，匹配哪些 Advisor，以及选择哪种代理，下一集再完整展开。

## 08｜不同子接口把观察点扩展到实例化、属性填充、定义合并和销毁阶段

基础 BeanPostProcessor 只定义初始化前和初始化后。Framework 还提供更细的子接口。合并定义处理器可以基于 BeanDefinition 缓存元数据。实例化感知处理器能在实例化前尝试短路。它也能在对象出现后、属性填充前介入。Smart 子接口还能预测类型。它可以提供候选构造器和早期引用。销毁感知子接口则在销毁前回调。上一集看到的注入和早期引用，正是这组扩展点的具体用途。

## 09｜处理器依赖若过早拉起普通 Bean，那个 Bean 可能错过完整处理链

还有一个容易忽略的启动陷阱。BeanPostProcessor 自己也是 Bean，注册它之前必须先实例化它。如果处理器又立即依赖普通业务 Bean，业务 Bean 会在处理器链尚未完整时提前创建。它可能错过后续处理，甚至无法自动代理。注册委托会临时加入 BeanPostProcessorChecker。发现这种对象时，它会记录 not eligible for all BeanPostProcessors 的警告。接口文档也建议，通过配置类声明处理器时优先使用静态 Bean 方法，并尽量减少依赖。

## 10｜Bean 增强的核心，是按顺序让当前引用经过一组明确的生命周期扩展点

现在把主线收回来。refresh 先发现、排序并注册 BeanPostProcessor。普通 Bean 创建后完成属性填充，再进入 initializeBean。初始化前处理器、初始化方法和初始化后处理器依次接力。每一步都把当前引用交给下一步。专用子接口还把扩展点延伸到实例化、定义合并、早期引用和销毁。Spring 因此能在不改业务类源码的前提下组织多种容器能力。下一集进入 AbstractAutoProxyCreator。我们继续看 Advisor 匹配怎样把这个入口真正变成 AOP 代理。

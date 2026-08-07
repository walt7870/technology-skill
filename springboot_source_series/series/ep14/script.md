# Spring Boot 源码全流程 14｜Bean 创建生命周期源码

从 getBean 进入实例化、属性填充与初始化

版本基线：Spring Boot 4.1.0 / Spring Framework 7.0.8 / Java 25

## 01｜BeanDefinition 只是创建档案，还不是可用的 Bean

前面几集已经把配置类和 Bean 方法变成 BeanDefinition。但定义只是创建档案，容器还没有拿到一个可直接使用的业务对象。它还要选择构造器或工厂方法，创建原始实例，填入依赖，执行初始化回调，并让 BeanPostProcessor 参与。最终返回的甚至可能是包装后对象。本集先看清整条创建生命周期。

## 02｜查缓存、读定义、造实例、填属性、初始化，最后暴露 Bean

先把流程放到一张图上。getBean 是对外查找入口。它先查单例缓存。如果没有现成对象，就读取合并后的定义，并先处理显式依赖。进入创建后，容器先实例化，再填充属性，然后执行初始化链。处理器可能返回包装后引用。单例创建成功后才进入完整单例缓存。这张图是后面所有方法名的定位坐标。

## 03｜preInstantiateSingletons 遍历定义，getBean 才是通用创建入口

上一张 refresh 地图里，有一个完成 BeanFactory 初始化的动作。它会调用 preInstantiateSingletons。DefaultListableBeanFactory 遍历定义名称，对非抽象单例触发预实例化。这是启动期批量创建的来源。运行期主动查找某个 Bean，或者解析另一个 Bean 的依赖，也会进入 getBean 体系。因此预创建和按需创建不是两套生命周期。它们最终都汇入 doGetBean。

## 04｜doGetBean 先查单例缓存，命中就不会重复创建

AbstractBeanFactory 的 getBean 很薄，主要工作在 doGetBean。它先把别名和 FactoryBean 前缀等输入转成标准 beanName，然后查单例缓存。已完成的单例可以直接返回，正在创建时也可能查到早期引用。只有未命中时，它才继续找合并定义，检查定义状态，并处理 dependsOn。最后再根据 singleton、prototype 或自定义 scope 进入对应创建分支。

## 05｜createBean 允许实例化前短路，否则才进入 doCreateBean

单例分支会把实际创建动作交给 createBean。createBean 先解析 Bean 类。然后，实例化感知处理器获得一个前置扩展点。如果处理器直接返回对象，默认的 doCreateBean 不再执行，这是一条短路。只有处理器返回 null，才进入标准创建流程。所以 createBean 和 doCreateBean 不是两个可随意互换的名字。前者保留整体拦截点，后者才负责标准生命周期。

## 06｜createBeanInstance 在 Supplier、工厂方法和构造器之间选择

doCreateBean 先调用 createBeanInstance。它不是固定执行无参构造器。定义如果提供 InstanceSupplier，就从 Supplier 取实例。如果指定工厂方法，就走工厂方法解析。否则它会让处理器提供候选构造器，并结合构造参数决定是否自动注入。没有特殊要求时才使用默认构造。此时只是原始 Java 对象出现，不代表它已经填好所有依赖。

## 07｜实例化之后，依次处理定义、填充属性、初始化和销毁登记

现在看 doCreateBean 的骨架。拿到原始实例后，它先调用合并定义后处理器。这类处理器的接口名是 MergedBeanDefinitionPostProcessor。对允许循环引用、且正在创建的单例，还会登记一个早期引用工厂。然后 populateBean 填充属性和依赖，initializeBean 执行初始化链。完成后再校验最终暴露引用，并根据定义登记销毁适配器。早期引用的缓存细节和边界，下一集再展开。

## 08｜populateBean 让注入处理器参与，最后才应用属性值

populateBean 的名字容易让人以为它只是把几个属性值拷贝进去。实际上，实例化感知处理器会先收到一个回调。这个回调叫 postProcessAfterInstantiation。传统的 byName 或 byType 自动装配也会在这里补充属性值。接着 postProcessProperties 让注解注入处理器解析字段和方法注入点。最后 BeanWrapper 才应用整理后的 PropertyValues。因此实例化和依赖注入是前后两个阶段。注入点怎样选候选 Bean，留到 EP15。

## 09｜initializeBean 先回调 Aware，再经过前处理、init 和后处理

属性填充完成后，initializeBean 按固定顺序工作。它先处理三个工厂内部 Aware 回调。前两个是 BeanNameAware 和 BeanClassLoaderAware。第三个是 BeanFactoryAware。然后执行 BeanPostProcessor 的初始化前回调。接着调用 InitializingBean 的 afterPropertiesSet。之后再执行定义里的自定义 init 方法。最后经过初始化后回调。每一轮处理器都可以返回当前对象的新包装。所以容器最终暴露的 Bean，不一定就是第一步创建的原始实例。

## 10｜完整单例进入缓存，销毁回调被登记，getBean 才返回

现在把主线收回来。getBean 先查缓存，未命中才读定义并选择作用域。createBean 保留实例化前短路，doCreateBean 再按顺序实例化、填充属性和初始化。成功后，单例进入完整缓存，以后查找可以直接复用。销毁回调只在此时登记，真正执行要等容器关闭。这条流程里还有一块关键细节：属性填充时如何选择依赖，循环引用又为什么有时能解、有时不能。下一集专门拆解。

#!/usr/bin/env bash
set -euo pipefail

ROOT="/Users/niu/project/AI/技术科普/springboot_source_series"
WRAPPER="/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct"
COOKIES="/Users/niu/project/AI/技术科普/git-science/publish_bilibili/cookies.json"
LOG_DIR="$ROOT/publish_bilibili/logs"
INTERVAL_SECONDS=90
TAGS="SpringBoot,Spring源码,Java,后端开发,编程,源码分析"
COMMON='《Spring Boot 源码全流程》共 20 集，基于 Spring Boot 4.1.0、Spring Framework 7.0.8 与 Java 25，从 SpringApplication.run() 出发，沿配置、容器、Bean、自动配置、AOP、事务、WebServer 和 Spring MVC 请求链逐层展开。每集围绕一个具体问题，把运行现象、核心类和真实方法调用放在同一条源码路径中说明。'

titles=(
  "Spring Boot 源码全流程 01｜一个应用是怎样启动起来的"
  "Spring Boot 源码全流程 02｜run 方法如何编排启动"
  "Spring Boot 源码全流程 03｜容器未创建，启动事件为何已发生"
  "Spring Boot 源码全流程 04｜同一配置写四遍，最终听谁的"
  "Spring Boot 源码全流程 05｜Spring Boot 怎样找到配置文件"
  "Spring Boot 源码全流程 06｜同一段 main 为何启动三种容器"
  "Spring Boot 源码全流程 07｜Bean 未创建，容器先登记了什么"
  "Spring Boot 源码全流程 08｜refresh 怎样把定义变成可用容器"
  "Spring Boot 源码全流程 09｜BeanFactory 创建 Bean 前的准备"
  "Spring Boot 源码全流程 10｜配置类怎样变成 BeanDefinition"
  "Spring Boot 源码全流程 11｜一个配置类怎样递归展开"
  "Spring Boot 源码全流程 12｜自动配置从哪里来"
  "Spring Boot 源码全流程 13｜自动配置为何会退让"
  "Spring Boot 源码全流程 14｜Bean 是怎样造出来的"
  "Spring Boot 源码全流程 15｜Spring 怎样找到要注入的 Bean"
  "Spring Boot 源码全流程 16｜Spring 怎样增强一个 Bean"
  "Spring Boot 源码全流程 17｜一个 Bean 怎样变成代理"
  "Spring Boot 源码全流程 18｜Transactional 怎样生效"
  "Spring Boot 源码全流程 19｜8080 是怎样监听起来的"
  "Spring Boot 源码全流程 20｜请求怎样进入 Controller"
)

descs=(
  '一个磁盘上的 Spring Boot 工程，为什么执行 SpringApplication.run() 后就能读取配置、创建对象、监听端口并响应请求？本集先建立完整启动地图，讲清 Environment、BeanDefinition、Bean、ApplicationContext、refresh 与 WebServer 各自处在什么位置。'
  '从 SpringApplication.run() 入口顺着真实调用顺序，拆解 BootstrapContext、监听器、Environment、ApplicationContext、refresh、Runner 与 ReadyEvent。看懂 Boot 如何把多个阶段编排成一条可失败、可观测、可扩展的启动主线。'
  'ApplicationContext 尚未创建时，Spring Boot 为什么已经能够发布 starting、environmentPrepared 等事件？本集追踪 SpringApplicationRunListeners、EventPublishingRunListener 与早期事件缓存，说明启动阶段如何向外暴露扩展点。'
  '命令行、系统属性、环境变量和配置文件同时提供 server.port 时，最终值怎样确定？本集讲清 Environment、PropertySource、配置源顺序、宽松绑定，以及 prepareEnvironment() 怎样在 Bean 创建前完成配置准备。'
  'application.yml 并不是被一次性读取的。本集沿 ConfigDataEnvironmentPostProcessor、位置解析、资源加载、Profile 激活和 PropertySource 合并，解释包内外配置、prod 文件以及 location 参数怎样共同决定最终结果。'
  '普通任务、Spring MVC 与 WebFlux 都调用同一个 run()，为什么会得到不同的 ApplicationContext？本集追踪 WebApplicationType 判定、ApplicationContextFactory 选择与 prepareContext()，区分创建容器外壳和真正 refresh 的边界。'
  'Spring 为什么不在加载主类时立刻创建所有 Bean？本集从 prepareContext() 和 SpringApplication.load() 进入，讲清 BeanDefinition、BeanDefinitionRegistry、统一加载器与主配置类注册，建立“先登记定义、后创建对象”的准确模型。'
  '进入 AbstractApplicationContext.refresh() 前还主要是 BeanDefinition，返回后为什么已经能取得 Bean、处理事件并启动生命周期组件？本集总览 refresh 的十三个关键动作，明确处理器注册、基础设施建立、单例创建和完成刷新的先后关系。'
  'prepareBeanFactory() 不创建业务 Bean，却决定后续对象如何理解表达式、资源、Aware 回调和特殊依赖。本集拆解类加载器、表达式解析器、ApplicationContextAwareProcessor、ResolvableDependency 与默认基础设施的安装过程。'
  '容器最初只有主配置类的一份定义，为什么 refresh 途中会展开出大量 BeanDefinition？本集追踪 invokeBeanFactoryPostProcessors()、ConfigurationClassPostProcessor、配置模型解析和定义写回，说明工厂后处理器如何在对象创建前修改图纸。'
  '@ComponentScan、@Import、@Bean 和 DeferredImportSelector 为什么会把一个配置类递归扩展成完整定义集合？本集沿 ConfigurationClassParser 的解析链，说明扫描、导入、配置方法和去重校验如何协同工作。'
  '引入一个 Web Starter 后，MVC、JSON 和服务器配置为什么会自动进入容器？本集从自动配置入口追到 AutoConfigurationImportSelector、.imports 候选、过滤与排序，解释自动配置只是候选配置类进入普通配置解析链的机制。'
  '用户自己声明一个 Bean 后，框架默认 Bean 为什么会自动退出？本集追踪 ConditionEvaluator、SpringBootCondition、OnClassCondition 与 OnBeanCondition，讲清条件判断阶段、BeanDefinition 搜索范围和 ConditionalOnMissingBean 的覆盖逻辑。'
  'BeanDefinition 最终怎样变成可以使用的 Java 对象？本集沿 getBean()、doGetBean()、createBean() 与 doCreateBean()，拆解实例化、提前暴露、属性填充、初始化、销毁登记和单例缓存写入的完整生命周期。'
  '字段、方法和构造器上的依赖，Spring 怎样从候选 Bean 中确定唯一对象并完成注入？本集讲清 AutowiredAnnotationBeanPostProcessor、DependencyDescriptor、类型匹配、Qualifier、Primary，以及三级缓存能解决和不能解决的循环依赖边界。'
  '一个普通业务对象为什么能在不修改源码的情况下获得 AOP、事务等增强能力？本集从 BeanPostProcessor 的注册和执行顺序出发，追踪初始化前后回调、InstantiationAware 扩展点与自动代理创建器的接入位置。'
  '带有切面的业务 Bean 在什么时候被替换成代理对象？本集追踪 AbstractAutoProxyCreator、Advisor 搜索与匹配、ProxyFactory，以及 JDK 动态代理和 CGLIB 的选择过程，并解释自调用为什么绕过代理。'
  '方法上的 @Transactional 怎样变成一次真实的开启、提交或回滚操作？本集沿事务 Advisor、TransactionInterceptor、PlatformTransactionManager 与连接资源绑定链路，解释传播行为、异常回滚以及常见事务失效原因。'
  '内嵌 Tomcat 是在什么时候创建并真正绑定 8080 端口的？本集追踪 ServletWebServerApplicationContext.onRefresh()、WebServerFactory、TomcatWebServer 初始化、Lifecycle 启动和 WebServerInitializedEvent，区分服务器对象创建与端口开始监听。'
  '浏览器发来的请求怎样从 DispatcherServlet 找到具体 Controller 方法，再变成 JSON 响应？本集沿 HandlerMapping、HandlerExecutionChain、HandlerAdapter、参数解析、方法调用、返回值处理和异常解析，走完一次 Spring MVC 请求的完整链路。'
)

mkdir -p "$LOG_DIR"

for index in "${!titles[@]}"; do
  ep=$((index + 1))
  printf -v ep2 "%02d" "$ep"
  title="${titles[$index]}"
  desc="${descs[$index]}"
  video="$ROOT/outputs/springboot-source-ep${ep2}.mp4"
  cover="$ROOT/publish_bilibili/covers/ep${ep2}.jpg"

  current="$($WRAPPER -u "$COOKIES" list --max-pages 4 2>&1)"
  if grep -Fq "$title" <<<"$current"; then
    printf '[SKIP] EP%s already exists: %s\n' "$ep2" "$title"
    continue
  fi

  printf '[UPLOAD] EP%s %s\n' "$ep2" "$title"
  if ! "$WRAPPER" -u "$COOKIES" upload \
      --submit web --copyright 1 --tid 231 \
      --cover "$cover" \
      --title "$title" \
      --desc "$desc

$COMMON" \
      --dynamic "Spring Boot 源码全流程 EP${ep2}：${title#*｜}" \
      --tag "$TAGS" \
      --no-reprint 1 \
      "$video" >"$LOG_DIR/ep${ep2}.log" 2>&1; then
    printf '[STOP] EP%s upload command failed.\n' "$ep2"
    sed -n '1,200p' "$LOG_DIR/ep${ep2}.log"
    exit 1
  fi

  # 稿件列表可能有数秒级入库延迟。这里只查询，不自动重传。
  sleep 8
  verified="$($WRAPPER -u "$COOKIES" list --max-pages 1 2>&1)"
  result_line="$(grep -F "$title" <<<"$verified" || true)"
  if [[ -z "$result_line" ]]; then
    printf '[STOP] EP%s submission could not be verified; no retry.\n' "$ep2"
    exit 2
  fi
  printf '[VERIFIED] %s\n' "$result_line"

  if (( ep < 20 )); then
    printf '[WAIT] %s seconds before next submission.\n' "$INTERVAL_SECONDS"
    sleep "$INTERVAL_SECONDS"
  fi
done

printf '[DONE] EP01-EP20 processing finished.\n'

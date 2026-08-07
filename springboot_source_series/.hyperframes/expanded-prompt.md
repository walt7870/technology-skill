# Spring Boot 源码全流程 EP01–EP04 制作展开

## 样片目标与视觉身份

以 Spring Boot 4.1.0、Spring Framework 7.0.8、Java 25 为固定源码基线，制作两集 1920×1080、30fps 的横屏技术科普。背景使用 `#101820`，面板使用 `#172A33`，主文字 `#F3F7F6`，次文字 `#AAB9BC`；Spring 主绿 `#6DB33F` 表示 Boot 编排，调用链蓝 `#4E8FCC` 表示 Framework 机制，当前步骤黄 `#F2C14E` 表示正在执行，失败分支珊瑚 `#EE6C5D` 表示异常路径。中文使用 PingFang SC / Noto Sans CJK SC，源码使用 SF Mono。

## 总体节奏

`hook-BUILD-map-breathe-drill-down-PEAK-failure-resolve`

各集从片名页单向进入第一张内容页，再以具体启动现象建立问题，不使用课程制作过程叙述。顶部轻量元信息保持稳定，主内容使用全宽对称安全区，并随语义时间轴切换到当前方法、对象或事件。片名页使用一次实色横向揭幕；正文场景主要采用 0.45 秒推移，从 Boot 编排进入 Framework `refresh()` 时使用一次更明显的章节遮罩。

## 全局规则

- 每场包含背景网格或幽灵类名、主机制图、当前步骤标记和版本坐标，形成背景、中景、前景三层。
- 环境动效只保留一种有语义的调用脉冲或代码光标；不使用穿过内容区的扫描线。
- 不设置常驻左侧目录，集数、章节和场景序号统一放入顶部轻量元信息区。
- 片名页到正文页只执行一次主转场；正文在遮罩移开前保持稳定最终布局，不叠加子元素透明度重置。
- 标题至少 52px，正文至少 24px，类名与方法名至少 20px。
- 字幕使用真实 Edge TTS SRT 语义时间，最多两行，每行不超过 36 字。
- 进入动画使用不同方向、不同速度和至少三种 ease；场景切换前不清空内容。
- 所有连接线位于节点背后，类名和方法名不被连线穿过。

## EP01｜一个 Spring Boot 应用是怎样启动起来的

叙事节奏：`familiar-hook → plain-overview → concrete-request → config-vocabulary → object-vocabulary → responsibility → source-entry → evidence → route-resolve`。前三场不要求观众理解任何 Spring 源码类名；先回答“启动到底在干什么”，再用两场把通俗动作分批翻译成源码术语，每场最多引入两个主要新概念。

小白理解门禁：

- 只假设观众知道 Java 类、`main` 方法和浏览器访问接口；不假设知道 Spring 容器、Bean、IoC、MVC 或生命周期。
- “组件”第一次出现时，必须说明它是项目中承担某种工作的类，例如接收请求、处理业务或读取数据。
- “容器”第一次出现时，必须说明它不是 Docker，而是 Spring 用来创建、保管并连接 Java 对象的运行空间。
- 任何英文类名第一次出现时，必须同屏给出“中文作用 + 本集具体例子”，不得只显示名称。
- 全集用 `GET /users/1` 作为贯穿例子：配置决定端口和数据库，请求入口负责接收，业务对象与数据对象被创建并连接，WebServer 最后监听端口。

正规科普片结构：

- 片头不使用“大家好”或“这一集我们来讲”，而是以可观察现象建立悬念，再给出系列名与本集标题。
- 正文入口明确告诉观众“这个问题要怎样被解开”，但不使用课程提纲或制作语言。
- 片尾回答片头问题，重现四阶段模型，再将下一步精确落到 `SpringApplication.run`，不以空泛口号或突然黑屏结束。

片头节奏与完整口播：

- `0:00–0:03.2` 片名页：`Spring Boot 源码全流程` / `EP01 一个应用是怎样启动起来的`，旁白自然开始，不另起高音量片头音效。
- `0:03.2–0:03.75` 实色片名页向左揭开第一张内容页，正文不执行分层透明度重置。
- `0:03.75` 后只保留第一张内容页，不再回插片名页；顶部显示系列与场景元信息。
- 口播：“一个 Spring Boot 项目，在启动前，只是磁盘上的代码、配置文件和依赖。点击运行几秒后，它却能监听端口、连接数据库，并响应浏览器发来的请求。看似只执行了一行 `SpringApplication.run`，这几秒里，应用究竟完成了哪些准备？要读懂启动源码，需要先看清这条由静态工程变成运行服务的完整路径。”
- 最后一句落在四阶段地图的起点，直接衔接场景 2，不再重复提问。

### 场景 1：从按下运行到接口可访问

- 概念：观众只需要识别一个日常动作：运行启动类，看到日志，然后访问接口。先明确一个最基本的区别：磁盘上的 `.java`、`.class` 和配置文件只是静态材料，它们不会自己接收网络请求。启动的结果，是启动一个 Java 进程，把这些材料变成一个正在运行、可以接收请求的服务。
- 氛围：熟悉的开发现场，先让人站稳，不用源码术语制造门槛。
- 深度：BG 是慢速上滑的启动日志和网格；MG 是“启动前 / 启动中 / 可访问”三幅连续状态；FG 是运行按钮、端口就绪指示和一次 HTTP 请求。
- 编排：运行按钮 DROPS，日志 CASCADE，端口指示 FILLS，请求线 DRAWS 到服务。
- 转场：请求线向右延伸，0.45 秒 `power2.inOut` 带入整体流程。

### 场景 2：启动的本质是把静态工程组装成运行中服务

- 概念：先给出最高层答案，不展开方法调用。启动要完成四件事：读懂外部配置；找到项目中负责接请求、处理业务和读数据的类；把这些类变成 Java 对象并建立依赖关系；最后打开网络监听，让外部请求真正进得来。“组件”只是对这些承担具体工作的类的简称。
- 氛围：像工厂总装线，动作明确，不用抽象类名。
- 深度：BG 是四段轨道和轻微脉冲；MG 是“读配置 → 找组件 → 造对象 → 开服务”四个大动作；FG 是输入文件、组件图标、对象连线和端口指示。
- 编排：四段依次 FILLS，当前段黄色保持，完成后回落为绿色；底部结果“可接收请求”最后 STAMPS。
- 转场：四段轨道竖向拉开，转为四层详细地图。

### 场景 3：用一次 `GET /users/1` 把四个阶段串起来

- 概念：不继续讲抽象列表，而是用一个具体请求回看启动。应用要在 `8080` 端口接收 `GET /users/1`，请求入口将它交给用户业务对象，业务对象再读取数据库。为了让这条路真正能跑，启动时必须先知道端口和数据库地址，找到这三类工作者，创建它们并连好关系，最后再开始监听端口。
- 氛围：一条可跟随的请求路线，用结果反推启动准备，让四阶段具有因果关系。
- 深度：BG 是 `application.yml` 中的端口和数据库配置；MG 是“接收请求的类 → 处理用户业务的类 → 读取数据的类”；FG 是 `GET /users/1`、`8080` 和返回的用户数据。此时不显示 Controller、Service、Repository 标签。
- 编排：配置值 FILLS，三个工作者 SLIDES 到位，依赖线 DRAWS，端口指示点亮后请求才 TRAVELS 通过整条路。
- 转场：四个准备动作保持位置，各自的 Spring 术语从下方对齐出现。

### 场景 4：先翻译“读配置”和“记下要创建的类”

- 概念：这一场只引入两个新词。“读出并整理配置值”对应 `Environment`，它不是操作系统环境，而是应用当前能查询到的有序配置集合；在例子中包含 `server.port=8080` 和数据库地址。“记下哪些类需要被创建、怎么创建”对应 `BeanDefinition`，它是对象说明书，还不是对象本身。
- 氛围：先收集材料、再登记制造说明，不让“配置值”和“Java 对象”混在一个概念里。
- 深度：BG 是 `application.yml` 与类注解轮廓；MG 是“配置来源 → Environment”和“类信息 → BeanDefinition”两条路；FG 同屏给出中文作用、具体值与“还未创建对象”标记。
- 编排：配置值 COLLECTS 进入 Environment，类信息 TYPES ON 到 BeanDefinition，“说明书 ≠ 对象”用黄色 STAMPS。
- 转场：BeanDefinition 像制造单一样向右滑动，进入真正的对象创建。

### 场景 5：再翻译“造对象”和“开服务”

- 概念：被 Spring 根据 BeanDefinition 创建并管理的 Java 对象叫 Bean。`ApplicationContext` 是用来保管 BeanDefinition 和 Bean、建立对象依赖并管理它们生命周期的 Spring 容器；这里的容器不是 Docker。当三个工作对象已经就位，`WebServer` 再监听 `8080` 端口，让 `GET /users/1` 请求可以进入应用。`WebServer` 在本场是结果标签，不展开实现类。
- 氛围：对象从说明书中被创建、连接、保管，然后服务对外开门。
- 深度：BG 是 BeanDefinition 轮廓和端口轨道；MG 是三个 Java 对象在 ApplicationContext 外壳内生成并连线；FG 是“Bean = 被 Spring 管理的 Java 对象”、“容器 ≠ Docker”和端口就绪指示。
- 编排：说明书 OPENS，对象 BUILDS，依赖线 DRAWS，ApplicationContext 外壳 CLOSES 形成管理边界，端口指示最后 FILLS。
- 转场：ApplicationContext 外壳向下展开为 Framework 执行层，上方接入 Boot 编排层。

### 场景 6：Spring Boot 负责组织，Spring Framework 负责容器机制

- 概念：当观众已经知道整体动作和基本词汇后，再解释 Boot 与 Framework 的分工。Spring Boot 负责决定启动顺序、选择合适的默认实现并把流程串起来，像启动总调度。Spring Framework 提供真正的对象创建、依赖连接、生命周期管理和请求分派机制。不在这里单独抛出 IoC、AOP、MVC 缩写。
- 氛围：两层系统图，强调合作而不是替代。
- 深度：BG 是模块坐标；MG 为 Boot 编排带与 Framework 执行带；FG 用三个实际任务线连接两层。
- 编排：Boot 层 DROPS，Framework 层 LIFTS，任务线从编排带 DRAWS 到执行带。
- 转场：任务线中的“启动容器”线加粗，带入关键分界。

### 场景 7：`refresh` 是从启动编排进入容器创建的分界

- 概念：只保留一个必须记住的源码坐标：前面在整理配置值、登记对象说明书并准备容器外壳；进入 `refresh` 后，才根据这些说明书创建 Bean，建立它们的关系，并在 Web 应用中启动 WebServer。不在这一场展开十三步细节。
- 氛围：明确的门槛和分水岭，让观众只带走一个定位点。
- 深度：BG 是调用栈轮廓；MG 左侧是“准备”，右侧是“真正启动容器”；FG 只突出 `refreshContext → refresh`。
- 编排：左侧准备项 CASCADE，调用箭头 PUNCHES 穿过分界，右侧三个结果 FILLS。
- 转场：调用箭头延伸成系列阅读路线。

### 场景 8：现在才展开源码阅读地图

- 概念：在已有整体模型上放置四条后续主线，但每条都用一句人话解释：`run` 把整个启动顺序串起来；`refresh` 让 Spring 容器真正开始工作；`doCreateBean` 说明一个被 Spring 管理的 Java 对象是怎样被创建的；`doDispatch` 说明一次 HTTP 请求是怎样找到处理方法的。类名只是地图坐标，不要求观众在本场记忆实现细节。
- 氛围：地图收束，观众知道每条源码线在整体启动中的位置。
- 深度：BG 保留四阶段启动图；MG 是四条阅读路线；FG 用当前即将进入的 `SpringApplication.run` 作为光标。
- 编排：四条路线按从启动到请求的顺序 DRAWS，`run` 路线最后 PULSES。
- 转场：地图轻微后退，证据面板从右侧接入。

### 场景 9：用运行现象验证这张地图

- 概念：回到观众能亲自观察的证据。日志告诉我们配置和 WebServer 是否就绪，断点告诉我们方法执行顺序，端口检查说明网络入口已打开，真实访问 `GET /users/1` 说明对象协作链可以工作。源码给出机制，运行现象证明这次实际走通。
- 氛围：从抽象地图回到可观察现象，建立“看懂并能验证”的安全感。
- 深度：BG 是启动时间轴；MG 是日志、断点、端口检查和真实请求；FG 是“配置可用 / 对象就位 / 端口开放 / 请求成功”四枚证据章。
- 编排：证据卡 CASCADE，时间轴 FILLS，四枚章按运行顺序 STAMPS。
- 转场：时间轴收拢回一条 `run → ready` 主线。

### 场景 10：带着整体模型进入 `SpringApplication.run`

- 概念：完整回答片头的“这几秒完成了什么”。只回收三个问题：启动要完成哪四类动作，这些动作对应哪些核心术语，`run` 在其中承担什么职责。下一集进入方法时，观众已经知道每一步为什么存在。
- 氛围：平稳收束，不再添加新类名。
- 深度：BG 是完整四阶段地图；MG 是通俗动作与源码术语的双层对照；FG 是 `SpringApplication.run()` 入口和一枚就绪指示。
- 编排：四阶段依次点亮，术语层轻微 LIFTS，`run()` 光标 types on 并停留。
- 完整片尾口播：“现在再看应用启动，主线已经清楚了。它先整理配置，再登记需要创建的类，随后由 Spring 容器创建并连接对象，最后启动 WebServer 对外监听。`Environment`、`BeanDefinition`、`ApplicationContext` 和 Bean，是这些动作在源码中的准确名称。`SpringApplication.run` 的职责，就是把这些阶段按正确顺序组织起来。接下来，我们沿着 `run` 方法的真实源码，从第一行开始，看这条启动主线怎样落到具体调用。”
- 片尾画面：口播前半段逐一点亮四阶段，中段将通俗标签与源码名称上下对齐，最后只保留 `SpringApplication.run()` 与下一章节点。结束帧保持 1.2 秒，显示系列名和“下一章：`run` 的启动编排”。
- 转场：口播结束后留 0.35 秒呼吸，再用 0.7 秒柔和淡出，保留完整地图到最后一帧，不直接黑屏。

## EP02｜SpringApplication.run 主流程

### 场景 1：一行 run 如何串起完整启动

- 概念：先让观众回到熟悉的启动类，看到 `SpringApplication.run(MyApplication.class, args)`。接着提出返回之前发生了什么，再沿 Boot 4.1 的真实方法顺序展开环境、上下文和 refresh。
- 编排：Java 入口打字出现，返回值从右侧接入，方法体在中间展开。

### 场景 2：Startup 与关闭钩子

- 概念：Boot 4.1 首先创建 Startup 计时对象，并在配置允许时启用关闭钩子追加。版本差异被明确标注。
- 编排：计时器启动，关闭钩子在 JVM 边缘固定。

### 场景 3：BootstrapContext 与 RunListeners

- 概念：正式 ApplicationContext 尚未创建，早期对象先放入 BootstrapContext；监听器从最早阶段接收事件。
- 编排：临时容器先出现，监听器沿外圈挂载，starting 信号发出。

### 场景 4：Environment 准备

- 概念：命令行、系统属性和 ConfigData 在上下文创建前汇入 Environment。配置顺序会影响后续 BeanDefinition。
- 编排：多个 PropertySource 汇入有序栈，environmentPrepared 在栈完成后点亮。

### 场景 5：创建 ApplicationContext

- 概念：ApplicationContextFactory 根据应用类型选择上下文；Servlet、Reactive 和非 Web 不是同一个容器实现。
- 编排：三路候选展开，当前 Servlet 路径被选中并生成上下文。

### 场景 6：prepareContext 与 load

- 概念：Environment、初始化器、监听器和主类 BeanDefinition 被装入上下文，但普通单例还没有完成创建。
- 编排：上下文壳体逐项接收输入，主类以 BeanDefinition 形式落库。

### 场景 7：refreshContext 跨入 Framework

- 概念：调用进入 `AbstractApplicationContext.refresh()`，BeanFactory 后处理器、BeanPostProcessor、单例实例化和 WebServer 随后发生。
- 编排：方法栈下钻，十三步骨架展开，当前段逐步点亮。
- 转场：章节强调遮罩。

### 场景 8：started、Runner、ready

- 概念：Started 在 Runner 之前，Ready 在 Runner 之后；就绪状态才表示可以接收流量。
- 编排：事件时间轴从左到右推进，Runner 占据中间门禁。

### 场景 9：失败路径

- 概念：任意启动异常进入 `handleRunFailure`，触发 failed，并交给失败分析和日志留下诊断证据。
- 编排：主链在异常点分叉，珊瑚色失败路径下沉到诊断卡。

### 场景 10：run 的可验证主链

- 概念：把源码行、事件顺序和运行现象重新对齐，形成下一集深入监听器机制的入口。
- 编排：十个步骤折叠为一条可读调用链，版本标签和源码路径固定在角落。
- 转场：最终淡出。

## EP03｜启动监听器与事件机制

叙事节奏：`phenomenon-hook → terminology-clarify → source-entry → dispatch-mechanism → early-events → context-handoff → broadcaster-switch → readiness-order → failure-proof → evidence-resolve`。

### 场景 1：容器之前已经发生的通知

- 概念：用日志和配置扩展早于 Bean 创建的可观察现象提出问题；观众先看到“为什么普通容器事件不够用”。
- 深度：BG 为启动时间刻度；MG 为 SpringApplication、早期监听器和尚未出现的 Context；FG 为 starting 与 environmentPrepared 信号。
- 编排：两个早期信号依次 DRAWS，Context 轮廓保持未激活；片名页使用一次实色横向揭幕进入本场。

### 场景 2：RunListener 与 ApplicationEvent

- 概念：把内部生命周期回调与对外事件对象分成上下两层，避免一开始就混淆接口和事件。
- 深度：BG 为同一条阶段轴；MG 为回调层与事件层；FG 为 EventPublishingRunListener 翻译箭头。
- 编排：回调层 TYPES ON，事件层 LIFTS，映射箭头逐项 DRAWS。

### 场景 3：spring.factories 装载入口

- 概念：解释它为什么不是普通 Bean，以及默认实现怎样在每次 run 时实例化。
- 深度：BG 为资源路径和版本坐标；MG 为三行真实注册片段；FG 高亮 EventPublishingRunListener。
- 编排：源码行 CASCADE，目标实现用黄色条 STAMPS。

### 场景 4：监听器集合与 StartupStep

- 概念：SpringApplicationRunListeners 统一遍历实现，并把同一阶段记录为 ApplicationStartup 步骤。
- 深度：BG 为多监听器队列；MG 为 doWithListeners 代码；FG 为 step start/end 测量括号。
- 编排：监听器节点依次 PULSES，测量括号从两端 CLOSES。

### 场景 5：refresh 之前的内部广播器

- 概念：Starting、EnvironmentPrepared、ContextInitialized 与 Prepared 由 initialMulticaster 传递。
- 深度：BG 为 refresh 门槛；MG 为六节点时间线；FG 为前三个事件和“Context 尚未 refresh”标记。
- 编排：时间线 FILLS，事件依次点亮，Context 创建节点只显示外壳。

### 场景 6：contextLoaded 的交接动作

- 概念：应用监听器被加入正式 Context，Prepared 事件随后发出，但 Bean 仍未完成创建。
- 深度：BG 为 Context 外壳；MG 为创建、初始化、加载定义、准备 refresh 四阶段；FG 为“BeanDefinition ≠ Bean”。
- 编排：监听器图标 SLIDES 进外壳，Prepared 标签最后 STAMPS。

### 场景 7：正式容器接管事件发布

- 概念：refresh 前使用 initialMulticaster，refresh 后使用 context.publishEvent；强调是同一通知链换运输工具。
- 深度：BG 为 refresh 分界；MG 为早期与正式两层广播路径；FG 为切换点。
- 编排：左侧路径 DRAWS 到分界，右侧路径从分界继续 DRAWS，不做透明度回闪。

### 场景 8：Started 到 Ready 的严格顺序

- 概念：上下文已刷新、进程存活、Runner 完成和接受流量是不同时间点。
- 深度：BG 为可用性状态带；MG 为六节点时间线；FG 为 Runner 门禁。
- 编排：Started 与 Liveness FILLS，Runner 保持黄色，完成后 Ready 与 Readiness 才依次点亮。

### 场景 9：失败通知的可靠性

- 概念：Context 不存在或不活跃时仍需发送 Failed，不能让诊断依赖一个损坏的容器。
- 深度：BG 为主启动链；MG 为珊瑚色异常分支；FG 为 LoggingErrorHandler 与原始异常保护标记。
- 编排：主链保持，异常分支向下 DRAWS，失败事件与错误处理器依次出现。

### 场景 10：注册位置决定能否收到事件

- 概念：用四个可验证事件回收全链，说明早期监听器必须预注册，后期事件才可由容器内监听器接收。
- 深度：BG 为完整事件时间线；MG 为 Starting、EnvironmentPrepared、Started、Ready 四张证据卡；FG 为下一章 Environment。
- 编排：证据卡按时间 STAMPS，最后 Environment 节点 PULSES 并保持到片尾。

## EP04｜Environment 与配置源准备

叙事节奏：`config-conflict → vocabulary-map → source-overview → initial-sources → binding-adapter → event-extension → config-data → priority-stack → startup-feedback → runtime-proof`。全集使用 `server.port` 冲突作为贯穿例子，先解释查询模型，再下钻方法与后处理器。

### 场景 1：四个端口值只能选一个

- 概念：展示 application.yml、环境变量、JVM 系统属性和命令行同时设置 `server.port`，用九零九零的最终结果建立问题。
- 深度：BG 为启动日志和网格；MG 为单一纵向配置栈；FG 为黄色命中框与 `9090 LISTENING`。
- 编排：各来源 CASCADE，命令行 STAMPS，命中结果 FILLS；片名页仅执行一次横向揭幕。

### 场景 2：Environment 与 PropertySource 的通俗模型

- 概念：Environment 是有序查询视图，PropertySource 是其中一层来源；同名属性以第一个命中为结果。
- 深度：BG 为配置键幽灵字；MG 为上下两层模型；FG 为 `getProperty(server.port)` 查询光标。
- 编排：来源层 SLIDES，查询光标 DRAWS，第一命中值 PULSES。

### 场景 3：prepareEnvironment 的全局顺序

- 概念：一次展示创建、configure、attach、environmentPrepared、移动默认值、绑定、转换与再次 attach，先建立地图再分解。
- 深度：BG 为方法栈轮廓；MG 为八节点横向主链；FG 为 `environmentPrepared` 当前节点。
- 编排：主链 DRAWS，当前节点 FILLS，已完成节点回落为绿色。

### 场景 4：StandardEnvironment 与 configurePropertySources

- 概念：系统属性和环境变量已在基础环境；Boot 将 defaultProperties 加到队尾，将命令行加到队首。
- 深度：BG 为 `ApplicationEnvironment extends StandardEnvironment`；MG 为有序配置栈；FG 为 `addFirst` 和 `addLast` 对照。
- 编排：底层两层 LIFTS，默认值 DROPS 到队尾，命令行 DROPS 到队首。

### 场景 5：ConfigurationPropertySources.attach

- 概念：它是动态适配视图，不是配置拷贝；为后续 Binder 提供规范配置名视图。
- 深度：BG 为底层 MutablePropertySources；MG 为适配器与绑定视图；FG 为 `server.port / SERVER_PORT` 命名对照。
- 编排：底层来源保持，适配器外壳 CLOSES，双写法向同一键 morphs。

### 场景 6：事件转成后处理时机

- 概念：EnvironmentPostProcessorApplicationListener 接住环境准备事件，从 spring.factories 装载并调用后处理器。
- 深度：BG 为事件时间刻度；MG 为三方时序图；FG 为监听器与后处理器的职责分界。
- 编排：事件 DRAWS，装载 CASCADE，`postProcessEnvironment` 返回线 DRAWS。

### 场景 7：Config Data 加入现有配置栈

- 概念：ConfigDataEnvironmentPostProcessor 通过 `processAndApply` 查找并应用配置数据，application.yml 只是 Environment 的一组来源。
- 深度：BG 为配置位置轮廓；MG 为五节点处理链；FG 为 `ConfigData EP` 黄色节点。
- 编排：处理链 FILLS，Config Data 节点 PULSES，新 PropertySource 最后 SLIDES 进配置栈。

### 场景 8：常用运行优先级

- 概念：用单一纵向栈显示命令行、JSON、系统属性、环境变量、Config Data 和默认属性。明确这是普通运行例子的简化栈。
- 深度：BG 为优先级标尺；MG 为六层栈；FG 为从上向下的查找光标。
- 编排：六层依次 CASCADE，光标 DRAWS，命令行层最后 STAMPS。

### 场景 9：配置反向决定启动行为

- 概念：`bindToSpringApplication` 将 `spring.main` 绑定到 ApplicationProperties，说明 Environment 在容器创建前已影响启动策略。
- 深度：BG 为后续 ApplicationContext 轮廓；MG 为六行源码；FG 为 `bindToSpringApplication` 当前行。
- 编排：源码 CASCADE，当前行 FILLS，三个后续启动选项从代码行向右 DRAWS。

### 场景 10：端口覆盖实验回收

- 概念：把配置文件、系统属性、命令行和实际监听端口对齐，用运行证据完成闭环并过渡到 EP05。
- 深度：BG 为启动时间线；MG 为四张证据卡；FG 为 `9090 LISTENING` 结果条。
- 编排：证据卡 CASCADE，最终端口 STAMPS，`processAndApply` 下一章光标 PULSES 并保持到片尾。

## 复用母题

- 顶部轻量集数、章节编号与当前位置。
- 顶部版本坐标 `BOOT 4.1.0 / FRAMEWORK 7.0.8 / JAVA 25`。
- `#6DB33F` 表示 Boot，`#4E8FCC` 表示 Framework，`#F2C14E` 表示当前执行。
- 代码光标、调用脉冲和完整链路位置图贯穿各集。

## 负面约束

- 不用过程旁白、面试措辞、无法辨认的源码截图和无语义粒子。
- 不把 Started 与 Ready 混为一谈。
- 不把 SpringApplicationRunListener 与 ApplicationListener 描述成同一种接口。
- 不把 refresh 前的事件误写成由正式 ApplicationContext 广播器发送。
- 不把 BeanDefinition 注册描述成 Bean 已实例化。
- 不把 Boot 自动配置描述成绕过 Spring 容器的魔法。
- 不引用未固定版本的源码行号作为永久事实。

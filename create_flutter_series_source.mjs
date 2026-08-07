import fs from "node:fs";
import path from "node:path";

const root = "/Users/niu/project/AI/技术科普";
const base = path.join(root, "flutter_deep_series");
const work = path.join(base, "work");
const outputs = path.join(base, "outputs");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function cleanItem(value) {
  return String(value).replaceAll("：", "、").replaceAll(":", "、");
}

function deepen(episode) {
  const groups = episode.scenes.map((scene) => {
    const [eyebrow, title, lead, , items = []] = scene;
    return { eyebrow, title, lead, items: items.map(cleanItem) };
  });
  const main = groups[0];
  const second = groups[1] || groups[0];
  const third = groups[2] || groups[0];
  const last = groups.at(-1) || groups[0];
  const mainItems = main.items.slice(0, 4).join("、");
  const secondItems = second.items.slice(0, 4).join("、");
  const thirdItems = third.items.slice(0, 4).join("、");
  const lastItems = last.items.slice(0, 4).join("、");
  return `

把这个主题放到一个真实应用里看，会更容易理解。假设正在做一个任务管理 App，它至少会有登录、任务列表、任务详情、编辑表单、离线草稿、消息提醒和发布配置。${main.title} 不是孤立知识点，它会影响这些页面如何组织、状态如何流动、异常如何暴露。只要项目开始多人协作，${mainItems} 这些边界就会从“理论概念”变成每天都会碰到的工程问题。

设计时可以按三步判断。第一步，看变化从哪里来：是用户输入、接口返回、本地缓存、系统事件，还是平台回调。第二步，看变化影响多大：只影响一个按钮、一个表单、一整页，还是整个应用。第三步，看失败时怎么恢复：能否重试，是否需要缓存兜底，是否要回滚 UI，是否要记录日志。用这三步检查，很多看起来复杂的问题都会落到清晰位置。

这里最常见的误区，是把能跑通当成设计完成。能跑通只说明 happy path 存在，不代表边界清楚。比如 ${secondItems} 如果没有被放进明确的职责层，后续加需求时就会出现重复代码、状态互相覆盖、日志难定位、线上问题难复现。Flutter 项目尤其容易在前期写得很快，后期因为边界不清而变慢。

更稳的写法，是先给每个能力一个最小闭环。页面要有加载、成功、空数据、失败四种状态；接口要有超时、鉴权、业务失败和解析失败；本地数据要有过期和迁移；组件要有普通、禁用、加载和错误态；发布要有环境、版本、签名和回滚记录。闭环不一定一开始就很复杂，但一定要可解释。

排查问题时，不要直接改代码。先把现象归类，再找证据。${third.eyebrow} 相关问题，可以先看 ${thirdItems}；${last.eyebrow} 相关问题，可以先看 ${lastItems}。有日志看日志，有 DevTools 看时间线，有测试跑测试，有构建产物看版本和配置。这样排查路径稳定，团队里其他人也能复现你的判断。

学习到更深一层，要能回答几个问题：为什么这里选择这种结构，而不是把逻辑写在页面里；为什么某些状态要局部管理，某些状态要跨页面共享；为什么某些工作必须在 dispose 里释放；为什么一个看似简单的列表会牵涉布局、图片、缓存和分页。能回答这些问题，说明已经从“会用 API”进入“理解工程设计”。

最后给自己一个检查清单：能不能画出这部分的运行链路；能不能说清楚关键对象的职责；能不能指出最容易出错的边界；能不能写一个最小可运行示例；能不能用日志、测试或 DevTools 证明自己的判断。Flutter 学习不应该停在记组件名，而要逐步形成这种证据化的工程习惯。`;
}

const episodes = [
  {
    no: 1,
    slug: "positioning-architecture",
    title: "Flutter 的定位：为什么它不是套壳 Web",
    theme: "从 Dart、Framework、Engine、Embedder 到平台能力，建立第一张全景图。",
    scenes: [
      ["定位", "Flutter 解决的是跨端一致体验", "不是把网页塞进手机，而是自己控制渲染与交互", "cards", ["跨平台：同一套 UI 模型", "自绘渲染：减少平台差异", "Dart：服务 UI 与异步", "Engine：负责绘制与文本", "Embedder：接入 iOS Android Web 桌面"]],
      ["分层", "四层模型决定工程边界", "应用代码写 Widget，真正落到屏幕要经过多层协作", "layers", ["应用层：业务与页面", "Framework：Widget Element RenderObject", "Engine：Skia/Impeller 文本与动画", "Embedder：平台窗口与输入", "平台：系统服务与硬件"]],
      ["场景", "什么时候适合 Flutter", "它擅长统一 UI 和多端交付，但不是所有项目都要用", "matrix", ["多端一致体验：适合", "复杂原生能力：谨慎评估", "高频动画：适合", "纯内容站：不一定优先", "团队已有 Dart 经验：收益更快"]],
      ["路线", "学习路线要从运行链路开始", "先知道一个页面如何被创建、更新和绘制，再补语法与插件", "flow", ["Dart 基础", "Widget 模型", "布局与状态", "网络与存储", "性能与发布"]],
    ],
    script: `很多人第一次接触 Flutter，会把它理解成“写一套代码，生成多个端”。这个理解只说对了一半。Flutter 真正有价值的地方，是它把 UI 描述、状态更新、布局计算、绘制合成、平台接入放进了一条相对统一的工程链路里。

它不是把一个网页套进 App，也不是简单调用原生控件拼页面。Flutter 应用大多数界面由 Dart 写成，界面用 Widget 描述，Framework 负责把 Widget 变成 Element 和 RenderObject，Engine 负责文本、图形、动画、合成，Embedder 再把这套能力接入 iOS、Android、Web、桌面这些平台。

所以理解 Flutter，不能只记住 StatefulWidget、setState、路由这些表层 API。更重要的是先建立一个分层模型：最上面是应用代码，放页面、组件、状态和业务流程；中间是 Flutter Framework，负责响应数据变化、计算布局、组织渲染对象；再往下是 Engine，处理图形绘制、文本排版、动画调度和资源管理；最底层是平台接入层，负责窗口、输入、生命周期、插件通道和系统能力。

这套设计带来的好处，是界面一致性很强。一个按钮、一段动画、一套主题，不需要在 Android 和 iOS 上分别调一遍。但代价也很清楚：如果业务重度依赖原生能力，例如复杂相机、蓝牙、地图、系统级后台任务，就要提前确认插件生态和原生接入成本。

从学习路径看，Flutter 不能只从语法开始。Dart 当然要学，但它服务的是这条 UI 工程链路。先知道一个页面是怎么被描述出来的，再知道它如何布局、如何重建、如何绘制，后面学状态管理、网络、缓存、动画、性能优化才不会散。

真正入门 Flutter 的标志，不是能照着教程写出一个列表页，而是能说清楚：数据变化时，哪些 Widget 会重新构建，布局约束怎么向下传递，尺寸怎么向上返回，为什么某些页面会卡顿，为什么某些插件要写原生代码。

这组内容会按这条主线推进：先搭建环境和第一个工程，再讲 Dart、Widget 三层模型、布局、状态、路由、接口、本地存储、动画、插件、性能、测试、发布，最后用一个完整项目路线把知识串起来。学完以后，目标不是只会写几个页面，而是能看懂 Flutter 项目的结构，能判断方案边界，也能把一个应用从开发推进到上线。`,
  },
  {
    no: 2,
    slug: "environment-dart-first-app",
    title: "环境、Dart 与第一个可运行 App",
    theme: "把 SDK、设备、IDE、项目结构和运行命令串成一条可复现链路。",
    scenes: [
      ["环境", "Flutter 环境不是只装 SDK", "设备、平台工具、IDE 和 doctor 输出都要闭环", "checks", ["Flutter SDK", "Dart SDK 随 Flutter 提供", "Android Studio / Xcode", "设备或模拟器", "flutter doctor"]],
      ["工程", "第一个项目先看目录职责", "lib 是入口，pubspec.yaml 管依赖和资源，平台目录承载原生壳", "repo", ["lib/main.dart", "pubspec.yaml", "android/", "ios/", "test/"]],
      ["运行", "运行链路要能解释每一步", "创建、拉依赖、启动设备、热重载、日志检查是一套动作", "flow", ["flutter create", "flutter pub get", "flutter run", "Hot Reload", "flutter logs"]],
      ["习惯", "新手最该养成可复现习惯", "环境问题先看 doctor，项目问题先看 pubspec 和日志", "matrix", ["环境异常：doctor", "依赖异常：pub get", "运行异常：logs", "界面异常：DevTools", "版本异常：channel"]],
    ],
    script: `Flutter 的第一步，不是急着写界面，而是把开发环境变成一条可复现链路。因为跨端框架最容易把问题混在一起：SDK 没配好、Android 工具链缺组件、iOS 签名没准备、模拟器不可用、依赖下载失败，看起来都像“项目跑不起来”。

一个稳定环境至少包含几件事。Flutter SDK 提供命令行和框架能力，Dart SDK 随 Flutter 一起提供；Android 侧需要 Android Studio、SDK、模拟器或真机；iOS 侧需要 Xcode、模拟器或真机；编辑器可以用 VS Code 或 Android Studio；最后用 flutter doctor 把缺项逐条消掉。

第一个项目可以用 flutter create 创建。创建后不要只盯着 lib/main.dart。pubspec.yaml 管依赖、资源、字体和版本；lib 放 Dart 代码；android 和 ios 是平台壳，后面做插件、签名、权限时会用到；test 放测试。理解这些目录，比背很多命令更重要。

运行时通常是 flutter pub get 拉依赖，flutter run 启动到设备。页面改动后可以用 Hot Reload 快速更新界面，如果改了初始化逻辑、平台配置或原生代码，可能需要 Hot Restart，甚至完全重启应用。新手要分清这三件事，否则会误以为代码没有生效。

Dart 在这里承担两类角色：一类是普通业务语言，写变量、函数、类、异步和错误处理；另一类是 UI 描述语言，大量 Widget 都是 Dart 对象。你会看到 build 方法返回一棵 Widget 树，这不是模板字符串，而是一组对象组合。

调试时也要形成顺序。环境类问题先看 flutter doctor；依赖类问题先看 pubspec.yaml 和 flutter pub get；运行异常看终端日志和 flutter logs；界面卡顿和重建问题进入 DevTools；平台权限、签名和插件问题再看 android、ios 目录。

第一个可运行 App 的价值，不在默认计数器页面本身，而在它让你看见工程入口：main 函数启动 runApp，MaterialApp 管主题和导航，页面由 Widget 组成，状态变化触发界面更新。把这条链路跑通，后面学布局、状态、路由和性能才有稳定落点。`,
  },
  {
    no: 3,
    slug: "dart-foundation-async",
    title: "Dart 基础、空安全与异步模型",
    theme: "理解 Dart 为什么适合 Flutter UI：类型、空安全、Future、Stream 与事件循环。",
    scenes: [
      ["语言", "Dart 是 Flutter 的工程语言", "它同时服务业务逻辑、UI 描述和异步事件", "cards", ["强类型但语法轻", "面向对象", "函数也是对象", "适合声明式 UI"]],
      ["安全", "空安全让错误提前暴露", "可空和非空类型边界清晰，减少运行期空引用", "checks", ["String", "String?", "late", "required", "?. 与 ??"]],
      ["异步", "Future 和 Stream 对应两类时间", "一次结果用 Future，连续事件用 Stream", "flow", ["async", "await", "Future", "Stream", "事件循环"]],
      ["实践", "UI 代码要管理异步生命周期", "请求回来时页面可能已经销毁，状态更新要有边界", "matrix", ["请求：Future", "输入：Stream", "取消：dispose", "错误：try/catch", "状态：mounted"]],
    ],
    script: `学 Flutter 必须补 Dart，但不需要一开始把 Dart 语言手册全部背完。最关键的是理解几组会高频出现在 Flutter 工程里的机制：类型、空安全、集合、异步、错误处理和对象组合。

Dart 是强类型语言，但写法比较轻。变量可以显式声明类型，也可以让编译器推断。类、构造函数、命名参数、可选参数在 Widget 代码里非常常见。Flutter 的很多组件构造函数都有大量命名参数，比如 child、children、padding、onPressed，这就是 Dart 语法和 UI 声明结合后的效果。

空安全是 Dart 现代版本的重要基础。String 和 String? 是不同类型，前者默认不能为 null，后者才表示可能为空。这样很多空引用问题会在编译阶段暴露。required 用来要求调用方必须传参，late 表示变量稍后初始化，?.、??、??= 用来处理可空值。写 Flutter 页面时，接口返回、路由参数、表单输入都可能为空，空安全能逼你把边界讲清楚。

异步是 Flutter 的日常。一次性异步结果通常用 Future，例如网络请求、读取本地文件、延迟任务；连续事件通常用 Stream，例如输入流、WebSocket、数据库监听、状态流。async 和 await 让异步代码看起来像顺序执行，但底层仍然是事件循环调度。

这里有一个很容易踩的点：异步结果回来时，页面可能已经被销毁。如果在 dispose 之后继续 setState，就会报错。因此在 StatefulWidget 中处理异步任务，要关注 mounted、取消订阅、关闭控制器。这个习惯比“会写 await”更重要。

错误处理也要尽早规范。网络请求不要到处直接 print，应该把异常转成业务可理解的失败结果。解析 JSON 时要考虑字段缺失、类型不匹配和兼容版本。Dart 的 try/catch、Result 风格封装、sealed class 或枚举状态，都可以让 UI 根据加载中、成功、失败、空数据这些状态稳定渲染。

学到这里，Dart 的目标就清楚了：它不是单独存在的一门语法课，而是为了让 Flutter 项目能安全表达界面、处理异步事件、组织状态和封装业务边界。`,
  },
  {
    no: 4,
    slug: "widget-element-renderobject",
    title: "Widget、Element、RenderObject 三层模型",
    theme: "掌握 Flutter 最核心的运行时心智模型，理解重建和渲染不是一回事。",
    scenes: [
      ["三层", "Widget 只是配置描述", "真正长期存在的是 Element，真正布局绘制的是 RenderObject", "layers", ["Widget：不可变配置", "Element：树位置和生命周期", "RenderObject：布局与绘制", "Layer：合成", "Engine：上屏"]],
      ["重建", "build 不是直接画屏幕", "build 生成新 Widget，框架比较后更新 Element 和 RenderObject", "flow", ["setState", "build", "Widget diff", "Element update", "RenderObject layout/paint"]],
      ["边界", "不要把重建等同于卡顿", "真正成本来自重建范围、布局复杂度、绘制复杂度和资源加载", "matrix", ["重建：对象创建", "布局：尺寸计算", "绘制：图形文本", "合成：图层处理", "IO：图片与网络"]],
      ["设计", "组件拆分要服务更新边界", "让变化集中在小范围，让稳定部分复用", "checks", ["拆小组件", "const 构造", "Key 用于身份", "避免 build 做重活", "用 DevTools 验证"]],
    ],
    script: `Flutter 最核心的一课，是把 Widget、Element、RenderObject 分清。很多性能问题、状态问题、Key 的问题，本质上都和这三层模型有关。

Widget 是不可变配置。你写 Text、Container、Row、ListView，实际上是在描述“我希望界面长什么样”。Widget 可以频繁创建，创建本身不等于直接绘制屏幕。它更像一份配置快照。

Element 是 Widget 在树上的位置和生命周期。它连接旧 Widget 和新 Widget，也持有 State。框架在更新时，会用新的 Widget 配置去更新已有 Element。能复用就复用，不能复用才替换。StatefulWidget 的状态之所以能保留，是因为 State 挂在 Element 关联的生命周期上。

RenderObject 才真正负责布局和绘制。布局阶段处理约束和尺寸，绘制阶段把内容画出来。不是所有 Widget 都有自己的 RenderObject，有些只是组合型 Widget，用来组织子树；有些才会对应具体的渲染对象。

当你调用 setState，Flutter 并不是立刻重新画整个屏幕。它会标记相关 Element 需要重建，下一帧调用 build，生成新的 Widget 子树，然后框架比较新旧配置，更新 Element，必要时触发布局和绘制。

这就解释了一个常见误区：build 被调用不一定就是灾难。真正要关注的是重建范围是不是过大，布局是不是很复杂，绘制是不是昂贵，图片和网络请求是不是放错了位置。如果 build 方法里做耗时计算、创建大对象、发网络请求，那才会把问题放大。

Key 也要放在这套模型里理解。Key 的作用不是“提升性能”的万能开关，而是帮助框架识别同一层级下 Widget 的身份。当列表重排、插入、删除，或者多个同类型组件需要保留各自状态时，Key 才有意义。

工程上更稳的做法是：把页面拆成清晰的小组件，让变化集中在小区域；能用 const 的地方用 const；不要在 build 里做重活；列表项保持稳定结构；性能怀疑用 DevTools 看重建、布局和绘制数据。理解三层模型后，Flutter 不再是“页面刷新玄学”，而是一条可解释的更新链路。`,
  },
  {
    no: 5,
    slug: "layout-constraints",
    title: "约束布局：Constraints go down, sizes go up",
    theme: "用约束、尺寸和位置解释 Row、Column、Expanded、Stack、ListView 的行为。",
    scenes: [
      ["规则", "布局从约束开始", "父级给约束，子级选尺寸，父级再决定位置", "flow", ["父级下发 Constraints", "子级选择 Size", "父级放置 Position", "绘制内容", "命中测试"]],
      ["常见", "Row 和 Column 不是自动换行容器", "主轴空间不足、无限约束和滚动容器是高频问题", "checks", ["Expanded", "Flexible", "Wrap", "ListView", "SingleChildScrollView"]],
      ["滚动", "滚动容器会改变约束语义", "无限高度和嵌套滚动要谨慎处理", "matrix", ["Column + ListView", "shrinkWrap 成本", "NestedScrollView", "Sliver", "懒加载"]],
      ["排错", "布局报错要看约束来源", "不要凭感觉调宽高，先判断父子约束关系", "repo", ["RenderFlex overflow", "unbounded height", "Expanded 位置", "Stack 定位", "SafeArea"]],
    ],
    script: `Flutter 布局最重要的一句话是：约束向下传递，尺寸向上返回，父级决定位置。英文资料里常说 Constraints go down, sizes go up, parent sets position。把这句话吃透，大部分布局问题就能解释。

父 Widget 会给子 Widget 一个约束，约束里包含最小宽高和最大宽高。子 Widget 在这个范围内选择自己的尺寸，然后把尺寸返回给父级。父级拿到子级尺寸后，再决定它放在哪里。Flutter 不是浏览器 CSS，也不是 Android XML，它有自己很清晰的约束模型。

Row 和 Column 是最常见的例子。Row 在水平方向排列子组件，Column 在垂直方向排列子组件。它们不会自动换行。如果主轴空间不够，就可能出现 RenderFlex overflow。解决时不要盲目套 Container，要判断子组件是否应该被 Expanded 或 Flexible 管起来，或者是否应该换成 Wrap、ListView、GridView。

Expanded 的含义是占据剩余空间，必须放在 Flex 家族里，例如 Row、Column、Flex。它不是任何地方都能用。Flexible 相对更宽松，可以让子组件在剩余空间里选择尺寸。理解这两个组件，关键是理解“剩余空间”来自父级主轴布局。

滚动容器会让约束变得更容易出错。比如 Column 里直接放 ListView，ListView 可能拿到无限高度，于是无法决定自己到底多高。常见处理方式是用 Expanded 包住 ListView，让它占据剩余高度；或者在小内容场景用 shrinkWrap，但要知道 shrinkWrap 会增加布局计算成本，不适合大型列表随便使用。

Stack 负责层叠布局，Positioned 只有在 Stack 中才有意义。SafeArea 用来避开刘海、状态栏、底部手势区域。MediaQuery 可以读取屏幕信息，但不应该把所有布局都写成硬编码宽高。

排查布局问题时，先读错误提示。RenderFlex overflow 表示主轴空间不够；unbounded height 表示高度约束没有上限；Incorrect use of ParentDataWidget 通常是 Expanded、Positioned 放错父级。先看父子约束，再决定用 Expanded、Flexible、滚动、Wrap 还是重新拆结构。`,
  },
  {
    no: 6,
    slug: "state-lifecycle-rebuild",
    title: "状态、生命周期与重建边界",
    theme: "从 setState 到状态管理，核心是让变化范围可控、生命周期可释放。",
    scenes: [
      ["状态", "状态不是框架名词，而是变化来源", "输入、接口、缓存、路由、权限都会改变界面", "cards", ["局部状态", "页面状态", "应用状态", "服务端状态", "派生状态"]],
      ["生命周期", "State 生命周期决定资源边界", "创建、依赖变化、更新、销毁都要处理正确", "flow", ["initState", "didChangeDependencies", "build", "didUpdateWidget", "dispose"]],
      ["重建", "管理状态就是管理重建范围", "让变化只影响该变化的区域", "matrix", ["setState：局部", "InheritedWidget：向下共享", "Provider/Riverpod：依赖注入", "Bloc：事件状态流", "ValueNotifier：轻量"]],
      ["释放", "资源不释放会变成隐性 Bug", "控制器、订阅、动画和定时器都要归还", "checks", ["TextEditingController", "AnimationController", "StreamSubscription", "Timer", "FocusNode"]],
    ],
    script: `Flutter 的状态管理不要一上来就陷入框架选择。先问一个更基础的问题：状态从哪里来，变化会影响谁，资源什么时候释放。

状态可以分很多层。按钮是否选中、输入框内容，通常是局部状态；一个页面的加载中、成功、失败，是页面状态；登录用户、主题、语言，是应用状态；接口返回的数据、分页、缓存，是服务端状态或缓存状态；列表筛选结果、价格合计，是派生状态。

setState 并不低级，它适合管理局部状态。问题不在 setState 本身，而在你把它放得太高，导致大范围重建。比如一个输入框变化，只应该影响输入框和相关提示，不应该让整个复杂页面都重新构建。

StatefulWidget 的生命周期也要掌握。initState 用来初始化只需要做一次的资源；didChangeDependencies 可以处理依赖 InheritedWidget 的变化；build 负责返回界面描述；didUpdateWidget 处理父组件传入配置变化；dispose 释放控制器、订阅、动画、定时器和焦点对象。

状态管理框架本质是在解决依赖传递、状态隔离、可测试和可维护。InheritedWidget 是 Flutter 原生向下传递数据的基础；Provider 简化依赖注入；Riverpod 把依赖关系从 BuildContext 中解耦出来；Bloc 用事件和状态流表达复杂业务；ValueNotifier 适合轻量局部响应。

选择框架时，不要只看流行度。页面很简单，setState 和 ValueNotifier 就足够；跨页面共享较多，可以用 Provider 或 Riverpod；业务状态转换复杂、需要清晰事件日志，可以考虑 Bloc。核心目标是让状态变化路径清楚，而不是把所有变量都丢进一个全局对象。

还有一个新手常忽略的问题：资源释放。TextEditingController、AnimationController、FocusNode、StreamSubscription、Timer 如果不在 dispose 里处理，就可能造成泄漏、重复回调、页面销毁后更新状态等问题。

当你能把状态来源、变化范围、生命周期释放说清楚，Flutter 项目就不容易失控。状态管理的本质不是换框架，而是给变化建立边界。`,
  },
  {
    no: 7,
    slug: "navigation-deeplink",
    title: "路由、导航、深链与页面组织",
    theme: "从 Navigator 到声明式路由，理解页面栈、参数、权限和多端 URL。",
    scenes: [
      ["导航", "移动端导航核心是页面栈", "push、pop、replace 背后是路由栈变化", "flow", ["push", "pop", "replace", "result", "observer"]],
      ["组织", "路由表是页面边界，不是字符串仓库", "参数、权限、埋点和动画都应该有规范入口", "repo", ["routes", "guards", "arguments", "transitions", "analytics"]],
      ["声明式", "复杂应用需要声明式路由", "Web、深链、登录态和嵌套路由都依赖清晰状态", "matrix", ["Navigator 1.0", "Router API", "go_router", "ShellRoute", "Deep Link"]],
      ["实践", "路由设计要考虑可维护", "命名、参数类型、异常兜底和返回结果要统一", "checks", ["参数校验", "登录拦截", "404 页面", "返回结果", "页面恢复"]],
    ],
    script: `Flutter 路由的表层 API 很简单：push 打开页面，pop 返回页面。但真正做项目时，路由会同时承担页面组织、参数传递、登录拦截、深链、埋点、转场动画和异常兜底。

最基础的是 Navigator 页面栈。push 把新页面压栈，pop 把当前页面出栈，pushReplacement 替换当前页面。页面返回时可以携带结果，比如选择地址后返回给订单页。这套模型很适合移动端传统页面流。

但项目变大后，如果每个页面都手写 MaterialPageRoute，路由会散落在业务代码里。更稳定的做法是建立统一路由入口：路由名称或路径、参数类型、页面构造、登录权限、转场动画、埋点标识，都在一个地方管理。

Web 和桌面场景会让路由更复杂。浏览器需要 URL，刷新后要恢复页面，外部链接要能打开到指定页面，登录态变化要重定向。这时声明式路由更合适，例如 Router API 或 go_router。它把当前应用状态映射成页面栈，适合深链和嵌套路由。

参数传递也要规范。简单项目可以传 Map 或对象，但长期维护最好有明确类型。比如商品详情页需要商品 ID，订单确认页需要地址、购物项和优惠信息，如果参数没有边界，错误会拖到运行时才暴露。

登录拦截不要写成页面里的零散 if。应该在路由层判断：未登录访问受保护页面时跳转登录，登录成功后回到原目标页。异常路径也要兜底，例如未知路由进入 404 页面，参数非法进入错误页或返回上一页。

一个成熟 Flutter 项目的路由结构，应该让开发者一眼看出有哪些页面、页面之间怎么跳、参数从哪里来、权限在哪里判断、深链如何映射。路由不是字符串仓库，而是应用结构的骨架。`,
  },
  {
    no: 8,
    slug: "network-json-error",
    title: "网络、JSON、错误处理与接口层",
    theme: "把 HTTP、模型转换、错误分类、重试和状态呈现做成稳定边界。",
    scenes: [
      ["接口", "接口层要隔离 UI 和网络细节", "页面不应该直接拼 URL、解析 JSON、判断状态码", "layers", ["Page", "ViewModel/Controller", "Repository", "API Client", "HTTP"]],
      ["模型", "JSON 转模型要有兼容思维", "字段缺失、类型变化和空值都要可控", "flow", ["请求", "状态码", "JSON", "Model", "UI State"]],
      ["错误", "错误要分类，不要只显示失败", "网络、权限、业务、解析、超时对应不同处理", "matrix", ["网络断开", "超时", "401/403", "业务错误", "解析失败"]],
      ["体验", "接口体验靠状态机支撑", "加载、空数据、局部失败、重试和缓存共同决定用户感受", "checks", ["Loading", "Empty", "Error", "Retry", "Cache"]],
    ],
    script: `Flutter 项目一旦接接口，就要尽早建立接口层边界。页面代码不应该直接拼 URL、发 HTTP、解析 JSON、判断状态码、处理 token、显示错误。这样写短期很快，长期会让每个页面都变成一团重复逻辑。

更清晰的结构通常是：页面只关心 UI 状态；ViewModel 或 Controller 负责调度；Repository 负责业务数据来源；API Client 负责 HTTP 细节；底层再接 dio、http 等网络库。这样页面看到的是加载中、成功、空数据、失败，而不是一堆状态码和异常。

JSON 转模型也要认真。接口字段可能为空，类型可能变化，老版本客户端可能遇到新字段，新版本客户端可能访问旧服务。手写 fromJson 可以，但大型项目通常会用 json_serializable 等工具生成模型转换代码，减少低级错误。

错误处理要分类。网络断开、请求超时、服务器 500、登录过期、权限不足、业务规则失败、JSON 解析失败，用户看到的处理方式应该不同。登录过期可能跳登录，权限不足要提示权限，网络断开可以重试，业务失败要展示业务文案。

请求也不是越多越好。列表页要考虑分页、下拉刷新、上拉加载、重复请求取消、接口防抖、缓存命中。详情页要考虑骨架屏、局部刷新、失败重试和离线兜底。用户体验来自状态机，而不是一次简单 await。

Token 和拦截器要谨慎设计。请求前统一附加认证信息，响应后统一处理登录过期，错误日志要能定位接口、参数、状态码和响应内容，但不能把敏感信息随便打出来。

工程里可以把接口层当成一道防火墙：外部世界不稳定，接口层负责把不稳定转换成清晰的内部状态。这样 UI 才能稳定渲染，测试也能用 mock 数据替代真实网络。`,
  },
  {
    no: 9,
    slug: "local-storage-cache-offline",
    title: "本地存储、缓存与离线体验",
    theme: "区分配置、结构化数据、文件缓存和离线同步，避免把所有东西都塞进一个地方。",
    scenes: [
      ["分类", "本地数据先分类再选工具", "配置、缓存、数据库、文件和敏感信息不是一类东西", "cards", ["轻量配置", "结构化数据", "文件缓存", "敏感信息", "离线队列"]],
      ["工具", "不同存储工具承担不同职责", "shared_preferences、SQLite、Hive、文件系统各有边界", "matrix", ["SharedPreferences", "SQLite/Drift", "Hive/Isar", "File Cache", "Secure Storage"]],
      ["缓存", "缓存要有失效策略", "只存下来不等于缓存设计完成", "flow", ["命中", "过期", "刷新", "回源", "淘汰"]],
      ["离线", "离线体验是一套同步协议", "本地写入、冲突解决、重试和最终一致都要设计", "checks", ["本地队列", "幂等请求", "冲突处理", "重试退避", "同步状态"]],
    ],
    script: `移动应用离不开本地存储，但新手最容易犯的错误，是把所有数据都塞进同一种存储工具。配置、缓存、结构化数据、文件、敏感信息、离线队列，边界完全不同。

轻量配置适合存主题、语言、是否首次打开这类小数据。shared_preferences 很常见，但它不适合存复杂业务数据。结构化数据需要查询、筛选、排序和关系时，可以考虑 SQLite、Drift、Isar、Hive 等方案。图片、附件、下载内容更适合文件系统和专门缓存策略。Token、密钥、敏感信息要走安全存储，不应该明文放在普通配置里。

缓存不是“存下来”就结束。一个可维护缓存至少要说明：什么时候命中，什么时候过期，过期后是先展示旧数据再刷新，还是必须等待新数据，缓存失败是否影响页面，数据多了如何淘汰。否则缓存会慢慢变成脏数据来源。

离线体验更复杂。比如用户在无网络时创建订单、填写表单、收藏内容，本地要先记录操作，网络恢复后再同步。这里需要考虑请求幂等、失败重试、冲突解决、同步状态展示。如果服务端和本地都改了同一份数据，客户端不能只靠最后一次覆盖解决所有问题。

项目结构上，页面不应该直接调用存储工具。更稳的是通过 Repository 屏蔽数据来源。Repository 可以决定先读缓存还是读网络，失败时是否兜底本地数据，刷新后如何写回缓存。这样 UI 只关心状态，不关心数据到底来自网络还是本地。

调试本地数据也要有工具思维。开发环境可以加清理缓存入口，测试账号可以重置数据库，关键数据结构要考虑迁移。App 升级后本地表结构变了，如果没有迁移策略，线上用户可能直接启动失败。

做好本地存储，本质是在移动端建立一个小型数据系统。它要服务性能、离线、稳定性和隐私，而不是只完成一次保存。`,
  },
  {
    no: 10,
    slug: "animation-gesture-custompaint",
    title: "手势、动画、CustomPainter 与动效系统",
    theme: "从交互事件到动画控制，再到自定义绘制，建立可控动效能力。",
    scenes: [
      ["手势", "交互从命中测试和手势识别开始", "点击、拖拽、缩放、滑动都有识别竞争", "flow", ["Pointer", "Hit Test", "Gesture Arena", "Recognizer", "Callback"]],
      ["动画", "动画是时间驱动的状态变化", "隐式动画简单，显式动画可控", "matrix", ["AnimatedContainer", "TweenAnimationBuilder", "AnimationController", "CurvedAnimation", "Ticker"]],
      ["绘制", "CustomPainter 负责特殊视觉表达", "图表、路径、粒子和复杂背景可以直接画", "cards", ["Canvas", "Paint", "Path", "TextPainter", "shouldRepaint"]],
      ["质量", "动效要克制且可维护", "性能、可读性、可取消和无障碍都要考虑", "checks", ["避免过度重绘", "控制时长", "支持取消", "语义可访问", "DevTools 看帧"]],
    ],
    script: `Flutter 的动效能力很强，但动效不是越多越好。稳定的动效系统要从三层看：用户输入怎么进来，状态怎么随时间变化，最终视觉怎么绘制。

手势最底层来自 Pointer 事件。Flutter 先做命中测试，判断事件落在哪些组件上，再进入手势识别。点击、长按、拖拽、缩放、滑动可能会竞争同一串事件，这就是 Gesture Arena。日常开发用 GestureDetector、InkWell、Listener，大多数场景不需要直接处理底层 Pointer。

动画可以分隐式和显式。AnimatedContainer、AnimatedOpacity 这类隐式动画适合简单过渡，只要目标值变化，框架帮你补中间帧。AnimationController、Tween、CurvedAnimation 属于显式动画，适合需要精确控制开始、暂停、反向、串联、释放的场景。

显式动画要注意生命周期。AnimationController 需要 Ticker，通常配合 SingleTickerProviderStateMixin，并且必须在 dispose 里释放。否则页面销毁后动画还在跑，就会出问题。

CustomPainter 用来做自定义绘制，比如图表、路径、波形、复杂背景、标注线、粒子效果。它通过 Canvas 和 Paint 直接画内容。关键是 shouldRepaint 要写合理，不要让不变的内容每帧重绘。复杂绘制可以配合 RepaintBoundary 隔离重绘范围。

动效设计也要和性能挂钩。60 帧意味着每帧大约 16 毫秒预算，120 帧预算更紧。过大的阴影、模糊、频繁布局、复杂图片解码、每帧重建大树，都会让动画掉帧。排查时用 DevTools 的 Performance、Repaint Rainbow、Raster stats 看具体瓶颈。

工程里的动效最好有统一规范：常用时长、曲线、进入退出方式、加载状态、空状态、错误状态，不要每个页面自己发明。好的动效让状态变化更清楚，不好的动效只会制造噪音。`,
  },
  {
    no: 11,
    slug: "platform-channel-plugin-ffi",
    title: "平台通道、插件、FFI 与原生能力",
    theme: "理解 Flutter 如何调用系统能力，以及插件何时需要自己维护。",
    scenes: [
      ["边界", "Flutter 不是脱离平台运行", "相机、定位、蓝牙、推送、支付都要接系统能力", "cards", ["Platform Channel", "Plugin", "MethodChannel", "EventChannel", "FFI"]],
      ["通道", "MethodChannel 适合请求响应", "Dart 发方法名和参数，原生侧执行后返回结果", "flow", ["Dart 调用", "序列化参数", "原生执行", "返回结果", "异常转换"]],
      ["事件", "持续数据用 EventChannel", "传感器、蓝牙扫描、推送状态更像流", "matrix", ["一次调用：MethodChannel", "连续事件：EventChannel", "高性能计算：FFI", "平台视图：PlatformView", "插件封装：Package"]],
      ["风险", "插件选型要看维护能力", "版本适配、权限、隐私、崩溃和平台差异都要提前评估", "checks", ["活跃维护", "平台覆盖", "权限说明", "原生代码质量", "升级兼容"]],
    ],
    script: `Flutter 能写跨端界面，但应用最终仍然运行在具体平台上。相机、定位、蓝牙、推送、支付、文件选择、系统分享、后台任务，都离不开平台能力。理解平台通道和插件，是从“会写页面”进入“能做完整应用”的关键。

最常见的是 MethodChannel。Dart 侧通过通道发送方法名和参数，Android 或 iOS 原生侧接收调用，执行系统 API，然后把结果返回给 Dart。它适合一次请求一次响应，比如获取电量、打开相机、读取系统信息。

连续事件更适合 EventChannel。例如传感器数据、蓝牙扫描结果、定位持续更新、下载进度，它们不是一次性返回，而是一串事件流。Dart 侧可以像监听 Stream 一样处理。

如果需要调用 C 接口或高性能本地库，可以考虑 Dart FFI。比如图像处理、加密算法、音视频底层库，FFI 可以减少平台通道的序列化开销。但 FFI 也会带来内存、安全、构建和平台产物管理成本。

插件本质是把这些原生能力封装成可复用包。使用插件时不能只看下载量，要看维护活跃度、平台覆盖、权限说明、隐私合规、原生代码质量、和当前 Flutter 版本的兼容情况。一个无人维护的关键插件，会成为项目升级和上线的风险点。

权限也是平台能力的一部分。相机、相册、定位、蓝牙、通知，在不同系统版本上的权限模型可能不同。Flutter 代码层面的调用成功，不代表平台配置已经正确。AndroidManifest、Info.plist、签名、应用商店审核要求都要一起看。

工程上建议把平台能力封装在基础服务层，而不是散落在页面里。页面调用抽象接口，插件细节放在适配层。这样插件更换、平台差异、测试 mock 都更容易处理。`,
  },
  {
    no: 12,
    slug: "render-pipeline-performance",
    title: "渲染流水线、性能优化与 DevTools",
    theme: "从 UI 线程、Raster 线程、布局、绘制、合成理解卡顿来源。",
    scenes: [
      ["流水线", "一帧要经过多个阶段", "动画、构建、布局、绘制、合成任何阶段超时都会卡", "flow", ["Input", "Animation", "Build", "Layout", "Paint", "Raster"]],
      ["线程", "UI 和 Raster 分工不同", "Dart 侧组织场景，栅格侧把图形变成像素", "layers", ["UI Thread", "Layer Tree", "Raster Thread", "GPU", "Display"]],
      ["瓶颈", "性能问题要分类定位", "重建、布局、绘制、图片、平台通道各有不同症状", "matrix", ["Build 过重", "Layout 过深", "Paint 过贵", "Image 解码", "Channel 阻塞"]],
      ["工具", "DevTools 是性能入口", "用时间线、帧图、重建统计和内存视图定位问题", "checks", ["Performance", "Widget rebuilds", "Memory", "CPU profiler", "Network"]],
    ],
    script: `Flutter 性能优化不能只靠经验口号。要先知道一帧是怎么产生的。输入事件进来后，动画推进，脏 Widget 重建，RenderObject 做布局和绘制，生成图层树，Raster 线程把图形栅格化，最后交给 GPU 和系统显示。

如果目标是 60 帧，每帧预算大约 16 毫秒；如果设备高刷新率，预算更紧。任何阶段超时都会表现为卡顿。UI 线程忙于 Dart 计算、build、layout，Raster 线程忙于绘制、图片、阴影、裁剪、合成，两边都可能成为瓶颈。

Build 过重通常来自大范围重建、build 里做计算、频繁创建复杂对象。Layout 过重可能来自深层嵌套、shrinkWrap 大列表、IntrinsicWidth/IntrinsicHeight 滥用。Paint 过贵可能来自复杂阴影、模糊、裁剪、CustomPainter 每帧重绘。图片问题可能来自大图解码、缓存不足、首屏资源过重。

优化要先测量。DevTools 的 Performance 可以看帧耗时和时间线，Widget rebuilds 可以观察重建范围，Memory 可以看对象增长和泄漏，CPU profiler 可以找耗时函数，Network 可以观察请求耗时。没有测量就优化，容易改错方向。

常用优化手段包括：拆小组件，缩小 setState 范围；给稳定组件加 const；列表用 ListView.builder 做懒构建；复杂绘制用 RepaintBoundary 隔离；图片按显示尺寸加载和缓存；避免在主 isolate 做大计算，必要时用 compute 或 isolate。

但优化也要克制。过度拆分、过早引入复杂状态框架、到处加 RepaintBoundary，可能让项目更难维护。性能优化的正确顺序是：先复现，再测量，再定位，再最小改动，最后回归验证。`,
  },
  {
    no: 13,
    slug: "testing-quality-ci",
    title: "测试、质量门禁与 CI",
    theme: "用单元测试、Widget 测试、集成测试和流水线保护 Flutter 项目演进。",
    scenes: [
      ["测试", "Flutter 测试分层很清楚", "纯逻辑、组件行为、真实流程要分别验证", "layers", ["Unit Test", "Widget Test", "Golden Test", "Integration Test", "Manual QA"]],
      ["对象", "能脱离 UI 的逻辑优先单测", "接口解析、状态转换、格式化、校验都适合单元测试", "checks", ["Model", "Repository", "Validator", "State Reducer", "Formatter"]],
      ["组件", "Widget 测试验证界面行为", "点击、输入、加载状态、错误状态都能自动检查", "flow", ["pumpWidget", "find", "tap", "pump", "expect"]],
      ["流水线", "CI 保证团队交付一致", "格式、静态检查、测试、构建和产物校验都要自动化", "matrix", ["dart format", "flutter analyze", "flutter test", "build apk/ipa", "artifact"]],
    ],
    script: `Flutter 项目越往后做，越需要测试和质量门禁。因为移动端问题一旦进入线上，修复和重新审核都比 Web 成本高。测试不是为了追求数字，而是保护核心流程、状态转换和发布质量。

Flutter 测试可以分层。单元测试验证纯 Dart 逻辑，比如模型转换、表单校验、金额计算、状态 reducer、Repository 行为。Widget 测试在轻量环境里渲染组件，验证文本、按钮、输入、加载状态、错误状态和交互结果。Golden Test 用截图对比保护视觉稳定性。Integration Test 在设备或模拟器上跑完整流程，更接近真实用户。

单元测试优先覆盖不依赖 UI 的核心逻辑。比如接口返回 JSON 转模型，字段缺失时是否兼容；登录状态从 loading 到 success 或 failure 是否正确；分页加载是否会重复请求；金额格式化是否符合规则。这类测试便宜、稳定、反馈快。

Widget 测试适合验证组件行为。用 pumpWidget 渲染组件，用 find 查找文本或按钮，用 tap 模拟点击，用 pump 推进帧，再用 expect 检查结果。它不会替代人工体验检查，但能防止常见回归。

集成测试适合覆盖登录、下单、搜索、支付前置流程这类关键路径。它运行慢，维护成本高，所以不需要把所有页面都塞进去。选择真正影响业务的路径，保证每次发布前至少能自动跑通。

CI 质量门禁可以从简单开始：dart format 检查格式，flutter analyze 做静态分析，flutter test 跑测试，必要时 build apk 或 ios 产物。团队协作时，门禁要稳定，不要把偶发失败留给人工猜。

好测试的特点是边界清晰、失败信息可读、数据可控。不要为了覆盖率写脆弱测试，也不要把所有东西都 mock 到看不出真实行为。测试的目标是让项目敢改、敢升级、敢发布。`,
  },
  {
    no: 14,
    slug: "architecture-state-management",
    title: "架构分层、状态管理与可维护项目结构",
    theme: "把页面、状态、接口、模型、基础服务拆成长期可演进结构。",
    scenes: [
      ["分层", "项目结构要反映依赖方向", "页面依赖用例和状态，不直接依赖网络细节", "layers", ["presentation", "application", "domain", "data", "platform"]],
      ["状态", "状态框架服务架构，而不是替代架构", "Provider、Riverpod、Bloc 都要落到依赖边界", "matrix", ["setState", "ValueNotifier", "Provider", "Riverpod", "Bloc"]],
      ["模块", "按业务模块组织更利于增长", "功能内聚，公共能力下沉，避免巨大 common", "repo", ["features/user", "features/order", "core/network", "core/storage", "shared/widgets"]],
      ["规范", "可维护来自一致规则", "命名、错误、日志、依赖、测试和文档都要统一", "checks", ["命名规则", "错误模型", "日志边界", "依赖注入", "测试模板"]],
    ],
    script: `Flutter 架构不是把文件夹分得很漂亮，而是让依赖方向稳定、职责边界清楚、项目增长时不失控。小项目可以简单，大项目必须有结构。

常见分层可以从 presentation、application、domain、data、platform 理解。presentation 放页面和组件；application 放页面状态、用例编排、控制器；domain 放业务模型和规则；data 放 Repository 实现、接口、数据库；platform 放插件、系统能力和原生适配。

依赖方向应该尽量从外向内。页面可以依赖状态对象和用例，但不应该直接知道 HTTP 客户端怎么拼 URL。Repository 可以决定数据来自网络还是缓存，但 UI 不应该关心这些细节。这样当接口库、存储方案、状态框架变化时，影响范围更小。

状态管理框架是架构工具，不是架构本身。Provider、Riverpod、Bloc、GetX、MobX 都可以做项目，关键看团队是否能形成一致规则。复杂业务要关注状态流转是否可追踪、依赖是否可替换、测试是否容易写，而不是只看写起来少几行。

目录组织也要选好。按技术层分目录适合非常小的项目，但项目一大，所有 pages、models、services 都堆在一起会难找。更推荐按业务模块组织，例如 features/user、features/order，每个模块内部再放 presentation、application、data。公共能力放 core，公共组件放 shared，但不要把 shared 变成垃圾桶。

错误模型、日志、依赖注入、命名规范、代码生成、测试模板都应该统一。比如接口错误统一转换成 AppError，日志统一带模块名和请求 ID，依赖统一从容器或 provider 注入，测试统一构造 fake repository。

一个可维护 Flutter 项目的特征，是新人能快速知道新页面放哪里、接口怎么接、状态怎么管理、错误怎么展示、测试怎么写、发布怎么走。架构的价值不是炫技，而是降低长期协作成本。`,
  },
  {
    no: 15,
    slug: "design-system-components-theme",
    title: "组件库、主题、设计系统与工程规范",
    theme: "从颜色字体到业务组件，把 UI 一致性做成可复用资产。",
    scenes: [
      ["主题", "主题不是只改颜色", "颜色、字体、间距、圆角、动效和状态都要统一", "cards", ["ColorScheme", "TextTheme", "Spacing", "Radius", "Motion"]],
      ["组件", "组件库要分基础与业务", "基础组件追求一致，业务组件封装流程语义", "layers", ["Design Token", "Base Widget", "Composite Widget", "Business Component", "Page"]],
      ["规范", "规范让协作成本下降", "命名、属性、状态、无障碍和文档都要一致", "checks", ["命名", "属性边界", "Loading/Error", "Semantics", "示例文档"]],
      ["演进", "组件库要能渐进演进", "不要一开始造大而全，先从高频重复处沉淀", "flow", ["发现重复", "抽象组件", "补状态", "写示例", "接入业务"]],
    ],
    script: `Flutter 很适合做一致的 UI，但一致性不会自动发生。项目变大后，如果每个页面自己写颜色、字号、按钮、间距、加载状态，界面会越来越散，维护成本也会上升。

主题是第一层。ThemeData、ColorScheme、TextTheme 可以统一颜色、字体和基础组件风格。但主题不只是改主色。还要考虑暗色模式、语义颜色、错误色、边框色、禁用态、间距、圆角、阴影、动效时长。

设计系统可以分层。最底层是 Design Token，例如颜色、字号、间距、圆角；上面是基础组件，比如按钮、输入框、弹窗、标签、空状态；再上面是组合组件，比如搜索栏、商品卡片、表单项；最高层是业务组件，比如地址选择、订单金额明细、权限申请流程。

组件封装不是把代码塞进一个 Widget 就结束。一个好组件要说明属性边界、默认行为、状态表现、错误处理、无障碍语义、主题适配和示例用法。按钮要有 loading、disabled、pressed；输入框要有错误文案、字数限制、清除按钮；列表卡片要有骨架屏和空状态。

组件库也不能一开始就追求大而全。更稳的方式是从重复出现三次以上、视觉和行为都相似的地方沉淀。先服务真实业务，再补文档和示例。否则很容易造出一套看似完整但没人用的组件。

工程规范同样重要。命名方式、文件位置、导出方式、资源命名、图标管理、字体加载、国际化文案，都要统一。否则组件库会变成另一个混乱源头。

Flutter 的优势是 UI 表达能力强、主题能力完整、跨端一致性好。把这些能力沉淀成设计系统，团队就能从“每次重新拼页面”变成“组合稳定资产”，开发效率和体验一致性都会提升。`,
  },
  {
    no: 16,
    slug: "release-signing-observability",
    title: "打包发布、签名、多环境与线上观测",
    theme: "从 debug 到 release，把配置、签名、渠道、崩溃、日志和灰度串起来。",
    scenes: [
      ["环境", "多环境要从配置开始", "开发、测试、预发、生产的接口和开关不能混乱", "matrix", ["dev", "test", "staging", "prod", "feature flags"]],
      ["打包", "发布包需要平台规范", "Android 签名、iOS 证书、版本号和权限都要检查", "flow", ["version", "build number", "signing", "permissions", "store review"]],
      ["观测", "上线后要看得见问题", "崩溃、日志、性能、网络和用户路径共同定位线上问题", "cards", ["Crash", "Log", "Performance", "Network", "Analytics"]],
      ["发布", "发布流程要可回滚", "灰度、监控、告警、版本冻结和回滚预案缺一不可", "checks", ["灰度", "告警", "回滚", "隐私合规", "发布记录"]],
    ],
    script: `Flutter 项目能在本地跑起来，只是第一步。真正上线要处理多环境、签名、版本、权限、审核、崩溃、日志、性能和回滚。

多环境要先设计配置边界。开发、测试、预发、生产的 API 地址、日志级别、功能开关、第三方 AppKey、埋点环境不能混用。可以用 dart define、不同入口文件、构建脚本或配置管理方案，但核心是让产物可追溯，知道每个包到底连哪个环境。

Android 发布要处理 applicationId、versionCode、versionName、签名文件、混淆、权限、目标 SDK、渠道包等问题。iOS 要处理 Bundle ID、版本号、证书、描述文件、Capabilities、隐私权限文案、TestFlight 和 App Store 审核。Flutter 抹平了很多 UI 差异，但发布仍然要遵守平台规则。

权限和隐私尤其重要。相机、相册、定位、蓝牙、通知、通讯录，都需要明确说明用途。应用商店审核和系统权限弹窗都不喜欢模糊描述。采集日志、崩溃和埋点时，也要避免上传敏感信息。

线上观测要提前接。崩溃平台帮助发现闪退，日志帮助定位上下文，性能监控看启动、卡顿、网络耗时，埋点看用户路径。没有观测，上线后只能等用户截图和口头描述，排查效率很低。

发布流程也要工程化。每次发布记录版本、提交、环境、构建参数、变更内容、已知风险。重要功能先灰度，观察崩溃率和关键指标，再扩大范围。出现严重问题时，要知道能否关闭开关、回滚服务端配置、下架版本或提交热修复。

Flutter 的交付能力很强，但它不会替你管理发布纪律。一个成熟团队会把构建、签名、测试、上传、灰度、监控做成标准流水线，让发布不依赖某个人的手工记忆。`,
  },
  {
    no: 17,
    slug: "troubleshooting",
    title: "常见疑难排查：依赖、构建、白屏、卡顿",
    theme: "建立问题分类和排查顺序，避免在日志、缓存和版本之间乱试。",
    scenes: [
      ["分类", "先分类，再动手", "环境、依赖、构建、运行、渲染、接口、平台要分开查", "cards", ["环境问题", "依赖问题", "构建问题", "运行异常", "性能问题"]],
      ["依赖", "依赖问题先看版本约束", "pubspec、lock、SDK 约束和插件平台版本要一起看", "flow", ["pubspec.yaml", "pubspec.lock", "SDK constraint", "flutter pub get", "dependency override"]],
      ["构建", "构建失败通常在平台层暴露", "Gradle、CocoaPods、签名、权限和缓存都可能相关", "matrix", ["Gradle", "CocoaPods", "Xcode", "Signing", "Cache"]],
      ["运行", "白屏和卡顿要看时间线", "启动日志、异常栈、首帧、图片、网络和主线程都要查", "checks", ["flutter logs", "DevTools", "Timeline", "Crash", "Profile mode"]],
    ],
    script: `Flutter 排错最怕乱试。清缓存、换版本、删 lock、重装 IDE，这些动作有时有用，但如果没有分类，只会把问题越搅越乱。

第一步是分类。环境问题看 flutter doctor；依赖问题看 pubspec.yaml、pubspec.lock、SDK 约束和插件版本；构建问题看 Android Gradle、CocoaPods、Xcode、签名和权限；运行异常看日志和异常栈；界面问题看布局错误；性能问题看 DevTools 时间线。

依赖冲突通常会在 flutter pub get 阶段暴露。要看包的版本约束是否互相冲突，当前 Flutter SDK 是否满足要求，是否有旧插件不支持当前平台版本。dependency_overrides 可以临时解冲突，但不能长期当正式方案，否则后续升级会更难。

构建失败常常来自平台层。Android 侧可能是 Gradle 插件版本、Kotlin 版本、minSdk、namespace、签名配置、混淆规则。iOS 侧可能是 CocoaPods、最低系统版本、Swift 版本、证书、描述文件、权限声明。错误栈里通常有真正失败的第一条，不要只看最后一行。

白屏要分启动白屏、页面白屏和数据白屏。启动白屏可能是初始化阻塞、首帧太慢、原生启动图配置；页面白屏可能是路由错误、异常被吞、布局不可见；数据白屏可能是接口失败但没有错误态。先看日志，再看是否有异常，再看页面状态机。

卡顿要在 profile mode 里查，不要只看 debug。Debug 模式本来就慢，不能代表真实性能。用 DevTools 看 UI 线程和 Raster 线程，判断是 build、layout、paint、图片解码还是平台通道问题。

排错记录也很重要。每个问题写清楚现象、环境、复现步骤、日志、尝试过的操作、最终原因和修复方式。长期看，这会变成团队自己的 Flutter 故障手册。`,
  },
  {
    no: 18,
    slug: "learning-roadmap-project",
    title: "从新手到高手的项目路线图",
    theme: "用一个可运行项目把语言、界面、接口、状态、测试、发布全部串起来。",
    scenes: [
      ["路线", "学习要落到可运行项目", "只看概念很快会忘，项目能暴露真实边界", "flow", ["环境", "页面", "状态", "接口", "缓存", "发布"]],
      ["项目", "用一个任务管理 App 串知识", "登录、列表、详情、编辑、离线、同步都能覆盖关键能力", "repo", ["auth", "task list", "task detail", "edit form", "sync"]],
      ["能力", "高手标准是能解释取舍", "为什么这样分层、这样缓存、这样管理状态、这样优化性能", "matrix", ["架构取舍", "状态边界", "性能证据", "测试覆盖", "发布流程"]],
      ["闭环", "持续学习靠复盘", "把问题记录成模板，把项目改造成作品集", "checks", ["README", "架构图", "测试报告", "发布记录", "复盘文档"]],
    ],
    script: `Flutter 从新手到高手，不能只靠看 API。最稳的路线，是用一个真实但可控的小项目，把语言、界面、状态、接口、缓存、测试、性能和发布串起来。

可以选择一个任务管理 App 或记账 App。它不需要业务很复杂，但要覆盖真实工程问题：登录、列表、详情、创建编辑、表单校验、分页、搜索、本地缓存、离线草稿、错误重试、主题切换、测试和打包。

第一阶段先跑起来。安装环境，创建项目，理解目录，写几个页面，掌握 Row、Column、Stack、ListView、路由和基础状态。这个阶段不要追求架构完美，目标是建立手感。

第二阶段补工程边界。把接口层拆出来，定义模型，封装 Repository，加入加载、空数据、错误和重试状态。再把本地缓存接进来，让页面在弱网和无网时也有可解释表现。

第三阶段处理可维护。建立模块目录，统一错误模型、日志、依赖注入、主题、组件库和状态管理。把重复 UI 抽成组件，把业务流程放进清晰的状态对象，而不是让页面承担所有逻辑。

第四阶段做质量和性能。给模型、Repository、状态转换写单元测试；给关键组件写 Widget 测试；用 DevTools 查启动、重建、图片和列表性能；给重要路径接崩溃和日志。

第五阶段走发布。配置多环境，准备签名，构建 Android 和 iOS 产物，写发布记录，做灰度和回滚预案。哪怕只是个人项目，也按真实上线流程走一遍。

高手和新手的差异，不是知道更多组件名，而是能解释取舍：为什么这里用这个状态方案，为什么缓存这样失效，为什么列表不会一次构建所有项，为什么这个插件有风险，为什么这次性能优化有效。把这些解释写进 README、架构图、测试报告和复盘文档，一个 Flutter 学习项目就会变成真正可展示的工程作品。`,
  },
];

ensureDir(work);
ensureDir(outputs);

const toc = [
  "# Flutter 从新手到高手系列源稿",
  "",
  "本目录用于生成同步字幕、画面卡片和 B 站发布素材。视频文件不进入博客仓库，博客只放发布后的 B 站链接。",
  "",
  "| 集数 | 标题 | 源目录 |",
  "| --- | --- | --- |",
];

const bilibili = [
  "# Flutter 从新手到高手 B站发布清单",
  "",
  "## 系列信息",
  "",
  "- 系列名：Flutter 从新手到高手",
  "- 分区建议：知识 / 校园学习 / 职业职场 / 野生技能协会，可按账号历史分类调整",
  "- 通用话题：#Flutter #Dart #移动开发 #跨端开发 #程序员 #软件工程",
  "- 简介模板：这组视频按从环境、语言、Widget 模型、布局、状态、网络、存储、动画、插件、性能、测试到发布的顺序，系统梳理 Flutter 工程化学习路线。配套博客文章会补充命令、结构图、排错路径和实战建议。",
  "",
  "## 分集元数据",
  "",
];

for (const episode of episodes) {
  const dir = `flutter-deep-ep${String(episode.no).padStart(2, "0")}-${slugify(episode.slug)}`;
  const outDir = path.join(work, dir);
  ensureDir(outDir);
  const meta = {
    label: `EP${String(episode.no).padStart(2, "0")}`,
    title: episode.title,
    theme: episode.theme,
    scenes: episode.scenes,
    script: `${episode.script.trim()}${deepen(episode)}`,
  };
  fs.writeFileSync(path.join(outDir, "episode.json"), `${JSON.stringify(meta, null, 2)}\n`);
  fs.writeFileSync(path.join(outDir, "script.txt"), `${meta.script.trim()}\n`);
  toc.push(`| EP${String(episode.no).padStart(2, "0")} | ${episode.title} | \`${outDir}\` |`);
  bilibili.push(`### EP${String(episode.no).padStart(2, "0")} ${episode.title}`);
  bilibili.push("");
  bilibili.push(`- 标题：Flutter从新手到高手 EP${String(episode.no).padStart(2, "0")}：${episode.title}`);
  bilibili.push(`- 摘要：${episode.theme} 本集配套博客将补充命令、结构图和排错说明，适合按项目实践节奏学习。`);
  bilibili.push("- 话题：#Flutter #Dart #移动开发 #跨端开发 #程序员");
  bilibili.push("- 视频：生成后从同步版 outputs 中选择对应 MP4；发布后回填 BV 链接。");
  bilibili.push("");
}

fs.writeFileSync(path.join(base, "source_list.md"), `${toc.join("\n")}\n`);
fs.writeFileSync(path.join(outputs, "bilibili_publish_metadata.md"), `${bilibili.join("\n")}\n`);
console.log(JSON.stringify({ base, count: episodes.length }, null, 2));

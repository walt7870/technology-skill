window.FRONTEND_EPISODE = {
  "title": "Angular 深讲：完整框架、组件模板、依赖注入、Signals 与大型应用结构",
  "duration": 553.848,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Angular、component、template、dependency injection、DI、service、signals、computed、effect、RxJS、Observable、Router、Forms、CLI 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "Angular 把 UI、路由、表单、依赖和工程结构一起纳入框架约束",
      "kicker": "Angular / full framework",
      "nav": "本期内容",
      "start": 0,
      "end": 37.224,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "组件",
            "text": "组织 UI 和模板。",
            "tag": "component"
          },
          {
            "title": "DI / service",
            "text": "组织依赖和业务能力。",
            "tag": "architecture"
          },
          {
            "title": "Router / Forms",
            "text": "内建应用能力。",
            "tag": "framework"
          }
        ]
      }
    },
    {
      "id": "component",
      "title": "Angular 组件由 TypeScript 类、模板和样式共同组成",
      "kicker": "component / template",
      "nav": "组件模板",
      "start": 37.224,
      "end": 77.112,
      "visual": {
        "type": "code",
        "title": "Angular component",
        "code": "@Component({\n  selector: 'app-counter',\n  template: `<button (click)=\"inc()\">{{ count() }}</button>`\n})\nexport class CounterComponent {\n  count = signal(0)\n  inc() { this.count.update(v => v + 1) }\n}",
        "points": [
          "模板读取组件状态。",
          "事件调用组件方法。",
          "TypeScript 类组织逻辑。"
        ]
      }
    },
    {
      "id": "binding",
      "title": "模板绑定让属性、事件和控制流变成显式关系",
      "kicker": "template binding",
      "nav": "模板绑定",
      "start": 77.112,
      "end": 116.088,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "{{ value }}",
            "text": "文本插值。",
            "tag": "text"
          },
          {
            "title": "[prop]",
            "text": "属性或输入绑定。",
            "tag": "property"
          },
          {
            "title": "(event)",
            "text": "事件绑定到方法。",
            "tag": "event"
          }
        ]
      }
    },
    {
      "id": "di",
      "title": "依赖注入让组件不用自己创建依赖，而是声明自己需要什么",
      "kicker": "dependency injection",
      "nav": "依赖注入",
      "start": 116.088,
      "end": 156.72,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "component",
            "text": "声明需要 AuthService"
          },
          {
            "title": "injector",
            "text": "查找提供者"
          },
          {
            "title": "service",
            "text": "返回实例"
          },
          {
            "title": "test",
            "text": "可替换为 mock"
          }
        ]
      }
    },
    {
      "id": "service",
      "title": "service 承载跨组件业务能力，不只是请求接口的工具类",
      "kicker": "service",
      "nav": "Service",
      "start": 156.72,
      "end": 198.024,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "组件",
            "text": "展示状态，响应用户操作。",
            "tag": "UI"
          },
          {
            "title": "service",
            "text": "封装业务能力和外部通信。",
            "tag": "logic"
          },
          {
            "title": "测试",
            "text": "替换依赖，验证规则。",
            "tag": "mock"
          }
        ]
      }
    },
    {
      "id": "signals",
      "title": "signals 用显式状态读写关系表达响应式更新",
      "kicker": "signals",
      "nav": "Signals",
      "start": 198.024,
      "end": 235.992,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "signal",
            "text": "保存状态值"
          },
          {
            "title": "computed",
            "text": "推导派生值"
          },
          {
            "title": "template",
            "text": "读取并渲染"
          },
          {
            "title": "effect",
            "text": "同步外部副作用"
          }
        ]
      }
    },
    {
      "id": "router",
      "title": "Angular Router 把 URL、页面组件和加载边界连接起来",
      "kicker": "Router",
      "nav": "路由结构",
      "start": 235.992,
      "end": 275.232,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "URL",
            "text": "/orders/42"
          },
          {
            "title": "route config",
            "text": "匹配页面边界"
          },
          {
            "title": "guard",
            "text": "权限和进入条件"
          },
          {
            "title": "component",
            "text": "加载组件树"
          }
        ]
      }
    },
    {
      "id": "forms",
      "title": "Angular Forms 把输入值、校验状态和提交流程组织成模型",
      "kicker": "Forms",
      "nav": "表单体系",
      "start": 275.232,
      "end": 311.928,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "value",
            "text": "字段当前值。",
            "tag": "data"
          },
          {
            "title": "valid",
            "text": "同步或异步校验结果。",
            "tag": "validation"
          },
          {
            "title": "dirty / touched",
            "text": "用户是否修改或访问。",
            "tag": "state"
          }
        ]
      }
    },
    {
      "id": "rxjs",
      "title": "RxJS 常用于表达随时间到来的异步数据流",
      "kicker": "RxJS / Observable",
      "nav": "RxJS",
      "start": 311.928,
      "end": 355.056,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "source",
            "text": "路由或表单变化"
          },
          {
            "title": "Observable",
            "text": "形成数据流"
          },
          {
            "title": "operator",
            "text": "转换和取消"
          },
          {
            "title": "subscribe",
            "text": "进入 UI 或 service"
          }
        ]
      }
    },
    {
      "id": "structure",
      "title": "CLI、standalone 组件和目录约定把工程结构前置",
      "kicker": "CLI / standalone",
      "nav": "工程结构",
      "start": 355.056,
      "end": 392.952,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "CLI",
            "text": "创建、构建、测试和生成代码。",
            "tag": "tooling"
          },
          {
            "title": "standalone",
            "text": "组件直接声明依赖。",
            "tag": "component"
          },
          {
            "title": "feature folder",
            "text": "按业务域组织文件。",
            "tag": "structure"
          }
        ]
      }
    },
    {
      "id": "testing",
      "title": "Angular 的强结构让组件和 service 更容易替换依赖来测试",
      "kicker": "testing",
      "nav": "测试",
      "start": 392.952,
      "end": 429.888,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "component",
            "text": "被测对象"
          },
          {
            "title": "mock service",
            "text": "替换真实依赖"
          },
          {
            "title": "fixture",
            "text": "驱动模板更新"
          },
          {
            "title": "assert",
            "text": "验证 DOM 和状态"
          }
        ]
      }
    },
    {
      "id": "changedetection",
      "title": "变更检测决定状态变化后哪些模板需要重新检查",
      "kicker": "change detection",
      "nav": "变更检测",
      "start": 429.888,
      "end": 470.208,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "触发",
            "text": "事件、异步、输入变化。",
            "tag": "trigger"
          },
          {
            "title": "检查",
            "text": "模板绑定是否变化。",
            "tag": "check"
          },
          {
            "title": "缩小范围",
            "text": "OnPush、signals、拆组件。",
            "tag": "optimize"
          }
        ]
      }
    },
    {
      "id": "architecture",
      "title": "Angular 适合把复杂业务拆成页面、领域 service 和共享基础设施",
      "kicker": "application architecture",
      "nav": "架构边界",
      "start": 470.208,
      "end": 512.856,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "page",
            "text": "组合页面流程"
          },
          {
            "title": "presenter",
            "text": "展示和输入输出"
          },
          {
            "title": "domain service",
            "text": "业务规则"
          },
          {
            "title": "api service",
            "text": "后端协议"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "Angular 的优势和成本都来自完整框架与强约束",
      "kicker": "summary",
      "nav": "整体总结",
      "start": 512.856,
      "end": 553.848,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "完整",
            "text": "路由、表单、DI、测试都有框架方案。",
            "tag": "built-in"
          },
          {
            "title": "约束",
            "text": "统一结构降低自由组合成本。",
            "tag": "discipline"
          },
          {
            "title": "边界",
            "text": "适合复杂应用和长期维护。",
            "tag": "fit"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.105,
      "text": "这一期看 Angular。"
    },
    {
      "sceneId": "overview",
      "start": 2.105,
      "end": 5.039,
      "text": "内容会具体拆开：组件和模板怎样描述界面，"
    },
    {
      "sceneId": "overview",
      "start": 5.039,
      "end": 8.707,
      "text": "dependency injection 为什么是"
    },
    {
      "sceneId": "overview",
      "start": 8.707,
      "end": 12.816,
      "text": "Angular 的核心组织方式，service 怎样承载"
    },
    {
      "sceneId": "overview",
      "start": 12.816,
      "end": 16.924,
      "text": "业务逻辑和共享能力，signals 如何表达响应式状态，"
    },
    {
      "sceneId": "overview",
      "start": 16.924,
      "end": 21.032,
      "text": "Router 和 Forms 为什么是框架内的重要部分，"
    },
    {
      "sceneId": "overview",
      "start": 21.032,
      "end": 25.14,
      "text": "RxJS 和 Observable 又常出现在什么边界。"
    },
    {
      "sceneId": "overview",
      "start": 25.14,
      "end": 30.236,
      "text": "看完之后，你应该能判断一个 Angular 问题是在模板"
    },
    {
      "sceneId": "overview",
      "start": 30.236,
      "end": 34.785,
      "text": "绑定、依赖注入、service 设计、响应式状态、"
    },
    {
      "sceneId": "overview",
      "start": 34.785,
      "end": 37.151,
      "text": "路由表单，还是工程结构层。"
    },
    {
      "sceneId": "component",
      "start": 37.274,
      "end": 41.727,
      "text": "Angular 组件通常由一个 TypeScript 类、"
    },
    {
      "sceneId": "component",
      "start": 41.727,
      "end": 43.569,
      "text": "一个模板和一组样式组成。"
    },
    {
      "sceneId": "component",
      "start": 43.569,
      "end": 48.757,
      "text": "类里声明组件状态、方法和依赖，模板里使用插值、"
    },
    {
      "sceneId": "component",
      "start": 48.757,
      "end": 54.397,
      "text": "属性绑定、事件绑定和控制流语法把这些状态接到页面。"
    },
    {
      "sceneId": "component",
      "start": 54.397,
      "end": 58.699,
      "text": "和 React 的 JSX 不同，Angular 更强调"
    },
    {
      "sceneId": "component",
      "start": 58.699,
      "end": 62.846,
      "text": "模板语言和组件类的分工；和 Vue 的 SFC 类似，"
    },
    {
      "sceneId": "component",
      "start": 62.846,
      "end": 65.919,
      "text": "它也会把当前组件的 UI 边界收在一起。"
    },
    {
      "sceneId": "component",
      "start": 65.919,
      "end": 70.713,
      "text": "理解组件时，要把“模板怎么读状态”和“类怎么改变状态”连"
    },
    {
      "sceneId": "component",
      "start": 70.713,
      "end": 75.506,
      "text": "起来，而不是把 HTML 和 TypeScript 分成"
    },
    {
      "sceneId": "component",
      "start": 75.506,
      "end": 77.047,
      "text": "两张互不相关的表。"
    },
    {
      "sceneId": "binding",
      "start": 77.162,
      "end": 82.544,
      "text": "Angular 模板里的插值显示文本，属性绑定把组件值写"
    },
    {
      "sceneId": "binding",
      "start": 82.544,
      "end": 87.926,
      "text": "到 DOM 属性或组件输入，事件绑定把用户行为接回组件方"
    },
    {
      "sceneId": "binding",
      "start": 87.926,
      "end": 90.617,
      "text": "法，双向绑定常用于表单控件。"
    },
    {
      "sceneId": "binding",
      "start": 90.617,
      "end": 94.923,
      "text": "新版 Angular 还提供更清晰的控制流写法，"
    },
    {
      "sceneId": "binding",
      "start": 94.923,
      "end": 96.717,
      "text": "用来表达条件和列表。"
    },
    {
      "sceneId": "binding",
      "start": 96.717,
      "end": 101.758,
      "text": "这里的关键是：模板应该描述 UI 和状态的关系，"
    },
    {
      "sceneId": "binding",
      "start": 101.758,
      "end": 104.489,
      "text": "不应该承载太重的业务计算。"
    },
    {
      "sceneId": "binding",
      "start": 104.489,
      "end": 109.573,
      "text": "复杂逻辑放回组件类或 service，模板保持可读，"
    },
    {
      "sceneId": "binding",
      "start": 109.573,
      "end": 115.047,
      "text": "后续排查绑定、校验和性能问题才不会变成在 HTML 里翻"
    },
    {
      "sceneId": "binding",
      "start": 115.047,
      "end": 116.025,
      "text": "业务代码。"
    },
    {
      "sceneId": "di",
      "start": 116.138,
      "end": 118.797,
      "text": "dependency injection，"
    },
    {
      "sceneId": "di",
      "start": 118.797,
      "end": 119.81,
      "text": "通常简称 DI。"
    },
    {
      "sceneId": "di",
      "start": 119.81,
      "end": 124.271,
      "text": "它解决的问题是：组件、service、拦截器、"
    },
    {
      "sceneId": "di",
      "start": 124.271,
      "end": 129.702,
      "text": "守卫这些对象之间怎样拿到彼此，而不在代码里到处 new。"
    },
    {
      "sceneId": "di",
      "start": 129.702,
      "end": 133.886,
      "text": "组件声明自己需要某个 service，Angular 的"
    },
    {
      "sceneId": "di",
      "start": 133.886,
      "end": 137.772,
      "text": "injector 负责找到或创建这个实例并提供给它。"
    },
    {
      "sceneId": "di",
      "start": 137.772,
      "end": 143.791,
      "text": "这样做的价值是依赖关系可替换、可测试、可按作用域管理。"
    },
    {
      "sceneId": "di",
      "start": 143.791,
      "end": 148.625,
      "text": "比如同一个 AuthService 可以被多个组件共享，"
    },
    {
      "sceneId": "di",
      "start": 148.625,
      "end": 150.87,
      "text": "测试时也可以换成假的实现。"
    },
    {
      "sceneId": "di",
      "start": 150.87,
      "end": 155.649,
      "text": "Angular 的强约束感，很大一部分就来自这套"
    },
    {
      "sceneId": "di",
      "start": 155.649,
      "end": 156.645,
      "text": "DI容器。"
    },
    {
      "sceneId": "service",
      "start": 156.77,
      "end": 162.011,
      "text": "Angular 项目常把可复用能力放进 service："
    },
    {
      "sceneId": "service",
      "start": 162.011,
      "end": 165.941,
      "text": "访问后端接口、保存当前用户、封装权限判断、"
    },
    {
      "sceneId": "service",
      "start": 165.941,
      "end": 168.187,
      "text": "协调缓存、提供领域计算。"
    },
    {
      "sceneId": "service",
      "start": 168.187,
      "end": 173.662,
      "text": "组件负责展示和交互，service 负责更稳定的业务能力。"
    },
    {
      "sceneId": "service",
      "start": 173.662,
      "end": 178.787,
      "text": "这样一来，同一份逻辑不会散落在多个页面组件里，"
    },
    {
      "sceneId": "service",
      "start": 178.787,
      "end": 180.347,
      "text": "也更容易测试。"
    },
    {
      "sceneId": "service",
      "start": 180.347,
      "end": 186.011,
      "text": "service 的边界需要克制：太薄会变成请求函数集合，"
    },
    {
      "sceneId": "service",
      "start": 186.011,
      "end": 189.247,
      "text": "太厚会变成无法拆分的全局大对象。"
    },
    {
      "sceneId": "service",
      "start": 189.247,
      "end": 193.412,
      "text": "比较健康的方式，是按业务能力和生命周期拆分，"
    },
    {
      "sceneId": "service",
      "start": 193.412,
      "end": 197.956,
      "text": "而不是把所有东西塞进一个 AppService。"
    },
    {
      "sceneId": "signals",
      "start": 198.074,
      "end": 202.153,
      "text": "Angular 的 signals 提供了一种更直接的响"
    },
    {
      "sceneId": "signals",
      "start": 202.153,
      "end": 203.173,
      "text": "应式状态模型。"
    },
    {
      "sceneId": "signals",
      "start": 203.173,
      "end": 207.001,
      "text": "signal 保存一个值，computed 从其他"
    },
    {
      "sceneId": "signals",
      "start": 207.001,
      "end": 211.289,
      "text": "signal 推导结果，effect 用来响应状态变化并"
    },
    {
      "sceneId": "signals",
      "start": 211.289,
      "end": 212.208,
      "text": "执行副作用。"
    },
    {
      "sceneId": "signals",
      "start": 212.208,
      "end": 217.255,
      "text": "模板读取 signal 时，可以让框架知道这块 UI 依"
    },
    {
      "sceneId": "signals",
      "start": 217.255,
      "end": 218.336,
      "text": "赖哪个状态。"
    },
    {
      "sceneId": "signals",
      "start": 218.336,
      "end": 223.115,
      "text": "对初学者来说，signals 的好处是它把“谁依赖谁”写"
    },
    {
      "sceneId": "signals",
      "start": 223.115,
      "end": 227.894,
      "text": "得更清楚；但也要注意，effect 仍然不应该变成普通业"
    },
    {
      "sceneId": "signals",
      "start": 227.894,
      "end": 229.26,
      "text": "务计算的垃圾桶。"
    },
    {
      "sceneId": "signals",
      "start": 229.26,
      "end": 233.157,
      "text": "能用 computed 表达的派生值，就不要绕到"
    },
    {
      "sceneId": "signals",
      "start": 233.157,
      "end": 235.918,
      "text": "effect 里再写回另一个状态。"
    },
    {
      "sceneId": "router",
      "start": 236.042,
      "end": 241.128,
      "text": "Angular Router 负责把 URL 映射到组件"
    },
    {
      "sceneId": "router",
      "start": 241.128,
      "end": 246.032,
      "text": "树，也支持嵌套路由、参数、守卫、懒加载和导航生命周期。"
    },
    {
      "sceneId": "router",
      "start": 246.032,
      "end": 251.034,
      "text": "对大型应用来说，路由不是“点菜单切页面”这么简单，"
    },
    {
      "sceneId": "router",
      "start": 251.034,
      "end": 256.836,
      "text": "它决定哪些功能模块什么时候加载，进入页面前要不要检查权限，"
    },
    {
      "sceneId": "router",
      "start": 256.836,
      "end": 262.438,
      "text": "URL 参数怎样变成页面状态，离开页面时是否需要保护未保"
    },
    {
      "sceneId": "router",
      "start": 262.438,
      "end": 263.238,
      "text": "存表单。"
    },
    {
      "sceneId": "router",
      "start": 263.238,
      "end": 269.098,
      "text": "把 Router 放进框架核心能力里，能让团队用同一套方"
    },
    {
      "sceneId": "router",
      "start": 269.098,
      "end": 275.168,
      "text": "式组织页面边界，但也要求目录、模块和权限规则提前设计清楚。"
    },
    {
      "sceneId": "forms",
      "start": 275.282,
      "end": 280.055,
      "text": "Angular 的表单能力分为模板驱动和响应式表单。"
    },
    {
      "sceneId": "forms",
      "start": 280.055,
      "end": 284.519,
      "text": "简单表单可以用模板驱动快速绑定，复杂表单更常用响应式表单，"
    },
    {
      "sceneId": "forms",
      "start": 284.519,
      "end": 288.213,
      "text": "把 FormControl、FormGroup、"
    },
    {
      "sceneId": "forms",
      "start": 288.213,
      "end": 292.215,
      "text": "校验器和状态变化放进 TypeScript 模型里。"
    },
    {
      "sceneId": "forms",
      "start": 292.215,
      "end": 295.943,
      "text": "这样可以清楚地知道字段值、是否 touched、"
    },
    {
      "sceneId": "forms",
      "start": 295.943,
      "end": 300.293,
      "text": "是否 dirty、是否 valid，以及异步校验和提交按"
    },
    {
      "sceneId": "forms",
      "start": 300.293,
      "end": 301.536,
      "text": "钮什么时候可用。"
    },
    {
      "sceneId": "forms",
      "start": 301.536,
      "end": 305.99,
      "text": "企业后台、审批系统、配置平台这类重表单场景，"
    },
    {
      "sceneId": "forms",
      "start": 305.99,
      "end": 311.862,
      "text": "Angular 的表单体系往往比轻量 UI 库更有存在感。"
    },
    {
      "sceneId": "rxjs",
      "start": 311.978,
      "end": 315.189,
      "text": "Angular 生态里经常会遇到 RxJS 和"
    },
    {
      "sceneId": "rxjs",
      "start": 315.189,
      "end": 316.724,
      "text": "Observable。"
    },
    {
      "sceneId": "rxjs",
      "start": 316.724,
      "end": 321.109,
      "text": "Observable 表达的是一串随时间到来的值，"
    },
    {
      "sceneId": "rxjs",
      "start": 321.109,
      "end": 322.688,
      "text": "而不是单个返回值。"
    },
    {
      "sceneId": "rxjs",
      "start": 322.688,
      "end": 325.211,
      "text": "HTTP 请求、路由参数变化、表单"
    },
    {
      "sceneId": "rxjs",
      "start": 325.211,
      "end": 329.07,
      "text": "valueChanges、WebSocket 消息，"
    },
    {
      "sceneId": "rxjs",
      "start": 329.07,
      "end": 330.406,
      "text": "都可以被组织成流。"
    },
    {
      "sceneId": "rxjs",
      "start": 330.406,
      "end": 334.477,
      "text": "RxJS 的强大之处在于组合和转换，比如 map、"
    },
    {
      "sceneId": "rxjs",
      "start": 334.477,
      "end": 339.036,
      "text": "switchMap、catchError 可以处理依赖请"
    },
    {
      "sceneId": "rxjs",
      "start": 339.036,
      "end": 341.153,
      "text": "求、取消旧请求和错误恢复。"
    },
    {
      "sceneId": "rxjs",
      "start": 341.153,
      "end": 346.805,
      "text": "它的成本也明显：操作符很多，滥用会让代码难读。"
    },
    {
      "sceneId": "rxjs",
      "start": 346.805,
      "end": 352.01,
      "text": "对初学者来说，先把 Observable 当成可订阅的数"
    },
    {
      "sceneId": "rxjs",
      "start": 352.01,
      "end": 354.985,
      "text": "据流，再逐步理解组合操作就够了。"
    },
    {
      "sceneId": "structure",
      "start": 355.106,
      "end": 359.475,
      "text": "Angular CLI 负责创建项目、运行开发服务器、"
    },
    {
      "sceneId": "structure",
      "start": 359.475,
      "end": 363.52,
      "text": "构建、测试和生成组件、service、路由等文件。"
    },
    {
      "sceneId": "structure",
      "start": 363.52,
      "end": 366.354,
      "text": "较新的 Angular 项目更多使用"
    },
    {
      "sceneId": "structure",
      "start": 366.354,
      "end": 370.606,
      "text": "standalone 组件，减少传统 NgModule"
    },
    {
      "sceneId": "structure",
      "start": 370.606,
      "end": 374.227,
      "text": "的负担，但它仍然强调清晰的依赖声明和应用边界。"
    },
    {
      "sceneId": "structure",
      "start": 374.227,
      "end": 378.391,
      "text": "目录结构上，常见做法是按功能域组织页面、"
    },
    {
      "sceneId": "structure",
      "start": 378.391,
      "end": 381.931,
      "text": "组件、service、模型和路由。"
    },
    {
      "sceneId": "structure",
      "start": 381.931,
      "end": 387.413,
      "text": "Angular 的体验像是“先给你一套公路和交通规则”，"
    },
    {
      "sceneId": "structure",
      "start": 387.413,
      "end": 392.895,
      "text": "好处是团队协作一致，坏处是刚上手会觉得文件和概念比较多。"
    },
    {
      "sceneId": "testing",
      "start": 393.002,
      "end": 396.566,
      "text": "Angular 的测试优势和 DI 关系很紧。"
    },
    {
      "sceneId": "testing",
      "start": 396.566,
      "end": 399.581,
      "text": "测试组件时，可以提供假的 service，"
    },
    {
      "sceneId": "testing",
      "start": 399.581,
      "end": 402.883,
      "text": "控制返回数据和错误；测试 service 时，"
    },
    {
      "sceneId": "testing",
      "start": 402.883,
      "end": 406.473,
      "text": "可以替换 HTTP 客户端或后端响应；测试表单时，"
    },
    {
      "sceneId": "testing",
      "start": 406.473,
      "end": 410.349,
      "text": "可以直接检查 FormControl 的 value、"
    },
    {
      "sceneId": "testing",
      "start": 410.349,
      "end": 412.503,
      "text": "valid 和 errors。"
    },
    {
      "sceneId": "testing",
      "start": 412.503,
      "end": 418.483,
      "text": "强框架结构带来的不是“自动质量”，而是更容易建立稳定的测"
    },
    {
      "sceneId": "testing",
      "start": 418.483,
      "end": 419.337,
      "text": "试入口。"
    },
    {
      "sceneId": "testing",
      "start": 419.337,
      "end": 423.954,
      "text": "相反，如果组件里直接 new 依赖、直接读全局对象、"
    },
    {
      "sceneId": "testing",
      "start": 423.954,
      "end": 428.925,
      "text": "把业务逻辑都塞进模板，Angular 的测试优势也会被你"
    },
    {
      "sceneId": "testing",
      "start": 428.925,
      "end": 429.813,
      "text": "自己绕开。"
    },
    {
      "sceneId": "changedetection",
      "start": 429.938,
      "end": 435.052,
      "text": "Angular 传统上通过变更检测检查模板绑定是否需"
    },
    {
      "sceneId": "changedetection",
      "start": 435.052,
      "end": 435.839,
      "text": "要更新。"
    },
    {
      "sceneId": "changedetection",
      "start": 435.839,
      "end": 441.45,
      "text": "组件事件、异步任务、输入变化等都可能触发检查。"
    },
    {
      "sceneId": "changedetection",
      "start": 441.45,
      "end": 446.814,
      "text": "signals 的引入让某些依赖关系可以表达得更细，"
    },
    {
      "sceneId": "changedetection",
      "start": 446.814,
      "end": 451.146,
      "text": "但理解变更检测仍然重要：如果一个页面很大，"
    },
    {
      "sceneId": "changedetection",
      "start": 451.146,
      "end": 456.097,
      "text": "频繁异步事件导致大量组件被检查，交互就可能变慢。"
    },
    {
      "sceneId": "changedetection",
      "start": 456.097,
      "end": 459.942,
      "text": "优化通常不是盲目改策略，而是先看数据流、"
    },
    {
      "sceneId": "changedetection",
      "start": 459.942,
      "end": 464.749,
      "text": "组件边界、列表规模和昂贵计算，再用 OnPush、"
    },
    {
      "sceneId": "changedetection",
      "start": 464.749,
      "end": 470.132,
      "text": "track、signals 或拆分组件缩小更新影响范围。"
    },
    {
      "sceneId": "architecture",
      "start": 470.258,
      "end": 474.804,
      "text": "一个比较健康的 Angular 应用，通常会把页面组件、"
    },
    {
      "sceneId": "architecture",
      "start": 474.804,
      "end": 479.351,
      "text": "展示组件、领域 service、API service、"
    },
    {
      "sceneId": "architecture",
      "start": 479.351,
      "end": 482.436,
      "text": "表单模型、路由守卫和共享 UI 分开。"
    },
    {
      "sceneId": "architecture",
      "start": 482.436,
      "end": 486.211,
      "text": "页面组件负责组合流程，展示组件负责输入输出，"
    },
    {
      "sceneId": "architecture",
      "start": 486.211,
      "end": 489.814,
      "text": "领域 service 负责业务规则，API"
    },
    {
      "sceneId": "architecture",
      "start": 489.814,
      "end": 493.074,
      "text": "service 负责和后端协议打交道。"
    },
    {
      "sceneId": "architecture",
      "start": 493.074,
      "end": 498.34,
      "text": "这样拆的好处是改一个表单校验规则，不会顺手影响路由；"
    },
    {
      "sceneId": "architecture",
      "start": 498.34,
      "end": 503.808,
      "text": "换一个接口字段，也不会让所有组件知道 HTTP 细节。"
    },
    {
      "sceneId": "architecture",
      "start": 503.808,
      "end": 508.821,
      "text": "Angular 的强约束正适合这种长期维护场景，"
    },
    {
      "sceneId": "architecture",
      "start": 508.821,
      "end": 512.789,
      "text": "但前提是团队真的愿意持续维护这些边界。"
    },
    {
      "sceneId": "summary",
      "start": 512.906,
      "end": 516.706,
      "text": "最后收一下：Angular 用组件类和模板组织 UI，"
    },
    {
      "sceneId": "summary",
      "start": 516.706,
      "end": 520.648,
      "text": "用 dependency injection 管理依赖，"
    },
    {
      "sceneId": "summary",
      "start": 520.648,
      "end": 523.463,
      "text": "用 service 承载跨组件业务能力，"
    },
    {
      "sceneId": "summary",
      "start": 523.463,
      "end": 527.404,
      "text": "用 signals 表达响应式状态，用 Router 和"
    },
    {
      "sceneId": "summary",
      "start": 527.404,
      "end": 530.782,
      "text": "Forms 处理大型应用里的页面边界和输入状态。"
    },
    {
      "sceneId": "summary",
      "start": 530.782,
      "end": 537.333,
      "text": "它的优势是统一、完整、可测试，适合长期维护和多人协作的大"
    },
    {
      "sceneId": "summary",
      "start": 537.333,
      "end": 542.48,
      "text": "型项目；成本是概念多、约束强、学习曲线更陡。"
    },
    {
      "sceneId": "summary",
      "start": 542.48,
      "end": 547.293,
      "text": "判断 Angular 是否合适，不是看它“重不重”，"
    },
    {
      "sceneId": "summary",
      "start": 547.293,
      "end": 552.475,
      "text": "而是看项目是否真的需要这些内建结构，以及团队是否愿意遵守"
    },
    {
      "sceneId": "summary",
      "start": 552.475,
      "end": 553.771,
      "text": "这套工程纪律。"
    }
  ]
};

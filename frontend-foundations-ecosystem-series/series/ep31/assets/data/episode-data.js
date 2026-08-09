window.FRONTEND_EPISODE = {
  "title": "React 深讲：组件函数、Hooks、状态更新与生态边界",
  "duration": 550.752,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 React、JSX、Hooks、useState、useEffect、props、state、render、Router、Next.js、memo、key、Strict Mode 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "React 把界面拆成组件函数，再用状态变化驱动 UI 重新计算",
      "kicker": "React / mental model",
      "nav": "本期内容",
      "start": 0,
      "end": 39.336,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "事件",
            "text": "用户点击或输入"
          },
          {
            "title": "state",
            "text": "状态被更新"
          },
          {
            "title": "render",
            "text": "组件重新计算 UI"
          },
          {
            "title": "commit",
            "text": "同步到 DOM"
          }
        ]
      }
    },
    {
      "id": "component",
      "title": "React 组件本质上是用数据计算界面的函数",
      "kicker": "component function",
      "nav": "组件函数",
      "start": 39.336,
      "end": 80.064,
      "visual": {
        "type": "code",
        "title": "组件函数",
        "code": "function Counter({ step }) {\n  const [count, setCount] = useState(0);\n  return <button>{count + step}</button>;\n}",
        "points": [
          "props 是外部输入。",
          "state 是组件记住的状态。",
          "返回值描述当前 UI。"
        ]
      }
    },
    {
      "id": "jsx",
      "title": "JSX 让结构和逻辑靠得更近，但它仍然是 JavaScript 表达式",
      "kicker": "JSX",
      "nav": "JSX",
      "start": 80.064,
      "end": 119.688,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "看起来像 HTML",
            "text": "<button className=\"primary\">保存</button>",
            "tag": "structure"
          },
          {
            "title": "实际走 JS",
            "text": "变量、条件、数组 map 都按 JavaScript 规则执行。",
            "tag": "expression"
          }
        ]
      }
    },
    {
      "id": "state",
      "title": "state 更新不是立刻改变量，而是安排一次新的渲染",
      "kicker": "state update",
      "nav": "状态更新",
      "start": 119.688,
      "end": 159.384,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "click",
            "text": "触发事件"
          },
          {
            "title": "setCount",
            "text": "登记新状态"
          },
          {
            "title": "batch",
            "text": "批量处理更新"
          },
          {
            "title": "render",
            "text": "用新状态计算 UI"
          }
        ]
      }
    },
    {
      "id": "hooks",
      "title": "Hooks 让函数组件拥有状态和生命周期入口",
      "kicker": "Hooks",
      "nav": "Hooks",
      "start": 159.384,
      "end": 198.936,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "useState",
            "text": "保存会触发渲染的状态。",
            "tag": "state"
          },
          {
            "title": "useRef",
            "text": "保存不触发渲染的可变引用。",
            "tag": "ref"
          },
          {
            "title": "useMemo",
            "text": "缓存一次计算结果。",
            "tag": "cache"
          }
        ]
      }
    },
    {
      "id": "effect",
      "title": "useEffect 用来同步外部系统，不是普通计算的收纳箱",
      "kicker": "useEffect",
      "nav": "Effect",
      "start": 198.936,
      "end": 237.12,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "render",
            "text": "计算 UI"
          },
          {
            "title": "commit",
            "text": "更新 DOM"
          },
          {
            "title": "effect",
            "text": "同步外部系统"
          },
          {
            "title": "cleanup",
            "text": "清理旧同步"
          }
        ]
      }
    },
    {
      "id": "dataflow",
      "title": "React 默认用单向数据流组织组件协作",
      "kicker": "props / state",
      "nav": "数据流",
      "start": 237.12,
      "end": 276.96,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "parent state",
            "text": "保存事实状态"
          },
          {
            "title": "props",
            "text": "向下传递数据"
          },
          {
            "title": "event",
            "text": "子组件触发意图"
          },
          {
            "title": "update",
            "text": "父组件更新状态"
          }
        ]
      }
    },
    {
      "id": "list",
      "title": "key 决定列表项的身份，不只是为了消除警告",
      "kicker": "key",
      "nav": "列表复用",
      "start": 276.96,
      "end": 315.12,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "不稳定 key",
            "text": "用 index 表示身份，排序后身份跟着位置跑。",
            "tag": "bug"
          },
          {
            "title": "稳定 key",
            "text": "用 id 表示身份，排序后组件还能对应原数据。",
            "tag": "identity"
          }
        ]
      }
    },
    {
      "id": "commit",
      "title": "render 阶段计算 UI，commit 阶段才真正改 DOM",
      "kicker": "render / commit",
      "nav": "提交阶段",
      "start": 315.12,
      "end": 353.976,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "render",
            "text": "计算下一份 UI"
          },
          {
            "title": "diff",
            "text": "比较变化"
          },
          {
            "title": "commit",
            "text": "更新 DOM"
          },
          {
            "title": "effect",
            "text": "处理外部同步"
          }
        ]
      }
    },
    {
      "id": "form",
      "title": "受控组件让输入框的值来自 React state",
      "kicker": "controlled form",
      "nav": "表单状态",
      "start": 353.976,
      "end": 393.216,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "input",
            "text": "用户输入"
          },
          {
            "title": "onChange",
            "text": "提交新值"
          },
          {
            "title": "state",
            "text": "保存表单值"
          },
          {
            "title": "value",
            "text": "回填控件"
          }
        ]
      }
    },
    {
      "id": "serverdata",
      "title": "服务端数据不是普通 UI state，需要处理缓存、重试和失效",
      "kicker": "server state",
      "nav": "数据请求",
      "start": 393.216,
      "end": 433.992,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "UI state",
            "text": "弹窗、选中项、临时输入，主要由页面交互产生。",
            "tag": "client"
          },
          {
            "title": "server state",
            "text": "接口数据的缓存副本，需要刷新、失效和错误处理。",
            "tag": "remote"
          }
        ]
      }
    },
    {
      "id": "performance",
      "title": "React 性能问题通常来自无关渲染、昂贵计算和不稳定引用",
      "kicker": "performance",
      "nav": "性能边界",
      "start": 433.992,
      "end": 471.648,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "先测量",
            "text": "Profiler 找出慢在哪里。",
            "tag": "measure"
          },
          {
            "title": "再拆分",
            "text": "缩小受影响组件树。",
            "tag": "scope"
          },
          {
            "title": "后缓存",
            "text": "memo 只用于有证据的热点。",
            "tag": "cache"
          }
        ]
      }
    },
    {
      "id": "frameworks",
      "title": "React 应用常常需要框架来补齐路由、数据和渲染架构",
      "kicker": "ecosystem boundary",
      "nav": "生态边界",
      "start": 471.648,
      "end": 512.712,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "React",
            "text": "组件和 UI 更新"
          },
          {
            "title": "Router",
            "text": "页面边界"
          },
          {
            "title": "data",
            "text": "加载和缓存"
          },
          {
            "title": "framework",
            "text": "渲染与交付"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "React 的核心不是 API 数量，而是渲染模型和生态边界",
      "kicker": "summary",
      "nav": "整体总结",
      "start": 512.712,
      "end": 550.752,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "组件",
            "text": "数据计算 UI。",
            "tag": "render"
          },
          {
            "title": "状态",
            "text": "更新触发重新计算。",
            "tag": "state"
          },
          {
            "title": "生态",
            "text": "路由、数据、SSR 由生态组合。",
            "tag": "boundary"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 1.888,
      "text": "这一期看 React。"
    },
    {
      "sceneId": "overview",
      "start": 1.888,
      "end": 6.095,
      "text": "内容会比框架横向比较更具体：组件函数怎样返回 UI，"
    },
    {
      "sceneId": "overview",
      "start": 6.095,
      "end": 10.788,
      "text": "JSX 为什么既像 HTML 又是 JavaScript，"
    },
    {
      "sceneId": "overview",
      "start": 10.788,
      "end": 15.319,
      "text": "props 和 state 怎样分工，Hooks 为什么"
    },
    {
      "sceneId": "overview",
      "start": 15.319,
      "end": 20.012,
      "text": "必须按固定顺序调用，useEffect 适合放什么副作用，"
    },
    {
      "sceneId": "overview",
      "start": 20.012,
      "end": 24.543,
      "text": "列表 key 为什么会影响复用，最后再看 React 本"
    },
    {
      "sceneId": "overview",
      "start": 24.543,
      "end": 28.265,
      "text": "身和路由、数据请求、服务端渲染框架之间的边界。"
    },
    {
      "sceneId": "overview",
      "start": 28.265,
      "end": 33.671,
      "text": "看完之后，你应该能判断一个 React 问题到底发生在组"
    },
    {
      "sceneId": "overview",
      "start": 33.671,
      "end": 37.726,
      "text": "件表达、状态更新、effect、列表复用，"
    },
    {
      "sceneId": "overview",
      "start": 37.726,
      "end": 39.271,
      "text": "还是生态工具层。"
    },
    {
      "sceneId": "component",
      "start": 39.386,
      "end": 42.42,
      "text": "React 组件通常写成函数。"
    },
    {
      "sceneId": "component",
      "start": 42.42,
      "end": 46.144,
      "text": "函数接收 props，读取当前 state，"
    },
    {
      "sceneId": "component",
      "start": 46.144,
      "end": 48.344,
      "text": "然后返回一段 UI 描述。"
    },
    {
      "sceneId": "component",
      "start": 48.344,
      "end": 54.218,
      "text": "这里容易误解的一点是，组件函数不是只在页面第一次打开时运"
    },
    {
      "sceneId": "component",
      "start": 54.218,
      "end": 58.833,
      "text": "行一次；只要相关状态变化，它就可能再次执行。"
    },
    {
      "sceneId": "component",
      "start": 58.833,
      "end": 64.521,
      "text": "React 关心的是这次执行返回的结果和上一次有什么差异，"
    },
    {
      "sceneId": "component",
      "start": 64.521,
      "end": 67.855,
      "text": "然后把需要变化的部分提交给浏览器。"
    },
    {
      "sceneId": "component",
      "start": 67.855,
      "end": 73.44,
      "text": "也就是说，组件函数里应该主要放“根据数据得到界面”的逻辑，"
    },
    {
      "sceneId": "component",
      "start": 73.44,
      "end": 78.832,
      "text": "不适合直接塞网络请求、定时器、手动改 DOM 这类有外部"
    },
    {
      "sceneId": "component",
      "start": 78.832,
      "end": 79.988,
      "text": "影响的动作。"
    },
    {
      "sceneId": "jsx",
      "start": 80.114,
      "end": 84.507,
      "text": "JSX 不是浏览器原生 HTML 文件里的语法，"
    },
    {
      "sceneId": "jsx",
      "start": 84.507,
      "end": 89.633,
      "text": "它会经过工具转换，变成 JavaScript 可以执行的"
    },
    {
      "sceneId": "jsx",
      "start": 89.633,
      "end": 91.463,
      "text": "函数调用或等价结构。"
    },
    {
      "sceneId": "jsx",
      "start": 91.463,
      "end": 96.502,
      "text": "它的好处是把 UI 结构、变量、条件和列表放在同一个组件"
    },
    {
      "sceneId": "jsx",
      "start": 96.502,
      "end": 99.381,
      "text": "上下文里，坏处是你必须记住它遵守"
    },
    {
      "sceneId": "jsx",
      "start": 99.381,
      "end": 101.721,
      "text": "JavaScript规则。"
    },
    {
      "sceneId": "jsx",
      "start": 101.721,
      "end": 105.746,
      "text": "比如 class 要写成 className，"
    },
    {
      "sceneId": "jsx",
      "start": 105.746,
      "end": 110.471,
      "text": "事件处理器传的是函数引用，花括号里放表达式而不是语句。"
    },
    {
      "sceneId": "jsx",
      "start": 110.471,
      "end": 114.627,
      "text": "初学 React 时，很多报错不是“标签写错了”，"
    },
    {
      "sceneId": "jsx",
      "start": 114.627,
      "end": 118.95,
      "text": "而是 JSX 里混入了不合法的 JavaScript"
    },
    {
      "sceneId": "jsx",
      "start": 118.95,
      "end": 119.615,
      "text": "表达式。"
    },
    {
      "sceneId": "state",
      "start": 119.738,
      "end": 123.804,
      "text": "useState 返回当前 state 和一个更新函数。"
    },
    {
      "sceneId": "state",
      "start": 123.804,
      "end": 129.067,
      "text": "调用更新函数时，不应该把它理解成“把这个变量原地改掉”，"
    },
    {
      "sceneId": "state",
      "start": 129.067,
      "end": 134.33,
      "text": "更准确的说法是：告诉 React 下一次渲染应该使用新的"
    },
    {
      "sceneId": "state",
      "start": 134.33,
      "end": 135.082,
      "text": "状态值。"
    },
    {
      "sceneId": "state",
      "start": 135.082,
      "end": 139.655,
      "text": "React 会把同一次事件里的多个更新合并处理，"
    },
    {
      "sceneId": "state",
      "start": 139.655,
      "end": 142.323,
      "text": "减少不必要的 DOM 操作。"
    },
    {
      "sceneId": "state",
      "start": 142.323,
      "end": 146.2,
      "text": "遇到基于旧值计算新值的场景，推荐传入更新函数，"
    },
    {
      "sceneId": "state",
      "start": 146.2,
      "end": 150.245,
      "text": "比如 setCount(c => c + 1)。"
    },
    {
      "sceneId": "state",
      "start": 150.245,
      "end": 153.519,
      "text": "这样可以避免在闭包里读到旧值。"
    },
    {
      "sceneId": "state",
      "start": 153.519,
      "end": 156.702,
      "text": "这个模型解释了很多 React 里的“为什么"
    },
    {
      "sceneId": "state",
      "start": 156.702,
      "end": 159.307,
      "text": "console 里还是旧值”的问题。"
    },
    {
      "sceneId": "hooks",
      "start": 159.434,
      "end": 163.919,
      "text": "Hooks 解决的是函数组件怎样记住状态、"
    },
    {
      "sceneId": "hooks",
      "start": 163.919,
      "end": 167.549,
      "text": "读取上下文、缓存计算和执行副作用。"
    },
    {
      "sceneId": "hooks",
      "start": 167.549,
      "end": 173.327,
      "text": "它有一个很重要的规则：不要在条件、循环或嵌套函数里调用"
    },
    {
      "sceneId": "hooks",
      "start": 173.327,
      "end": 174.397,
      "text": "Hook。"
    },
    {
      "sceneId": "hooks",
      "start": 174.397,
      "end": 179.467,
      "text": "原因不是语法洁癖，而是 React 需要靠调用顺序把每次"
    },
    {
      "sceneId": "hooks",
      "start": 179.467,
      "end": 183.269,
      "text": "渲染里的 Hook 对应到同一个状态槽位。"
    },
    {
      "sceneId": "hooks",
      "start": 183.269,
      "end": 188.84,
      "text": "如果某次渲染少调用了一个 Hook，后面的状态就会错位。"
    },
    {
      "sceneId": "hooks",
      "start": 188.84,
      "end": 192.026,
      "text": "把这个规则想清楚，再看 useState、"
    },
    {
      "sceneId": "hooks",
      "start": 192.026,
      "end": 195.061,
      "text": "useMemo、useCallback、"
    },
    {
      "sceneId": "hooks",
      "start": 195.061,
      "end": 198.854,
      "text": "useRef，就不会把它们当成随机散落的魔法函数。"
    },
    {
      "sceneId": "effect",
      "start": 198.986,
      "end": 203.966,
      "text": "useEffect 常被初学者当成“组件加载后执行代码”"
    },
    {
      "sceneId": "effect",
      "start": 203.966,
      "end": 208.768,
      "text": "的地方，但它真正适合处理的是和外部系统同步：订阅事件、"
    },
    {
      "sceneId": "effect",
      "start": 208.768,
      "end": 213.571,
      "text": "启动定时器、请求数据、接入第三方库，或者把 React"
    },
    {
      "sceneId": "effect",
      "start": 213.571,
      "end": 215.883,
      "text": "状态同步到浏览器 API。"
    },
    {
      "sceneId": "effect",
      "start": 215.883,
      "end": 220.615,
      "text": "它的依赖数组描述的是 effect 依赖哪些值；"
    },
    {
      "sceneId": "effect",
      "start": 220.615,
      "end": 225.938,
      "text": "值变了，旧的同步关系可能需要清理，再建立新的同步关系。"
    },
    {
      "sceneId": "effect",
      "start": 225.938,
      "end": 230.129,
      "text": "很多 React 代码混乱，是因为把派生数据、"
    },
    {
      "sceneId": "effect",
      "start": 230.129,
      "end": 233.955,
      "text": "格式化计算、状态重置都塞进 effect，"
    },
    {
      "sceneId": "effect",
      "start": 233.955,
      "end": 237.052,
      "text": "结果制造出额外渲染和难追踪的依赖。"
    },
    {
      "sceneId": "dataflow",
      "start": 237.17,
      "end": 242.061,
      "text": "React 项目里，最常见的数据流是父组件保存状态，"
    },
    {
      "sceneId": "dataflow",
      "start": 242.061,
      "end": 246.387,
      "text": "通过 props 传给子组件；子组件发生点击、"
    },
    {
      "sceneId": "dataflow",
      "start": 246.387,
      "end": 251.654,
      "text": "输入或选择时，调用父组件传下来的回调，告诉父组件“我想改"
    },
    {
      "sceneId": "dataflow",
      "start": 251.654,
      "end": 252.595,
      "text": "变什么”。"
    },
    {
      "sceneId": "dataflow",
      "start": 252.595,
      "end": 257.215,
      "text": "这种单向数据流让变化路径更容易追踪，但也会带来"
    },
    {
      "sceneId": "dataflow",
      "start": 257.215,
      "end": 260.027,
      "text": "props 层层传递的问题。"
    },
    {
      "sceneId": "dataflow",
      "start": 260.027,
      "end": 265.186,
      "text": "小范围可以提升状态位置，大范围可以用 context 或"
    },
    {
      "sceneId": "dataflow",
      "start": 265.186,
      "end": 266.291,
      "text": "状态管理库。"
    },
    {
      "sceneId": "dataflow",
      "start": 266.291,
      "end": 270.53,
      "text": "关键不是看到 props 多就立刻上库，"
    },
    {
      "sceneId": "dataflow",
      "start": 270.53,
      "end": 274.769,
      "text": "而是先判断状态属于局部交互、跨组件共享，"
    },
    {
      "sceneId": "dataflow",
      "start": 274.769,
      "end": 276.889,
      "text": "还是服务端数据缓存。"
    },
    {
      "sceneId": "list",
      "start": 277.01,
      "end": 282.018,
      "text": "渲染列表时，key 用来告诉 React 每个列表项的稳"
    },
    {
      "sceneId": "list",
      "start": 282.018,
      "end": 282.734,
      "text": "定身份。"
    },
    {
      "sceneId": "list",
      "start": 282.734,
      "end": 287.801,
      "text": "没有 key，或者把数组下标当成会变化列表的 key，"
    },
    {
      "sceneId": "list",
      "start": 287.801,
      "end": 292.68,
      "text": "React 可能在插入、删除、排序时复用错组件实例。"
    },
    {
      "sceneId": "list",
      "start": 292.68,
      "end": 298.929,
      "text": "表面上看只是数据顺序变了，实际可能导致输入框内容跑到另一"
    },
    {
      "sceneId": "list",
      "start": 298.929,
      "end": 303.169,
      "text": "行、动画状态错位、局部状态被错误保留。"
    },
    {
      "sceneId": "list",
      "start": 303.169,
      "end": 307.802,
      "text": "稳定 key 通常来自业务 ID，而不是当前位置。"
    },
    {
      "sceneId": "list",
      "start": 307.802,
      "end": 313.292,
      "text": "理解 key，其实是在理解 React 怎样在两次渲染结"
    },
    {
      "sceneId": "list",
      "start": 313.292,
      "end": 315.057,
      "text": "果之间做身份匹配。"
    },
    {
      "sceneId": "commit",
      "start": 315.17,
      "end": 318.761,
      "text": "React 更新可以粗略分成两个阶段。"
    },
    {
      "sceneId": "commit",
      "start": 318.761,
      "end": 322.998,
      "text": "render 阶段根据新的 props 和 state"
    },
    {
      "sceneId": "commit",
      "start": 322.998,
      "end": 326.608,
      "text": "计算下一份 UI 描述，这个阶段应该保持纯净，"
    },
    {
      "sceneId": "commit",
      "start": 326.608,
      "end": 328.177,
      "text": "不直接读写外部系统。"
    },
    {
      "sceneId": "commit",
      "start": 328.177,
      "end": 331.607,
      "text": "commit 阶段才把需要变化的部分提交到 DOM，"
    },
    {
      "sceneId": "commit",
      "start": 331.607,
      "end": 335.432,
      "text": "并运行 layout effect 或普通 effect。"
    },
    {
      "sceneId": "commit",
      "start": 335.432,
      "end": 340.453,
      "text": "把这两个阶段分开，会解释很多现象：为什么组件函数可能被调"
    },
    {
      "sceneId": "commit",
      "start": 340.453,
      "end": 345.474,
      "text": "用多次，为什么 Strict Mode 会帮助暴露不纯的"
    },
    {
      "sceneId": "commit",
      "start": 345.474,
      "end": 349.778,
      "text": "渲染逻辑，为什么手动读 DOM 尺寸要放到合适的"
    },
    {
      "sceneId": "commit",
      "start": 349.778,
      "end": 353.902,
      "text": "effect 里，而不是随手写在组件函数顶部。"
    },
    {
      "sceneId": "form",
      "start": 354.026,
      "end": 357.085,
      "text": "React 里常见的受控表单，是把 input 的"
    },
    {
      "sceneId": "form",
      "start": 357.085,
      "end": 360.388,
      "text": "value 绑定到 state，再用 onChange"
    },
    {
      "sceneId": "form",
      "start": 360.388,
      "end": 361.489,
      "text": "更新 state。"
    },
    {
      "sceneId": "form",
      "start": 361.489,
      "end": 366.115,
      "text": "这样做的好处是校验、禁用按钮、联动字段、"
    },
    {
      "sceneId": "form",
      "start": 366.115,
      "end": 370.973,
      "text": "提交前整理数据都可以从同一份状态推导出来。"
    },
    {
      "sceneId": "form",
      "start": 370.973,
      "end": 375.804,
      "text": "代价是每次输入都会触发状态更新和重新渲染，"
    },
    {
      "sceneId": "form",
      "start": 375.804,
      "end": 380.404,
      "text": "所以大型表单需要拆分组件、减少无关渲染，"
    },
    {
      "sceneId": "form",
      "start": 380.404,
      "end": 384.315,
      "text": "或者使用专门的表单库管理字段订阅。"
    },
    {
      "sceneId": "form",
      "start": 384.315,
      "end": 390.988,
      "text": "简单表单可以直接受控，超大表单要考虑性能和用户输入延迟，"
    },
    {
      "sceneId": "form",
      "start": 390.988,
      "end": 393.133,
      "text": "不能只看写法优雅。"
    },
    {
      "sceneId": "serverdata",
      "start": 393.266,
      "end": 396.395,
      "text": "React 本身不规定数据请求方案。"
    },
    {
      "sceneId": "serverdata",
      "start": 396.395,
      "end": 401.92,
      "text": "你可以在 effect 里请求数据，但真实项目还要处理加"
    },
    {
      "sceneId": "serverdata",
      "start": 401.92,
      "end": 406.655,
      "text": "载状态、错误状态、重复请求、缓存命中、参数变化、"
    },
    {
      "sceneId": "serverdata",
      "start": 406.655,
      "end": 410.009,
      "text": "页面切换、重新验证和取消过期请求。"
    },
    {
      "sceneId": "serverdata",
      "start": 410.009,
      "end": 414.914,
      "text": "这里要区分两类状态：UI state 是当前页面交互产生"
    },
    {
      "sceneId": "serverdata",
      "start": 414.914,
      "end": 419.819,
      "text": "的状态，比如弹窗开关；server state 是服务端"
    },
    {
      "sceneId": "serverdata",
      "start": 419.819,
      "end": 423.148,
      "text": "事实在客户端的缓存副本，比如商品列表。"
    },
    {
      "sceneId": "serverdata",
      "start": 423.148,
      "end": 427.795,
      "text": "server state 往往需要专门的数据请求库或框架"
    },
    {
      "sceneId": "serverdata",
      "start": 427.795,
      "end": 431.944,
      "text": "能力来管理，否则组件里会堆满请求、loading、"
    },
    {
      "sceneId": "serverdata",
      "start": 431.944,
      "end": 433.936,
      "text": "error 和清理逻辑。"
    },
    {
      "sceneId": "performance",
      "start": 434.042,
      "end": 438.027,
      "text": "React 组件重新渲染本身不是错误。"
    },
    {
      "sceneId": "performance",
      "start": 438.027,
      "end": 443.388,
      "text": "真正需要关注的是：一次更新让太大的组件树都重新计算，"
    },
    {
      "sceneId": "performance",
      "start": 443.388,
      "end": 449.162,
      "text": "列表里每一项都做昂贵计算，或者传给子组件的对象和函数每次"
    },
    {
      "sceneId": "performance",
      "start": 449.162,
      "end": 452.049,
      "text": "都变，导致 memo 失效。"
    },
    {
      "sceneId": "performance",
      "start": 452.049,
      "end": 454.533,
      "text": "优化时先用 Profiler 或浏览器"
    },
    {
      "sceneId": "performance",
      "start": 454.533,
      "end": 457.541,
      "text": "Performance 找证据，再决定拆组件、"
    },
    {
      "sceneId": "performance",
      "start": 457.541,
      "end": 459.894,
      "text": "移动状态、虚拟列表、useMemo、"
    },
    {
      "sceneId": "performance",
      "start": 459.894,
      "end": 463.163,
      "text": "useCallback 或 React.memo。"
    },
    {
      "sceneId": "performance",
      "start": 463.163,
      "end": 468.3,
      "text": "没有证据地到处包 memo，常常只是增加理解成本，"
    },
    {
      "sceneId": "performance",
      "start": 468.3,
      "end": 471.587,
      "text": "还可能掩盖数据流设计本身的问题。"
    },
    {
      "sceneId": "frameworks",
      "start": 471.698,
      "end": 475.37,
      "text": "做一个真实 React 应用，不只写组件。"
    },
    {
      "sceneId": "frameworks",
      "start": 475.37,
      "end": 480.828,
      "text": "你还要决定路由怎么切，数据在哪里加载，错误边界怎么处理，"
    },
    {
      "sceneId": "frameworks",
      "start": 480.828,
      "end": 486.287,
      "text": "SEO 是否需要服务端生成 HTML，静态页面是否可以提"
    },
    {
      "sceneId": "frameworks",
      "start": 486.287,
      "end": 489.406,
      "text": "前构建，部署后缓存和回滚怎么做。"
    },
    {
      "sceneId": "frameworks",
      "start": 489.406,
      "end": 493.509,
      "text": "React 官方也把新应用引导到框架语境里，"
    },
    {
      "sceneId": "frameworks",
      "start": 493.509,
      "end": 498.358,
      "text": "因为 Next.js、Remix 这类方案会把路由、"
    },
    {
      "sceneId": "frameworks",
      "start": 498.358,
      "end": 503.02,
      "text": "数据加载、SSR、SSG、构建和部署约束组合起来。"
    },
    {
      "sceneId": "frameworks",
      "start": 503.02,
      "end": 508.15,
      "text": "选择 React 时，不能只问组件写法喜不喜欢，"
    },
    {
      "sceneId": "frameworks",
      "start": 508.15,
      "end": 512.639,
      "text": "还要问团队准备采用哪套应用框架和工程纪律。"
    },
    {
      "sceneId": "summary",
      "start": 512.762,
      "end": 516.797,
      "text": "最后收一下：React 用组件函数描述 UI，"
    },
    {
      "sceneId": "summary",
      "start": 516.797,
      "end": 521.709,
      "text": "用 props 接收外部输入，用 state 保存组件状"
    },
    {
      "sceneId": "summary",
      "start": 521.709,
      "end": 525.744,
      "text": "态；状态更新会安排新的渲染，而不是原地改变量；"
    },
    {
      "sceneId": "summary",
      "start": 525.744,
      "end": 530.655,
      "text": "Hooks 依赖稳定调用顺序，effect 负责和外部系"
    },
    {
      "sceneId": "summary",
      "start": 530.655,
      "end": 535.567,
      "text": "统同步；key 决定列表项身份；React 本身偏 UI"
    },
    {
      "sceneId": "summary",
      "start": 535.567,
      "end": 540.304,
      "text": "层，路由、数据请求、SSR、构建和全栈能力通常交给生态"
    },
    {
      "sceneId": "summary",
      "start": 540.304,
      "end": 541.181,
      "text": "框架和库。"
    },
    {
      "sceneId": "summary",
      "start": 541.181,
      "end": 546.721,
      "text": "判断 React 是否适合一个项目，要看团队能不能管理这"
    },
    {
      "sceneId": "summary",
      "start": 546.721,
      "end": 550.678,
      "text": "种自由度，以及是否需要强约束的内建方案。"
    }
  ]
};

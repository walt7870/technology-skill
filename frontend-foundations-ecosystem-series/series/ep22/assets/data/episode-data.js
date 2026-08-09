window.FRONTEND_EPISODE = {
  "title": "组件化 UI 与响应式更新模型",
  "duration": 178.008,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 component、state、props、declarative UI、reactivity、scheduler、DOM 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "组件把界面拆成可组合的状态单元",
      "kicker": "component / state",
      "nav": "本期内容",
      "start": 0,
      "end": 30.24,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "状态",
            "text": "用户和数据变化"
          },
          {
            "title": "组件",
            "text": "描述界面片段"
          },
          {
            "title": "渲染",
            "text": "生成 UI 结果"
          },
          {
            "title": "更新",
            "text": "同步到 DOM"
          }
        ]
      }
    },
    {
      "id": "component",
      "title": "组件把结构、样式和交互放进一个边界",
      "kicker": "component",
      "nav": "组件",
      "start": 30.24,
      "end": 53.424,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "输入",
            "text": "props 或参数。",
            "tag": "in"
          },
          {
            "title": "状态",
            "text": "组件内部变化。",
            "tag": "state"
          },
          {
            "title": "输出",
            "text": "事件和回调。",
            "tag": "out"
          }
        ]
      }
    },
    {
      "id": "props-state",
      "title": "props 是外部输入，state 是内部变化",
      "kicker": "props / state",
      "nav": "props/state",
      "start": 53.424,
      "end": 81.768,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "父组件",
            "text": "传入 props"
          },
          {
            "title": "子组件",
            "text": "读取 props"
          },
          {
            "title": "内部交互",
            "text": "更新 state"
          },
          {
            "title": "重新渲染",
            "text": "界面同步"
          }
        ]
      }
    },
    {
      "id": "declarative",
      "title": "声明式 UI 用状态描述结果，而不是手动改每个 DOM",
      "kicker": "declarative UI",
      "nav": "声明式 UI",
      "start": 81.768,
      "end": 109.32,
      "visual": {
        "type": "code",
        "code": "view = render(state)\n\nstate.count = state.count + 1\nview = render(state)",
        "title": "状态推导界面",
        "points": [
          "界面来自状态。",
          "更新来自重新计算。"
        ]
      }
    },
    {
      "id": "reactivity",
      "title": "响应式系统追踪状态和界面的依赖关系",
      "kicker": "reactivity",
      "nav": "响应式",
      "start": 109.32,
      "end": 130.704,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "读取状态",
            "text": "建立依赖"
          },
          {
            "title": "状态变化",
            "text": "触发通知"
          },
          {
            "title": "定位影响",
            "text": "找到视图片段"
          },
          {
            "title": "更新 UI",
            "text": "同步结果"
          }
        ]
      }
    },
    {
      "id": "scheduler",
      "title": "调度器把多次变化合并成更合适的更新",
      "kicker": "scheduler",
      "nav": "调度",
      "start": 130.704,
      "end": 155.544,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "batch",
            "text": "合并多次变化。",
            "tag": "queue"
          },
          {
            "title": "priority",
            "text": "区分紧急程度。",
            "tag": "time"
          },
          {
            "title": "paint",
            "text": "配合浏览器渲染。",
            "tag": "frame"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "组件化和响应式是理解框架的公共底层",
      "kicker": "下一期：框架架构比较",
      "nav": "整体总结",
      "start": 155.544,
      "end": 178.008,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "边界",
            "text": "组件。",
            "tag": "component"
          },
          {
            "title": "数据",
            "text": "props / state。",
            "tag": "flow"
          },
          {
            "title": "更新",
            "text": "响应式和调度。",
            "tag": "render"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 4.347,
      "text": "这一期进入组件化 UI 与响应式更新模型。"
    },
    {
      "sceneId": "overview",
      "start": 4.347,
      "end": 8.797,
      "text": "我们会讲组件为什么把结构、状态和交互放在一起，"
    },
    {
      "sceneId": "overview",
      "start": 8.797,
      "end": 13.246,
      "text": "props 和 state 怎样形成数据入口，"
    },
    {
      "sceneId": "overview",
      "start": 13.246,
      "end": 18.663,
      "text": "声明式 UI 如何从状态推导界面，响应式系统怎样知道哪里"
    },
    {
      "sceneId": "overview",
      "start": 18.663,
      "end": 23.306,
      "text": "需要更新，以及调度器为什么要把多次变化合并处理。"
    },
    {
      "sceneId": "overview",
      "start": 23.306,
      "end": 26.491,
      "text": "理解这层模型，再看 React、Vue、"
    },
    {
      "sceneId": "overview",
      "start": 26.491,
      "end": 30.154,
      "text": "Angular 和 Svelte 会清楚很多。"
    },
    {
      "sceneId": "component",
      "start": 30.29,
      "end": 34.37,
      "text": "组件不是简单地把 HTML 切成小块。"
    },
    {
      "sceneId": "component",
      "start": 34.37,
      "end": 39.9,
      "text": "它更像一个带输入、内部状态和事件输出的 UI 单元。"
    },
    {
      "sceneId": "component",
      "start": 39.9,
      "end": 45.375,
      "text": "组件边界清楚时，团队可以复用、测试和替换它。"
    },
    {
      "sceneId": "component",
      "start": 45.375,
      "end": 50.701,
      "text": "边界混乱时，状态到处流动，DOM 到处被改，"
    },
    {
      "sceneId": "component",
      "start": 50.701,
      "end": 53.364,
      "text": "界面就会越来越难维护。"
    },
    {
      "sceneId": "props-state",
      "start": 53.474,
      "end": 59.157,
      "text": "props 通常来自父组件，用来描述这个组件应该显示什么。"
    },
    {
      "sceneId": "props-state",
      "start": 59.157,
      "end": 64.551,
      "text": "state 则记录组件自己管理的变化，比如输入框内容、"
    },
    {
      "sceneId": "props-state",
      "start": 64.551,
      "end": 66.549,
      "text": "展开状态、加载状态。"
    },
    {
      "sceneId": "props-state",
      "start": 66.549,
      "end": 71.485,
      "text": "把 props 当成只读输入，把 state 控制在合适"
    },
    {
      "sceneId": "props-state",
      "start": 71.485,
      "end": 73.6,
      "text": "范围内，组件才容易推理。"
    },
    {
      "sceneId": "props-state",
      "start": 73.6,
      "end": 79.5,
      "text": "状态越靠近使用位置，越容易维护；跨越多个组件时，"
    },
    {
      "sceneId": "props-state",
      "start": 79.5,
      "end": 81.712,
      "text": "就要考虑共享状态。"
    },
    {
      "sceneId": "declarative",
      "start": 81.818,
      "end": 86.873,
      "text": "直接 DOM 编程通常是：找到节点，改文本，"
    },
    {
      "sceneId": "declarative",
      "start": 86.873,
      "end": 88.941,
      "text": "改类名，绑定事件。"
    },
    {
      "sceneId": "declarative",
      "start": 88.941,
      "end": 92.945,
      "text": "声明式 UI 更像是：当 count 是 1 时，"
    },
    {
      "sceneId": "declarative",
      "start": 92.945,
      "end": 96.147,
      "text": "界面显示 1；当 count 变成 2，"
    },
    {
      "sceneId": "declarative",
      "start": 96.147,
      "end": 97.909,
      "text": "界面自然应该显示 2。"
    },
    {
      "sceneId": "declarative",
      "start": 97.909,
      "end": 103.697,
      "text": "框架会比较状态前后的结果，把必要变化应用到 DOM。"
    },
    {
      "sceneId": "declarative",
      "start": 103.697,
      "end": 109.24,
      "text": "这样代码更接近业务状态，而不是一串操作步骤。"
    },
    {
      "sceneId": "reactivity",
      "start": 109.37,
      "end": 112.73,
      "text": "不同框架追踪依赖的方式不一样。"
    },
    {
      "sceneId": "reactivity",
      "start": 112.73,
      "end": 119.38,
      "text": "有的通过重新执行组件函数，有的通过响应式代理记录读取关系，"
    },
    {
      "sceneId": "reactivity",
      "start": 119.38,
      "end": 122.132,
      "text": "有的在编译阶段提前分析。"
    },
    {
      "sceneId": "reactivity",
      "start": 122.132,
      "end": 127.737,
      "text": "共同目标是：状态变化后，尽量只更新受影响的 UI，"
    },
    {
      "sceneId": "reactivity",
      "start": 127.737,
      "end": 130.651,
      "text": "并保持开发者心智模型稳定。"
    },
    {
      "sceneId": "scheduler",
      "start": 130.754,
      "end": 136.505,
      "text": "用户输入、网络响应和定时器可能连续触发多次状态变化。"
    },
    {
      "sceneId": "scheduler",
      "start": 136.505,
      "end": 141.804,
      "text": "如果每次都立刻更新 DOM，性能和体验都会受影响。"
    },
    {
      "sceneId": "scheduler",
      "start": 141.804,
      "end": 146.829,
      "text": "调度器会把更新放进合适的队列，合并重复工作，"
    },
    {
      "sceneId": "scheduler",
      "start": 146.829,
      "end": 150.255,
      "text": "并在浏览器渲染节奏里安排执行。"
    },
    {
      "sceneId": "scheduler",
      "start": 150.255,
      "end": 155.486,
      "text": "事件循环和渲染时机，在这里会重新派上用场。"
    },
    {
      "sceneId": "summary",
      "start": 155.594,
      "end": 160.474,
      "text": "这一期收一下：组件提供 UI 边界；props 和"
    },
    {
      "sceneId": "summary",
      "start": 160.474,
      "end": 165.939,
      "text": "state 区分外部输入与内部变化；声明式 UI 用状态"
    },
    {
      "sceneId": "summary",
      "start": 165.939,
      "end": 169.842,
      "text": "推导界面；响应式系统追踪状态和视图依赖；"
    },
    {
      "sceneId": "summary",
      "start": 169.842,
      "end": 171.794,
      "text": "调度器让更新更稳定。"
    },
    {
      "sceneId": "summary",
      "start": 171.794,
      "end": 175.258,
      "text": "下一期用同一组维度比较 React、Vue、"
    },
    {
      "sceneId": "summary",
      "start": 175.258,
      "end": 177.935,
      "text": "Angular 和 Svelte。"
    }
  ]
};

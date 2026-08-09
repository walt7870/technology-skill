window.FRONTEND_EPISODE = {
  "title": "前端框架架构比较：React、Vue、Angular 与 Svelte",
  "duration": 160.584,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 React、Vue、Angular、Svelte、runtime、compiler、JSX、template、signal 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "比较框架先看架构维度，而不是问谁最好",
      "kicker": "frameworks",
      "nav": "本期内容",
      "start": 0,
      "end": 21.696,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "表达",
            "text": "JSX、template、组件文件。",
            "tag": "syntax"
          },
          {
            "title": "更新",
            "text": "状态变化到 UI。",
            "tag": "render"
          },
          {
            "title": "约束",
            "text": "自由度和规范。",
            "tag": "team"
          }
        ]
      }
    },
    {
      "id": "react",
      "title": "React 以组件函数和状态更新为核心",
      "kicker": "React",
      "nav": "React",
      "start": 21.696,
      "end": 46.584,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "state",
            "text": "状态变化"
          },
          {
            "title": "component",
            "text": "函数重新计算"
          },
          {
            "title": "render",
            "text": "同步界面"
          },
          {
            "title": "ecosystem",
            "text": "路由和数据由生态补齐"
          }
        ]
      }
    },
    {
      "id": "vue",
      "title": "Vue 用渐进式模型连接模板和响应式状态",
      "kicker": "Vue",
      "nav": "Vue",
      "start": 46.584,
      "end": 70.8,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "template",
            "text": "模板描述结构。",
            "tag": "view"
          },
          {
            "title": "reactivity",
            "text": "追踪状态依赖。",
            "tag": "state"
          },
          {
            "title": "progressive",
            "text": "渐进式采用。",
            "tag": "adopt"
          }
        ]
      }
    },
    {
      "id": "angular",
      "title": "Angular 提供完整框架和强约束工程结构",
      "kicker": "Angular",
      "nav": "Angular",
      "start": 70.8,
      "end": 92.712,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "DI",
            "text": "依赖注入组织服务。",
            "tag": "service"
          },
          {
            "title": "Router",
            "text": "路由内建方案。",
            "tag": "app"
          },
          {
            "title": "Forms",
            "text": "表单体系完整。",
            "tag": "data"
          }
        ]
      }
    },
    {
      "id": "svelte",
      "title": "Svelte 更强调编译期，把部分框架工作提前完成",
      "kicker": "Svelte",
      "nav": "Svelte",
      "start": 92.712,
      "end": 114.456,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "组件源码",
            "text": "声明状态和模板"
          },
          {
            "title": "compiler",
            "text": "分析依赖"
          },
          {
            "title": "输出 JS",
            "text": "生成更新逻辑"
          }
        ]
      }
    },
    {
      "id": "dimensions",
      "title": "框架选型要看团队、项目和约束",
      "kicker": "trade-off",
      "nav": "选型维度",
      "start": 114.456,
      "end": 134.88,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "团队",
            "text": "经验和协作方式。",
            "tag": "people"
          },
          {
            "title": "项目",
            "text": "复杂度和生命周期。",
            "tag": "scope"
          },
          {
            "title": "生态",
            "text": "库、工具、招聘。",
            "tag": "market"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "框架差异来自表达方式、更新模型和约束程度",
      "kicker": "下一期：Web 渲染架构",
      "nav": "整体总结",
      "start": 134.88,
      "end": 160.584,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "表达方式",
            "text": "代码怎么写。",
            "tag": "syntax"
          },
          {
            "title": "更新模型",
            "text": "状态怎么到 UI。",
            "tag": "render"
          },
          {
            "title": "约束程度",
            "text": "框架管多少。",
            "tag": "govern"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.609,
      "text": "这一期比较 React、Vue、Angular 和"
    },
    {
      "sceneId": "overview",
      "start": 3.609,
      "end": 4.605,
      "text": "Svelte。"
    },
    {
      "sceneId": "overview",
      "start": 4.605,
      "end": 10.563,
      "text": "我们会用同一组维度来看：组件表达方式，响应式和更新模型，"
    },
    {
      "sceneId": "overview",
      "start": 10.563,
      "end": 15.67,
      "text": "运行时与编译器分工，工程约束程度，生态集成方式，"
    },
    {
      "sceneId": "overview",
      "start": 15.67,
      "end": 17.16,
      "text": "以及适用场景。"
    },
    {
      "sceneId": "overview",
      "start": 17.16,
      "end": 21.63,
      "text": "这里不做排行榜，重点是建立选型地图。"
    },
    {
      "sceneId": "react",
      "start": 21.746,
      "end": 26.791,
      "text": "React 用组件描述 UI，常见表达是 JSX。"
    },
    {
      "sceneId": "react",
      "start": 26.791,
      "end": 33.571,
      "text": "状态变化会触发组件重新计算 UI，框架再把差异同步到界面。"
    },
    {
      "sceneId": "react",
      "start": 33.571,
      "end": 38.124,
      "text": "React 本身偏 UI 层，路由、数据请求、"
    },
    {
      "sceneId": "react",
      "start": 38.124,
      "end": 41.886,
      "text": "状态管理、构建方案通常由生态组合完成。"
    },
    {
      "sceneId": "react",
      "start": 41.886,
      "end": 46.505,
      "text": "这给了很高自由度，也要求团队有清晰约定。"
    },
    {
      "sceneId": "vue",
      "start": 46.634,
      "end": 49.72,
      "text": "Vue 常用单文件组件组织 template、"
    },
    {
      "sceneId": "vue",
      "start": 49.72,
      "end": 51.733,
      "text": "script 和 style。"
    },
    {
      "sceneId": "vue",
      "start": 51.733,
      "end": 57.725,
      "text": "它的响应式系统会追踪状态读取和变化，让模板随状态更新。"
    },
    {
      "sceneId": "vue",
      "start": 57.725,
      "end": 62.89,
      "text": "Vue 可以从简单页面增强开始，也可以配合路由、"
    },
    {
      "sceneId": "vue",
      "start": 62.89,
      "end": 65.687,
      "text": "状态和构建工具做完整应用。"
    },
    {
      "sceneId": "vue",
      "start": 65.687,
      "end": 70.741,
      "text": "它在约束和灵活之间取了一个比较平衡的位置。"
    },
    {
      "sceneId": "angular",
      "start": 70.85,
      "end": 75.307,
      "text": "Angular 通常包含路由、表单、HTTP、"
    },
    {
      "sceneId": "angular",
      "start": 75.307,
      "end": 78.408,
      "text": "依赖注入、构建和测试等完整方案。"
    },
    {
      "sceneId": "angular",
      "start": 78.408,
      "end": 82.294,
      "text": "它的约束更强，学习成本也更集中。"
    },
    {
      "sceneId": "angular",
      "start": 82.294,
      "end": 88.47,
      "text": "对于大型团队和长期维护项目，统一架构能减少自由组合带来的"
    },
    {
      "sceneId": "angular",
      "start": 88.47,
      "end": 92.661,
      "text": "不确定性；对于小项目，它可能显得偏重。"
    },
    {
      "sceneId": "svelte",
      "start": 92.762,
      "end": 98.007,
      "text": "Svelte 的一个突出特点，是把很多响应式和更新逻辑放"
    },
    {
      "sceneId": "svelte",
      "start": 98.007,
      "end": 99.505,
      "text": "到编译阶段处理。"
    },
    {
      "sceneId": "svelte",
      "start": 99.505,
      "end": 105.516,
      "text": "开发者写组件，编译器分析状态使用关系，生成更直接的运行"
    },
    {
      "sceneId": "svelte",
      "start": 105.516,
      "end": 106.407,
      "text": "时代码。"
    },
    {
      "sceneId": "svelte",
      "start": 106.407,
      "end": 112.453,
      "text": "这样可以减少部分运行时框架负担，但也意味着你要理解它的编"
    },
    {
      "sceneId": "svelte",
      "start": 112.453,
      "end": 114.396,
      "text": "译规则和生态边界。"
    },
    {
      "sceneId": "dimensions",
      "start": 114.506,
      "end": 119.916,
      "text": "比较框架时，可以看四个问题：团队熟悉哪种表达方式；"
    },
    {
      "sceneId": "dimensions",
      "start": 119.916,
      "end": 125.974,
      "text": "项目需要多少内建能力；性能瓶颈在首屏、交互还是开发效率；"
    },
    {
      "sceneId": "dimensions",
      "start": 125.974,
      "end": 128.138,
      "text": "生态和招聘是否匹配。"
    },
    {
      "sceneId": "dimensions",
      "start": 128.138,
      "end": 134.822,
      "text": "选型不是找绝对最强，而是让约束、能力和维护成本匹配。"
    },
    {
      "sceneId": "summary",
      "start": 134.93,
      "end": 139.283,
      "text": "这一期收一下：React 偏 UI 层和生态组合；"
    },
    {
      "sceneId": "summary",
      "start": 139.283,
      "end": 144.159,
      "text": "Vue 强调渐进式和响应式模板；Angular 提供完整"
    },
    {
      "sceneId": "summary",
      "start": 144.159,
      "end": 148.86,
      "text": "框架和强约束结构；Svelte 把更多工作放到编译期。"
    },
    {
      "sceneId": "summary",
      "start": 148.86,
      "end": 154.119,
      "text": "框架没有孤立的最好，只有更适合某个团队和场景。"
    },
    {
      "sceneId": "summary",
      "start": 154.119,
      "end": 159.107,
      "text": "下一期看 CSR、SSR、SSG、Hydration 和"
    },
    {
      "sceneId": "summary",
      "start": 159.107,
      "end": 160.532,
      "text": "Islands。"
    }
  ]
};

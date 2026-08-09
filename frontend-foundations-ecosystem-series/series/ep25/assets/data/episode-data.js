window.FRONTEND_EPISODE = {
  "title": "前端应用层架构：路由、数据获取、状态管理与表单",
  "duration": 167.664,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 router、route、data fetching、cache、state management、form、URL 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "应用层架构把页面、数据、状态和提交串起来",
      "kicker": "application architecture",
      "nav": "本期内容",
      "start": 0,
      "end": 21.696,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "URL",
            "text": "进入页面"
          },
          {
            "title": "data",
            "text": "获取和缓存"
          },
          {
            "title": "state",
            "text": "驱动界面"
          },
          {
            "title": "form",
            "text": "提交变化"
          }
        ]
      }
    },
    {
      "id": "router",
      "title": "路由把 URL 变成页面状态",
      "kicker": "router",
      "nav": "路由",
      "start": 21.696,
      "end": 44.736,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "/products/42",
            "text": "路径参数"
          },
          {
            "title": "ProductPage",
            "text": "匹配页面"
          },
          {
            "title": "load product",
            "text": "按 id 请求数据"
          }
        ]
      }
    },
    {
      "id": "data",
      "title": "数据获取要处理加载、错误、缓存和重新验证",
      "kicker": "data fetching",
      "nav": "数据获取",
      "start": 44.736,
      "end": 70.608,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "loading",
            "text": "展示等待状态。",
            "tag": "pending"
          },
          {
            "title": "error",
            "text": "给出恢复路径。",
            "tag": "fail"
          },
          {
            "title": "cache",
            "text": "复用已有结果。",
            "tag": "speed"
          }
        ]
      }
    },
    {
      "id": "state",
      "title": "状态管理先区分本地状态、共享状态和服务端状态",
      "kicker": "state management",
      "nav": "状态管理",
      "start": 70.608,
      "end": 94.152,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "local",
            "text": "只影响当前组件。",
            "tag": "small"
          },
          {
            "title": "shared",
            "text": "多个组件共同使用。",
            "tag": "global"
          },
          {
            "title": "server",
            "text": "来自接口并需要同步。",
            "tag": "remote"
          }
        ]
      }
    },
    {
      "id": "form",
      "title": "表单是输入、校验、提交和反馈的完整流程",
      "kicker": "form",
      "nav": "表单",
      "start": 94.152,
      "end": 118.08,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "输入",
            "text": "用户编辑"
          },
          {
            "title": "校验",
            "text": "本地提示"
          },
          {
            "title": "提交",
            "text": "请求服务端"
          },
          {
            "title": "反馈",
            "text": "成功或错误"
          }
        ]
      }
    },
    {
      "id": "chain",
      "title": "一次用户操作会穿过路由、数据、状态和表单",
      "kicker": "user flow",
      "nav": "链路协作",
      "start": 118.08,
      "end": 141.288,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "route id",
            "text": "确定资源"
          },
          {
            "title": "fetch",
            "text": "读取数据"
          },
          {
            "title": "edit",
            "text": "本地修改"
          },
          {
            "title": "submit",
            "text": "提交并刷新缓存"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "应用层架构让 UI 框架真正落到业务流程里",
      "kicker": "下一期：测试分层",
      "nav": "整体总结",
      "start": 141.288,
      "end": 167.664,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "入口",
            "text": "URL 和路由。",
            "tag": "route"
          },
          {
            "title": "数据",
            "text": "请求和缓存。",
            "tag": "data"
          },
          {
            "title": "动作",
            "text": "表单和提交。",
            "tag": "flow"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.989,
      "text": "这一期看前端应用层架构。"
    },
    {
      "sceneId": "overview",
      "start": 2.989,
      "end": 7.322,
      "text": "我们会讲路由怎样把 URL 映射到页面，"
    },
    {
      "sceneId": "overview",
      "start": 7.322,
      "end": 13.388,
      "text": "数据获取怎样处理请求和缓存，状态管理怎样区分本地状态和共"
    },
    {
      "sceneId": "overview",
      "start": 13.388,
      "end": 19.454,
      "text": "享状态，表单怎样完成输入、校验和提交，以及这些能力如何形"
    },
    {
      "sceneId": "overview",
      "start": 19.454,
      "end": 21.621,
      "text": "成一条用户操作链路。"
    },
    {
      "sceneId": "router",
      "start": 21.746,
      "end": 28.448,
      "text": "前端路由会根据路径、参数和查询字符串决定显示哪个页面。"
    },
    {
      "sceneId": "router",
      "start": 28.448,
      "end": 32.419,
      "text": "商品详情页里的 id，搜索页里的 keyword，"
    },
    {
      "sceneId": "router",
      "start": 32.419,
      "end": 35.595,
      "text": "分页里的 page，都可以来自 URL。"
    },
    {
      "sceneId": "router",
      "start": 35.595,
      "end": 40.611,
      "text": "好的路由设计让页面可分享、可刷新、可回退，"
    },
    {
      "sceneId": "router",
      "start": 40.611,
      "end": 44.671,
      "text": "也让数据请求和权限判断有清楚入口。"
    },
    {
      "sceneId": "data",
      "start": 44.786,
      "end": 48.798,
      "text": "一次数据请求至少有 loading、success、"
    },
    {
      "sceneId": "data",
      "start": 48.798,
      "end": 50.496,
      "text": "error 三种状态。"
    },
    {
      "sceneId": "data",
      "start": 50.496,
      "end": 57.185,
      "text": "真实应用还会有缓存、重试、取消请求、后台重新验证和并"
    },
    {
      "sceneId": "data",
      "start": 57.185,
      "end": 58.214,
      "text": "发更新。"
    },
    {
      "sceneId": "data",
      "start": 58.214,
      "end": 62.538,
      "text": "把这些状态散落在组件里，项目很快会变乱；"
    },
    {
      "sceneId": "data",
      "start": 62.538,
      "end": 68.375,
      "text": "用清楚的数据获取层，可以让页面知道什么时候展示骨架屏、"
    },
    {
      "sceneId": "data",
      "start": 68.375,
      "end": 70.537,
      "text": "错误提示和最新数据。"
    },
    {
      "sceneId": "state",
      "start": 70.658,
      "end": 75.186,
      "text": "输入框内容和弹窗开关通常是本地状态。"
    },
    {
      "sceneId": "state",
      "start": 75.186,
      "end": 80.431,
      "text": "登录用户、主题、购物车可能是跨组件共享状态。"
    },
    {
      "sceneId": "state",
      "start": 80.431,
      "end": 87.442,
      "text": "接口返回的数据更像服务端状态，需要缓存、同步和失效策略。"
    },
    {
      "sceneId": "state",
      "start": 87.442,
      "end": 94.086,
      "text": "先分类，再决定放在哪里，比一开始就引入大型状态库更可靠。"
    },
    {
      "sceneId": "form",
      "start": 94.202,
      "end": 99.434,
      "text": "表单要处理默认值、输入状态、即时校验、提交中、"
    },
    {
      "sceneId": "form",
      "start": 99.434,
      "end": 101.937,
      "text": "服务端错误和成功反馈。"
    },
    {
      "sceneId": "form",
      "start": 101.937,
      "end": 106.706,
      "text": "前端校验能提高体验，但不能替代服务端校验。"
    },
    {
      "sceneId": "form",
      "start": 106.706,
      "end": 113.513,
      "text": "复杂表单还要考虑可访问性、键盘操作、错误定位和草稿保存。"
    },
    {
      "sceneId": "form",
      "start": 113.513,
      "end": 118.01,
      "text": "表单架构好不好，用户很快就能感受到。"
    },
    {
      "sceneId": "chain",
      "start": 118.13,
      "end": 122.309,
      "text": "比如用户打开商品编辑页：路由解析 id，"
    },
    {
      "sceneId": "chain",
      "start": 122.309,
      "end": 128.369,
      "text": "数据层请求商品，组件状态展示编辑界面，表单管理输入和校验，"
    },
    {
      "sceneId": "chain",
      "start": 128.369,
      "end": 133.175,
      "text": "提交后更新服务端，再让缓存失效或刷新页面数据。"
    },
    {
      "sceneId": "chain",
      "start": 133.175,
      "end": 138.151,
      "text": "每一层边界清楚，问题就容易定位；边界混乱，"
    },
    {
      "sceneId": "chain",
      "start": 138.151,
      "end": 141.232,
      "text": "任何小改动都可能牵一大片。"
    },
    {
      "sceneId": "summary",
      "start": 141.338,
      "end": 146.353,
      "text": "这一期收一下：路由把 URL 映射到页面状态；"
    },
    {
      "sceneId": "summary",
      "start": 146.353,
      "end": 150.715,
      "text": "数据获取处理加载、错误、缓存和重新验证；"
    },
    {
      "sceneId": "summary",
      "start": 150.715,
      "end": 156.384,
      "text": "状态管理要区分本地、共享和服务端状态；表单串起输入、"
    },
    {
      "sceneId": "summary",
      "start": 156.384,
      "end": 161.618,
      "text": "校验、提交和反馈；这些能力共同组成用户操作链路。"
    },
    {
      "sceneId": "summary",
      "start": 161.618,
      "end": 167.583,
      "text": "下一期进入质量与交付批次，从前端测试分层开始。"
    }
  ]
};

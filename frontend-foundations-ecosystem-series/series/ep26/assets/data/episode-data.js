window.FRONTEND_EPISODE = {
  "title": "前端测试分层：单元、组件、集成、E2E 与视觉回归",
  "duration": 162.432,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 unit test、component test、integration test、E2E、visual regression、mock、CI 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "测试分层让不同风险在合适位置被发现",
      "kicker": "testing layers",
      "nav": "本期内容",
      "start": 0,
      "end": 25.344,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "unit",
            "text": "小逻辑"
          },
          {
            "title": "component",
            "text": "组件交互"
          },
          {
            "title": "integration",
            "text": "模块协作"
          },
          {
            "title": "E2E",
            "text": "用户路径"
          }
        ]
      }
    },
    {
      "id": "unit",
      "title": "unit test 适合验证纯逻辑和边界条件",
      "kicker": "unit test",
      "nav": "单元测试",
      "start": 25.344,
      "end": 48.024,
      "visual": {
        "type": "code",
        "code": "expect(canEdit({ role: \"admin\" })).toBe(true);",
        "title": "小逻辑快速反馈",
        "points": [
          "输入明确。",
          "断言直接。",
          "失败定位清楚。"
        ]
      }
    },
    {
      "id": "component",
      "title": "component test 验证组件在用户操作下的表现",
      "kicker": "component test",
      "nav": "组件测试",
      "start": 48.024,
      "end": 69.312,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "render",
            "text": "渲染组件"
          },
          {
            "title": "user event",
            "text": "模拟操作"
          },
          {
            "title": "assert UI",
            "text": "检查界面反馈"
          }
        ]
      }
    },
    {
      "id": "integration",
      "title": "integration test 关注多个模块能不能协作",
      "kicker": "integration",
      "nav": "集成测试",
      "start": 69.312,
      "end": 90,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "路由",
            "text": "进入正确页面。",
            "tag": "route"
          },
          {
            "title": "数据",
            "text": "请求和缓存。",
            "tag": "data"
          },
          {
            "title": "组件",
            "text": "展示结果。",
            "tag": "view"
          }
        ]
      }
    },
    {
      "id": "e2e",
      "title": "E2E test 验证真实用户路径",
      "kicker": "E2E",
      "nav": "E2E",
      "start": 90,
      "end": 112.848,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "打开页面",
            "text": "真实浏览器"
          },
          {
            "title": "执行操作",
            "text": "像用户一样点击输入"
          },
          {
            "title": "检查结果",
            "text": "验证关键路径"
          }
        ]
      }
    },
    {
      "id": "visual",
      "title": "visual regression 捕捉截图层面的 UI 变化",
      "kicker": "visual regression",
      "nav": "视觉回归",
      "start": 112.848,
      "end": 136.56,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "baseline",
            "text": "已有正确截图。",
            "tag": "base"
          },
          {
            "title": "diff",
            "text": "比较像素差异。",
            "tag": "compare"
          },
          {
            "title": "review",
            "text": "人工确认变化。",
            "tag": "QA"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "测试策略是速度、成本和证据的平衡",
      "kicker": "下一期：性能工程",
      "nav": "整体总结",
      "start": 136.56,
      "end": 162.432,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "快",
            "text": "unit / component。",
            "tag": "fast"
          },
          {
            "title": "准",
            "text": "integration。",
            "tag": "connect"
          },
          {
            "title": "真",
            "text": "E2E / visual。",
            "tag": "real"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.839,
      "text": "这一期看前端测试分层。"
    },
    {
      "sceneId": "overview",
      "start": 2.839,
      "end": 5.525,
      "text": "我们会讲 unit test 验证小逻辑，"
    },
    {
      "sceneId": "overview",
      "start": 5.525,
      "end": 8.338,
      "text": "component test 验证组件交互，"
    },
    {
      "sceneId": "overview",
      "start": 8.338,
      "end": 11.408,
      "text": "integration test 验证模块协作，"
    },
    {
      "sceneId": "overview",
      "start": 11.408,
      "end": 14.477,
      "text": "E2E test 验证真实用户路径，visual"
    },
    {
      "sceneId": "overview",
      "start": 14.477,
      "end": 16.779,
      "text": "regression 验证界面变化。"
    },
    {
      "sceneId": "overview",
      "start": 16.779,
      "end": 22.855,
      "text": "重点是理解每层测试的速度、成本、稳定性和覆盖范围，"
    },
    {
      "sceneId": "overview",
      "start": 22.855,
      "end": 25.285,
      "text": "而不是堆满测试名词。"
    },
    {
      "sceneId": "unit",
      "start": 25.394,
      "end": 29.763,
      "text": "格式化价格、权限判断、日期转换、数据归一化，"
    },
    {
      "sceneId": "unit",
      "start": 29.763,
      "end": 33.536,
      "text": "这些小函数很适合 unit test。"
    },
    {
      "sceneId": "unit",
      "start": 33.536,
      "end": 40.099,
      "text": "单元测试不追求模拟整个浏览器世界，而是用明确输入和断言验"
    },
    {
      "sceneId": "unit",
      "start": 40.099,
      "end": 41.036,
      "text": "证输出。"
    },
    {
      "sceneId": "unit",
      "start": 41.036,
      "end": 47.072,
      "text": "它适合覆盖边界条件，也适合在重构时告诉你核心逻辑有没有"
    },
    {
      "sceneId": "unit",
      "start": 47.072,
      "end": 47.966,
      "text": "被改坏。"
    },
    {
      "sceneId": "component",
      "start": 48.074,
      "end": 53.581,
      "text": "组件测试会渲染组件，模拟点击、输入和键盘操作，"
    },
    {
      "sceneId": "component",
      "start": 53.581,
      "end": 55.496,
      "text": "再断言界面变化。"
    },
    {
      "sceneId": "component",
      "start": 55.496,
      "end": 61.697,
      "text": "比如点击展开按钮后内容是否出现，输入非法邮箱是否显示错"
    },
    {
      "sceneId": "component",
      "start": 61.697,
      "end": 62.616,
      "text": "误提示。"
    },
    {
      "sceneId": "component",
      "start": 62.616,
      "end": 69.233,
      "text": "组件测试比单元测试更接近用户，但仍然比完整浏览器路径轻。"
    },
    {
      "sceneId": "integration",
      "start": 69.362,
      "end": 75.182,
      "text": "数据获取、路由跳转、状态缓存和组件展示组合起来，"
    },
    {
      "sceneId": "integration",
      "start": 75.182,
      "end": 76.879,
      "text": "才是一个功能。"
    },
    {
      "sceneId": "integration",
      "start": 76.879,
      "end": 81.635,
      "text": "集成测试会检查这些模块连起来是否符合预期。"
    },
    {
      "sceneId": "integration",
      "start": 81.635,
      "end": 85.588,
      "text": "它经常需要 mock 网络或测试数据库，"
    },
    {
      "sceneId": "integration",
      "start": 85.588,
      "end": 89.937,
      "text": "也需要控制测试范围，避免变成慢而脆的大杂烩。"
    },
    {
      "sceneId": "e2e",
      "start": 90.05,
      "end": 95.061,
      "text": "E2E 测试会在真实浏览器里模拟用户：登录、"
    },
    {
      "sceneId": "e2e",
      "start": 95.061,
      "end": 97.567,
      "text": "搜索、下单、提交表单。"
    },
    {
      "sceneId": "e2e",
      "start": 97.567,
      "end": 102.09,
      "text": "它能发现跨页面、跨服务、跨浏览器的问题，"
    },
    {
      "sceneId": "e2e",
      "start": 102.09,
      "end": 107.065,
      "text": "但运行慢、维护成本高，也容易受环境波动影响。"
    },
    {
      "sceneId": "e2e",
      "start": 107.065,
      "end": 112.785,
      "text": "适合覆盖少量关键路径，而不是替代所有低层测试。"
    },
    {
      "sceneId": "visual",
      "start": 112.898,
      "end": 118.785,
      "text": "视觉回归会对关键页面或组件截图，并和基线图片比较。"
    },
    {
      "sceneId": "visual",
      "start": 118.785,
      "end": 125.402,
      "text": "它适合发现布局错位、颜色异常、文字溢出和响应式断点问题。"
    },
    {
      "sceneId": "visual",
      "start": 125.402,
      "end": 132.114,
      "text": "视觉测试需要控制字体、视口、动画和数据，否则误报会很多。"
    },
    {
      "sceneId": "visual",
      "start": 132.114,
      "end": 136.502,
      "text": "它补的是“看起来是否仍然正确”这层证据。"
    },
    {
      "sceneId": "summary",
      "start": 136.61,
      "end": 139.723,
      "text": "这一期收一下：unit test 验证小逻辑；"
    },
    {
      "sceneId": "summary",
      "start": 139.723,
      "end": 142.7,
      "text": "component test 验证组件交互；"
    },
    {
      "sceneId": "summary",
      "start": 142.7,
      "end": 145.948,
      "text": "integration test 验证模块协作；"
    },
    {
      "sceneId": "summary",
      "start": 145.948,
      "end": 149.196,
      "text": "E2E test 覆盖关键用户路径；visual"
    },
    {
      "sceneId": "summary",
      "start": 149.196,
      "end": 152.579,
      "text": "regression 检查截图层面的 UI 变化。"
    },
    {
      "sceneId": "summary",
      "start": 152.579,
      "end": 159.141,
      "text": "好的测试组合不是越多越好，而是让重要风险在合适层级被发现。"
    },
    {
      "sceneId": "summary",
      "start": 159.141,
      "end": 162.361,
      "text": "下一期看 Web 性能工程。"
    }
  ]
};

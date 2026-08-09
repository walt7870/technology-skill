window.FRONTEND_EPISODE = {
  "title": "Web 可访问性基础：语义、键盘与可感知界面",
  "duration": 189.696,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 accessibility、a11y、ARIA、focus、contrast、screen reader、WCAG、role 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "可访问性是让更多人真正用得上页面",
      "kicker": "accessibility / a11y",
      "nav": "本期内容",
      "start": 0,
      "end": 27.648,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "语义",
            "text": "元素角色和名称"
          },
          {
            "title": "键盘",
            "text": "不用鼠标也能操作"
          },
          {
            "title": "感知",
            "text": "文字、颜色和焦点可见"
          },
          {
            "title": "验证",
            "text": "工具检查加人工走查"
          }
        ]
      }
    },
    {
      "id": "semantic",
      "title": "正确语义是可访问性的地基",
      "kicker": "role / name",
      "nav": "语义基础",
      "start": 27.648,
      "end": 56.664,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "原生按钮",
            "text": "自动有 role、键盘规则和名称来源。",
            "tag": "native"
          },
          {
            "title": "自定义控件",
            "text": "需要补角色、名称、状态和键盘。",
            "tag": "manual"
          }
        ]
      }
    },
    {
      "id": "keyboard",
      "title": "页面必须能用键盘走通",
      "kicker": "Tab / Enter / Space",
      "nav": "键盘操作",
      "start": 56.664,
      "end": 80.064,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "Tab order",
            "text": "焦点顺序符合页面阅读路径。",
            "tag": "navigation"
          },
          {
            "title": "Activation",
            "text": "Enter 和 Space 能触发控件。",
            "tag": "keyboard"
          },
          {
            "title": "Escape",
            "text": "弹层和菜单可以退出。",
            "tag": "modal"
          }
        ]
      }
    },
    {
      "id": "focus",
      "title": "焦点样式不能被随手删掉",
      "kicker": "focus-visible",
      "nav": "焦点可见",
      "start": 80.064,
      "end": 106.464,
      "visual": {
        "type": "code",
        "code": ".button:focus-visible {\n  outline: 3px solid #4dd4ff;\n  outline-offset: 3px;\n}",
        "title": "焦点样式",
        "points": [
          "不要裸删 outline。",
          "用 focus-visible 区分键盘焦点。",
          "保证对比度和可见性。"
        ]
      }
    },
    {
      "id": "perceivable",
      "title": "信息不能只靠颜色或图片传达",
      "kicker": "contrast / alt text",
      "nav": "可感知",
      "start": 106.464,
      "end": 134.52,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "contrast",
            "text": "文字和背景要清楚。",
            "tag": "visual"
          },
          {
            "title": "alt text",
            "text": "信息图片提供替代文本。",
            "tag": "image"
          },
          {
            "title": "error",
            "text": "错误要有文字说明。",
            "tag": "form"
          }
        ]
      }
    },
    {
      "id": "aria",
      "title": "ARIA 是补充，不是替代 HTML",
      "kicker": "ARIA",
      "nav": "ARIA 边界",
      "start": 134.52,
      "end": 162.24,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "先原生",
            "text": "button、a、input"
          },
          {
            "title": "再命名",
            "text": "label 或 aria-label"
          },
          {
            "title": "补状态",
            "text": "expanded、selected"
          },
          {
            "title": "补键盘",
            "text": "完整交互规则"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "可访问性要靠结构和走查一起保证",
      "kicker": "下一期：JavaScript 语言",
      "nav": "整体总结",
      "start": 162.24,
      "end": 189.696,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "结构",
            "text": "语义、role、name。",
            "tag": "semantic"
          },
          {
            "title": "操作",
            "text": "键盘、焦点、退出路径。",
            "tag": "keyboard"
          },
          {
            "title": "感知",
            "text": "对比度、alt、字幕。",
            "tag": "perceivable"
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
      "text": "这一期看 Web 可访问性基础。"
    },
    {
      "sceneId": "overview",
      "start": 2.989,
      "end": 7.344,
      "text": "我们会把语义 HTML、键盘操作、焦点可见性、"
    },
    {
      "sceneId": "overview",
      "start": 7.344,
      "end": 12.078,
      "text": "颜色对比、替代文本和 ARIA 放在一条检查线上。"
    },
    {
      "sceneId": "overview",
      "start": 12.078,
      "end": 17.837,
      "text": "可访问性不是只服务某一类用户，它也会影响键盘用户、"
    },
    {
      "sceneId": "overview",
      "start": 17.837,
      "end": 22.214,
      "text": "临时受限场景、低视力环境和自动化测试。"
    },
    {
      "sceneId": "overview",
      "start": 22.214,
      "end": 27.581,
      "text": "能被更多方式使用的页面，通常也是更稳的页面。"
    },
    {
      "sceneId": "semantic",
      "start": 27.698,
      "end": 30.8,
      "text": "可访问性首先依赖语义。"
    },
    {
      "sceneId": "semantic",
      "start": 30.8,
      "end": 34.599,
      "text": "button、a、input、label、"
    },
    {
      "sceneId": "semantic",
      "start": 34.599,
      "end": 39.665,
      "text": "nav、main 这些原生元素会给浏览器和辅助技术提供角"
    },
    {
      "sceneId": "semantic",
      "start": 39.665,
      "end": 41.112,
      "text": "色、名称和结构。"
    },
    {
      "sceneId": "semantic",
      "start": 41.112,
      "end": 46.245,
      "text": "一个图标按钮如果没有文字，需要 aria-label 提"
    },
    {
      "sceneId": "semantic",
      "start": 46.245,
      "end": 50.095,
      "text": "供可访问名称；一个自定义开关如果没有状态，"
    },
    {
      "sceneId": "semantic",
      "start": 50.095,
      "end": 53.028,
      "text": "辅助技术就不知道它开着还是关着。"
    },
    {
      "sceneId": "semantic",
      "start": 53.028,
      "end": 56.588,
      "text": "先用原生元素，再补 ARIA。"
    },
    {
      "sceneId": "keyboard",
      "start": 56.714,
      "end": 60.101,
      "text": "键盘检查很简单，也很有效。"
    },
    {
      "sceneId": "keyboard",
      "start": 60.101,
      "end": 63.688,
      "text": "用 Tab 应该能按合理顺序到达可交互元素，"
    },
    {
      "sceneId": "keyboard",
      "start": 63.688,
      "end": 68.253,
      "text": "焦点应该清楚可见，Enter 或 Space 应该能激活"
    },
    {
      "sceneId": "keyboard",
      "start": 68.253,
      "end": 71.188,
      "text": "按钮，Escape 应该能关闭弹层。"
    },
    {
      "sceneId": "keyboard",
      "start": 71.188,
      "end": 77.21,
      "text": "很多鼠标能用、键盘不能用的问题，根源都是用 div 模拟"
    },
    {
      "sceneId": "keyboard",
      "start": 77.21,
      "end": 80.006,
      "text": "控件却没有补完整交互规则。"
    },
    {
      "sceneId": "focus",
      "start": 80.114,
      "end": 82.998,
      "text": "焦点可见性经常被误伤。"
    },
    {
      "sceneId": "focus",
      "start": 82.998,
      "end": 87.319,
      "text": "有些页面为了好看写 outline:none，"
    },
    {
      "sceneId": "focus",
      "start": 87.319,
      "end": 91.64,
      "text": "却没有提供替代样式，键盘用户就像在黑暗里操作。"
    },
    {
      "sceneId": "focus",
      "start": 91.64,
      "end": 96.176,
      "text": "更好的做法是使用 :focus-visible，"
    },
    {
      "sceneId": "focus",
      "start": 96.176,
      "end": 101.278,
      "text": "为键盘焦点提供清楚的边框、背景或阴影，同时不打扰鼠标点"
    },
    {
      "sceneId": "focus",
      "start": 101.278,
      "end": 102.034,
      "text": "击体验。"
    },
    {
      "sceneId": "focus",
      "start": 102.034,
      "end": 106.395,
      "text": "焦点样式是导航线索，不是视觉瑕疵。"
    },
    {
      "sceneId": "perceivable",
      "start": 106.514,
      "end": 110.621,
      "text": "可感知意味着信息不能只靠单一感官。"
    },
    {
      "sceneId": "perceivable",
      "start": 110.621,
      "end": 116.658,
      "text": "文字和背景要有足够对比度，错误状态不能只用红色表示，"
    },
    {
      "sceneId": "perceivable",
      "start": 116.658,
      "end": 118.515,
      "text": "还要有文字说明。"
    },
    {
      "sceneId": "perceivable",
      "start": 118.515,
      "end": 123.784,
      "text": "图片如果承载信息，需要 alt 文本；如果只是装饰，"
    },
    {
      "sceneId": "perceivable",
      "start": 123.784,
      "end": 125.811,
      "text": "应该让辅助技术忽略。"
    },
    {
      "sceneId": "perceivable",
      "start": 125.811,
      "end": 128.705,
      "text": "视频内容也要考虑字幕。"
    },
    {
      "sceneId": "perceivable",
      "start": 128.705,
      "end": 134.439,
      "text": "可访问性经常不是复杂技术，而是把信息表达完整。"
    },
    {
      "sceneId": "aria",
      "start": 134.57,
      "end": 139.88,
      "text": "ARIA 可以补充浏览器无法从原生结构推断出的角色、"
    },
    {
      "sceneId": "aria",
      "start": 139.88,
      "end": 143.147,
      "text": "名称和状态，但它不会自动补交互。"
    },
    {
      "sceneId": "aria",
      "start": 143.147,
      "end": 146.352,
      "text": "给 div 加 role=button，"
    },
    {
      "sceneId": "aria",
      "start": 146.352,
      "end": 150.838,
      "text": "并不会让它自动支持 Space 激活，也不会自动进入正确"
    },
    {
      "sceneId": "aria",
      "start": 150.838,
      "end": 151.639,
      "text": "表单模型。"
    },
    {
      "sceneId": "aria",
      "start": 151.639,
      "end": 156.574,
      "text": "常见原则是：能用原生 HTML，就先用原生；"
    },
    {
      "sceneId": "aria",
      "start": 156.574,
      "end": 162.183,
      "text": "必须自定义时，再同时补 ARIA、键盘和状态同步。"
    },
    {
      "sceneId": "summary",
      "start": 162.29,
      "end": 168.137,
      "text": "这一期收一下：可访问性从语义开始，用正确元素给浏览器角色"
    },
    {
      "sceneId": "summary",
      "start": 168.137,
      "end": 172.522,
      "text": "和名称；用键盘走通主要流程，保证焦点可见；"
    },
    {
      "sceneId": "summary",
      "start": 172.522,
      "end": 178.369,
      "text": "让文字、颜色、图片和错误信息可感知；ARIA 只在必要时"
    },
    {
      "sceneId": "summary",
      "start": 178.369,
      "end": 181.293,
      "text": "补充，不替代原生 HTML。"
    },
    {
      "sceneId": "summary",
      "start": 181.293,
      "end": 185.994,
      "text": "到这里，HTML 和 CSS 地基先告一段落。"
    },
    {
      "sceneId": "summary",
      "start": 185.994,
      "end": 189.636,
      "text": "下一期进入 JavaScript 语言本身。"
    }
  ]
};

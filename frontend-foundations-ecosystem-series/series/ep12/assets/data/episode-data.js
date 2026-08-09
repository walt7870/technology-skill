window.FRONTEND_EPISODE = {
  "title": "DOM 编程：节点、查询、修改与渲染影响",
  "duration": 181.032,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 DOM、node、document、querySelector、classList、attribute、layout、MutationObserver 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "DOM 是 JavaScript 操作页面的结构接口",
      "kicker": "document / node",
      "nav": "本期内容",
      "start": 0,
      "end": 24.336,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "查询",
            "text": "找到节点"
          },
          {
            "title": "读取",
            "text": "拿到文本和属性"
          },
          {
            "title": "修改",
            "text": "更新结构和样式入口"
          },
          {
            "title": "渲染",
            "text": "触发后续计算"
          }
        ]
      }
    },
    {
      "id": "tree",
      "title": "HTML 会被解析成 DOM 节点树",
      "kicker": "node tree",
      "nav": "节点树",
      "start": 24.336,
      "end": 51.936,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "document",
            "text": "整棵树的入口。",
            "tag": "root"
          },
          {
            "title": "element",
            "text": "标签对应的节点对象。",
            "tag": "tag"
          },
          {
            "title": "text",
            "text": "标签之间的文字节点。",
            "tag": "content"
          }
        ]
      }
    },
    {
      "id": "query",
      "title": "querySelector 用 CSS 选择器找到元素",
      "kicker": "querySelector",
      "nav": "查询节点",
      "start": 51.936,
      "end": 78.984,
      "visual": {
        "type": "code",
        "code": "const button = document.querySelector(\"[data-submit]\");\nconst items = document.querySelectorAll(\".todo-item\");",
        "title": "查询入口",
        "points": [
          "querySelector 返回第一个匹配元素。",
          "querySelectorAll 返回静态列表。",
          "data-* 适合做行为标记。"
        ]
      }
    },
    {
      "id": "modify",
      "title": "修改 DOM 要分清文本、属性和结构",
      "kicker": "textContent / attribute",
      "nav": "修改内容",
      "start": 78.984,
      "end": 103.704,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "textContent",
            "text": "更新可见文字。",
            "tag": "text"
          },
          {
            "title": "setAttribute",
            "text": "更新属性和语义信息。",
            "tag": "attribute"
          },
          {
            "title": "classList",
            "text": "切换 CSS 状态。",
            "tag": "style hook"
          }
        ]
      }
    },
    {
      "id": "create",
      "title": "创建节点比拼字符串更可控",
      "kicker": "createElement",
      "nav": "创建节点",
      "start": 103.704,
      "end": 129.288,
      "visual": {
        "type": "code",
        "code": "const li = document.createElement(\"li\");\nli.textContent = title;\nli.classList.add(\"todo-item\");\nlist.append(li);",
        "title": "创建并插入",
        "points": [
          "创建元素节点。",
          "用 textContent 放文本。",
          "最后插入目标容器。"
        ]
      }
    },
    {
      "id": "render",
      "title": "DOM 修改可能触发样式、布局和绘制",
      "kicker": "style / layout / paint",
      "nav": "渲染影响",
      "start": 129.288,
      "end": 153.912,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "DOM 变化",
            "text": "节点或属性改变"
          },
          {
            "title": "样式计算",
            "text": "规则重新匹配"
          },
          {
            "title": "布局",
            "text": "尺寸和位置更新"
          },
          {
            "title": "绘制",
            "text": "画到屏幕上"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "DOM 是页面结构的可编程入口",
      "kicker": "下一期：事件系统",
      "nav": "整体总结",
      "start": 153.912,
      "end": 181.032,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "结构",
            "text": "节点树。",
            "tag": "node"
          },
          {
            "title": "操作",
            "text": "查询、读取、修改。",
            "tag": "API"
          },
          {
            "title": "影响",
            "text": "样式、布局、绘制。",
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
      "end": 2.635,
      "text": "这一期看 DOM 编程。"
    },
    {
      "sceneId": "overview",
      "start": 2.635,
      "end": 5.399,
      "text": "我们会讲 document、节点树、"
    },
    {
      "sceneId": "overview",
      "start": 5.399,
      "end": 9.237,
      "text": "querySelector 查询、文本和属性修改、"
    },
    {
      "sceneId": "overview",
      "start": 9.237,
      "end": 12.768,
      "text": "classList 切换样式、创建和插入节点，"
    },
    {
      "sceneId": "overview",
      "start": 12.768,
      "end": 16.453,
      "text": "以及 DOM 修改对样式计算、布局和绘制的影响。"
    },
    {
      "sceneId": "overview",
      "start": 16.453,
      "end": 22.887,
      "text": "理解 DOM，才能知道为什么框架最后还是要把组件结果落到"
    },
    {
      "sceneId": "overview",
      "start": 22.887,
      "end": 24.266,
      "text": "真实页面上。"
    },
    {
      "sceneId": "tree",
      "start": 24.386,
      "end": 29.526,
      "text": "浏览器解析 HTML 后，会得到一棵 DOM 节点树。"
    },
    {
      "sceneId": "tree",
      "start": 29.526,
      "end": 33.22,
      "text": "document 是入口，html、body、"
    },
    {
      "sceneId": "tree",
      "start": 33.22,
      "end": 37.556,
      "text": "div、button 是元素节点，文字内容是文本节点。"
    },
    {
      "sceneId": "tree",
      "start": 37.556,
      "end": 42.13,
      "text": "我们在 JavaScript 里操作的不是 HTML 字"
    },
    {
      "sceneId": "tree",
      "start": 42.13,
      "end": 44.58,
      "text": "符串本身，而是这棵树上的对象。"
    },
    {
      "sceneId": "tree",
      "start": 44.58,
      "end": 50.935,
      "text": "节点有父子、兄弟和属性关系，页面结构也因此能被脚本遍历"
    },
    {
      "sceneId": "tree",
      "start": 50.935,
      "end": 51.876,
      "text": "和修改。"
    },
    {
      "sceneId": "query",
      "start": 51.986,
      "end": 53.694,
      "text": "querySelector 和"
    },
    {
      "sceneId": "query",
      "start": 53.694,
      "end": 56.883,
      "text": "querySelectorAll 可以用 CSS 选择器"
    },
    {
      "sceneId": "query",
      "start": 56.883,
      "end": 57.452,
      "text": "查找元素。"
    },
    {
      "sceneId": "query",
      "start": 57.452,
      "end": 60.282,
      "text": "比如 document.querySelector(\"["
    },
    {
      "sceneId": "query",
      "start": 60.282,
      "end": 62.506,
      "text": "data-submit]\") 找到提交按钮。"
    },
    {
      "sceneId": "query",
      "start": 62.506,
      "end": 68.022,
      "text": "实际项目里，不建议依赖很脆的层级路径；更稳的是用语义元素、"
    },
    {
      "sceneId": "query",
      "start": 68.022,
      "end": 72.778,
      "text": "id、class 或 data 属性作为查询入口。"
    },
    {
      "sceneId": "query",
      "start": 72.778,
      "end": 78.919,
      "text": "查到节点以后，才能读取文本、绑定事件或修改状态。"
    },
    {
      "sceneId": "modify",
      "start": 79.034,
      "end": 84.051,
      "text": "修改 DOM 时，要分清修改的是文本、属性、"
    },
    {
      "sceneId": "modify",
      "start": 84.051,
      "end": 86.103,
      "text": "样式类名还是结构。"
    },
    {
      "sceneId": "modify",
      "start": 86.103,
      "end": 89.496,
      "text": "textContent 改文本，setAttribute"
    },
    {
      "sceneId": "modify",
      "start": 89.496,
      "end": 91.799,
      "text": "改属性，classList 切换类名，"
    },
    {
      "sceneId": "modify",
      "start": 91.799,
      "end": 93.617,
      "text": "append 可以插入新节点。"
    },
    {
      "sceneId": "modify",
      "start": 93.617,
      "end": 98.249,
      "text": "innerHTML 虽然方便，但会重新解析字符串，"
    },
    {
      "sceneId": "modify",
      "start": 98.249,
      "end": 99.731,
      "text": "并带来安全风险。"
    },
    {
      "sceneId": "modify",
      "start": 99.731,
      "end": 103.63,
      "text": "日常优先用明确 API 表达意图。"
    },
    {
      "sceneId": "create",
      "start": 103.754,
      "end": 104.804,
      "text": "创建结构可以用"
    },
    {
      "sceneId": "create",
      "start": 104.804,
      "end": 108.254,
      "text": "document.createElement，"
    },
    {
      "sceneId": "create",
      "start": 108.254,
      "end": 112.454,
      "text": "再设置文本、属性和类名，最后 append 到目标容器。"
    },
    {
      "sceneId": "create",
      "start": 112.454,
      "end": 117.789,
      "text": "这样做比拼接 HTML 字符串更可控，也更容易避免把用户"
    },
    {
      "sceneId": "create",
      "start": 117.789,
      "end": 120.266,
      "text": "输入当成 HTML 解析。"
    },
    {
      "sceneId": "create",
      "start": 120.266,
      "end": 125.006,
      "text": "大量插入时，可以先用 DocumentFragment"
    },
    {
      "sceneId": "create",
      "start": 125.006,
      "end": 129.22,
      "text": "组装，再一次性放进页面，减少中间状态带来的开销。"
    },
    {
      "sceneId": "render",
      "start": 129.338,
      "end": 135.211,
      "text": "DOM 修改之后，浏览器可能重新计算样式、布局和绘制。"
    },
    {
      "sceneId": "render",
      "start": 135.211,
      "end": 139.598,
      "text": "改 class 可能影响样式，插入节点可能影响布局，"
    },
    {
      "sceneId": "render",
      "start": 139.598,
      "end": 143.479,
      "text": "读取 offsetWidth 这类布局信息时，"
    },
    {
      "sceneId": "render",
      "start": 143.479,
      "end": 146.516,
      "text": "浏览器可能被迫先把前面的修改计算完。"
    },
    {
      "sceneId": "render",
      "start": 146.516,
      "end": 151.695,
      "text": "性能优化不是不改 DOM，而是避免频繁读写交错，"
    },
    {
      "sceneId": "render",
      "start": 151.695,
      "end": 153.853,
      "text": "尽量把修改批量处理。"
    },
    {
      "sceneId": "summary",
      "start": 153.962,
      "end": 157.446,
      "text": "这一期可以这样收：DOM 把 HTML 变成节点树，"
    },
    {
      "sceneId": "summary",
      "start": 157.446,
      "end": 160.26,
      "text": "querySelector 负责找到节点，"
    },
    {
      "sceneId": "summary",
      "start": 160.26,
      "end": 163.209,
      "text": "textContent、attribute、"
    },
    {
      "sceneId": "summary",
      "start": 163.209,
      "end": 166.961,
      "text": "classList 和 createElement 负责"
    },
    {
      "sceneId": "summary",
      "start": 166.961,
      "end": 169.373,
      "text": "明确修改内容、语义、样式入口和结构。"
    },
    {
      "sceneId": "summary",
      "start": 169.373,
      "end": 173.178,
      "text": "DOM 修改会影响后续渲染流程。"
    },
    {
      "sceneId": "summary",
      "start": 173.178,
      "end": 178.594,
      "text": "下一期看事件系统，用户点击、输入和键盘操作怎样进入"
    },
    {
      "sceneId": "summary",
      "start": 178.594,
      "end": 180.977,
      "text": "JavaScript。"
    }
  ]
};

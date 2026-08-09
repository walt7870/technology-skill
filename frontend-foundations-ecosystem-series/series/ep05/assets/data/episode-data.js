window.FRONTEND_EPISODE = {
  "title": "语义 HTML 与 DOM 结构",
  "duration": 200.328,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 HTML、DOM、button、div、role、label、main、nav、h1、aria-label 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "语义 HTML 决定浏览器怎样理解页面",
      "kicker": "semantic HTML / DOM",
      "nav": "本期内容",
      "start": 0,
      "end": 29.688,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "button",
            "text": "自带按钮语义、焦点和键盘激活。",
            "tag": "native control"
          },
          {
            "title": "div",
            "text": "只是普通容器，外观相似不等于语义相同。",
            "tag": "generic container"
          }
        ]
      }
    },
    {
      "id": "elements",
      "title": "元素名会进入浏览器的文档模型",
      "kicker": "h1 / nav / main / button",
      "nav": "元素语义",
      "start": 29.688,
      "end": 59.88,
      "visual": {
        "type": "code",
        "code": "<header>\n  <nav>商品分类</nav>\n</header>\n<main>\n  <h1>商品详情</h1>\n  <button type=\"button\">加入购物车</button>\n</main>",
        "title": "DOM 结构",
        "points": [
          "header、nav、main 建立区域。",
          "h1 提供页面主标题。",
          "button 提供原生按钮语义。"
        ]
      }
    },
    {
      "id": "native",
      "title": "原生控件自带键盘和交互规则",
      "kicker": "focus / Enter / Space",
      "nav": "原生行为",
      "start": 59.88,
      "end": 86.544,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "Tab focus",
            "text": "button 自动进入焦点顺序。",
            "tag": "keyboard"
          },
          {
            "title": "Enter / Space",
            "text": "浏览器提供默认激活。",
            "tag": "activation"
          },
          {
            "title": "form relation",
            "text": "表单控件能参与提交与校验。",
            "tag": "native"
          }
        ]
      }
    },
    {
      "id": "accessible",
      "title": "语义会影响辅助技术读到什么",
      "kicker": "role / name / aria-label",
      "nav": "可访问名称",
      "start": 86.544,
      "end": 118.344,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "button",
            "text": "role: button，name: 加入购物车。",
            "tag": "semantic"
          },
          {
            "title": "div",
            "text": "role 缺失时只像一段可点击文本。",
            "tag": "needs repair"
          }
        ]
      }
    },
    {
      "id": "document",
      "title": "标题和区域决定页面骨架",
      "kicker": "heading / landmark",
      "nav": "文档层级",
      "start": 118.344,
      "end": 145.272,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "header",
            "text": "品牌和全局入口"
          },
          {
            "title": "nav",
            "text": "导航链接组"
          },
          {
            "title": "main",
            "text": "当前页面主内容"
          },
          {
            "title": "footer",
            "text": "补充信息"
          }
        ]
      }
    },
    {
      "id": "devtools",
      "title": "用 DevTools 验证语义结果",
      "kicker": "Elements / Accessibility",
      "nav": "验证方法",
      "start": 145.272,
      "end": 170.136,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "Elements",
            "text": "确认 DOM 节点和嵌套关系。",
            "tag": "structure"
          },
          {
            "title": "Accessibility",
            "text": "查看 role、name 和状态。",
            "tag": "a11y"
          },
          {
            "title": "Keyboard",
            "text": "用 Tab、Enter、Space 走一遍。",
            "tag": "behavior"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "语义 HTML 是页面可理解性的起点",
      "kicker": "下一期：表单模型",
      "nav": "整体总结",
      "start": 170.136,
      "end": 200.328,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "结构",
            "text": "h1、nav、main 建立文档骨架。",
            "tag": "DOM"
          },
          {
            "title": "行为",
            "text": "button、a、input 自带浏览器规则。",
            "tag": "native"
          },
          {
            "title": "可理解",
            "text": "role、name、landmark 进入可访问性信息。",
            "tag": "a11y"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 4.741,
      "text": "这一期看语义 HTML 怎样影响 DOM 结构、"
    },
    {
      "sceneId": "overview",
      "start": 4.741,
      "end": 7.282,
      "text": "默认行为、搜索和辅助技术。"
    },
    {
      "sceneId": "overview",
      "start": 7.282,
      "end": 12.271,
      "text": "我们会用同一个“加入购物车”控件比较 button 和"
    },
    {
      "sceneId": "overview",
      "start": 12.271,
      "end": 16.706,
      "text": "div：视觉可以做得很像，但浏览器理解到的角色、"
    },
    {
      "sceneId": "overview",
      "start": 16.706,
      "end": 20.217,
      "text": "键盘焦点、默认激活和表单关系会不一样。"
    },
    {
      "sceneId": "overview",
      "start": 20.217,
      "end": 25.184,
      "text": "前四集把浏览器、平台语言和 DevTools 证据链铺好"
    },
    {
      "sceneId": "overview",
      "start": 25.184,
      "end": 29.619,
      "text": "了，从这一期开始进入 HTML 与 CSS 地基。"
    },
    {
      "sceneId": "elements",
      "start": 29.738,
      "end": 34.076,
      "text": "HTML 元素名会进入浏览器的文档模型。"
    },
    {
      "sceneId": "elements",
      "start": 34.076,
      "end": 37.9,
      "text": "h1 表示页面主标题，nav 表示导航区域，"
    },
    {
      "sceneId": "elements",
      "start": 37.9,
      "end": 42.593,
      "text": "main 表示主要内容，button 表示可以触发动作"
    },
    {
      "sceneId": "elements",
      "start": 42.593,
      "end": 43.288,
      "text": "的按钮。"
    },
    {
      "sceneId": "elements",
      "start": 43.288,
      "end": 48.391,
      "text": "它们被解析成 DOM 节点以后，不只保留标签名字，"
    },
    {
      "sceneId": "elements",
      "start": 48.391,
      "end": 52.065,
      "text": "还带着浏览器定义好的含义和默认行为。"
    },
    {
      "sceneId": "elements",
      "start": 52.065,
      "end": 56.914,
      "text": "用正确元素写结构，页面就更容易被浏览器、"
    },
    {
      "sceneId": "elements",
      "start": 56.914,
      "end": 59.823,
      "text": "搜索引擎和辅助技术读懂。"
    },
    {
      "sceneId": "native",
      "start": 59.93,
      "end": 63.127,
      "text": "原生控件自带交互规则。"
    },
    {
      "sceneId": "native",
      "start": 63.127,
      "end": 66.998,
      "text": "button 可以被 Tab 聚焦，可以用 Enter"
    },
    {
      "sceneId": "native",
      "start": 66.998,
      "end": 69.866,
      "text": "或 Space 激活，也能自然参与表单。"
    },
    {
      "sceneId": "native",
      "start": 69.866,
      "end": 74.295,
      "text": "a 元素有跳转语义，input 会进入表单数据。"
    },
    {
      "sceneId": "native",
      "start": 74.295,
      "end": 77.77,
      "text": "你当然可以给 div 加 click 事件，"
    },
    {
      "sceneId": "native",
      "start": 77.77,
      "end": 79.35,
      "text": "但这只补上鼠标点击。"
    },
    {
      "sceneId": "native",
      "start": 79.35,
      "end": 84.515,
      "text": "键盘焦点、默认激活、可访问名称和表单关系，"
    },
    {
      "sceneId": "native",
      "start": 84.515,
      "end": 86.483,
      "text": "都需要额外处理。"
    },
    {
      "sceneId": "accessible",
      "start": 86.594,
      "end": 92.794,
      "text": "辅助技术读取的不是截图，而是浏览器暴露出来的可访问性信息。"
    },
    {
      "sceneId": "accessible",
      "start": 92.794,
      "end": 96.434,
      "text": "一个 button 里写着“加入购物车”，"
    },
    {
      "sceneId": "accessible",
      "start": 96.434,
      "end": 99.207,
      "text": "通常能得到按钮角色和可访问名称。"
    },
    {
      "sceneId": "accessible",
      "start": 99.207,
      "end": 104.287,
      "text": "如果换成 div，再只靠 CSS 做成按钮样式，"
    },
    {
      "sceneId": "accessible",
      "start": 104.287,
      "end": 107.25,
      "text": "辅助技术可能只读到普通文本。"
    },
    {
      "sceneId": "accessible",
      "start": 107.25,
      "end": 112.57,
      "text": "aria-label 可以补充名称，role 可以补充角"
    },
    {
      "sceneId": "accessible",
      "start": 112.57,
      "end": 117.509,
      "text": "色，但它们适合修补特殊情况，日常页面优先使用正确的原"
    },
    {
      "sceneId": "accessible",
      "start": 117.509,
      "end": 118.269,
      "text": "生元素。"
    },
    {
      "sceneId": "document",
      "start": 118.394,
      "end": 122.053,
      "text": "语义 HTML 还决定页面骨架。"
    },
    {
      "sceneId": "document",
      "start": 122.053,
      "end": 125.754,
      "text": "标题层级让人和机器知道内容分组，header、"
    },
    {
      "sceneId": "document",
      "start": 125.754,
      "end": 130.259,
      "text": "nav、main、aside、footer 这类区域元素"
    },
    {
      "sceneId": "document",
      "start": 130.259,
      "end": 133.316,
      "text": "让页面出现可导航的 landmark。"
    },
    {
      "sceneId": "document",
      "start": 133.316,
      "end": 137.488,
      "text": "一个页面如果只用 div 堆出视觉卡片，"
    },
    {
      "sceneId": "document",
      "start": 137.488,
      "end": 142.076,
      "text": "屏幕上也许很像，但 DOM 里缺少结构线索，"
    },
    {
      "sceneId": "document",
      "start": 142.076,
      "end": 145.205,
      "text": "搜索、快捷导航和维护都会变差。"
    },
    {
      "sceneId": "devtools",
      "start": 145.322,
      "end": 148.82,
      "text": "验证语义时，可以先在 Elements 里看 DOM 结"
    },
    {
      "sceneId": "devtools",
      "start": 148.82,
      "end": 152.318,
      "text": "构，再看 Accessibility 信息里的 role"
    },
    {
      "sceneId": "devtools",
      "start": 152.318,
      "end": 153.193,
      "text": "和 name。"
    },
    {
      "sceneId": "devtools",
      "start": 153.193,
      "end": 157.848,
      "text": "按钮是否有按钮角色，链接是否有可访问名称，"
    },
    {
      "sceneId": "devtools",
      "start": 157.848,
      "end": 161.617,
      "text": "标题层级是否跳级，都能被检查出来。"
    },
    {
      "sceneId": "devtools",
      "start": 161.617,
      "end": 165.947,
      "text": "这个动作很适合写页面时顺手做：先让结构正确，"
    },
    {
      "sceneId": "devtools",
      "start": 165.947,
      "end": 170.081,
      "text": "再写 CSS，再加 JavaScript。"
    },
    {
      "sceneId": "summary",
      "start": 170.186,
      "end": 175.094,
      "text": "现在把这一期收回来：语义 HTML 通过元素名、"
    },
    {
      "sceneId": "summary",
      "start": 175.094,
      "end": 180.002,
      "text": "文档层级和原生控件行为，让浏览器理解页面是什么、"
    },
    {
      "sceneId": "summary",
      "start": 180.002,
      "end": 183.478,
      "text": "哪里是主要内容、哪些东西可以操作。"
    },
    {
      "sceneId": "summary",
      "start": 183.478,
      "end": 187.28,
      "text": "button 和 div 的区别不在外观，"
    },
    {
      "sceneId": "summary",
      "start": 187.28,
      "end": 191.263,
      "text": "而在 DOM 语义、键盘规则和辅助技术信息。"
    },
    {
      "sceneId": "summary",
      "start": 191.263,
      "end": 196.291,
      "text": "下一期继续看 HTML 表单模型，浏览器怎样处理"
    },
    {
      "sceneId": "summary",
      "start": 196.291,
      "end": 200.271,
      "text": "label、输入控件、提交和原生校验。"
    }
  ]
};

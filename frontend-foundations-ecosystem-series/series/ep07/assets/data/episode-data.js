window.FRONTEND_EPISODE = {
  "title": "CSS 层叠、选择器与样式计算",
  "duration": 190.896,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 CSS、cascade、specificity、inheritance、computed style、selector、class、inline 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "CSS 不是谁写在后面谁一定赢",
      "kicker": "cascade / specificity",
      "nav": "本期内容",
      "start": 0,
      "end": 25.824,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "来源",
            "text": "浏览器、用户、作者样式"
          },
          {
            "title": "权重",
            "text": "important 与优先级"
          },
          {
            "title": "顺序",
            "text": "同级规则后写覆盖先写"
          },
          {
            "title": "计算",
            "text": "得到 computed style"
          }
        ]
      }
    },
    {
      "id": "sources",
      "title": "层叠先比较样式来自哪里",
      "kicker": "user agent / author",
      "nav": "样式来源",
      "start": 25.824,
      "end": 55.512,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "user agent",
            "text": "浏览器默认样式。",
            "tag": "default"
          },
          {
            "title": "author",
            "text": "页面和组件写的样式。",
            "tag": "app"
          },
          {
            "title": "user",
            "text": "用户侧偏好或辅助样式。",
            "tag": "preference"
          }
        ]
      }
    },
    {
      "id": "specificity",
      "title": "specificity 决定同来源规则谁更强",
      "kicker": "id / class / element",
      "nav": "选择器权重",
      "start": 55.512,
      "end": 82.416,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "button",
            "text": "元素选择器，范围宽，权重低。",
            "tag": "element"
          },
          {
            "title": ".primary",
            "text": "类选择器，更具体，更容易覆盖。",
            "tag": "class"
          }
        ]
      }
    },
    {
      "id": "order",
      "title": "同级规则最后出现的生效",
      "kicker": "source order",
      "nav": "出现顺序",
      "start": 82.416,
      "end": 108.816,
      "visual": {
        "type": "code",
        "code": ".button { color: blue; }\n.button { color: red; }",
        "title": "同级覆盖",
        "points": [
          "两个选择器 specificity 相同。",
          "后面的 red 生效。",
          "如果换成 #id，顺序就不够用了。"
        ]
      }
    },
    {
      "id": "inheritance",
      "title": "有些属性会从父元素继承",
      "kicker": "inheritance",
      "nav": "继承",
      "start": 108.816,
      "end": 137.256,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "常继承",
            "text": "color、font-family、line-height。",
            "tag": "text"
          },
          {
            "title": "通常不继承",
            "text": "margin、padding、border。",
            "tag": "box"
          },
          {
            "title": "可显式控制",
            "text": "inherit、initial、unset。",
            "tag": "reset"
          }
        ]
      }
    },
    {
      "id": "computed",
      "title": "浏览器最终产出 computed style",
      "kicker": "computed style",
      "nav": "计算样式",
      "start": 137.256,
      "end": 167.496,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "规则匹配",
            "text": "selector 命中元素"
          },
          {
            "title": "层叠排序",
            "text": "决定哪个声明胜出"
          },
          {
            "title": "继承默认",
            "text": "补齐缺失属性"
          },
          {
            "title": "最终值",
            "text": "进入布局和绘制"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "CSS 覆盖问题要按规则拆",
      "kicker": "下一期：布局系统",
      "nav": "整体总结",
      "start": 167.496,
      "end": 190.896,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "层叠",
            "text": "冲突声明按规则排序。",
            "tag": "cascade"
          },
          {
            "title": "继承",
            "text": "部分属性从父级传入。",
            "tag": "inherit"
          },
          {
            "title": "计算",
            "text": "最终结果进入布局。",
            "tag": "computed"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 6.48,
      "text": "这一期看 CSS 层叠、选择器优先级、继承和最终样式计算。"
    },
    {
      "sceneId": "overview",
      "start": 6.48,
      "end": 11.229,
      "text": "我们会从一个按钮颜色被覆盖的问题开始，拆开浏览器判断样式"
    },
    {
      "sceneId": "overview",
      "start": 11.229,
      "end": 15.808,
      "text": "的顺序：来源、重要性、选择器 specificity、"
    },
    {
      "sceneId": "overview",
      "start": 15.808,
      "end": 20.217,
      "text": "出现顺序，再到继承和 computed style。"
    },
    {
      "sceneId": "overview",
      "start": 20.217,
      "end": 25.76,
      "text": "学会这套规则，调样式时就不会靠玄学试错。"
    },
    {
      "sceneId": "sources",
      "start": 25.874,
      "end": 29.098,
      "text": "CSS 层叠首先比较样式来源。"
    },
    {
      "sceneId": "sources",
      "start": 29.098,
      "end": 32.867,
      "text": "浏览器有 user agent stylesheet，"
    },
    {
      "sceneId": "sources",
      "start": 32.867,
      "end": 36.218,
      "text": "比如 button 默认有边框，链接默认是蓝色。"
    },
    {
      "sceneId": "sources",
      "start": 36.218,
      "end": 39.193,
      "text": "开发者写的是 author stylesheet。"
    },
    {
      "sceneId": "sources",
      "start": 39.193,
      "end": 44.56,
      "text": "用户也可能通过浏览器或辅助工具提供自己的样式。"
    },
    {
      "sceneId": "sources",
      "start": 44.56,
      "end": 50.437,
      "text": "多数日常问题发生在作者样式内部，但知道来源层级很重要，"
    },
    {
      "sceneId": "sources",
      "start": 50.437,
      "end": 55.443,
      "text": "因为它解释了为什么页面没写样式时也有默认表现。"
    },
    {
      "sceneId": "specificity",
      "start": 55.562,
      "end": 60.199,
      "text": "在同一来源里，选择器 specificity 会参与比较。"
    },
    {
      "sceneId": "specificity",
      "start": 60.199,
      "end": 64.412,
      "text": "id 选择器通常比 class 强，class、"
    },
    {
      "sceneId": "specificity",
      "start": 64.412,
      "end": 66.694,
      "text": "属性和伪类比元素选择器强。"
    },
    {
      "sceneId": "specificity",
      "start": 66.694,
      "end": 69.792,
      "text": "比如 .primary 比 button 更具体，"
    },
    {
      "sceneId": "specificity",
      "start": 69.792,
      "end": 72.767,
      "text": "#submit 又比 .primary 更具体。"
    },
    {
      "sceneId": "specificity",
      "start": 72.767,
      "end": 79.144,
      "text": "这里不要把优先级背成魔法数字，真正要记住的是：样式越依赖"
    },
    {
      "sceneId": "specificity",
      "start": 79.144,
      "end": 82.332,
      "text": "很强的选择器，后续维护越难。"
    },
    {
      "sceneId": "order",
      "start": 82.466,
      "end": 87.095,
      "text": "如果来源、重要性和 specificity 都一样，"
    },
    {
      "sceneId": "order",
      "start": 87.095,
      "end": 89.943,
      "text": "后出现的规则会覆盖先出现的规则。"
    },
    {
      "sceneId": "order",
      "start": 89.943,
      "end": 94.318,
      "text": "这就是很多样式调整“挪个位置就好了”的原因。"
    },
    {
      "sceneId": "order",
      "start": 94.318,
      "end": 97.375,
      "text": "但这只在同级规则里成立。"
    },
    {
      "sceneId": "order",
      "start": 97.375,
      "end": 101.373,
      "text": "如果前面的规则 specificity 更强，"
    },
    {
      "sceneId": "order",
      "start": 101.373,
      "end": 104.155,
      "text": "后面的弱规则不会因为写得晚就赢。"
    },
    {
      "sceneId": "order",
      "start": 104.155,
      "end": 108.747,
      "text": "调试时先看规则是否同级，再看顺序。"
    },
    {
      "sceneId": "inheritance",
      "start": 108.866,
      "end": 110.976,
      "text": "CSS 还有继承。"
    },
    {
      "sceneId": "inheritance",
      "start": 110.976,
      "end": 113.618,
      "text": "color、font-family、"
    },
    {
      "sceneId": "inheritance",
      "start": 113.618,
      "end": 117.729,
      "text": "line-height 这类文字属性通常会从父元素传给子"
    },
    {
      "sceneId": "inheritance",
      "start": 117.729,
      "end": 121.84,
      "text": "元素；margin、padding、border 这类盒"
    },
    {
      "sceneId": "inheritance",
      "start": 121.84,
      "end": 123.748,
      "text": "模型属性通常不会自动继承。"
    },
    {
      "sceneId": "inheritance",
      "start": 123.748,
      "end": 129.549,
      "text": "继承让全局排版更方便，也会让某些样式看起来像“从空气里冒"
    },
    {
      "sceneId": "inheritance",
      "start": 129.549,
      "end": 130.378,
      "text": "出来”。"
    },
    {
      "sceneId": "inheritance",
      "start": 130.378,
      "end": 135.027,
      "text": "DevTools 的 Computed 面板能看到一个属"
    },
    {
      "sceneId": "inheritance",
      "start": 135.027,
      "end": 137.185,
      "text": "性是直接命中还是继承而来。"
    },
    {
      "sceneId": "computed",
      "start": 137.306,
      "end": 140.84,
      "text": "浏览器会把命中的 CSS 规则、继承值、"
    },
    {
      "sceneId": "computed",
      "start": 140.84,
      "end": 145.611,
      "text": "默认值和单位计算合并成 computed style。"
    },
    {
      "sceneId": "computed",
      "start": 145.611,
      "end": 151.408,
      "text": "你写的是 em、rem、百分比或变量，浏览器最终要得到能"
    },
    {
      "sceneId": "computed",
      "start": 151.408,
      "end": 153.478,
      "text": "用于布局和绘制的值。"
    },
    {
      "sceneId": "computed",
      "start": 153.478,
      "end": 157.862,
      "text": "调样式时，Styles 面板适合看哪些规则命中，"
    },
    {
      "sceneId": "computed",
      "start": 157.862,
      "end": 161.332,
      "text": "Computed 面板适合看最终结果。"
    },
    {
      "sceneId": "computed",
      "start": 161.332,
      "end": 167.432,
      "text": "这两个视角配合起来，基本能定位大多数 CSS 覆盖问题。"
    },
    {
      "sceneId": "summary",
      "start": 167.546,
      "end": 171.795,
      "text": "这一期把 CSS 层叠规则收一下：先看样式来源和重要性，"
    },
    {
      "sceneId": "summary",
      "start": 171.795,
      "end": 175.133,
      "text": "再看 specificity，再看出现顺序；"
    },
    {
      "sceneId": "summary",
      "start": 175.133,
      "end": 178.623,
      "text": "同时注意继承和 computed style。"
    },
    {
      "sceneId": "summary",
      "start": 178.623,
      "end": 184.318,
      "text": "调试时不要只问“为什么没生效”，要问这条声明在哪个排序环"
    },
    {
      "sceneId": "summary",
      "start": 184.318,
      "end": 185.131,
      "text": "节输了。"
    },
    {
      "sceneId": "summary",
      "start": 185.131,
      "end": 189.887,
      "text": "下一期继续看 CSS 布局，从盒模型、Flex 到"
    },
    {
      "sceneId": "summary",
      "start": 189.887,
      "end": 190.838,
      "text": "Grid。"
    }
  ]
};

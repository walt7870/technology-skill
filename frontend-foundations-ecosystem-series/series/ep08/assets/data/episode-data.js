window.FRONTEND_EPISODE = {
  "title": "CSS 布局系统：盒模型、Flex 与 Grid",
  "duration": 172.296,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 box model、normal flow、Flexbox、Grid、block、inline、gap、container 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "布局先解决元素怎样占空间",
      "kicker": "box model / flow",
      "nav": "本期内容",
      "start": 0,
      "end": 24.744,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "盒子",
            "text": "每个元素先形成 box"
          },
          {
            "title": "文档流",
            "text": "默认按规则排列"
          },
          {
            "title": "Flex",
            "text": "处理一维分布和对齐"
          },
          {
            "title": "Grid",
            "text": "处理二维区域"
          }
        ]
      }
    },
    {
      "id": "box",
      "title": "盒模型决定元素的真实尺寸",
      "kicker": "content / padding / border / margin",
      "nav": "盒模型",
      "start": 24.744,
      "end": 48.576,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "content",
            "text": "文字、图片和子元素所在区域。",
            "tag": "inside"
          },
          {
            "title": "padding / border",
            "text": "内边距和边框扩大盒子。",
            "tag": "box"
          },
          {
            "title": "margin",
            "text": "盒子和外部之间的距离。",
            "tag": "outside"
          }
        ]
      }
    },
    {
      "id": "flow",
      "title": "normal flow 是布局的默认起点",
      "kicker": "block / inline",
      "nav": "文档流",
      "start": 48.576,
      "end": 72.888,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "block",
            "text": "从上到下排列，通常占满可用宽度。",
            "tag": "vertical"
          },
          {
            "title": "inline",
            "text": "在行内流动，随文本换行。",
            "tag": "text flow"
          }
        ]
      }
    },
    {
      "id": "flex",
      "title": "Flexbox 适合一维分布和对齐",
      "kicker": "main axis / cross axis",
      "nav": "Flexbox",
      "start": 72.888,
      "end": 96.144,
      "visual": {
        "type": "code",
        "code": ".toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}",
        "title": "一维对齐",
        "points": [
          "main axis 控制主方向。",
          "align-items 控制交叉轴。",
          "gap 处理子项间距。"
        ]
      }
    },
    {
      "id": "grid",
      "title": "Grid 适合二维区域划分",
      "kicker": "rows / columns",
      "nav": "Grid",
      "start": 96.144,
      "end": 120.432,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "header",
            "text": "跨越整行。",
            "tag": "row"
          },
          {
            "title": "sidebar",
            "text": "固定侧栏区域。",
            "tag": "column"
          },
          {
            "title": "content",
            "text": "主内容网格。",
            "tag": "area"
          }
        ]
      }
    },
    {
      "id": "position",
      "title": "position 用来脱离或偏移常规布局",
      "kicker": "relative / absolute / sticky",
      "nav": "定位",
      "start": 120.432,
      "end": 147.024,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "relative",
            "text": "保留原空间，可作为定位上下文。",
            "tag": "context"
          },
          {
            "title": "absolute",
            "text": "脱离文档流，按上下文定位。",
            "tag": "overlay"
          },
          {
            "title": "sticky",
            "text": "滚动到阈值后吸附。",
            "tag": "scroll"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "布局选择取决于空间关系",
      "kicker": "下一期：响应式",
      "nav": "整体总结",
      "start": 147.024,
      "end": 172.296,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "盒子",
            "text": "尺寸和间距。",
            "tag": "box"
          },
          {
            "title": "排列",
            "text": "flow、Flex、Grid。",
            "tag": "layout"
          },
          {
            "title": "特殊位置",
            "text": "position 处理脱离和吸附。",
            "tag": "position"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.165,
      "text": "这一期看 CSS 布局系统。"
    },
    {
      "sceneId": "overview",
      "start": 3.165,
      "end": 5.986,
      "text": "我们会从盒模型开始，说明 content、"
    },
    {
      "sceneId": "overview",
      "start": 5.986,
      "end": 9.747,
      "text": "padding、border、margin 怎样决定元素"
    },
    {
      "sceneId": "overview",
      "start": 9.747,
      "end": 13.373,
      "text": "占用空间；再看 normal flow 里 block"
    },
    {
      "sceneId": "overview",
      "start": 13.373,
      "end": 17,
      "text": "和 inline 的排列；最后对比 Flexbox 和"
    },
    {
      "sceneId": "overview",
      "start": 17,
      "end": 20.358,
      "text": "Grid，什么时候用一维对齐，什么时候用二维网格。"
    },
    {
      "sceneId": "overview",
      "start": 20.358,
      "end": 24.665,
      "text": "布局不是背属性，而是建立空间模型。"
    },
    {
      "sceneId": "box",
      "start": 24.794,
      "end": 27.887,
      "text": "盒模型把元素拆成 content、padding、"
    },
    {
      "sceneId": "box",
      "start": 27.887,
      "end": 29.866,
      "text": "border 和 margin。"
    },
    {
      "sceneId": "box",
      "start": 29.866,
      "end": 33.216,
      "text": "默认情况下，width 和 height 只描述"
    },
    {
      "sceneId": "box",
      "start": 33.216,
      "end": 36.426,
      "text": "content 区域；加上 padding 和"
    },
    {
      "sceneId": "box",
      "start": 36.426,
      "end": 39.078,
      "text": "border 后，元素实际占用会更大。"
    },
    {
      "sceneId": "box",
      "start": 39.078,
      "end": 41.674,
      "text": "很多项目会设置 box-sizing:"
    },
    {
      "sceneId": "box",
      "start": 41.674,
      "end": 44.544,
      "text": "border-box，让 width 包含"
    },
    {
      "sceneId": "box",
      "start": 44.544,
      "end": 48.507,
      "text": "padding 和 border，这样组件尺寸更符合直觉。"
    },
    {
      "sceneId": "flow",
      "start": 48.626,
      "end": 52.176,
      "text": "normal flow 是浏览器默认布局规则。"
    },
    {
      "sceneId": "flow",
      "start": 52.176,
      "end": 56.422,
      "text": "block 元素通常独占一行，从上到下排列；"
    },
    {
      "sceneId": "flow",
      "start": 56.422,
      "end": 61.633,
      "text": "inline 元素在行内从左到右流动，像文字一样换行。"
    },
    {
      "sceneId": "flow",
      "start": 61.633,
      "end": 65.874,
      "text": "理解默认流很重要，因为 Flex、Grid、"
    },
    {
      "sceneId": "flow",
      "start": 65.874,
      "end": 70.309,
      "text": "position 都是在某个局部改变排列规则，"
    },
    {
      "sceneId": "flow",
      "start": 70.309,
      "end": 72.815,
      "text": "而不是让整个页面从零开始。"
    },
    {
      "sceneId": "flex",
      "start": 72.938,
      "end": 75.999,
      "text": "Flexbox 主要解决一维布局。"
    },
    {
      "sceneId": "flex",
      "start": 75.999,
      "end": 80.183,
      "text": "容器有 main axis 和 cross axis，"
    },
    {
      "sceneId": "flex",
      "start": 80.183,
      "end": 83.282,
      "text": "子项可以沿主轴分布，也可以沿交叉轴对齐。"
    },
    {
      "sceneId": "flex",
      "start": 83.282,
      "end": 88.853,
      "text": "比如导航栏两端对齐、按钮组间距一致、卡片在一行里自适应宽"
    },
    {
      "sceneId": "flex",
      "start": 88.853,
      "end": 91.638,
      "text": "度，这些都很适合 Flex。"
    },
    {
      "sceneId": "flex",
      "start": 91.638,
      "end": 96.067,
      "text": "它擅长处理一排或一列里的空间分配。"
    },
    {
      "sceneId": "grid",
      "start": 96.194,
      "end": 98.779,
      "text": "Grid 主要解决二维布局。"
    },
    {
      "sceneId": "grid",
      "start": 98.779,
      "end": 102.47,
      "text": "你可以同时定义 rows 和 columns，"
    },
    {
      "sceneId": "grid",
      "start": 102.47,
      "end": 104.717,
      "text": "让内容落在明确的网格区域里。"
    },
    {
      "sceneId": "grid",
      "start": 104.717,
      "end": 109.529,
      "text": "比如仪表盘、图片墙、页面主框架，行列关系都很重要，"
    },
    {
      "sceneId": "grid",
      "start": 109.529,
      "end": 112.801,
      "text": "Grid 会比 Flex 更自然。"
    },
    {
      "sceneId": "grid",
      "start": 112.801,
      "end": 117.382,
      "text": "一个简单判断是：只关心一条方向，用 Flex；"
    },
    {
      "sceneId": "grid",
      "start": 117.382,
      "end": 120.369,
      "text": "同时关心行和列，用 Grid。"
    },
    {
      "sceneId": "position",
      "start": 120.482,
      "end": 123.38,
      "text": "position 负责特殊位置关系。"
    },
    {
      "sceneId": "position",
      "start": 123.38,
      "end": 126.712,
      "text": "relative 可以在原位置基础上偏移，"
    },
    {
      "sceneId": "position",
      "start": 126.712,
      "end": 130.52,
      "text": "也能给 absolute 子元素提供定位上下文；"
    },
    {
      "sceneId": "position",
      "start": 130.52,
      "end": 134.962,
      "text": "absolute 会脱离普通文档流；fixed 固定在视"
    },
    {
      "sceneId": "position",
      "start": 134.962,
      "end": 138.611,
      "text": "口；sticky 在滚动中切换普通和固定状态。"
    },
    {
      "sceneId": "position",
      "start": 138.611,
      "end": 143.974,
      "text": "日常页面骨架优先用 flow、Flex 和 Grid，"
    },
    {
      "sceneId": "position",
      "start": 143.974,
      "end": 146.953,
      "text": "悬浮层、角标、吸顶再考虑定位。"
    },
    {
      "sceneId": "summary",
      "start": 147.074,
      "end": 150.197,
      "text": "这一期可以这样收：盒模型决定元素占多大，"
    },
    {
      "sceneId": "summary",
      "start": 150.197,
      "end": 153.319,
      "text": "normal flow 决定默认怎么排，"
    },
    {
      "sceneId": "summary",
      "start": 153.319,
      "end": 157.691,
      "text": "Flexbox 处理一维分布和对齐，Grid 处理二维区"
    },
    {
      "sceneId": "summary",
      "start": 157.691,
      "end": 160.814,
      "text": "域，position 处理特殊位置关系。"
    },
    {
      "sceneId": "summary",
      "start": 160.814,
      "end": 164.89,
      "text": "写布局时先画空间关系，再选工具。"
    },
    {
      "sceneId": "summary",
      "start": 164.89,
      "end": 169.87,
      "text": "下一期看响应式设计，页面怎样适配不同屏幕、"
    },
    {
      "sceneId": "summary",
      "start": 169.87,
      "end": 172.241,
      "text": "输入方式和设备能力。"
    }
  ]
};

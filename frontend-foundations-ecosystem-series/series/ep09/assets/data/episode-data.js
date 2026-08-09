window.FRONTEND_EPISODE = {
  "title": "响应式设计：视口、媒体查询与容器查询",
  "duration": 179.472,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 viewport、media query、container query、rem、clamp、mobile first、DPR 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "响应式设计处理的是环境变化",
      "kicker": "viewport / media query",
      "nav": "本期内容",
      "start": 0,
      "end": 23.496,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "环境",
            "text": "视口、容器、输入方式"
          },
          {
            "title": "规则",
            "text": "媒体和容器查询"
          },
          {
            "title": "布局",
            "text": "流式尺寸和断点"
          },
          {
            "title": "体验",
            "text": "图片、字体和触控"
          }
        ]
      }
    },
    {
      "id": "viewport",
      "title": "viewport 决定页面可用窗口",
      "kicker": "viewport meta",
      "nav": "视口",
      "start": 23.496,
      "end": 51.024,
      "visual": {
        "type": "code",
        "code": "<meta\n  name=\"viewport\"\n  content=\"width=device-width, initial-scale=1\">",
        "title": "移动端基线",
        "points": [
          "按设备宽度布局。",
          "避免整页缩放。",
          "后续断点才有意义。"
        ]
      }
    },
    {
      "id": "fluid",
      "title": "先让布局自然伸缩，再设置断点",
      "kicker": "percent / rem / clamp",
      "nav": "流式尺寸",
      "start": 51.024,
      "end": 75.264,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "max-width",
            "text": "限制大屏阅读宽度。",
            "tag": "container"
          },
          {
            "title": "rem",
            "text": "跟随根字号和用户偏好。",
            "tag": "scale"
          },
          {
            "title": "clamp",
            "text": "在最小和最大值之间流动。",
            "tag": "fluid"
          }
        ]
      }
    },
    {
      "id": "media",
      "title": "media query 根据设备环境切换规则",
      "kicker": "min-width / pointer",
      "nav": "媒体查询",
      "start": 75.264,
      "end": 99.6,
      "visual": {
        "type": "code",
        "code": "@media (min-width: 768px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none; }\n}",
        "title": "环境条件",
        "points": [
          "宽度断点切换布局。",
          "用户偏好影响动效。",
          "输入方式影响交互尺寸。"
        ]
      }
    },
    {
      "id": "container",
      "title": "container query 让组件响应自己的空间",
      "kicker": "container query",
      "nav": "容器查询",
      "start": 99.6,
      "end": 126.888,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "media query",
            "text": "根据整个 viewport 切换。",
            "tag": "page"
          },
          {
            "title": "container query",
            "text": "根据组件容器空间切换。",
            "tag": "component"
          }
        ]
      }
    },
    {
      "id": "assets",
      "title": "图片和字体也要响应环境",
      "kicker": "srcset / DPR",
      "nav": "资源适配",
      "start": 126.888,
      "end": 152.136,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "image",
            "text": "按宽度和 DPR 选择资源。",
            "tag": "srcset"
          },
          {
            "title": "text",
            "text": "控制字号、行高和行长。",
            "tag": "readability"
          },
          {
            "title": "touch",
            "text": "保证按钮和链接足够可点。",
            "tag": "input"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "响应式是让页面适应使用环境",
      "kicker": "下一期：可访问性",
      "nav": "整体总结",
      "start": 152.136,
      "end": 179.472,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "页面",
            "text": "viewport 和 media query。",
            "tag": "screen"
          },
          {
            "title": "组件",
            "text": "container query。",
            "tag": "container"
          },
          {
            "title": "体验",
            "text": "资源、文字和触控。",
            "tag": "usable"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.445,
      "text": "这一期看响应式设计。"
    },
    {
      "sceneId": "overview",
      "start": 2.445,
      "end": 6.616,
      "text": "我们会从 viewport 讲起，说明页面怎样知道当前可"
    },
    {
      "sceneId": "overview",
      "start": 6.616,
      "end": 10.191,
      "text": "用空间；再看流式尺寸、media query 和"
    },
    {
      "sceneId": "overview",
      "start": 10.191,
      "end": 13.617,
      "text": "container query，最后补上图片、"
    },
    {
      "sceneId": "overview",
      "start": 13.617,
      "end": 14.809,
      "text": "字体和触控目标。"
    },
    {
      "sceneId": "overview",
      "start": 14.809,
      "end": 19.796,
      "text": "响应式不是给手机单独做一版页面，而是让布局、"
    },
    {
      "sceneId": "overview",
      "start": 19.796,
      "end": 23.423,
      "text": "内容和交互在不同环境里保持可用。"
    },
    {
      "sceneId": "viewport",
      "start": 23.546,
      "end": 27.164,
      "text": "viewport 是页面布局面对的可见区域。"
    },
    {
      "sceneId": "viewport",
      "start": 27.164,
      "end": 31.933,
      "text": "移动浏览器如果没有正确的 viewport meta，"
    },
    {
      "sceneId": "viewport",
      "start": 31.933,
      "end": 36.702,
      "text": "可能会用一个虚拟宽度缩放整页，导致文字和布局都不自然。"
    },
    {
      "sceneId": "viewport",
      "start": 36.702,
      "end": 40.252,
      "text": "常见设置 width=device-width,"
    },
    {
      "sceneId": "viewport",
      "start": 40.252,
      "end": 44.245,
      "text": "initial-scale=1，会让 CSS 像素和设"
    },
    {
      "sceneId": "viewport",
      "start": 44.245,
      "end": 45.724,
      "text": "备视口建立合理关系。"
    },
    {
      "sceneId": "viewport",
      "start": 45.724,
      "end": 50.955,
      "text": "响应式的第一步，是让页面拿到真实的布局窗口。"
    },
    {
      "sceneId": "fluid",
      "start": 51.074,
      "end": 54.135,
      "text": "响应式布局应该先尽量流式。"
    },
    {
      "sceneId": "fluid",
      "start": 54.135,
      "end": 58.234,
      "text": "宽度可以用百分比、max-width 和 minmax，"
    },
    {
      "sceneId": "fluid",
      "start": 58.234,
      "end": 62.333,
      "text": "间距和字体可以用 rem，标题字号可以用 clamp 在"
    },
    {
      "sceneId": "fluid",
      "start": 62.333,
      "end": 63.211,
      "text": "范围内变化。"
    },
    {
      "sceneId": "fluid",
      "start": 63.211,
      "end": 69.417,
      "text": "断点不是补丁越多越好，而是在布局自然伸缩到某个临界点时，"
    },
    {
      "sceneId": "fluid",
      "start": 69.417,
      "end": 70.969,
      "text": "切换排列方式。"
    },
    {
      "sceneId": "fluid",
      "start": 70.969,
      "end": 75.208,
      "text": "先流式，再断点，页面会更稳。"
    },
    {
      "sceneId": "media",
      "start": 75.314,
      "end": 79.305,
      "text": "media query 可以根据视口宽度、"
    },
    {
      "sceneId": "media",
      "start": 79.305,
      "end": 84.626,
      "text": "方向、分辨率、是否偏好减少动画、输入指针是否精细等条件切"
    },
    {
      "sceneId": "media",
      "start": 84.626,
      "end": 85.386,
      "text": "换样式。"
    },
    {
      "sceneId": "media",
      "start": 85.386,
      "end": 89.99,
      "text": "最常见的是 min-width 断点，比如窄屏单列，"
    },
    {
      "sceneId": "media",
      "start": 89.99,
      "end": 90.875,
      "text": "宽屏双列。"
    },
    {
      "sceneId": "media",
      "start": 90.875,
      "end": 94.487,
      "text": "更细一点，可以用 pointer 判断鼠标和触控，"
    },
    {
      "sceneId": "media",
      "start": 94.487,
      "end": 98.532,
      "text": "用 prefers-reduced-motion 尊重用"
    },
    {
      "sceneId": "media",
      "start": 98.532,
      "end": 99.543,
      "text": "户的动效偏好。"
    },
    {
      "sceneId": "container",
      "start": 99.65,
      "end": 103.056,
      "text": "media query 看的是视口，container"
    },
    {
      "sceneId": "container",
      "start": 103.056,
      "end": 105.075,
      "text": "query 看的是组件所在容器。"
    },
    {
      "sceneId": "container",
      "start": 105.075,
      "end": 111.714,
      "text": "一个商品卡片放在主内容区可能横向展示，放在侧栏就应该变"
    },
    {
      "sceneId": "container",
      "start": 111.714,
      "end": 112.697,
      "text": "成纵向。"
    },
    {
      "sceneId": "container",
      "start": 112.697,
      "end": 119.143,
      "text": "过去这类逻辑常靠页面断点绕，现在可以让组件根据自己的容器"
    },
    {
      "sceneId": "container",
      "start": 119.143,
      "end": 120.754,
      "text": "尺寸调整样式。"
    },
    {
      "sceneId": "container",
      "start": 120.754,
      "end": 125.34,
      "text": "组件化时代，container query 会让响应式更"
    },
    {
      "sceneId": "container",
      "start": 125.34,
      "end": 126.814,
      "text": "贴近真实复用方式。"
    },
    {
      "sceneId": "assets",
      "start": 126.938,
      "end": 129.714,
      "text": "响应式不只包括布局。"
    },
    {
      "sceneId": "assets",
      "start": 129.714,
      "end": 134.302,
      "text": "图片可以用 srcset 和 sizes 给不同 DPR"
    },
    {
      "sceneId": "assets",
      "start": 134.302,
      "end": 137.743,
      "text": "和宽度选择合适资源，避免小屏下载过大的图。"
    },
    {
      "sceneId": "assets",
      "start": 137.743,
      "end": 144.116,
      "text": "字体要考虑可读性，行长不能无限变长，触控目标也不能太小。"
    },
    {
      "sceneId": "assets",
      "start": 144.116,
      "end": 149.259,
      "text": "真正好的响应式，是布局、资源和交互一起适配，"
    },
    {
      "sceneId": "assets",
      "start": 149.259,
      "end": 152.064,
      "text": "而不是只把卡片挤成一列。"
    },
    {
      "sceneId": "summary",
      "start": 152.186,
      "end": 156.499,
      "text": "这一期的结论是：viewport 给页面正确的可用窗口，"
    },
    {
      "sceneId": "summary",
      "start": 156.499,
      "end": 160.812,
      "text": "流式尺寸让布局自然伸缩，media query 根据设备"
    },
    {
      "sceneId": "summary",
      "start": 160.812,
      "end": 165.125,
      "text": "和用户偏好切换规则，container query 让组"
    },
    {
      "sceneId": "summary",
      "start": 165.125,
      "end": 166.511,
      "text": "件响应自己的容器。"
    },
    {
      "sceneId": "summary",
      "start": 166.511,
      "end": 171.008,
      "text": "图片、字体和触控目标也要一起考虑。"
    },
    {
      "sceneId": "summary",
      "start": 171.008,
      "end": 178.355,
      "text": "下一期看可访问性，把键盘、语义、颜色和辅助技术串成一套检"
    },
    {
      "sceneId": "summary",
      "start": 178.355,
      "end": 179.405,
      "text": "查方法。"
    }
  ]
};

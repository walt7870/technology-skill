window.FRONTEND_EPISODE = {
  "title": "浏览器事件系统：监听、冒泡、委托与默认行为",
  "duration": 185.568,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 event、addEventListener、target、currentTarget、bubbling、capture、delegation、preventDefault 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "事件把用户操作变成可处理的程序入口",
      "kicker": "event / listener",
      "nav": "本期内容",
      "start": 0,
      "end": 27.12,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "用户操作",
            "text": "点击、输入、键盘"
          },
          {
            "title": "生成事件",
            "text": "浏览器创建 event"
          },
          {
            "title": "传播",
            "text": "捕获、目标、冒泡"
          },
          {
            "title": "监听器",
            "text": "JavaScript 处理"
          }
        ]
      }
    },
    {
      "id": "listener",
      "title": "addEventListener 把函数挂到事件上",
      "kicker": "addEventListener",
      "nav": "事件监听",
      "start": 27.12,
      "end": 54.096,
      "visual": {
        "type": "code",
        "code": "button.addEventListener(\"click\", (event) => {\n  console.log(event.type);\n  console.log(event.target);\n});",
        "title": "监听点击",
        "points": [
          "事件发生时调用函数。",
          "event 保存事件上下文。",
          "监听对象影响 currentTarget。"
        ]
      }
    },
    {
      "id": "target",
      "title": "target 是触发源，currentTarget 是监听者",
      "kicker": "target / currentTarget",
      "nav": "target",
      "start": 54.096,
      "end": 78.768,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "target",
            "text": "真正被点到的内部元素。",
            "tag": "source"
          },
          {
            "title": "currentTarget",
            "text": "当前监听器挂载的元素。",
            "tag": "listener"
          }
        ]
      }
    },
    {
      "id": "propagation",
      "title": "事件会经历捕获、目标和冒泡",
      "kicker": "capture / bubble",
      "nav": "事件传播",
      "start": 78.768,
      "end": 108.168,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "capture",
            "text": "外层到目标"
          },
          {
            "title": "target",
            "text": "事件到达触发节点"
          },
          {
            "title": "bubble",
            "text": "目标向外冒泡"
          },
          {
            "title": "listener",
            "text": "对应阶段执行"
          }
        ]
      }
    },
    {
      "id": "delegation",
      "title": "事件委托把监听器放在共同父级",
      "kicker": "delegation",
      "nav": "事件委托",
      "start": 108.168,
      "end": 134.424,
      "visual": {
        "type": "code",
        "code": "list.addEventListener(\"click\", (event) => {\n  const item = event.target.closest(\"[data-id]\");\n  if (!item) return;\n  selectItem(item.dataset.id);\n});",
        "title": "事件委托",
        "points": [
          "监听父级 list。",
          "closest 找到目标子项。",
          "动态新增项也能响应。"
        ]
      }
    },
    {
      "id": "default",
      "title": "有些事件自带浏览器默认行为",
      "kicker": "preventDefault",
      "nav": "默认行为",
      "start": 134.424,
      "end": 160.824,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "link",
            "text": "点击默认导航。",
            "tag": "navigation"
          },
          {
            "title": "form",
            "text": "提交默认发送数据。",
            "tag": "submit"
          },
          {
            "title": "input",
            "text": "键盘默认编辑文本。",
            "tag": "editing"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "事件系统连接用户动作和页面逻辑",
      "kicker": "下一期：事件循环",
      "nav": "整体总结",
      "start": 160.824,
      "end": 185.568,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "监听",
            "text": "事件发生时调用函数。",
            "tag": "listener"
          },
          {
            "title": "传播",
            "text": "捕获、目标、冒泡。",
            "tag": "flow"
          },
          {
            "title": "默认行为",
            "text": "必要时阻止和替代。",
            "tag": "default"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.016,
      "text": "这一期看浏览器事件系统。"
    },
    {
      "sceneId": "overview",
      "start": 3.016,
      "end": 6.655,
      "text": "我们会讲 addEventListener 怎样注册监听，"
    },
    {
      "sceneId": "overview",
      "start": 6.655,
      "end": 10.168,
      "text": "event.target 和 currentTarget"
    },
    {
      "sceneId": "overview",
      "start": 10.168,
      "end": 13.681,
      "text": "有什么区别，事件捕获和冒泡怎样传播，事件委托为什么常用，"
    },
    {
      "sceneId": "overview",
      "start": 13.681,
      "end": 16.065,
      "text": "以及 preventDefault 和"
    },
    {
      "sceneId": "overview",
      "start": 16.065,
      "end": 19.076,
      "text": "stopPropagation 分别会改变什么。"
    },
    {
      "sceneId": "overview",
      "start": 19.076,
      "end": 26.022,
      "text": "事件是前端交互的入口，理解它，组件通信和表单交互都会清"
    },
    {
      "sceneId": "overview",
      "start": 26.022,
      "end": 27.051,
      "text": "楚很多。"
    },
    {
      "sceneId": "listener",
      "start": 27.17,
      "end": 30.815,
      "text": "addEventListener 接收事件名和处理函数。"
    },
    {
      "sceneId": "listener",
      "start": 30.815,
      "end": 33.911,
      "text": "比如 button.addEventListener(\""
    },
    {
      "sceneId": "listener",
      "start": 33.911,
      "end": 36.233,
      "text": "click\", handleClick)，"
    },
    {
      "sceneId": "listener",
      "start": 36.233,
      "end": 38.333,
      "text": "意思是当按钮点击事件发生时，浏览器调用"
    },
    {
      "sceneId": "listener",
      "start": 38.333,
      "end": 39.66,
      "text": "handleClick。"
    },
    {
      "sceneId": "listener",
      "start": 39.66,
      "end": 44.721,
      "text": "处理函数会拿到 event 对象，里面包含事件类型、"
    },
    {
      "sceneId": "listener",
      "start": 44.721,
      "end": 47.446,
      "text": "目标元素、按键、坐标等信息。"
    },
    {
      "sceneId": "listener",
      "start": 47.446,
      "end": 54.022,
      "text": "调试事件时，先确认监听挂在谁身上，再看事件何时触发。"
    },
    {
      "sceneId": "target",
      "start": 54.146,
      "end": 57.671,
      "text": "event.target 指向最初触发事件的节点，"
    },
    {
      "sceneId": "target",
      "start": 57.671,
      "end": 61.759,
      "text": "currentTarget 指向当前正在执行监听器的节点。"
    },
    {
      "sceneId": "target",
      "start": 61.759,
      "end": 65.423,
      "text": "一个列表项里有按钮，点击按钮时 target 可能是"
    },
    {
      "sceneId": "target",
      "start": 65.423,
      "end": 68.382,
      "text": "button，但如果监听器挂在 ul 上，"
    },
    {
      "sceneId": "target",
      "start": 68.382,
      "end": 71.201,
      "text": "currentTarget 就是 ul。"
    },
    {
      "sceneId": "target",
      "start": 71.201,
      "end": 77.776,
      "text": "理解这个区别，才能写对事件委托，也能避免误判到底点中了哪"
    },
    {
      "sceneId": "target",
      "start": 77.776,
      "end": 78.715,
      "text": "个元素。"
    },
    {
      "sceneId": "propagation",
      "start": 78.818,
      "end": 84.433,
      "text": "事件传播通常分为捕获阶段、目标阶段和冒泡阶段。"
    },
    {
      "sceneId": "propagation",
      "start": 84.433,
      "end": 89.474,
      "text": "捕获从外层往目标走，冒泡从目标往外层走。"
    },
    {
      "sceneId": "propagation",
      "start": 89.474,
      "end": 94.563,
      "text": "默认 addEventListener 多数监听在冒泡阶"
    },
    {
      "sceneId": "propagation",
      "start": 94.563,
      "end": 99.107,
      "text": "段执行，所以子元素触发的点击，会一路冒泡到父元素。"
    },
    {
      "sceneId": "propagation",
      "start": 99.107,
      "end": 103.516,
      "text": "stopPropagation 可以阻止继续传播，"
    },
    {
      "sceneId": "propagation",
      "start": 103.516,
      "end": 108.102,
      "text": "但不要滥用，否则会让组件之间的事件关系变得很难调试。"
    },
    {
      "sceneId": "delegation",
      "start": 108.218,
      "end": 111.992,
      "text": "事件委托利用冒泡，把监听器挂在共同父级上，"
    },
    {
      "sceneId": "delegation",
      "start": 111.992,
      "end": 117.203,
      "text": "再通过 event.target 判断具体点中了哪个子项。"
    },
    {
      "sceneId": "delegation",
      "start": 117.203,
      "end": 123.344,
      "text": "这样新插入的列表项不需要单独绑定监听，也能减少大量重复"
    },
    {
      "sceneId": "delegation",
      "start": 123.344,
      "end": 124.254,
      "text": "监听器。"
    },
    {
      "sceneId": "delegation",
      "start": 124.254,
      "end": 131.063,
      "text": "委托适合列表、菜单和表格操作，但也要注意选择器判断要准确，"
    },
    {
      "sceneId": "delegation",
      "start": 131.063,
      "end": 134.35,
      "text": "避免点到内部图标时识别失败。"
    },
    {
      "sceneId": "default",
      "start": 134.474,
      "end": 136.991,
      "text": "很多事件有默认行为。"
    },
    {
      "sceneId": "default",
      "start": 136.991,
      "end": 141.583,
      "text": "点击 a 会跳转，提交 form 会发送数据，"
    },
    {
      "sceneId": "default",
      "start": 141.583,
      "end": 144.179,
      "text": "键盘输入会改变输入框内容。"
    },
    {
      "sceneId": "default",
      "start": 144.179,
      "end": 148.432,
      "text": "preventDefault 可以阻止默认行为，"
    },
    {
      "sceneId": "default",
      "start": 148.432,
      "end": 152.331,
      "text": "比如前端路由拦截链接跳转，或自定义表单提交。"
    },
    {
      "sceneId": "default",
      "start": 152.331,
      "end": 157.795,
      "text": "但阻止默认行为之前要确定自己真的补上了等价体验，"
    },
    {
      "sceneId": "default",
      "start": 157.795,
      "end": 160.755,
      "text": "否则会破坏浏览器原生能力。"
    },
    {
      "sceneId": "summary",
      "start": 160.874,
      "end": 164.771,
      "text": "这一期收回来：addEventListener 注册处理"
    },
    {
      "sceneId": "summary",
      "start": 164.771,
      "end": 168.25,
      "text": "函数，event 保存事件上下文，target 和"
    },
    {
      "sceneId": "summary",
      "start": 168.25,
      "end": 171.59,
      "text": "currentTarget 区分触发源和监听者，"
    },
    {
      "sceneId": "summary",
      "start": 171.59,
      "end": 174.791,
      "text": "捕获与冒泡解释传播路径，事件委托复用父级监听，"
    },
    {
      "sceneId": "summary",
      "start": 174.791,
      "end": 177.853,
      "text": "preventDefault 改变默认行为。"
    },
    {
      "sceneId": "summary",
      "start": 177.853,
      "end": 182.315,
      "text": "下一期看事件循环，浏览器怎样安排事件回调、"
    },
    {
      "sceneId": "summary",
      "start": 182.315,
      "end": 185.502,
      "text": "Promise、计时器和渲染。"
    }
  ]
};

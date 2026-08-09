window.FRONTEND_EPISODE = {
  "title": "HTML 表单模型：label、输入控件与原生校验",
  "duration": 191.856,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 form、label、input、name、value、submit、required、autocomplete、FormData 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "表单是浏览器内置的数据提交协议",
      "kicker": "form / input / submit",
      "nav": "本期内容",
      "start": 0,
      "end": 28.272,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "输入",
            "text": "用户修改控件状态"
          },
          {
            "title": "命名",
            "text": "name 决定提交字段"
          },
          {
            "title": "校验",
            "text": "浏览器检查约束"
          },
          {
            "title": "提交",
            "text": "形成请求或 FormData"
          }
        ]
      }
    },
    {
      "id": "label",
      "title": "label 让文字和控件形成关系",
      "kicker": "label / for / id",
      "nav": "label 关联",
      "start": 28.272,
      "end": 54.168,
      "visual": {
        "type": "code",
        "code": "<label for=\"email\">邮箱</label>\n<input id=\"email\" name=\"email\" type=\"email\">",
        "title": "字段名称",
        "points": [
          "for 和 id 建立关联。",
          "点击文字可以聚焦 input。",
          "辅助技术能读到字段名称。"
        ]
      }
    },
    {
      "id": "controls",
      "title": "控件保存的是状态，不只是文本",
      "kicker": "value / checked / selected",
      "nav": "控件状态",
      "start": 54.168,
      "end": 80.784,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "text",
            "text": "value 保存输入内容。",
            "tag": "value"
          },
          {
            "title": "checkbox",
            "text": "checked 决定是否提交。",
            "tag": "state"
          },
          {
            "title": "radio",
            "text": "同名选项形成互斥组。",
            "tag": "group"
          }
        ]
      }
    },
    {
      "id": "submit",
      "title": "name 和 value 决定提交结果",
      "kicker": "name / value / FormData",
      "nav": "提交数据",
      "start": 80.784,
      "end": 108.168,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "DOM 控件",
            "text": "input name=\"email\" value=\"a@example.com\"",
            "tag": "source"
          },
          {
            "title": "提交数据",
            "text": "email = a@example.com",
            "tag": "payload"
          }
        ]
      }
    },
    {
      "id": "validation",
      "title": "浏览器自带基础约束校验",
      "kicker": "required / type / minlength",
      "nav": "原生校验",
      "start": 108.168,
      "end": 135.192,
      "visual": {
        "type": "code",
        "code": "<input\n  name=\"email\"\n  type=\"email\"\n  required\n  autocomplete=\"email\">",
        "title": "原生约束",
        "points": [
          "required 约束必填。",
          "type=email 检查格式。",
          "autocomplete 提供输入提示。"
        ]
      }
    },
    {
      "id": "framework",
      "title": "框架表单也建立在原生模型上",
      "kicker": "controlled / uncontrolled",
      "nav": "框架表单",
      "start": 135.192,
      "end": 164.472,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "HTML",
            "text": "定义字段和原生约束。",
            "tag": "structure"
          },
          {
            "title": "Framework",
            "text": "同步状态和渲染 UI。",
            "tag": "state"
          },
          {
            "title": "Server",
            "text": "做最终业务校验。",
            "tag": "truth"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "表单把输入变成可靠数据",
      "kicker": "下一期：CSS 层叠",
      "nav": "整体总结",
      "start": 164.472,
      "end": 191.856,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "关系",
            "text": "label 绑定控件。",
            "tag": "name"
          },
          {
            "title": "数据",
            "text": "name 和 value 形成字段。",
            "tag": "payload"
          },
          {
            "title": "约束",
            "text": "浏览器先做基础校验。",
            "tag": "validation"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.423,
      "text": "这一期看 HTML 表单模型。"
    },
    {
      "sceneId": "overview",
      "start": 3.423,
      "end": 6.862,
      "text": "我们会把 form、label、input、"
    },
    {
      "sceneId": "overview",
      "start": 6.862,
      "end": 11.083,
      "text": "name、value、submit 和原生校验串起来，"
    },
    {
      "sceneId": "overview",
      "start": 11.083,
      "end": 15.147,
      "text": "说明浏览器怎样收集用户输入，怎样决定哪些字段会提交，"
    },
    {
      "sceneId": "overview",
      "start": 15.147,
      "end": 19.524,
      "text": "怎样在不写 JavaScript 的情况下完成基础校验。"
    },
    {
      "sceneId": "overview",
      "start": 19.524,
      "end": 25.236,
      "text": "理解表单以后，再看组件库里的输入框和复杂业务表单，"
    },
    {
      "sceneId": "overview",
      "start": 25.236,
      "end": 28.206,
      "text": "就不会只盯着样式和事件了。"
    },
    {
      "sceneId": "label",
      "start": 28.322,
      "end": 32.225,
      "text": "label 的价值是建立文字和控件的关系。"
    },
    {
      "sceneId": "label",
      "start": 32.225,
      "end": 35.95,
      "text": "点击 label 可以聚焦对应 input，"
    },
    {
      "sceneId": "label",
      "start": 35.95,
      "end": 38.489,
      "text": "读屏软件也能把字段名称读出来。"
    },
    {
      "sceneId": "label",
      "start": 38.489,
      "end": 41.906,
      "text": "最常见的写法是 label 的 for 指向 input"
    },
    {
      "sceneId": "label",
      "start": 41.906,
      "end": 45.323,
      "text": "的 id，也可以把 input 包在 label 内部。"
    },
    {
      "sceneId": "label",
      "start": 45.323,
      "end": 50.004,
      "text": "没有 label 的输入框，视觉上可能还看得懂，"
    },
    {
      "sceneId": "label",
      "start": 50.004,
      "end": 54.1,
      "text": "但浏览器很难知道这个控件到底让用户填什么。"
    },
    {
      "sceneId": "controls",
      "start": 54.218,
      "end": 57.184,
      "text": "输入控件保存的是状态。"
    },
    {
      "sceneId": "controls",
      "start": 57.184,
      "end": 60.819,
      "text": "文本框有 value，复选框有 checked，"
    },
    {
      "sceneId": "controls",
      "start": 60.819,
      "end": 63.848,
      "text": "单选按钮通过相同 name 形成互斥组，"
    },
    {
      "sceneId": "controls",
      "start": 63.848,
      "end": 66.423,
      "text": "下拉框有 selected 选项。"
    },
    {
      "sceneId": "controls",
      "start": 66.423,
      "end": 72.569,
      "text": "浏览器提交表单时，会按照控件类型、name 和当前状态决"
    },
    {
      "sceneId": "controls",
      "start": 72.569,
      "end": 73.447,
      "text": "定数据。"
    },
    {
      "sceneId": "controls",
      "start": 73.447,
      "end": 77.001,
      "text": "比如没有 name 的控件不会进入提交数据，"
    },
    {
      "sceneId": "controls",
      "start": 77.001,
      "end": 80.716,
      "text": "未勾选的 checkbox 也不会提交它的值。"
    },
    {
      "sceneId": "submit",
      "start": 80.834,
      "end": 86.422,
      "text": "提交时，浏览器会把成功控件整理成字段和值。"
    },
    {
      "sceneId": "submit",
      "start": 86.422,
      "end": 90.987,
      "text": "字段名来自 name，字段值来自控件当前 value。"
    },
    {
      "sceneId": "submit",
      "start": 90.987,
      "end": 94.884,
      "text": "传统表单会把这些数据发给 action 指向的地址；"
    },
    {
      "sceneId": "submit",
      "start": 94.884,
      "end": 97.582,
      "text": "现代前端也常用 FormData 在"
    },
    {
      "sceneId": "submit",
      "start": 97.582,
      "end": 100.58,
      "text": "JavaScript 里读取同一套结果。"
    },
    {
      "sceneId": "submit",
      "start": 100.58,
      "end": 106.126,
      "text": "所以表单不是过时写法，它是一套仍然被 Web API 和"
    },
    {
      "sceneId": "submit",
      "start": 106.126,
      "end": 108.107,
      "text": "框架复用的数据模型。"
    },
    {
      "sceneId": "validation",
      "start": 108.218,
      "end": 110.953,
      "text": "浏览器有原生约束校验。"
    },
    {
      "sceneId": "validation",
      "start": 110.953,
      "end": 114.496,
      "text": "required 表示必填，type=email 会检查"
    },
    {
      "sceneId": "validation",
      "start": 114.496,
      "end": 118.038,
      "text": "邮箱格式，minlength 和 maxlength 控"
    },
    {
      "sceneId": "validation",
      "start": 118.038,
      "end": 120.695,
      "text": "制长度，pattern 可以匹配简单规则。"
    },
    {
      "sceneId": "validation",
      "start": 120.695,
      "end": 127.339,
      "text": "提交前，浏览器会检查这些约束，阻止明显无效的数据继续提交。"
    },
    {
      "sceneId": "validation",
      "start": 127.339,
      "end": 133.75,
      "text": "业务校验当然仍然需要后端和前端逻辑，但基础输入规则应该先"
    },
    {
      "sceneId": "validation",
      "start": 133.75,
      "end": 135.124,
      "text": "交给浏览器。"
    },
    {
      "sceneId": "framework",
      "start": 135.242,
      "end": 139.716,
      "text": "框架会给表单增加状态管理和组件抽象。"
    },
    {
      "sceneId": "framework",
      "start": 139.716,
      "end": 143.273,
      "text": "React 里常说 controlled input，"
    },
    {
      "sceneId": "framework",
      "start": 143.273,
      "end": 146.566,
      "text": "Vue 里常用 v-model，但它们处理的仍然是"
    },
    {
      "sceneId": "framework",
      "start": 146.566,
      "end": 148.806,
      "text": "input 的值、事件和表单状态。"
    },
    {
      "sceneId": "framework",
      "start": 148.806,
      "end": 152.491,
      "text": "真正稳定的做法，是先让 HTML 结构、"
    },
    {
      "sceneId": "framework",
      "start": 152.491,
      "end": 156.914,
      "text": "label、name、type 和校验约束正确，"
    },
    {
      "sceneId": "framework",
      "start": 156.914,
      "end": 158.941,
      "text": "再让框架接管业务状态。"
    },
    {
      "sceneId": "framework",
      "start": 158.942,
      "end": 164.403,
      "text": "否则组件看起来高级，底层输入体验却可能变差。"
    },
    {
      "sceneId": "summary",
      "start": 164.522,
      "end": 167.587,
      "text": "这一期的重点是：form 提供提交边界，"
    },
    {
      "sceneId": "summary",
      "start": 167.587,
      "end": 171.879,
      "text": "label 提供字段名称，name 和 value 决定"
    },
    {
      "sceneId": "summary",
      "start": 171.879,
      "end": 176.17,
      "text": "提交数据，type、required 和 pattern"
    },
    {
      "sceneId": "summary",
      "start": 176.17,
      "end": 177.243,
      "text": "提供原生校验。"
    },
    {
      "sceneId": "summary",
      "start": 177.243,
      "end": 183.503,
      "text": "表单不是几块输入框拼起来的界面，而是浏览器长期沉淀的数据"
    },
    {
      "sceneId": "summary",
      "start": 183.503,
      "end": 184.621,
      "text": "输入模型。"
    },
    {
      "sceneId": "summary",
      "start": 184.621,
      "end": 190.838,
      "text": "下一期进入 CSS，先看层叠、优先级和为什么样式会互"
    },
    {
      "sceneId": "summary",
      "start": 190.838,
      "end": 191.795,
      "text": "相覆盖。"
    }
  ]
};

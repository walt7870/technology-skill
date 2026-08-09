window.FRONTEND_EPISODE = {
  "title": "Vue 深讲：单文件组件、响应式系统、Composition API 与渐进式架构",
  "duration": 535.56,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Vue、SFC、template、script setup、ref、reactive、computed、watch、Composition API、Options API、Pinia、Vue Router 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "Vue 用模板和响应式状态，把页面变化组织成可追踪的组件",
      "kicker": "Vue / mental model",
      "nav": "本期内容",
      "start": 0,
      "end": 37.416,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "state",
            "text": "响应式状态"
          },
          {
            "title": "template",
            "text": "声明页面结构"
          },
          {
            "title": "tracking",
            "text": "追踪依赖"
          },
          {
            "title": "update",
            "text": "按需更新 DOM"
          }
        ]
      }
    },
    {
      "id": "sfc",
      "title": "SFC 把结构、逻辑和样式收在同一个组件边界里",
      "kicker": "Single-File Component",
      "nav": "单文件组件",
      "start": 37.416,
      "end": 74.88,
      "visual": {
        "type": "code",
        "title": "Vue SFC",
        "code": "<template>\n  <button @click=\"count++\">{{ count }}</button>\n</template>\n\n<script setup>\nimport { ref } from 'vue'\nconst count = ref(0)\n<\/script>",
        "points": [
          "template 描述结构。",
          "script setup 声明状态和逻辑。",
          "style 可限定组件样式。"
        ]
      }
    },
    {
      "id": "template",
      "title": "模板指令把数据绑定、条件、列表和事件写成声明式关系",
      "kicker": "template directives",
      "nav": "模板指令",
      "start": 74.88,
      "end": 111.432,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "v-bind",
            "text": "变量绑定到属性。",
            "tag": "attribute"
          },
          {
            "title": "v-if / v-for",
            "text": "控制结构和列表。",
            "tag": "structure"
          },
          {
            "title": "v-on",
            "text": "把事件接到函数。",
            "tag": "event"
          }
        ]
      }
    },
    {
      "id": "reactivity",
      "title": "Vue 响应式系统会追踪谁读取了状态，再在变化时通知更新",
      "kicker": "reactivity",
      "nav": "响应式",
      "start": 111.432,
      "end": 150.24,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "read",
            "text": "渲染时读取状态"
          },
          {
            "title": "track",
            "text": "记录依赖关系"
          },
          {
            "title": "write",
            "text": "状态被修改"
          },
          {
            "title": "trigger",
            "text": "通知相关更新"
          }
        ]
      }
    },
    {
      "id": "computed",
      "title": "computed 适合派生结果，watch 适合同步外部副作用",
      "kicker": "computed / watch",
      "nav": "派生状态",
      "start": 150.24,
      "end": 186.984,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "computed",
            "text": "从响应式状态推导页面需要的值。",
            "tag": "derived state"
          },
          {
            "title": "watch",
            "text": "监听变化并同步外部动作。",
            "tag": "side effect"
          }
        ]
      }
    },
    {
      "id": "composition",
      "title": "Composition API 按业务逻辑组织代码，而不是按选项分类",
      "kicker": "Composition API",
      "nav": "Composition API",
      "start": 186.984,
      "end": 224.664,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "Options API",
            "text": "按 data、methods 等选项分组。",
            "tag": "category"
          },
          {
            "title": "Composition API",
            "text": "按一组业务逻辑聚合。",
            "tag": "feature"
          },
          {
            "title": "composable",
            "text": "抽出可复用逻辑。",
            "tag": "reuse"
          }
        ]
      }
    },
    {
      "id": "communication",
      "title": "Vue 组件通信从 props 和 emit 开始，再扩展到 provide 与状态库",
      "kicker": "props / emit",
      "nav": "组件通信",
      "start": 224.664,
      "end": 268.296,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "props",
            "text": "父传子"
          },
          {
            "title": "emit",
            "text": "子发事件"
          },
          {
            "title": "provide",
            "text": "跨层上下文"
          },
          {
            "title": "Pinia",
            "text": "应用级共享状态"
          }
        ]
      }
    },
    {
      "id": "progressive",
      "title": "Vue 的渐进式不是只适合小项目，而是允许从不同入口采用",
      "kicker": "progressive framework",
      "nav": "渐进式",
      "start": 268.296,
      "end": 306.792,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "增强页面",
            "text": "局部交互"
          },
          {
            "title": "SFC",
            "text": "组件化开发"
          },
          {
            "title": "Router/Pinia",
            "text": "应用结构"
          },
          {
            "title": "SSR",
            "text": "服务端渲染方案"
          }
        ]
      }
    },
    {
      "id": "lifecycle",
      "title": "生命周期钩子用来接入组件创建、挂载、更新和卸载时机",
      "kicker": "lifecycle",
      "nav": "生命周期",
      "start": 306.792,
      "end": 347.856,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "create",
            "text": "建立组件实例"
          },
          {
            "title": "mount",
            "text": "进入 DOM"
          },
          {
            "title": "update",
            "text": "响应状态变化"
          },
          {
            "title": "unmount",
            "text": "清理外部资源"
          }
        ]
      }
    },
    {
      "id": "slots",
      "title": "slot 让组件暴露结构插槽，而不是把所有内容写死",
      "kicker": "slots",
      "nav": "Slot",
      "start": 347.856,
      "end": 385.848,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "props",
            "text": "传递数据、开关和配置。",
            "tag": "data"
          },
          {
            "title": "slot",
            "text": "传递一块可渲染结构。",
            "tag": "structure"
          }
        ]
      }
    },
    {
      "id": "router",
      "title": "Vue Router 把 URL 映射到组件树和页面状态",
      "kicker": "Vue Router",
      "nav": "路由",
      "start": 385.848,
      "end": 422.184,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "URL",
            "text": "/products/42"
          },
          {
            "title": "route",
            "text": "匹配配置"
          },
          {
            "title": "params",
            "text": "提取 id"
          },
          {
            "title": "component",
            "text": "渲染页面组件"
          }
        ]
      }
    },
    {
      "id": "pinia",
      "title": "Pinia 适合管理跨页面共享状态，但不该替代局部 state",
      "kicker": "Pinia",
      "nav": "状态库",
      "start": 422.184,
      "end": 461.76,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "局部 state",
            "text": "组件自己的输入和开关。",
            "tag": "local"
          },
          {
            "title": "父子通信",
            "text": "props 和 emit。",
            "tag": "tree"
          },
          {
            "title": "store",
            "text": "跨页面共享事实。",
            "tag": "global"
          }
        ]
      }
    },
    {
      "id": "compiler",
      "title": "Vue 编译器会利用模板结构，帮助运行时更精确地更新",
      "kicker": "compiler",
      "nav": "编译优化",
      "start": 461.76,
      "end": 498.336,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "template",
            "text": "模板结构"
          },
          {
            "title": "compiler",
            "text": "分析静态与动态"
          },
          {
            "title": "render fn",
            "text": "生成渲染函数"
          },
          {
            "title": "patch",
            "text": "精确更新"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "Vue 的核心是模板可读性、响应式追踪和渐进式应用边界",
      "kicker": "summary",
      "nav": "整体总结",
      "start": 498.336,
      "end": 535.56,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "模板",
            "text": "声明数据和页面关系。",
            "tag": "template"
          },
          {
            "title": "响应式",
            "text": "读取追踪，写入触发。",
            "tag": "reactivity"
          },
          {
            "title": "渐进式",
            "text": "从局部到完整应用。",
            "tag": "architecture"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 1.671,
      "text": "这一期看 Vue。"
    },
    {
      "sceneId": "overview",
      "start": 1.671,
      "end": 5.33,
      "text": "我们会具体拆开单文件组件为什么把 template、"
    },
    {
      "sceneId": "overview",
      "start": 5.33,
      "end": 8.145,
      "text": "script 和 style 放在一起，"
    },
    {
      "sceneId": "overview",
      "start": 8.145,
      "end": 11.522,
      "text": "模板指令怎样把数据、条件、列表和事件接到页面上，"
    },
    {
      "sceneId": "overview",
      "start": 11.522,
      "end": 14.618,
      "text": "ref、reactive、computed、"
    },
    {
      "sceneId": "overview",
      "start": 14.618,
      "end": 17.855,
      "text": "watch 这些响应式 API 各自负责什么，"
    },
    {
      "sceneId": "overview",
      "start": 17.855,
      "end": 21.514,
      "text": "Composition API 为什么适合复用逻辑，"
    },
    {
      "sceneId": "overview",
      "start": 21.514,
      "end": 24.61,
      "text": "最后再看 Vue Router、Pinia、"
    },
    {
      "sceneId": "overview",
      "start": 24.61,
      "end": 26.58,
      "text": "构建工具和渐进式采用的边界。"
    },
    {
      "sceneId": "overview",
      "start": 26.58,
      "end": 32.284,
      "text": "看完之后，你应该能判断一个 Vue 问题是在模板表达、"
    },
    {
      "sceneId": "overview",
      "start": 32.284,
      "end": 37.355,
      "text": "响应式追踪、组件通信、逻辑复用，还是应用生态层。"
    },
    {
      "sceneId": "sfc",
      "start": 37.466,
      "end": 42.388,
      "text": "Vue 常见写法是单文件组件，也就是 SFC。"
    },
    {
      "sceneId": "sfc",
      "start": 42.388,
      "end": 45.323,
      "text": "一个 .vue 文件里通常有 template、"
    },
    {
      "sceneId": "sfc",
      "start": 45.323,
      "end": 47.157,
      "text": "script 和 style。"
    },
    {
      "sceneId": "sfc",
      "start": 47.157,
      "end": 51.346,
      "text": "template 负责结构，script 负责状态和行为，"
    },
    {
      "sceneId": "sfc",
      "start": 51.346,
      "end": 53.801,
      "text": "style 可以限定当前组件样式。"
    },
    {
      "sceneId": "sfc",
      "start": 53.801,
      "end": 59.388,
      "text": "它的价值在于：当你维护一个按钮、弹窗或列表项时，"
    },
    {
      "sceneId": "sfc",
      "start": 59.388,
      "end": 64.277,
      "text": "相关结构、交互和样式都在同一个组件边界内。"
    },
    {
      "sceneId": "sfc",
      "start": 64.277,
      "end": 69.184,
      "text": "和纯 HTML 不同，template 会被 Vue 编"
    },
    {
      "sceneId": "sfc",
      "start": 69.184,
      "end": 74.092,
      "text": "译；和随便拼字符串不同，它仍然保留清晰的模板语义和静态分"
    },
    {
      "sceneId": "sfc",
      "start": 74.092,
      "end": 74.793,
      "text": "析空间。"
    },
    {
      "sceneId": "template",
      "start": 74.93,
      "end": 78.633,
      "text": "Vue 模板里常见的 v-bind、v-if、"
    },
    {
      "sceneId": "template",
      "start": 78.633,
      "end": 83.303,
      "text": "v-for、v-on，本质上是在描述数据和页面之间的关系。"
    },
    {
      "sceneId": "template",
      "start": 83.303,
      "end": 87.574,
      "text": "v-bind 把变量绑定到属性，v-if 决定某块"
    },
    {
      "sceneId": "template",
      "start": 87.574,
      "end": 91.675,
      "text": "DOM 是否存在，v-for 根据数组生成列表，"
    },
    {
      "sceneId": "template",
      "start": 91.675,
      "end": 93.725,
      "text": "v-on 监听用户事件。"
    },
    {
      "sceneId": "template",
      "start": 93.725,
      "end": 99.01,
      "text": "它们不是简单文本替换，而会进入 Vue 的编译和更新流程。"
    },
    {
      "sceneId": "template",
      "start": 99.01,
      "end": 103.693,
      "text": "模板让很多 UI 逻辑更接近 HTML 阅读习惯，"
    },
    {
      "sceneId": "template",
      "start": 103.693,
      "end": 107.627,
      "text": "但也要求你分清：能在模板里直接表达的关系，"
    },
    {
      "sceneId": "template",
      "start": 107.627,
      "end": 111.374,
      "text": "不一定要写成额外方法或 watcher。"
    },
    {
      "sceneId": "reactivity",
      "start": 111.482,
      "end": 115.399,
      "text": "Vue 的响应式不是“变量天生会刷新页面”。"
    },
    {
      "sceneId": "reactivity",
      "start": 115.399,
      "end": 119.17,
      "text": "当组件渲染或 computed 执行时，"
    },
    {
      "sceneId": "reactivity",
      "start": 119.17,
      "end": 123.506,
      "text": "如果读取了响应式状态，Vue 会记录这份依赖；"
    },
    {
      "sceneId": "reactivity",
      "start": 123.506,
      "end": 127.654,
      "text": "之后状态被修改，相关渲染或计算就会重新运行。"
    },
    {
      "sceneId": "reactivity",
      "start": 127.654,
      "end": 132.057,
      "text": "ref 适合包装一个值，reactive 适合包装对象。"
    },
    {
      "sceneId": "reactivity",
      "start": 132.057,
      "end": 136.242,
      "text": "模板里读取 ref 会自动解包，JavaScript 里"
    },
    {
      "sceneId": "reactivity",
      "start": 136.242,
      "end": 138.035,
      "text": "通常要用 .value。"
    },
    {
      "sceneId": "reactivity",
      "start": 138.035,
      "end": 143.514,
      "text": "很多 Vue 初学问题都来自这里：你以为改的是响应式值，"
    },
    {
      "sceneId": "reactivity",
      "start": 143.514,
      "end": 148.015,
      "text": "实际改的是普通变量；或者把解构后的字段拿出来，"
    },
    {
      "sceneId": "reactivity",
      "start": 148.015,
      "end": 150.168,
      "text": "丢掉了原来的追踪关系。"
    },
    {
      "sceneId": "computed",
      "start": 150.29,
      "end": 155.293,
      "text": "computed 用来表达从已有状态推导出来的结果，"
    },
    {
      "sceneId": "computed",
      "start": 155.293,
      "end": 158.949,
      "text": "比如总价、过滤后的列表、按钮是否可用。"
    },
    {
      "sceneId": "computed",
      "start": 158.949,
      "end": 162.957,
      "text": "它有缓存，依赖没变就不重新计算。"
    },
    {
      "sceneId": "computed",
      "start": 162.957,
      "end": 166.303,
      "text": "watch 更适合在状态变化后做外部同步，"
    },
    {
      "sceneId": "computed",
      "start": 166.303,
      "end": 169.967,
      "text": "比如请求接口、写入 localStorage、"
    },
    {
      "sceneId": "computed",
      "start": 169.967,
      "end": 172.835,
      "text": "上报埋点，或者调用非 Vue 系统。"
    },
    {
      "sceneId": "computed",
      "start": 172.835,
      "end": 176.006,
      "text": "把 computed 和 watch 分清楚，"
    },
    {
      "sceneId": "computed",
      "start": 176.006,
      "end": 179.866,
      "text": "代码会清爽很多：能用表达式和 computed 得到的，"
    },
    {
      "sceneId": "computed",
      "start": 179.866,
      "end": 183.726,
      "text": "就不要绕一圈写 watcher；确实要和外部世界同步时，"
    },
    {
      "sceneId": "computed",
      "start": 183.726,
      "end": 186.897,
      "text": "再用 watch 或 watchEffect。"
    },
    {
      "sceneId": "composition",
      "start": 187.034,
      "end": 189.619,
      "text": "Options API 会把 data、"
    },
    {
      "sceneId": "composition",
      "start": 189.619,
      "end": 193.238,
      "text": "methods、computed、watch 分成不同选"
    },
    {
      "sceneId": "composition",
      "start": 193.238,
      "end": 194.66,
      "text": "项，这对小组件很直观。"
    },
    {
      "sceneId": "composition",
      "start": 194.66,
      "end": 200.557,
      "text": "但当组件变复杂，同一个业务逻辑可能散落在多个选项里。"
    },
    {
      "sceneId": "composition",
      "start": 200.557,
      "end": 204.631,
      "text": "Composition API 允许你把一组相关状态、"
    },
    {
      "sceneId": "composition",
      "start": 204.631,
      "end": 207.196,
      "text": "计算、方法和副作用写在一起，再抽成"
    },
    {
      "sceneId": "composition",
      "start": 207.196,
      "end": 210.666,
      "text": "useSomething 这样的组合函数复用。"
    },
    {
      "sceneId": "composition",
      "start": 210.666,
      "end": 215.665,
      "text": "它不是为了显得高级，而是为了让“搜索逻辑”“分页逻辑”“"
    },
    {
      "sceneId": "composition",
      "start": 215.665,
      "end": 219.592,
      "text": "表单校验逻辑”这些横切能力可以被清楚地搬走。"
    },
    {
      "sceneId": "composition",
      "start": 219.592,
      "end": 224.592,
      "text": "代价是你要更主动地维护命名和模块边界。"
    },
    {
      "sceneId": "communication",
      "start": 224.714,
      "end": 228.201,
      "text": "Vue 里父子组件通信通常从 props 和"
    },
    {
      "sceneId": "communication",
      "start": 228.201,
      "end": 229.31,
      "text": "emit开始。"
    },
    {
      "sceneId": "communication",
      "start": 229.31,
      "end": 235.045,
      "text": "父组件把数据传给子组件，子组件通过 emit 发出事件，"
    },
    {
      "sceneId": "communication",
      "start": 235.045,
      "end": 237.503,
      "text": "让父组件决定状态怎么改。"
    },
    {
      "sceneId": "communication",
      "start": 237.503,
      "end": 242.455,
      "text": "层级更深时，可以用 provide 和 inject 传"
    },
    {
      "sceneId": "communication",
      "start": 242.455,
      "end": 247.23,
      "text": "递上下文；跨页面或跨模块共享状态时，再考虑 Pinia"
    },
    {
      "sceneId": "communication",
      "start": 247.23,
      "end": 248.291,
      "text": "这类状态库。"
    },
    {
      "sceneId": "communication",
      "start": 248.291,
      "end": 253.733,
      "text": "这里的判断和 React 类似：不要因为组件之间要通信就"
    },
    {
      "sceneId": "communication",
      "start": 253.733,
      "end": 255.288,
      "text": "立刻上全局状态。"
    },
    {
      "sceneId": "communication",
      "start": 255.288,
      "end": 261.337,
      "text": "先看这份状态属于单个组件、父子区域、页面上下文，"
    },
    {
      "sceneId": "communication",
      "start": 261.337,
      "end": 263.101,
      "text": "还是整个应用。"
    },
    {
      "sceneId": "communication",
      "start": 263.101,
      "end": 268.223,
      "text": "状态放得越全局，修改路径就越需要纪律。"
    },
    {
      "sceneId": "progressive",
      "start": 268.346,
      "end": 271.502,
      "text": "Vue 经常被称为渐进式框架。"
    },
    {
      "sceneId": "progressive",
      "start": 271.502,
      "end": 276.124,
      "text": "这个词的意思不是“只适合简单页面”，而是它的采用层次比较"
    },
    {
      "sceneId": "progressive",
      "start": 276.124,
      "end": 280.747,
      "text": "灵活：你可以只用 Vue 接管一个已有页面里的交互区域，"
    },
    {
      "sceneId": "progressive",
      "start": 280.747,
      "end": 284.214,
      "text": "也可以使用 SFC、Vue Router、"
    },
    {
      "sceneId": "progressive",
      "start": 284.214,
      "end": 288.341,
      "text": "Pinia、Vite 和服务端渲染框架搭完整应用。"
    },
    {
      "sceneId": "progressive",
      "start": 288.341,
      "end": 293.696,
      "text": "渐进式的优点是迁移成本可控，团队可以逐步引入；"
    },
    {
      "sceneId": "progressive",
      "start": 293.696,
      "end": 298.586,
      "text": "风险是如果项目规模变大却没有及时建立目录、"
    },
    {
      "sceneId": "progressive",
      "start": 298.586,
      "end": 302.078,
      "text": "状态和路由规范，也会变得松散。"
    },
    {
      "sceneId": "progressive",
      "start": 302.078,
      "end": 306.724,
      "text": "Vue 给了平滑入口，不等于架构可以没有边界。"
    },
    {
      "sceneId": "lifecycle",
      "start": 306.842,
      "end": 311.397,
      "text": "Vue 组件会经历创建、挂载、更新和卸载。"
    },
    {
      "sceneId": "lifecycle",
      "start": 311.397,
      "end": 315.528,
      "text": "onMounted 适合访问已经进入 DOM 的元素或接"
    },
    {
      "sceneId": "lifecycle",
      "start": 315.528,
      "end": 319.807,
      "text": "入第三方库，onUpdated 可以观察更新后的 DOM，"
    },
    {
      "sceneId": "lifecycle",
      "start": 319.807,
      "end": 322.758,
      "text": "onUnmounted 用来清理定时器、"
    },
    {
      "sceneId": "lifecycle",
      "start": 322.758,
      "end": 323.938,
      "text": "订阅和外部实例。"
    },
    {
      "sceneId": "lifecycle",
      "start": 323.938,
      "end": 328.351,
      "text": "生命周期钩子不是普通业务逻辑的默认容器，"
    },
    {
      "sceneId": "lifecycle",
      "start": 328.351,
      "end": 334.088,
      "text": "它更像组件和浏览器、第三方库、全局事件之间的连接点。"
    },
    {
      "sceneId": "lifecycle",
      "start": 334.088,
      "end": 339.762,
      "text": "如果只是根据状态计算一个显示值，优先用 computed；"
    },
    {
      "sceneId": "lifecycle",
      "start": 339.762,
      "end": 343.87,
      "text": "如果只是响应用户点击，直接写事件处理函数；"
    },
    {
      "sceneId": "lifecycle",
      "start": 343.87,
      "end": 347.783,
      "text": "只有真的需要某个组件时机，才用生命周期。"
    },
    {
      "sceneId": "slots",
      "start": 347.906,
      "end": 352.217,
      "text": "Vue 的 slot 用来把一块结构交给父组件决定。"
    },
    {
      "sceneId": "slots",
      "start": 352.217,
      "end": 357.312,
      "text": "比如一个 Card 组件可以固定边框、阴影和间距，"
    },
    {
      "sceneId": "slots",
      "start": 357.312,
      "end": 361.184,
      "text": "但标题、内容、底部按钮由调用方传进去。"
    },
    {
      "sceneId": "slots",
      "start": 361.184,
      "end": 366.196,
      "text": "具名 slot 让不同区域分别填充，作用域 slot 还"
    },
    {
      "sceneId": "slots",
      "start": 366.196,
      "end": 369.418,
      "text": "能把子组件内部数据暴露给父组件渲染。"
    },
    {
      "sceneId": "slots",
      "start": 369.418,
      "end": 373.929,
      "text": "理解 slot 后，你会发现很多组件设计不需要几十个"
    },
    {
      "sceneId": "slots",
      "start": 373.929,
      "end": 375.491,
      "text": "props 开关。"
    },
    {
      "sceneId": "slots",
      "start": 375.491,
      "end": 380.651,
      "text": "props 适合传数据和配置，slot 适合传结构和展"
    },
    {
      "sceneId": "slots",
      "start": 380.651,
      "end": 381.415,
      "text": "示方式。"
    },
    {
      "sceneId": "slots",
      "start": 381.415,
      "end": 385.79,
      "text": "两者分清楚，组件 API 会轻很多。"
    },
    {
      "sceneId": "router",
      "start": 385.898,
      "end": 390.699,
      "text": "Vue Router 负责根据 URL 渲染对应组件，"
    },
    {
      "sceneId": "router",
      "start": 390.699,
      "end": 394.611,
      "text": "也处理嵌套路由、动态参数、导航守卫和懒加载。"
    },
    {
      "sceneId": "router",
      "start": 394.611,
      "end": 399.247,
      "text": "一个商品详情页里的 id，通常来自路由参数；"
    },
    {
      "sceneId": "router",
      "start": 399.247,
      "end": 403.882,
      "text": "登录后才能访问的页面，可以通过导航守卫控制；"
    },
    {
      "sceneId": "router",
      "start": 403.882,
      "end": 408.307,
      "text": "大型页面可以按路由拆分代码，减少首屏加载。"
    },
    {
      "sceneId": "router",
      "start": 408.307,
      "end": 414.259,
      "text": "路由设计的核心不是把页面塞进数组配置，而是决定哪些状态应"
    },
    {
      "sceneId": "router",
      "start": 414.259,
      "end": 418.936,
      "text": "该进入 URL，哪些页面可以独立刷新和分享，"
    },
    {
      "sceneId": "router",
      "start": 418.936,
      "end": 422.125,
      "text": "哪些模块需要按访问路径懒加载。"
    },
    {
      "sceneId": "pinia",
      "start": 422.234,
      "end": 427.156,
      "text": "Pinia 是 Vue 生态里常见的应用级状态管理方案。"
    },
    {
      "sceneId": "pinia",
      "start": 427.156,
      "end": 432.084,
      "text": "它适合保存跨页面共享的状态，比如当前用户、"
    },
    {
      "sceneId": "pinia",
      "start": 432.084,
      "end": 435.838,
      "text": "购物车、权限信息、全局筛选条件。"
    },
    {
      "sceneId": "pinia",
      "start": 435.838,
      "end": 440.811,
      "text": "它不适合把每个输入框、每个弹窗开关都搬进去。"
    },
    {
      "sceneId": "pinia",
      "start": 440.811,
      "end": 444.724,
      "text": "局部状态留在组件里，父子共享先用 props 和"
    },
    {
      "sceneId": "pinia",
      "start": 444.724,
      "end": 447.007,
      "text": "emit，跨层上下文可以考虑"
    },
    {
      "sceneId": "pinia",
      "start": 447.007,
      "end": 451.572,
      "text": "provide/inject，多个页面都要读写的状态再放"
    },
    {
      "sceneId": "pinia",
      "start": 451.572,
      "end": 452.876,
      "text": "进 store。"
    },
    {
      "sceneId": "pinia",
      "start": 452.876,
      "end": 459.364,
      "text": "这样做的好处是状态边界更清楚，调试时也能知道一次修改为什"
    },
    {
      "sceneId": "pinia",
      "start": 459.364,
      "end": 461.681,
      "text": "么影响了这么多页面。"
    },
    {
      "sceneId": "compiler",
      "start": 461.81,
      "end": 465.904,
      "text": "Vue 模板在构建时会被编译成渲染函数。"
    },
    {
      "sceneId": "compiler",
      "start": 465.904,
      "end": 471.573,
      "text": "因为模板结构相对明确，编译器可以标记哪些节点是静态的，"
    },
    {
      "sceneId": "compiler",
      "start": 471.573,
      "end": 477.452,
      "text": "哪些地方依赖动态数据，运行时更新时就能更快定位变化区域。"
    },
    {
      "sceneId": "compiler",
      "start": 477.452,
      "end": 482.208,
      "text": "这个机制解释了为什么 Vue 一方面保留模板写法，"
    },
    {
      "sceneId": "compiler",
      "start": 482.208,
      "end": 485.442,
      "text": "另一方面又能做组件级和节点级优化。"
    },
    {
      "sceneId": "compiler",
      "start": 485.442,
      "end": 490.659,
      "text": "开发时不需要背所有编译细节，但要知道：写出稳定、"
    },
    {
      "sceneId": "compiler",
      "start": 490.659,
      "end": 496.746,
      "text": "清晰、少副作用的模板，通常比在模板里塞复杂表达式更容易被"
    },
    {
      "sceneId": "compiler",
      "start": 496.746,
      "end": 498.268,
      "text": "人和工具理解。"
    },
    {
      "sceneId": "summary",
      "start": 498.386,
      "end": 503.188,
      "text": "最后收一下：Vue 用 SFC 把同一块 UI 的结构、"
    },
    {
      "sceneId": "summary",
      "start": 503.188,
      "end": 507.99,
      "text": "逻辑和样式放到组件边界里；模板指令描述数据和页面的关系；"
    },
    {
      "sceneId": "summary",
      "start": 507.99,
      "end": 511.763,
      "text": "ref、reactive、computed、"
    },
    {
      "sceneId": "summary",
      "start": 511.763,
      "end": 515.879,
      "text": "watch 建立响应式追踪、派生状态和外部同步；"
    },
    {
      "sceneId": "summary",
      "start": 515.879,
      "end": 520.852,
      "text": "Composition API 让相关逻辑可以聚合并复用；"
    },
    {
      "sceneId": "summary",
      "start": 520.852,
      "end": 525.654,
      "text": "Vue 可以从局部增强走到完整应用，但项目变大后仍然需要"
    },
    {
      "sceneId": "summary",
      "start": 525.654,
      "end": 528.055,
      "text": "路由、状态、目录和工程规范。"
    },
    {
      "sceneId": "summary",
      "start": 528.055,
      "end": 534.361,
      "text": "它适合喜欢模板表达、希望渐进采用，又愿意维护清晰响应式边"
    },
    {
      "sceneId": "summary",
      "start": 534.361,
      "end": 535.487,
      "text": "界的团队。"
    }
  ]
};

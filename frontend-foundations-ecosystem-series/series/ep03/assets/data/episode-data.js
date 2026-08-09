window.FRONTEND_EP03 = {
  "title": "Web 平台的三门语言：HTML、CSS 与 JavaScript",
  "duration": 396.072,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 HTML、CSS、JavaScript、DOM、CSSOM、Web API、DOM API、button、div、click、fetch、Storage、Promise、Flexbox、Grid、Computed Style 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "一个网页由哪三类责任组成",
      "kicker": "HTML / CSS / JavaScript",
      "nav": "本期内容",
      "start": 0,
      "end": 55.56
    },
    {
      "id": "html",
      "title": "HTML 把内容组织成有语义的文档",
      "kicker": "文档结构进入 DOM",
      "nav": "HTML 语义",
      "start": 55.56,
      "end": 109.344
    },
    {
      "id": "css",
      "title": "CSS 把规则计算成最终样式和布局",
      "kicker": "selector / cascade / computed",
      "nav": "CSS 样式",
      "start": 109.344,
      "end": 170.04
    },
    {
      "id": "javascript",
      "title": "JavaScript 让页面在运行时响应变化",
      "kicker": "events / DOM API / Web API",
      "nav": "JavaScript 运行",
      "start": 170.04,
      "end": 223.608
    },
    {
      "id": "browser",
      "title": "DOM、样式模型和 Web API 把三者接在一起",
      "kicker": "DOM / CSSOM / Web API",
      "nav": "浏览器模型",
      "start": 223.608,
      "end": 289.44
    },
    {
      "id": "experiments",
      "title": "三个实验能快速定位责任边界",
      "kicker": "Disable CSS / Disable JavaScript / button vs div",
      "nav": "三个实验",
      "start": 289.44,
      "end": 343.632
    },
    {
      "id": "summary",
      "title": "结构、表现和行为要分清",
      "kicker": "下一期：DevTools 证据链",
      "nav": "整体总结",
      "start": 343.632,
      "end": 396.072
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 5.378,
      "text": "这一期把一个网页拆成三类技术责任：HTML 组织内容结构"
    },
    {
      "sceneId": "overview",
      "start": 5.378,
      "end": 10.705,
      "text": "和语义，CSS 计算样式并完成布局，JavaScript"
    },
    {
      "sceneId": "overview",
      "start": 10.705,
      "end": 13.179,
      "text": "处理事件、数据和运行逻辑。"
    },
    {
      "sceneId": "overview",
      "start": 13.179,
      "end": 18.352,
      "text": "三者进入浏览器以后，会通过 DOM、样式模型和 Web"
    },
    {
      "sceneId": "overview",
      "start": 18.352,
      "end": 22.758,
      "text": "API 连在一起，最后变成可见、可操作的页面。"
    },
    {
      "sceneId": "overview",
      "start": 22.758,
      "end": 27.132,
      "text": "我们会看同一个页面的三个结果：关闭 CSS 后，"
    },
    {
      "sceneId": "overview",
      "start": 27.132,
      "end": 31.142,
      "text": "文档结构还在，但视觉排版回到浏览器默认样式；"
    },
    {
      "sceneId": "overview",
      "start": 31.142,
      "end": 35.881,
      "text": "关闭 JavaScript 后，内容和原生控件还在，"
    },
    {
      "sceneId": "overview",
      "start": 35.881,
      "end": 40.62,
      "text": "但脚本增强的交互停止；把原生 button 换成普通"
    },
    {
      "sceneId": "overview",
      "start": 40.62,
      "end": 45.724,
      "text": "div 后，外观可以模仿，键盘焦点、默认激活和语义信息会"
    },
    {
      "sceneId": "overview",
      "start": 45.724,
      "end": 46.635,
      "text": "明显变化。"
    },
    {
      "sceneId": "overview",
      "start": 46.635,
      "end": 52.836,
      "text": "上一期追完了 URL 到像素的流程，这一期把解析流程里的"
    },
    {
      "sceneId": "overview",
      "start": 52.836,
      "end": 55.494,
      "text": "三门平台语言拆开看清楚。"
    },
    {
      "sceneId": "html",
      "start": 55.61,
      "end": 58.725,
      "text": "HTML 写下的是文档结构。"
    },
    {
      "sceneId": "html",
      "start": 58.725,
      "end": 63.552,
      "text": "标题、段落、列表、链接、表单和按钮这些元素，"
    },
    {
      "sceneId": "html",
      "start": 63.552,
      "end": 69.695,
      "text": "会被浏览器解析成 DOM 节点，并带着各自的默认语义和原"
    },
    {
      "sceneId": "html",
      "start": 69.695,
      "end": 70.573,
      "text": "生行为。"
    },
    {
      "sceneId": "html",
      "start": 70.573,
      "end": 75.407,
      "text": "例如 button type button 加入购物车，"
    },
    {
      "sceneId": "html",
      "start": 75.407,
      "end": 79.895,
      "text": "浏览器看到的不是一段带样式的文字，而是一个可以聚焦、"
    },
    {
      "sceneId": "html",
      "start": 79.895,
      "end": 84.038,
      "text": "可以用键盘触发、可以被辅助技术识别为按钮的控件。"
    },
    {
      "sceneId": "html",
      "start": 84.038,
      "end": 88.193,
      "text": "h1 表示页面主标题，nav 表示导航区域，"
    },
    {
      "sceneId": "html",
      "start": 88.193,
      "end": 91.592,
      "text": "form 表示一组可提交的数据输入。"
    },
    {
      "sceneId": "html",
      "start": 91.592,
      "end": 96.254,
      "text": "它们让页面不只“看起来有结构”，也让浏览器、"
    },
    {
      "sceneId": "html",
      "start": 96.254,
      "end": 99.432,
      "text": "搜索引擎和辅助技术能读懂结构。"
    },
    {
      "sceneId": "html",
      "start": 99.432,
      "end": 104.69,
      "text": "所以 HTML 的关键结果，是一棵有含义的文档树。"
    },
    {
      "sceneId": "html",
      "start": 104.69,
      "end": 109.269,
      "text": "后面的样式和脚本都围绕这棵树工作。"
    },
    {
      "sceneId": "css",
      "start": 109.394,
      "end": 112.401,
      "text": "CSS 写下的是呈现规则。"
    },
    {
      "sceneId": "css",
      "start": 112.401,
      "end": 118.775,
      "text": "选择器先找到目标元素，层叠、继承和优先级决定哪条声明生效，"
    },
    {
      "sceneId": "css",
      "start": 118.775,
      "end": 122.292,
      "text": "浏览器再得到每个节点的最终样式。"
    },
    {
      "sceneId": "css",
      "start": 122.292,
      "end": 127.401,
      "text": "同一个按钮，可以用 CSS 调整颜色、圆角、"
    },
    {
      "sceneId": "css",
      "start": 127.401,
      "end": 129.955,
      "text": "间距、字号和布局位置。"
    },
    {
      "sceneId": "css",
      "start": 129.955,
      "end": 134.919,
      "text": "页面也可以用 Flexbox 或 Grid 把内容排成一"
    },
    {
      "sceneId": "css",
      "start": 134.919,
      "end": 137.047,
      "text": "行、两列或者响应式网格。"
    },
    {
      "sceneId": "css",
      "start": 137.047,
      "end": 139.956,
      "text": "Computed 面板里看到的 color、"
    },
    {
      "sceneId": "css",
      "start": 139.956,
      "end": 143.263,
      "text": "display、font-size、margin，"
    },
    {
      "sceneId": "css",
      "start": 143.263,
      "end": 144.982,
      "text": "就是这些规则计算后的结果。"
    },
    {
      "sceneId": "css",
      "start": 144.982,
      "end": 150.132,
      "text": "关闭 CSS 时，HTML 仍然会解析成 DOM，"
    },
    {
      "sceneId": "css",
      "start": 150.132,
      "end": 154.665,
      "text": "链接仍然可以点击，按钮仍然是按钮；只是颜色、"
    },
    {
      "sceneId": "css",
      "start": 154.665,
      "end": 160.227,
      "text": "间距、布局和品牌视觉都消失，页面回到浏览器的默认呈现。"
    },
    {
      "sceneId": "css",
      "start": 160.227,
      "end": 165.199,
      "text": "这个现象说明，CSS 的主要结果是表现和布局，"
    },
    {
      "sceneId": "css",
      "start": 165.199,
      "end": 169.955,
      "text": "它改变页面怎么显示，也影响元素是否参与布局。"
    },
    {
      "sceneId": "javascript",
      "start": 170.09,
      "end": 173.219,
      "text": "JavaScript 写下的是运行逻辑。"
    },
    {
      "sceneId": "javascript",
      "start": 173.219,
      "end": 176.264,
      "text": "它可以监听用户事件，读取或修改 DOM，"
    },
    {
      "sceneId": "javascript",
      "start": 176.264,
      "end": 180.528,
      "text": "调用 fetch 发起网络请求，使用 Storage 保"
    },
    {
      "sceneId": "javascript",
      "start": 180.528,
      "end": 184.791,
      "text": "存数据，也可以通过计时器、Promise 和其他 Web"
    },
    {
      "sceneId": "javascript",
      "start": 184.791,
      "end": 186.466,
      "text": "API 安排异步任务。"
    },
    {
      "sceneId": "javascript",
      "start": 186.466,
      "end": 191.328,
      "text": "比如用户点击“加入购物车”，脚本可以在 click 事件"
    },
    {
      "sceneId": "javascript",
      "start": 191.328,
      "end": 195.149,
      "text": "里把数量从 0 改成 1，向服务器发送请求，"
    },
    {
      "sceneId": "javascript",
      "start": 195.149,
      "end": 197.58,
      "text": "再把按钮文字改成“已加入”。"
    },
    {
      "sceneId": "javascript",
      "start": 197.58,
      "end": 202.58,
      "text": "这个变化发生在页面已经加载以后，属于运行时行为。"
    },
    {
      "sceneId": "javascript",
      "start": 202.58,
      "end": 207.844,
      "text": "关闭 JavaScript 时，HTML 内容仍然显示，"
    },
    {
      "sceneId": "javascript",
      "start": 207.844,
      "end": 212.921,
      "text": "链接和表单这些原生能力仍然能工作；依赖脚本增强的计数、"
    },
    {
      "sceneId": "javascript",
      "start": 212.921,
      "end": 216.493,
      "text": "弹窗、动态校验、局部刷新和埋点会停止。"
    },
    {
      "sceneId": "javascript",
      "start": 216.493,
      "end": 221.629,
      "text": "这个现象说明，JavaScript 的主要结果是行为、"
    },
    {
      "sceneId": "javascript",
      "start": 221.629,
      "end": 223.531,
      "text": "数据流和运行时状态。"
    },
    {
      "sceneId": "browser",
      "start": 223.658,
      "end": 229.155,
      "text": "浏览器会把 HTML 解析成 DOM，把 CSS 解析成"
    },
    {
      "sceneId": "browser",
      "start": 229.155,
      "end": 233.866,
      "text": "样式规则，并根据选择器、层叠和继承计算最终样式。"
    },
    {
      "sceneId": "browser",
      "start": 233.866,
      "end": 238.608,
      "text": "JavaScript 运行时可以通过 DOM API 读"
    },
    {
      "sceneId": "browser",
      "start": 238.608,
      "end": 243.18,
      "text": "取节点、创建节点、改属性和绑定事件，也可以通过 Web"
    },
    {
      "sceneId": "browser",
      "start": 243.18,
      "end": 247.752,
      "text": "API 使用网络、存储、历史记录、剪贴板等浏览器能力。"
    },
    {
      "sceneId": "browser",
      "start": 247.752,
      "end": 252.597,
      "text": "DOM 和 CSSOM 这类模型，是浏览器暴露出来的数据"
    },
    {
      "sceneId": "browser",
      "start": 252.597,
      "end": 253.635,
      "text": "结构和接口。"
    },
    {
      "sceneId": "browser",
      "start": 253.635,
      "end": 258.551,
      "text": "开发时常说“操作 DOM”，意思是脚本在操作浏览器里的文"
    },
    {
      "sceneId": "browser",
      "start": 258.551,
      "end": 262.239,
      "text": "档模型；看 Computed Style，"
    },
    {
      "sceneId": "browser",
      "start": 262.239,
      "end": 265.048,
      "text": "看到的是浏览器计算后的样式结果。"
    },
    {
      "sceneId": "browser",
      "start": 265.048,
      "end": 268.838,
      "text": "框架最终也会落到这些平台能力上。"
    },
    {
      "sceneId": "browser",
      "start": 268.838,
      "end": 273.638,
      "text": "组件会生成或更新 DOM，样式方案会产出 CSS 规则，"
    },
    {
      "sceneId": "browser",
      "start": 273.638,
      "end": 278.094,
      "text": "事件处理和数据请求仍然通过 JavaScript 与"
    },
    {
      "sceneId": "browser",
      "start": 278.094,
      "end": 279.98,
      "text": "Web API 完成。"
    },
    {
      "sceneId": "browser",
      "start": 279.98,
      "end": 284.478,
      "text": "理解这条连接关系，后面看 React、Vue、"
    },
    {
      "sceneId": "browser",
      "start": 284.478,
      "end": 289.368,
      "text": "构建工具和渲染架构时，才知道它们包住了哪一层能力。"
    },
    {
      "sceneId": "experiments",
      "start": 289.49,
      "end": 293.774,
      "text": "遇到页面问题，可以先做三个很小的实验。"
    },
    {
      "sceneId": "experiments",
      "start": 293.774,
      "end": 296.478,
      "text": "第一个实验是禁用 CSS。"
    },
    {
      "sceneId": "experiments",
      "start": 296.478,
      "end": 301.531,
      "text": "页面如果内容还在、控件还能操作，但排版和视觉崩掉，"
    },
    {
      "sceneId": "experiments",
      "start": 301.531,
      "end": 306.179,
      "text": "说明结构来自 HTML，呈现主要来自 CSS。"
    },
    {
      "sceneId": "experiments",
      "start": 306.179,
      "end": 308.855,
      "text": "第二个实验是禁用 JavaScript。"
    },
    {
      "sceneId": "experiments",
      "start": 308.855,
      "end": 313.448,
      "text": "页面如果首屏内容还在，普通链接还能跳转，"
    },
    {
      "sceneId": "experiments",
      "start": 313.448,
      "end": 319.648,
      "text": "但点击后的计数、弹窗或局部刷新停止，说明这些交互依赖脚"
    },
    {
      "sceneId": "experiments",
      "start": 319.648,
      "end": 320.567,
      "text": "本运行。"
    },
    {
      "sceneId": "experiments",
      "start": 320.567,
      "end": 324.68,
      "text": "第三个实验是把 button 换成带 click 事件的"
    },
    {
      "sceneId": "experiments",
      "start": 324.68,
      "end": 325.268,
      "text": "div。"
    },
    {
      "sceneId": "experiments",
      "start": 325.268,
      "end": 330.133,
      "text": "视觉上可以继续用 CSS 做得很像，但默认键盘焦点、"
    },
    {
      "sceneId": "experiments",
      "start": 330.133,
      "end": 335.186,
      "text": "Enter 或 Space 激活、按钮角色和表单关系都"
    },
    {
      "sceneId": "experiments",
      "start": 335.186,
      "end": 335.934,
      "text": "会变化。"
    },
    {
      "sceneId": "experiments",
      "start": 335.934,
      "end": 342.603,
      "text": "这个实验最适合说明：语义不是装饰，它会影响浏览器行为和可"
    },
    {
      "sceneId": "experiments",
      "start": 342.603,
      "end": 343.556,
      "text": "访问性。"
    },
    {
      "sceneId": "summary",
      "start": 343.682,
      "end": 348.566,
      "text": "现在把三门语言收回来：HTML 负责内容结构和语义，"
    },
    {
      "sceneId": "summary",
      "start": 348.566,
      "end": 354.014,
      "text": "产物是浏览器可以理解的文档树；CSS 负责样式计算和布局，"
    },
    {
      "sceneId": "summary",
      "start": 354.014,
      "end": 357.959,
      "text": "产物是每个节点最终怎么显示、怎么占据空间；"
    },
    {
      "sceneId": "summary",
      "start": 357.959,
      "end": 362.467,
      "text": "JavaScript 负责事件、数据和运行逻辑，"
    },
    {
      "sceneId": "summary",
      "start": 362.467,
      "end": 365.661,
      "text": "产物是加载后的动态行为和状态变化。"
    },
    {
      "sceneId": "summary",
      "start": 365.661,
      "end": 370.738,
      "text": "DOM、样式模型和 Web API 是它们与浏览器连接"
    },
    {
      "sceneId": "summary",
      "start": 370.738,
      "end": 371.49,
      "text": "的位置。"
    },
    {
      "sceneId": "summary",
      "start": 371.49,
      "end": 376.544,
      "text": "这个判断适用于原生页面，也适用于后面的框架页面，"
    },
    {
      "sceneId": "summary",
      "start": 376.544,
      "end": 381.388,
      "text": "因为框架最终仍然要让浏览器理解结构、计算样式、"
    },
    {
      "sceneId": "summary",
      "start": 381.388,
      "end": 382.441,
      "text": "执行脚本。"
    },
    {
      "sceneId": "summary",
      "start": 382.441,
      "end": 386.537,
      "text": "下一期进入 DevTools：我们会把 Elements、"
    },
    {
      "sceneId": "summary",
      "start": 386.537,
      "end": 390.21,
      "text": "Computed、Console、Network 和"
    },
    {
      "sceneId": "summary",
      "start": 390.21,
      "end": 393.317,
      "text": "Performance 放到同一条证据链里，"
    },
    {
      "sceneId": "summary",
      "start": 393.317,
      "end": 396.001,
      "text": "看看一个页面问题应该从哪个面板开始查。"
    }
  ]
};

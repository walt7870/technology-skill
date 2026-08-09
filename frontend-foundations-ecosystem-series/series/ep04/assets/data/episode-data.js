window.FRONTEND_EP04 = {
  "title": "浏览器 DevTools 技术体系：DOM、网络、运行时与性能",
  "duration": 248.04,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Elements、Console、Sources、Network、Performance、DOM、Computed、breakpoint、call stack、scope、source map、fetch、flame chart、layout shift、paint 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "DevTools 怎么把页面问题拆成证据",
      "kicker": "Elements / Console / Sources / Network / Performance",
      "nav": "本期内容",
      "start": 0,
      "end": 28.8
    },
    {
      "id": "elements",
      "title": "Elements 和 Computed 看结构与最终样式",
      "kicker": "DOM / style / layout",
      "nav": "Elements / Computed",
      "start": 28.8,
      "end": 66.048
    },
    {
      "id": "console",
      "title": "Console 先暴露运行时错误",
      "kicker": "runtime / expression / error",
      "nav": "Console",
      "start": 66.048,
      "end": 102.552
    },
    {
      "id": "sources",
      "title": "Sources 追到代码和变量",
      "kicker": "breakpoint / call stack / scope",
      "nav": "Sources",
      "start": 102.552,
      "end": 137.568
    },
    {
      "id": "network",
      "title": "Network 看请求、响应和缓存",
      "kicker": "fetch / 200 / 404 / 304",
      "nav": "Network",
      "start": 137.568,
      "end": 174.792
    },
    {
      "id": "performance",
      "title": "Performance 看主线程和渲染",
      "kicker": "long task / flame chart / layout shift",
      "nav": "Performance",
      "start": 174.792,
      "end": 209.472
    },
    {
      "id": "summary",
      "title": "按证据层级选面板",
      "kicker": "下一期：HTML 语义",
      "nav": "整体总结",
      "start": 209.472,
      "end": 248.04
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 4.782,
      "text": "这一期看 DevTools 怎么把一个页面问题拆成证据。"
    },
    {
      "sceneId": "overview",
      "start": 4.782,
      "end": 8.722,
      "text": "我们会盯住同一个加载更多页面，依次看 Elements、"
    },
    {
      "sceneId": "overview",
      "start": 8.722,
      "end": 12.24,
      "text": "Console、Sources、Network 和"
    },
    {
      "sceneId": "overview",
      "start": 12.24,
      "end": 15.336,
      "text": "Performance，判断按钮为什么不见、"
    },
    {
      "sceneId": "overview",
      "start": 15.336,
      "end": 18.573,
      "text": "点击为什么没反应、请求为什么慢、卡顿来自哪里。"
    },
    {
      "sceneId": "overview",
      "start": 18.573,
      "end": 23.942,
      "text": "上一期把 HTML、CSS、JavaScript 的职责"
    },
    {
      "sceneId": "overview",
      "start": 23.942,
      "end": 28.736,
      "text": "分清了，这一期就看浏览器把这些结果放在哪些面板里。"
    },
    {
      "sceneId": "elements",
      "start": 28.85,
      "end": 33.147,
      "text": "页面里按钮还在 DOM 里，屏幕上却像没了。"
    },
    {
      "sceneId": "elements",
      "start": 33.147,
      "end": 36.036,
      "text": "Elements 面板先看节点是否存在，"
    },
    {
      "sceneId": "elements",
      "start": 36.036,
      "end": 38.636,
      "text": "再到 Computed 看最终样式。"
    },
    {
      "sceneId": "elements",
      "start": 38.636,
      "end": 42.618,
      "text": "只要 display:none、visibility:"
    },
    {
      "sceneId": "elements",
      "start": 42.618,
      "end": 46.452,
      "text": "hidden、opacity:0，或者布局位置出界，"
    },
    {
      "sceneId": "elements",
      "start": 46.452,
      "end": 48.664,
      "text": "DOM 和视觉结果就会不一样。"
    },
    {
      "sceneId": "elements",
      "start": 48.664,
      "end": 52.04,
      "text": "把 DOM 和 Computed 放一起看，"
    },
    {
      "sceneId": "elements",
      "start": 52.04,
      "end": 55.416,
      "text": "才能区分“节点没了”和“只是被样式藏住了”。"
    },
    {
      "sceneId": "elements",
      "start": 55.416,
      "end": 60.812,
      "text": "如果按钮还在，事件监听也挂着，但页面看不见它，"
    },
    {
      "sceneId": "elements",
      "start": 60.812,
      "end": 65.973,
      "text": "通常先查样式和布局，而不是先怀疑脚本没运行。"
    },
    {
      "sceneId": "console",
      "start": 66.098,
      "end": 69.186,
      "text": "点击没反应时，先看 Console。"
    },
    {
      "sceneId": "console",
      "start": 69.186,
      "end": 72.737,
      "text": "一个 Cannot read properties of"
    },
    {
      "sceneId": "console",
      "start": 72.737,
      "end": 76.161,
      "text": "null (reading 'textContent'"
    },
    {
      "sceneId": "console",
      "start": 76.161,
      "end": 79.838,
      "text": ")，往往说明脚本拿到的是空值；有时也只是节点选择器写错了，"
    },
    {
      "sceneId": "console",
      "start": 79.838,
      "end": 82.501,
      "text": "页面上的元素和代码里要找的元素不是同一个。"
    },
    {
      "sceneId": "console",
      "start": 82.501,
      "end": 85.395,
      "text": "Console 还适合直接试表达式。"
    },
    {
      "sceneId": "console",
      "start": 85.395,
      "end": 86.498,
      "text": "你可以在里面输入"
    },
    {
      "sceneId": "console",
      "start": 86.498,
      "end": 89.807,
      "text": "document.querySelector(\""
    },
    {
      "sceneId": "console",
      "start": 89.807,
      "end": 93.668,
      "text": ".load-more\")，看当前页面到底有没有那个节点；"
    },
    {
      "sceneId": "console",
      "start": 93.668,
      "end": 97.528,
      "text": "也可以直接打印数据，确认接口返回值是不是你想的那个结构。"
    },
    {
      "sceneId": "console",
      "start": 97.528,
      "end": 102.474,
      "text": "这里看到的是运行时结果，不是源码文件。"
    },
    {
      "sceneId": "sources",
      "start": 102.602,
      "end": 106.315,
      "text": "要追到代码哪一行，就去 Sources。"
    },
    {
      "sceneId": "sources",
      "start": 106.315,
      "end": 110.537,
      "text": "断点停住后，看 call stack、scope 和当前"
    },
    {
      "sceneId": "sources",
      "start": 110.537,
      "end": 114.005,
      "text": "变量，知道 click 事件到底跑到了哪一步。"
    },
    {
      "sceneId": "sources",
      "start": 114.005,
      "end": 117.799,
      "text": "如果有 source map，压缩后的 bundle 也"
    },
    {
      "sceneId": "sources",
      "start": 117.799,
      "end": 118.883,
      "text": "能映射回源文件。"
    },
    {
      "sceneId": "sources",
      "start": 118.883,
      "end": 122.592,
      "text": "这个面板回答的是“代码怎么走到这里”。"
    },
    {
      "sceneId": "sources",
      "start": 122.592,
      "end": 126.439,
      "text": "同样的异常，Console 只告诉你报错了，"
    },
    {
      "sceneId": "sources",
      "start": 126.439,
      "end": 130.111,
      "text": "Sources 才能把报错拉回到具体函数、"
    },
    {
      "sceneId": "sources",
      "start": 130.111,
      "end": 132.035,
      "text": "具体分支和具体输入值。"
    },
    {
      "sceneId": "sources",
      "start": 132.035,
      "end": 137.511,
      "text": "排查复杂交互时，这一步最容易把“感觉”变成“位置”。"
    },
    {
      "sceneId": "network",
      "start": 137.618,
      "end": 140.217,
      "text": "Network 负责请求证据。"
    },
    {
      "sceneId": "network",
      "start": 140.217,
      "end": 145.92,
      "text": "页面加载慢、接口没回来、资源反复拉取，先看状态码、"
    },
    {
      "sceneId": "network",
      "start": 145.92,
      "end": 148.885,
      "text": "响应头、缓存命中和时间线。"
    },
    {
      "sceneId": "network",
      "start": 148.885,
      "end": 152.484,
      "text": "Network 能告诉你请求有没有发出去、"
    },
    {
      "sceneId": "network",
      "start": 152.484,
      "end": 155.054,
      "text": "服务器回了什么、等在了哪一段。"
    },
    {
      "sceneId": "network",
      "start": 155.054,
      "end": 159.717,
      "text": "如果 fetch 返回 404，Console 只会看到"
    },
    {
      "sceneId": "network",
      "start": 159.717,
      "end": 164.047,
      "text": "一个失败结果；Network 才能看到真正的响应码、"
    },
    {
      "sceneId": "network",
      "start": 164.047,
      "end": 166.046,
      "text": "响应体、耗时和缓存情况。"
    },
    {
      "sceneId": "network",
      "start": 166.046,
      "end": 171.434,
      "text": "页面卡住有时不是脚本写错，而是请求慢、资源大，"
    },
    {
      "sceneId": "network",
      "start": 171.434,
      "end": 174.714,
      "text": "或者重复请求把浏览器拖慢了。"
    },
    {
      "sceneId": "performance",
      "start": 174.842,
      "end": 178.542,
      "text": "Performance 负责主线程和渲染证据。"
    },
    {
      "sceneId": "performance",
      "start": 178.542,
      "end": 183.081,
      "text": "一次点击可能不是网络慢，而是脚本跑太久、"
    },
    {
      "sceneId": "performance",
      "start": 183.081,
      "end": 186.259,
      "text": "布局反复计算、绘制堆得太多。"
    },
    {
      "sceneId": "performance",
      "start": 186.259,
      "end": 188.925,
      "text": "Performance 里的 long task、"
    },
    {
      "sceneId": "performance",
      "start": 188.925,
      "end": 191.698,
      "text": "flame chart、layout shift 和"
    },
    {
      "sceneId": "performance",
      "start": 191.698,
      "end": 194.044,
      "text": "paint 记录，会告诉你时间花在了哪一步。"
    },
    {
      "sceneId": "performance",
      "start": 194.044,
      "end": 196.87,
      "text": "它和 Network 不是同一类问题。"
    },
    {
      "sceneId": "performance",
      "start": 196.87,
      "end": 200.925,
      "text": "Network 看的是资源和响应，Performance"
    },
    {
      "sceneId": "performance",
      "start": 200.925,
      "end": 202.808,
      "text": "看的是浏览器怎样消耗时间。"
    },
    {
      "sceneId": "performance",
      "start": 202.808,
      "end": 208.518,
      "text": "如果接口已经回来，但页面还是很卡，先去看主线程上发生"
    },
    {
      "sceneId": "performance",
      "start": 208.518,
      "end": 209.397,
      "text": "了什么。"
    },
    {
      "sceneId": "summary",
      "start": 209.522,
      "end": 213.281,
      "text": "把顺序收回来：先 Elements 和 Computed"
    },
    {
      "sceneId": "summary",
      "start": 213.281,
      "end": 216.502,
      "text": "看结构和样式，再 Console 看运行时错误，"
    },
    {
      "sceneId": "summary",
      "start": 216.502,
      "end": 220.261,
      "text": "然后 Sources 找代码和变量，接着 Network"
    },
    {
      "sceneId": "summary",
      "start": 220.261,
      "end": 223.751,
      "text": "看请求，最后 Performance 看卡顿和渲染。"
    },
    {
      "sceneId": "summary",
      "start": 223.751,
      "end": 228.709,
      "text": "DevTools 不是五个散开的盒子，而是一条从现象走到"
    },
    {
      "sceneId": "summary",
      "start": 228.709,
      "end": 229.594,
      "text": "证据的链。"
    },
    {
      "sceneId": "summary",
      "start": 229.594,
      "end": 232.691,
      "text": "如果页面不对，先确认它是不是被样式藏住；"
    },
    {
      "sceneId": "summary",
      "start": 232.691,
      "end": 236.408,
      "text": "如果交互不对，先看 Console 有没有红错；"
    },
    {
      "sceneId": "summary",
      "start": 236.408,
      "end": 240.279,
      "text": "如果请求有问题，去 Network；如果卡顿明显，"
    },
    {
      "sceneId": "summary",
      "start": 240.279,
      "end": 242.447,
      "text": "去 Performance。"
    },
    {
      "sceneId": "summary",
      "start": 242.447,
      "end": 247.977,
      "text": "下一期回到 HTML，先把语义和原生行为讲透。"
    }
  ]
};

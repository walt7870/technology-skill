window.FRONTEND_EPISODE = {
  "title": "事件循环：调用栈、任务队列、微任务与渲染",
  "duration": 172.416,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 event loop、call stack、task、microtask、Promise、setTimeout、requestAnimationFrame、render 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "事件循环决定异步代码什么时候执行",
      "kicker": "event loop",
      "nav": "本期内容",
      "start": 0,
      "end": 26.184,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "同步执行",
            "text": "进入 call stack"
          },
          {
            "title": "任务回调",
            "text": "事件和定时器排队"
          },
          {
            "title": "微任务",
            "text": "Promise 优先清空"
          },
          {
            "title": "渲染",
            "text": "浏览器更新画面"
          }
        ]
      }
    },
    {
      "id": "stack",
      "title": "调用栈一次只执行一段 JavaScript",
      "kicker": "call stack",
      "nav": "调用栈",
      "start": 26.184,
      "end": 52.224,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "push",
            "text": "函数调用进入栈。",
            "tag": "call"
          },
          {
            "title": "run",
            "text": "当前函数执行。",
            "tag": "execute"
          },
          {
            "title": "pop",
            "text": "执行结束离开栈。",
            "tag": "return"
          }
        ]
      }
    },
    {
      "id": "tasks",
      "title": "事件和定时器通常排进任务队列",
      "kicker": "task queue",
      "nav": "任务队列",
      "start": 52.224,
      "end": 75.528,
      "visual": {
        "type": "code",
        "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");\n// A, C, B",
        "title": "任务排队",
        "points": [
          "同步日志先执行。",
          "setTimeout 回调进入后续任务。",
          "0 毫秒也不是插队。"
        ]
      }
    },
    {
      "id": "microtasks",
      "title": "Promise 回调进入微任务队列",
      "kicker": "Promise / microtask",
      "nav": "微任务",
      "start": 75.528,
      "end": 98.544,
      "visual": {
        "type": "code",
        "code": "console.log(\"A\");\nPromise.resolve().then(() => console.log(\"B\"));\nsetTimeout(() => console.log(\"C\"), 0);\nconsole.log(\"D\");\n// A, D, B, C",
        "title": "微任务优先",
        "points": [
          "同步先完成。",
          "微任务在任务间隙清空。",
          "定时器是后续任务。"
        ]
      }
    },
    {
      "id": "render",
      "title": "渲染发生在事件循环的空隙里",
      "kicker": "render / rAF",
      "nav": "渲染时机",
      "start": 98.544,
      "end": 123.192,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "任务执行",
            "text": "处理 JS 回调"
          },
          {
            "title": "微任务",
            "text": "清空 Promise 回调"
          },
          {
            "title": "rAF",
            "text": "绘制前执行"
          },
          {
            "title": "paint",
            "text": "更新屏幕"
          }
        ]
      }
    },
    {
      "id": "async_await",
      "title": "async/await 是 Promise 的语法外衣",
      "kicker": "async / await",
      "nav": "async/await",
      "start": 123.192,
      "end": 148.944,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "async",
            "text": "函数返回 Promise。",
            "tag": "wrapper"
          },
          {
            "title": "await",
            "text": "暂停当前 async 函数。",
            "tag": "pause"
          },
          {
            "title": "continue",
            "text": "结果回来后继续执行。",
            "tag": "microtask"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "事件循环给异步代码排执行顺序",
      "kicker": "下一期：Fetch",
      "nav": "整体总结",
      "start": 148.944,
      "end": 172.416,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "同步",
            "text": "call stack。",
            "tag": "now"
          },
          {
            "title": "异步",
            "text": "task 和 microtask。",
            "tag": "later"
          },
          {
            "title": "画面",
            "text": "render 和 rAF。",
            "tag": "paint"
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
      "text": "这一期看 JavaScript 事件循环。"
    },
    {
      "sceneId": "overview",
      "start": 3.423,
      "end": 7.243,
      "text": "我们会讲调用栈、任务队列、微任务队列、Promise 回"
    },
    {
      "sceneId": "overview",
      "start": 7.243,
      "end": 9.016,
      "text": "调、setTimeout、"
    },
    {
      "sceneId": "overview",
      "start": 9.016,
      "end": 12.836,
      "text": "requestAnimationFrame 和浏览器渲染"
    },
    {
      "sceneId": "overview",
      "start": 12.836,
      "end": 13.654,
      "text": "之间的关系。"
    },
    {
      "sceneId": "overview",
      "start": 13.654,
      "end": 20.004,
      "text": "重点是建立时间模型：同步代码先跑完，微任务在当前任务结束"
    },
    {
      "sceneId": "overview",
      "start": 20.004,
      "end": 26.127,
      "text": "后清空，宏任务一轮一轮进入，浏览器在合适时机渲染页面。"
    },
    {
      "sceneId": "stack",
      "start": 26.234,
      "end": 29.849,
      "text": "JavaScript 在主线程上执行时，"
    },
    {
      "sceneId": "stack",
      "start": 29.849,
      "end": 32.379,
      "text": "调用栈一次只跑当前这段代码。"
    },
    {
      "sceneId": "stack",
      "start": 32.379,
      "end": 37.515,
      "text": "函数 A 调用函数 B，B 会进栈，B 执行完再回到 A。"
    },
    {
      "sceneId": "stack",
      "start": 37.515,
      "end": 42.81,
      "text": "只要调用栈长时间不清空，浏览器就没机会处理点击、"
    },
    {
      "sceneId": "stack",
      "start": 42.81,
      "end": 45.898,
      "text": "滚动和渲染，所以页面会卡住。"
    },
    {
      "sceneId": "stack",
      "start": 45.898,
      "end": 52.135,
      "text": "长任务优化的第一步，就是别让同步代码霸占主线程太久。"
    },
    {
      "sceneId": "tasks",
      "start": 52.274,
      "end": 57.941,
      "text": "用户点击、计时器到点、网络事件等，会把对应回调排进任"
    },
    {
      "sceneId": "tasks",
      "start": 57.941,
      "end": 58.813,
      "text": "务队列。"
    },
    {
      "sceneId": "tasks",
      "start": 58.813,
      "end": 65.15,
      "text": "当前同步代码执行完，调用栈清空后，事件循环才会取下一个任"
    },
    {
      "sceneId": "tasks",
      "start": 65.15,
      "end": 66.055,
      "text": "务执行。"
    },
    {
      "sceneId": "tasks",
      "start": 66.055,
      "end": 70.671,
      "text": "setTimeout(fn, 0) 不是立即执行，"
    },
    {
      "sceneId": "tasks",
      "start": 70.671,
      "end": 75.471,
      "text": "而是把 fn 放到后续任务里，至少要等当前任务结束。"
    },
    {
      "sceneId": "microtasks",
      "start": 75.578,
      "end": 79.024,
      "text": "Promise.then、queueMicrotask"
    },
    {
      "sceneId": "microtasks",
      "start": 79.024,
      "end": 80.555,
      "text": "这类回调进入微任务队列。"
    },
    {
      "sceneId": "microtasks",
      "start": 80.555,
      "end": 84.921,
      "text": "当前任务执行完后，浏览器会先清空微任务，"
    },
    {
      "sceneId": "microtasks",
      "start": 84.921,
      "end": 87.104,
      "text": "再去处理下一个任务。"
    },
    {
      "sceneId": "microtasks",
      "start": 87.104,
      "end": 91.036,
      "text": "这样 Promise 回调通常比 setTimeout"
    },
    {
      "sceneId": "microtasks",
      "start": 91.036,
      "end": 91.764,
      "text": "更早执行。"
    },
    {
      "sceneId": "microtasks",
      "start": 91.764,
      "end": 98.462,
      "text": "但如果微任务不断追加微任务，也可能拖延渲染和后续事件处理。"
    },
    {
      "sceneId": "render",
      "start": 98.594,
      "end": 103,
      "text": "浏览器会在合适的事件循环时机更新渲染。"
    },
    {
      "sceneId": "render",
      "start": 103,
      "end": 107.157,
      "text": "你修改 DOM 后，屏幕不一定立刻变化；"
    },
    {
      "sceneId": "render",
      "start": 107.157,
      "end": 110.69,
      "text": "浏览器会合并样式计算、布局和绘制。"
    },
    {
      "sceneId": "render",
      "start": 110.69,
      "end": 114.578,
      "text": "requestAnimationFrame 会在下一次绘"
    },
    {
      "sceneId": "render",
      "start": 114.578,
      "end": 116.383,
      "text": "制前调用，适合做动画读写。"
    },
    {
      "sceneId": "render",
      "start": 116.383,
      "end": 123.136,
      "text": "理解这个节奏，就能解释为什么大量同步任务会让动画掉帧。"
    },
    {
      "sceneId": "async_await",
      "start": 123.242,
      "end": 126.194,
      "text": "async 函数会返回 Promise。"
    },
    {
      "sceneId": "async_await",
      "start": 126.194,
      "end": 130.374,
      "text": "遇到 await 时，函数暂停，把后续逻辑放到"
    },
    {
      "sceneId": "async_await",
      "start": 130.374,
      "end": 133.463,
      "text": "Promise 继续执行的路径里。"
    },
    {
      "sceneId": "async_await",
      "start": 133.463,
      "end": 140.019,
      "text": "它让异步代码更像同步写法，但底层仍然遵守事件循环和微任"
    },
    {
      "sceneId": "async_await",
      "start": 140.019,
      "end": 140.99,
      "text": "务规则。"
    },
    {
      "sceneId": "async_await",
      "start": 140.99,
      "end": 145.639,
      "text": "调试 async/await 时，不要只看代码顺序，"
    },
    {
      "sceneId": "async_await",
      "start": 145.639,
      "end": 148.857,
      "text": "还要看哪些部分已经被切到异步延续里。"
    },
    {
      "sceneId": "summary",
      "start": 148.994,
      "end": 152.5,
      "text": "这一期总结一下：调用栈执行同步代码；事件、"
    },
    {
      "sceneId": "summary",
      "start": 152.5,
      "end": 157.175,
      "text": "计时器进入任务队列；Promise 回调进入微任务队列；"
    },
    {
      "sceneId": "summary",
      "start": 157.175,
      "end": 161.515,
      "text": "微任务会在当前任务结束后清空；浏览器在合适时机渲染；"
    },
    {
      "sceneId": "summary",
      "start": 161.515,
      "end": 166.19,
      "text": "async/await 仍然建立在 Promise 上。"
    },
    {
      "sceneId": "summary",
      "start": 166.19,
      "end": 170.426,
      "text": "下一期看 Fetch，浏览器怎样发请求、"
    },
    {
      "sceneId": "summary",
      "start": 170.426,
      "end": 172.332,
      "text": "收响应并处理错误。"
    }
  ]
};

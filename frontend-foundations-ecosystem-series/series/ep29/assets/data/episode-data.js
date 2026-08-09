window.FRONTEND_EPISODE = {
  "title": "前端交付与可观测性：构建产物、CDN、缓存、Source Map 与监控",
  "duration": 166.344,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 deployment、CDN、cache、hash、Source Map、monitoring、rollback、release 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "前端交付不是上传文件，而是管理版本、缓存和线上证据",
      "kicker": "delivery",
      "nav": "本期内容",
      "start": 0,
      "end": 21.48,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "build",
            "text": "生成产物"
          },
          {
            "title": "deploy",
            "text": "发布到 CDN"
          },
          {
            "title": "observe",
            "text": "收集错误和性能"
          },
          {
            "title": "rollback",
            "text": "按版本回退"
          }
        ]
      }
    },
    {
      "id": "artifacts",
      "title": "构建产物通常用 hash 标识内容版本",
      "kicker": "hash",
      "nav": "构建产物",
      "start": 21.48,
      "end": 46.056,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "app.8f3a.js",
            "text": "内容变，hash 变。",
            "tag": "asset"
          },
          {
            "title": "index.html",
            "text": "指向最新资源。",
            "tag": "entry"
          },
          {
            "title": "manifest",
            "text": "记录资源映射。",
            "tag": "map"
          }
        ]
      }
    },
    {
      "id": "cdn-cache",
      "title": "CDN 和缓存头决定用户什么时候拿到新版本",
      "kicker": "CDN / cache",
      "nav": "CDN/缓存",
      "start": 46.056,
      "end": 72.648,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "用户请求",
            "text": "到边缘节点"
          },
          {
            "title": "CDN cache",
            "text": "命中或回源"
          },
          {
            "title": "资源版本",
            "text": "hash 对齐"
          },
          {
            "title": "浏览器缓存",
            "text": "再次复用"
          }
        ]
      }
    },
    {
      "id": "sourcemap",
      "title": "Source Map 把线上压缩错误映射回源码",
      "kicker": "Source Map",
      "nav": "Source Map",
      "start": 72.648,
      "end": 94.488,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "线上错误",
            "text": "压缩栈"
          },
          {
            "title": "Source Map",
            "text": "映射关系"
          },
          {
            "title": "源码位置",
            "text": "定位文件行列"
          }
        ]
      }
    },
    {
      "id": "monitoring",
      "title": "监控记录错误、性能和用户环境",
      "kicker": "monitoring",
      "nav": "监控",
      "start": 94.488,
      "end": 119.592,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "error",
            "text": "JS 和资源错误。",
            "tag": "bug"
          },
          {
            "title": "performance",
            "text": "真实用户指标。",
            "tag": "RUM"
          },
          {
            "title": "release",
            "text": "关联版本。",
            "tag": "version"
          }
        ]
      }
    },
    {
      "id": "release",
      "title": "发布和回滚都要围绕版本标识设计",
      "kicker": "release / rollback",
      "nav": "发布回滚",
      "start": 119.592,
      "end": 141.984,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "release A",
            "text": "当前稳定版本"
          },
          {
            "title": "release B",
            "text": "灰度上线"
          },
          {
            "title": "observe",
            "text": "监控指标"
          },
          {
            "title": "rollback",
            "text": "回退到 A"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "交付闭环让前端上线后仍然可控",
      "kicker": "下一期：AI 与学习路线",
      "nav": "整体总结",
      "start": 141.984,
      "end": 166.344,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "版本",
            "text": "hash 和 release。",
            "tag": "version"
          },
          {
            "title": "缓存",
            "text": "CDN 与浏览器。",
            "tag": "cache"
          },
          {
            "title": "证据",
            "text": "Source Map 和监控。",
            "tag": "observe"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.451,
      "text": "这一期看前端交付与可观测性。"
    },
    {
      "sceneId": "overview",
      "start": 3.451,
      "end": 8.691,
      "text": "我们会讲构建产物怎样带 hash，CDN 和缓存头怎样影"
    },
    {
      "sceneId": "overview",
      "start": 8.691,
      "end": 13.931,
      "text": "响用户拿到的版本，Source Map 如何帮助定位压缩"
    },
    {
      "sceneId": "overview",
      "start": 13.931,
      "end": 18.423,
      "text": "后的错误，错误监控和性能监控记录什么，以及发布、"
    },
    {
      "sceneId": "overview",
      "start": 18.423,
      "end": 21.417,
      "text": "灰度和回滚为什么都需要版本标识。"
    },
    {
      "sceneId": "artifacts",
      "start": 21.53,
      "end": 25.861,
      "text": "生产构建会输出 JavaScript、CSS、"
    },
    {
      "sceneId": "artifacts",
      "start": 25.861,
      "end": 27.933,
      "text": "图片和字体等静态资源。"
    },
    {
      "sceneId": "artifacts",
      "start": 27.933,
      "end": 33.186,
      "text": "内容 hash 让文件名随内容变化而变化：代码没变，"
    },
    {
      "sceneId": "artifacts",
      "start": 33.186,
      "end": 38.44,
      "text": "文件名不变，可以长期缓存；代码变了，hash 改变，"
    },
    {
      "sceneId": "artifacts",
      "start": 38.44,
      "end": 40.46,
      "text": "浏览器会请求新文件。"
    },
    {
      "sceneId": "artifacts",
      "start": 40.46,
      "end": 45.963,
      "text": "入口 HTML 通常缓存更短，用来指向最新资源。"
    },
    {
      "sceneId": "cdn-cache",
      "start": 46.106,
      "end": 48.511,
      "text": "静态资源常放在 CDN 上，通过"
    },
    {
      "sceneId": "cdn-cache",
      "start": 48.511,
      "end": 51.667,
      "text": "Cache-Control 控制缓存时间。"
    },
    {
      "sceneId": "cdn-cache",
      "start": 51.667,
      "end": 57.541,
      "text": "带 hash 的资源可以长缓存，HTML 入口要谨慎缓存，"
    },
    {
      "sceneId": "cdn-cache",
      "start": 57.541,
      "end": 60.58,
      "text": "否则可能引用旧资源或新旧混搭。"
    },
    {
      "sceneId": "cdn-cache",
      "start": 60.58,
      "end": 66.517,
      "text": "发布时要考虑缓存失效、资源原子性和跨地区传播延迟。"
    },
    {
      "sceneId": "cdn-cache",
      "start": 66.517,
      "end": 72.591,
      "text": "很多线上问题，其实不是代码错，而是版本和缓存没对齐。"
    },
    {
      "sceneId": "sourcemap",
      "start": 72.698,
      "end": 77.24,
      "text": "生产 JavaScript 通常会压缩、合并和混淆。"
    },
    {
      "sceneId": "sourcemap",
      "start": 77.24,
      "end": 82.383,
      "text": "Source Map 记录压缩后代码和源码之间的映射，"
    },
    {
      "sceneId": "sourcemap",
      "start": 82.383,
      "end": 86.764,
      "text": "让错误监控平台能显示原始文件、行列和函数位置。"
    },
    {
      "sceneId": "sourcemap",
      "start": 86.764,
      "end": 91.055,
      "text": "Source Map 也有安全和访问控制问题，"
    },
    {
      "sceneId": "sourcemap",
      "start": 91.055,
      "end": 94.414,
      "text": "公开还是私有上传，要按项目风险决定。"
    },
    {
      "sceneId": "monitoring",
      "start": 94.538,
      "end": 98.708,
      "text": "前端监控通常记录 JavaScript 错误、"
    },
    {
      "sceneId": "monitoring",
      "start": 98.708,
      "end": 103.604,
      "text": "资源加载失败、接口错误、页面性能、用户设备和版本信息。"
    },
    {
      "sceneId": "monitoring",
      "start": 103.604,
      "end": 107.463,
      "text": "错误要能聚合、去重、关联 release。"
    },
    {
      "sceneId": "monitoring",
      "start": 107.463,
      "end": 111.77,
      "text": "性能要区分实验室分数和真实用户数据。"
    },
    {
      "sceneId": "monitoring",
      "start": 111.77,
      "end": 117.346,
      "text": "监控不是为了制造数字，而是让线上问题能被发现、"
    },
    {
      "sceneId": "monitoring",
      "start": 117.346,
      "end": 119.528,
      "text": "定位和评估影响面。"
    },
    {
      "sceneId": "release",
      "start": 119.642,
      "end": 124.74,
      "text": "可靠发布通常包含构建编号、提交哈希、产物清单和监控"
    },
    {
      "sceneId": "release",
      "start": 124.74,
      "end": 126.371,
      "text": "release。"
    },
    {
      "sceneId": "release",
      "start": 126.371,
      "end": 132.621,
      "text": "灰度发布可以先让一部分用户拿到新版本，观察错误率和性能。"
    },
    {
      "sceneId": "release",
      "start": 132.621,
      "end": 138.604,
      "text": "发现问题时，要能切回上一个稳定产物，并确认 CDN 和"
    },
    {
      "sceneId": "release",
      "start": 138.604,
      "end": 141.928,
      "text": "HTML 入口也回到一致状态。"
    },
    {
      "sceneId": "summary",
      "start": 142.034,
      "end": 146.017,
      "text": "这一期收一下：构建产物用 hash 管理版本；"
    },
    {
      "sceneId": "summary",
      "start": 146.017,
      "end": 150.692,
      "text": "CDN 和缓存头决定资源更新节奏；Source Map"
    },
    {
      "sceneId": "summary",
      "start": 150.692,
      "end": 154.155,
      "text": "帮助把线上错误映射回源码；监控记录错误、"
    },
    {
      "sceneId": "summary",
      "start": 154.155,
      "end": 159.177,
      "text": "性能和用户环境；发布和回滚都要围绕 release 标识。"
    },
    {
      "sceneId": "summary",
      "start": 159.177,
      "end": 166.283,
      "text": "下一期收束全系列，讲 AI 辅助前端工程和后续学习路线。"
    }
  ]
};

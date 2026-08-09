window.FRONTEND_EPISODE = {
  "title": "Web 前端安全：XSS、CSRF、CSP 与依赖供应链",
  "duration": 167.736,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 XSS、CSRF、CSP、cookie、SameSite、token、supply chain、npm 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "前端安全从不可信输入和用户凭据开始",
      "kicker": "security",
      "nav": "本期内容",
      "start": 0,
      "end": 23.952,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "输入",
            "text": "不可信内容"
          },
          {
            "title": "凭据",
            "text": "cookie 和 token"
          },
          {
            "title": "策略",
            "text": "浏览器安全头"
          },
          {
            "title": "依赖",
            "text": "第三方包风险"
          }
        ]
      }
    },
    {
      "id": "xss",
      "title": "XSS 是不可信内容被当成脚本执行",
      "kicker": "XSS",
      "nav": "XSS",
      "start": 23.952,
      "end": 47.496,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "输入",
            "text": "恶意内容"
          },
          {
            "title": "插入 DOM",
            "text": "未转义"
          },
          {
            "title": "执行脚本",
            "text": "窃取或操作"
          },
          {
            "title": "防护",
            "text": "转义和清洗"
          }
        ]
      }
    },
    {
      "id": "csrf",
      "title": "CSRF 利用浏览器自动携带凭据发起请求",
      "kicker": "CSRF",
      "nav": "CSRF",
      "start": 47.496,
      "end": 73.224,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "SameSite",
            "text": "限制跨站携带 cookie。",
            "tag": "cookie"
          },
          {
            "title": "token",
            "text": "请求带随机令牌。",
            "tag": "proof"
          },
          {
            "title": "Origin",
            "text": "校验请求来源。",
            "tag": "source"
          }
        ]
      }
    },
    {
      "id": "csp",
      "title": "CSP 用浏览器策略限制资源和脚本来源",
      "kicker": "CSP",
      "nav": "CSP",
      "start": 73.224,
      "end": 95.664,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "响应头",
            "text": "声明策略"
          },
          {
            "title": "浏览器",
            "text": "检查资源来源"
          },
          {
            "title": "阻止",
            "text": "拦截违规脚本"
          }
        ]
      }
    },
    {
      "id": "credentials",
      "title": "cookie 和 token 要根据威胁模型选择存放方式",
      "kicker": "cookie / token",
      "nav": "凭据",
      "start": 95.664,
      "end": 119.952,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "HttpOnly",
            "text": "JS 不能直接读取。",
            "tag": "XSS"
          },
          {
            "title": "Secure",
            "text": "只走 HTTPS。",
            "tag": "TLS"
          },
          {
            "title": "SameSite",
            "text": "限制跨站携带。",
            "tag": "CSRF"
          }
        ]
      }
    },
    {
      "id": "supply",
      "title": "依赖供应链风险来自第三方包和构建过程",
      "kicker": "supply chain",
      "nav": "供应链",
      "start": 119.952,
      "end": 144.096,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "依赖声明",
            "text": "package.json"
          },
          {
            "title": "解析",
            "text": "lockfile"
          },
          {
            "title": "安装",
            "text": "脚本和包内容"
          },
          {
            "title": "CI",
            "text": "构建与发布凭据"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "前端安全是在输入、凭据、策略和依赖上建立边界",
      "kicker": "下一期：交付与可观测性",
      "nav": "整体总结",
      "start": 144.096,
      "end": 167.736,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "输入",
            "text": "转义和清洗。",
            "tag": "XSS"
          },
          {
            "title": "凭据",
            "text": "SameSite / HttpOnly。",
            "tag": "auth"
          },
          {
            "title": "依赖",
            "text": "审查和锁定。",
            "tag": "supply"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.785,
      "text": "这一期看 Web 前端安全。"
    },
    {
      "sceneId": "overview",
      "start": 2.785,
      "end": 6.679,
      "text": "我们会讲 XSS 为什么来自不可信内容进入页面，"
    },
    {
      "sceneId": "overview",
      "start": 6.679,
      "end": 10.086,
      "text": "CSRF 为什么和浏览器自动携带凭据有关，"
    },
    {
      "sceneId": "overview",
      "start": 10.086,
      "end": 13.818,
      "text": "CSP 怎样限制脚本执行来源，cookie 的"
    },
    {
      "sceneId": "overview",
      "start": 13.818,
      "end": 18.361,
      "text": "SameSite、HttpOnly、Secure 这些属"
    },
    {
      "sceneId": "overview",
      "start": 18.361,
      "end": 22.904,
      "text": "性解决什么问题，以及 npm 依赖供应链为什么也是前端安"
    },
    {
      "sceneId": "overview",
      "start": 22.904,
      "end": 23.877,
      "text": "全的一部分。"
    },
    {
      "sceneId": "xss",
      "start": 24.002,
      "end": 29.223,
      "text": "XSS 的核心，是攻击者让恶意脚本进入页面并执行。"
    },
    {
      "sceneId": "xss",
      "start": 29.223,
      "end": 32.985,
      "text": "常见来源包括未转义的 HTML、危险的"
    },
    {
      "sceneId": "xss",
      "start": 32.985,
      "end": 37.538,
      "text": "innerHTML、富文本编辑器和第三方内容。"
    },
    {
      "sceneId": "xss",
      "start": 37.538,
      "end": 42.248,
      "text": "防护思路是默认转义、谨慎插入 HTML、"
    },
    {
      "sceneId": "xss",
      "start": 42.248,
      "end": 47.43,
      "text": "做内容清洗，并避免把用户输入拼进脚本上下文。"
    },
    {
      "sceneId": "csrf",
      "start": 47.546,
      "end": 50.174,
      "text": "CSRF 是 Cross-Site Request"
    },
    {
      "sceneId": "csrf",
      "start": 50.174,
      "end": 51.015,
      "text": "Forgery。"
    },
    {
      "sceneId": "csrf",
      "start": 51.015,
      "end": 56.395,
      "text": "用户登录了某个站点后，浏览器可能会自动带上 cookie。"
    },
    {
      "sceneId": "csrf",
      "start": 56.395,
      "end": 60.924,
      "text": "恶意页面如果诱导浏览器向目标站点发请求，"
    },
    {
      "sceneId": "csrf",
      "start": 60.924,
      "end": 63.188,
      "text": "就可能借用用户身份。"
    },
    {
      "sceneId": "csrf",
      "start": 63.188,
      "end": 66.465,
      "text": "防护通常包括 SameSite cookie、"
    },
    {
      "sceneId": "csrf",
      "start": 66.465,
      "end": 69.599,
      "text": "CSRF token、校验 Origin 或"
    },
    {
      "sceneId": "csrf",
      "start": 69.599,
      "end": 73.161,
      "text": "Referer，以及避免用 GET 执行敏感修改。"
    },
    {
      "sceneId": "csp",
      "start": 73.274,
      "end": 77.199,
      "text": "Content Security Policy 可以限制"
    },
    {
      "sceneId": "csp",
      "start": 77.199,
      "end": 79.161,
      "text": "脚本、样式、图片和连接来源。"
    },
    {
      "sceneId": "csp",
      "start": 79.161,
      "end": 83.597,
      "text": "比如只允许加载本站脚本，禁止 inline script，"
    },
    {
      "sceneId": "csp",
      "start": 83.597,
      "end": 85.126,
      "text": "或要求 nonce。"
    },
    {
      "sceneId": "csp",
      "start": 85.126,
      "end": 90.985,
      "text": "CSP 不是替代转义和清洗的万能盾牌，但它能作为重要的浏"
    },
    {
      "sceneId": "csp",
      "start": 90.985,
      "end": 95.588,
      "text": "览器级防线，减少 XSS 成功后的破坏范围。"
    },
    {
      "sceneId": "credentials",
      "start": 95.714,
      "end": 98.259,
      "text": "HttpOnly cookie 可以避免"
    },
    {
      "sceneId": "credentials",
      "start": 98.259,
      "end": 101.44,
      "text": "JavaScript 直接读取，Secure 要求"
    },
    {
      "sceneId": "credentials",
      "start": 101.44,
      "end": 104.875,
      "text": "HTTPS 传输，SameSite 降低跨站请求风险。"
    },
    {
      "sceneId": "credentials",
      "start": 104.875,
      "end": 109.662,
      "text": "token 放在内存、本地存储或 cookie 中，"
    },
    {
      "sceneId": "credentials",
      "start": 109.662,
      "end": 110.582,
      "text": "各有取舍。"
    },
    {
      "sceneId": "credentials",
      "start": 110.582,
      "end": 115.337,
      "text": "安全设计要结合 XSS、CSRF、会话过期、"
    },
    {
      "sceneId": "credentials",
      "start": 115.337,
      "end": 119.875,
      "text": "刷新机制和后端校验，不要只套一个固定答案。"
    },
    {
      "sceneId": "supply",
      "start": 120.002,
      "end": 124.394,
      "text": "npm 依赖可能包含维护者变更、恶意版本、"
    },
    {
      "sceneId": "supply",
      "start": 124.394,
      "end": 128.158,
      "text": "被劫持账号、安装脚本和传递依赖风险。"
    },
    {
      "sceneId": "supply",
      "start": 128.158,
      "end": 132.933,
      "text": "降低风险可以从锁定 lockfile、审查依赖变化、"
    },
    {
      "sceneId": "supply",
      "start": 132.933,
      "end": 138.075,
      "text": "减少不必要包、使用安全扫描、限制发布权限和保护 CI 凭"
    },
    {
      "sceneId": "supply",
      "start": 138.075,
      "end": 138.81,
      "text": "据开始。"
    },
    {
      "sceneId": "supply",
      "start": 138.81,
      "end": 144.028,
      "text": "供应链安全不是恐慌，而是让依赖更新有证据。"
    },
    {
      "sceneId": "summary",
      "start": 144.146,
      "end": 148.653,
      "text": "这一期收一下：XSS 来自不可信内容被当成脚本执行；"
    },
    {
      "sceneId": "summary",
      "start": 148.653,
      "end": 153.507,
      "text": "CSRF 借用浏览器自动携带凭据；CSP 用浏览器策略限"
    },
    {
      "sceneId": "summary",
      "start": 153.507,
      "end": 158.36,
      "text": "制资源来源；cookie 和 token 要按威胁模型设"
    },
    {
      "sceneId": "summary",
      "start": 158.36,
      "end": 163.041,
      "text": "计；依赖供应链需要 lockfile、审查和 CI 凭"
    },
    {
      "sceneId": "summary",
      "start": 163.041,
      "end": 163.734,
      "text": "据保护。"
    },
    {
      "sceneId": "summary",
      "start": 163.734,
      "end": 167.66,
      "text": "下一期看前端交付与可观测性。"
    }
  ]
};

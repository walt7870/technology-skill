window.PY_BASICS_EPISODE = {
  "id": "ep02",
  "no": "EP02",
  "title": "安装、运行和脚本文件",
  "subtitle": "客户电脑上怎样确认 Python 能跑起来",
  "status": "planned",
  "scenes": [
    {
      "id": "problem",
      "chapter": "真实问题",
      "title": "脚本能不能跑，先看三个位置",
      "visual": "workspace",
      "nodes": [
        "Python 入口",
        "终端位置",
        "脚本文件",
        "数据文件"
      ],
      "narration": [
        "同事收到一个 Python 脚本，最常见的卡点不是代码逻辑，而是脚本放在哪里、命令在哪里敲、数据文件在哪里。",
        "同一段代码，放在不同文件夹里运行，可能看到不同结果。",
        "所以运行 Python 脚本之前，先确认三件事：电脑能找到 Python，终端在正确文件夹，脚本文件和数据文件放在预期位置。"
      ]
    },
    {
      "id": "version",
      "chapter": "确认 Python",
      "title": "版本输出说明入口通了",
      "visual": "terminal",
      "code": [
        "python3 --version",
        "py --version",
        "python --version"
      ],
      "narration": [
        "第一步是确认电脑能找到 Python。",
        "在 macOS 或很多 Linux 环境里，可以输入 python3 --version。在 Windows 里，常见入口是 py --version 或 python --version。",
        "只要终端能输出版本号，就说明系统知道应该启动哪个 Python。"
      ]
    },
    {
      "id": "script-file",
      "chapter": "脚本文件",
      "title": ".py 文件是保存步骤的纸面流程",
      "visual": "code",
      "code": [
        "print(\"客户数据检查\")",
        "print(\"Python 已经可以运行\")",
        "print(\"下一步读取客户表\")"
      ],
      "narration": [
        "Python 代码可以临时敲在终端里，也可以保存成 .py 文件。",
        "客户交付里更常用 .py 文件，因为它像一份可重复执行的流程单。",
        "今天运行它，明天还是同一套步骤；同事收到文件，也能按说明重复运行。"
      ]
    },
    {
      "id": "cwd",
      "chapter": "终端位置",
      "title": "命令在哪个文件夹执行很重要",
      "visual": "compare",
      "left": [
        "项目目录",
        "找得到脚本",
        "找得到数据"
      ],
      "right": [
        "桌面目录",
        "可能找不到脚本",
        "可能找不到数据"
      ],
      "narration": [
        "终端不是一个抽象黑窗口，它总是站在某个文件夹里。",
        "输入 pwd 可以看到当前位置。进入脚本所在目录后，再运行脚本，路径问题会少很多。",
        "理解工作目录，是后面读写文件时少踩坑的关键。"
      ]
    },
    {
      "id": "run-command",
      "chapter": "运行脚本",
      "title": "命令把 Python 和文件连起来",
      "visual": "command",
      "code": [
        "python3 hello_customer.py"
      ],
      "narration": [
        "运行脚本时，命令通常由两部分组成。",
        "前半部分是启动 Python，比如 python3。后半部分是脚本文件名，比如 hello_customer.py。",
        "连起来就是 python3 hello_customer.py。意思是请用 Python 执行这个文件里的步骤。"
      ]
    },
    {
      "id": "output",
      "chapter": "看输出",
      "title": "输出是脚本和人沟通的第一种方式",
      "visual": "terminal-output",
      "nodes": [
        "Python 版本",
        "当前目录",
        "数据文件状态"
      ],
      "narration": [
        "脚本运行后，最直接的沟通方式是输出。",
        "一个好的入门脚本不只是打印成功，还应该告诉人：正在用哪个 Python，当前在哪个目录，预期的数据文件是否存在。",
        "这些信息以后会变成排查线索。"
      ]
    },
    {
      "id": "project-folder",
      "chapter": "路径习惯",
      "title": "把脚本和数据放在一个小项目里",
      "visual": "tree",
      "nodes": [
        "hello_customer.py",
        "customers.csv",
        "outputs/"
      ],
      "narration": [
        "真正交付给客户时，不要只发一个孤零零的脚本。",
        "更稳妥的做法，是把脚本、样例数据和输出目录放在一个小项目文件夹里。",
        "文件结构稳定，说明文档只需要写清楚：先进入这个文件夹，再运行哪条命令。"
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "能跑起来，才谈得上改规则",
      "visual": "checklist",
      "nodes": [
        "Python 版本",
        "当前目录",
        ".py 文件",
        "基础输出"
      ],
      "narration": [
        "一段 Python 代码进入真实工作之前，先要能被稳定运行。",
        "确认 Python 版本，进入正确文件夹，运行 .py 文件，读懂基础输出，这四步完成后，脚本才从一段文字变成一个可重复执行的工具。",
        "下一步再看变量和类型。"
      ]
    }
  ]
};
window.PY_BASICS_TIMELINE = {
  "duration": 179.974,
  "scenes": [
    {
      "id": "problem",
      "sceneIndex": 0,
      "start": 0,
      "end": 29.602,
      "duration": 29.602,
      "audioDuration": 29.352
    },
    {
      "id": "version",
      "sceneIndex": 1,
      "start": 29.602,
      "end": 51.812,
      "duration": 22.21,
      "audioDuration": 21.96
    },
    {
      "id": "script-file",
      "sceneIndex": 2,
      "start": 51.812,
      "end": 72.63,
      "duration": 20.818,
      "audioDuration": 20.568
    },
    {
      "id": "cwd",
      "sceneIndex": 3,
      "start": 72.63,
      "end": 93.544,
      "duration": 20.914,
      "audioDuration": 20.664
    },
    {
      "id": "run-command",
      "sceneIndex": 4,
      "start": 93.544,
      "end": 117.314,
      "duration": 23.77,
      "audioDuration": 23.52
    },
    {
      "id": "output",
      "sceneIndex": 5,
      "start": 117.314,
      "end": 137.46,
      "duration": 20.146,
      "audioDuration": 19.896
    },
    {
      "id": "project-folder",
      "sceneIndex": 6,
      "start": 137.46,
      "end": 158.23,
      "duration": 20.77,
      "audioDuration": 20.52
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 158.23,
      "end": 179.974,
      "duration": 21.744,
      "audioDuration": 21.744
    }
  ],
  "captions": [
    {
      "id": "s01_c01_1",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 7.059,
      "text": "同事收到一个 Python 脚本，最常见的卡点不是代码逻辑，而是脚本"
    },
    {
      "id": "s01_c01_2",
      "sceneIndex": 0,
      "start": 7.059,
      "end": 11.182,
      "text": "放在哪里、命令在哪里敲、数据文件在哪里。"
    },
    {
      "id": "s01_c02",
      "sceneIndex": 0,
      "start": 11.182,
      "end": 16.97,
      "text": "同一段代码，放在不同文件夹里运行，可能看到不同结果。"
    },
    {
      "id": "s01_c03_1",
      "sceneIndex": 0,
      "start": 16.97,
      "end": 22.816,
      "text": "所以运行 Python 脚本之前，先确认三件事：电脑能找到"
    },
    {
      "id": "s01_c03_2",
      "sceneIndex": 0,
      "start": 22.816,
      "end": 29.266,
      "text": "Python，终端在正确文件夹，脚本文件和数据文件放在预期位置。"
    },
    {
      "id": "s02_c01",
      "sceneIndex": 1,
      "start": 29.652,
      "end": 33.229,
      "text": "第一步是确认电脑能找到 Python。"
    },
    {
      "id": "s02_c02_1",
      "sceneIndex": 1,
      "start": 33.229,
      "end": 37.943,
      "text": "在 macOS 或很多 Linux 环境里，可以输入 python3"
    },
    {
      "id": "s02_c02_2",
      "sceneIndex": 1,
      "start": 37.943,
      "end": 39.33,
      "text": "--version。"
    },
    {
      "id": "s02_c03_1",
      "sceneIndex": 1,
      "start": 39.33,
      "end": 42.906,
      "text": "在 Windows 里，常见入口是 py --version 或"
    },
    {
      "id": "s02_c03_2",
      "sceneIndex": 1,
      "start": 42.906,
      "end": 44.805,
      "text": "python --version。"
    },
    {
      "id": "s02_c04",
      "sceneIndex": 1,
      "start": 44.805,
      "end": 51.504,
      "text": "只要终端能输出版本号，就说明系统知道应该启动哪个 Python。"
    },
    {
      "id": "s03_c01",
      "sceneIndex": 2,
      "start": 51.862,
      "end": 57.586,
      "text": "Python 代码可以临时敲在终端里，也可以保存成 .py 文件。"
    },
    {
      "id": "s03_c02",
      "sceneIndex": 2,
      "start": 57.586,
      "end": 64.407,
      "text": "客户交付里更常用 .py 文件，因为它像一份可重复执行的流程单。"
    },
    {
      "id": "s03_c03",
      "sceneIndex": 2,
      "start": 64.407,
      "end": 72.314,
      "text": "今天运行它，明天还是同一套步骤；同事收到文件，也能按说明重复运行。"
    },
    {
      "id": "s04_c01",
      "sceneIndex": 3,
      "start": 72.68,
      "end": 78.024,
      "text": "终端不是一个抽象黑窗口，它总是站在某个文件夹里。"
    },
    {
      "id": "s04_c02",
      "sceneIndex": 3,
      "start": 78.024,
      "end": 81.869,
      "text": "输入 pwd 可以看到当前位置。"
    },
    {
      "id": "s04_c03",
      "sceneIndex": 3,
      "start": 81.869,
      "end": 87.82,
      "text": "进入脚本所在目录后，再运行脚本，路径问题会少很多。"
    },
    {
      "id": "s04_c04",
      "sceneIndex": 3,
      "start": 87.82,
      "end": 93.227,
      "text": "理解工作目录，是后面读写文件时少踩坑的关键。"
    },
    {
      "id": "s05_c01",
      "sceneIndex": 4,
      "start": 93.594,
      "end": 97.851,
      "text": "运行脚本时，命令通常由两部分组成。"
    },
    {
      "id": "s05_c02",
      "sceneIndex": 4,
      "start": 97.851,
      "end": 102.212,
      "text": "前半部分是启动 Python，比如 python3。"
    },
    {
      "id": "s05_c03",
      "sceneIndex": 4,
      "start": 102.212,
      "end": 107.919,
      "text": "后半部分是脚本文件名，比如 hello_customer.py。"
    },
    {
      "id": "s05_c04",
      "sceneIndex": 4,
      "start": 107.919,
      "end": 112.579,
      "text": "连起来就是 python3 hello_customer.py。"
    },
    {
      "id": "s05_c05",
      "sceneIndex": 4,
      "start": 112.579,
      "end": 117.008,
      "text": "意思是请用 Python 执行这个文件里的步骤。"
    },
    {
      "id": "s06_c01",
      "sceneIndex": 5,
      "start": 117.364,
      "end": 121.906,
      "text": "脚本运行后，最直接的沟通方式是输出。"
    },
    {
      "id": "s06_c02_1",
      "sceneIndex": 5,
      "start": 121.906,
      "end": 127.744,
      "text": "一个好的入门脚本不只是打印成功，还应该告诉人：正在用哪个"
    },
    {
      "id": "s06_c02_2",
      "sceneIndex": 5,
      "start": 127.744,
      "end": 133.373,
      "text": "Python，当前在哪个目录，预期的数据文件是否存在。"
    },
    {
      "id": "s06_c03",
      "sceneIndex": 5,
      "start": 133.373,
      "end": 137.15,
      "text": "这些信息以后会变成排查线索。"
    },
    {
      "id": "s07_c01",
      "sceneIndex": 6,
      "start": 137.51,
      "end": 142.201,
      "text": "真正交付给客户时，不要只发一个孤零零的脚本。"
    },
    {
      "id": "s07_c02",
      "sceneIndex": 6,
      "start": 142.201,
      "end": 149.769,
      "text": "更稳妥的做法，是把脚本、样例数据和输出目录放在一个小项目文件夹里。"
    },
    {
      "id": "s07_c03_1",
      "sceneIndex": 6,
      "start": 149.769,
      "end": 157.688,
      "text": "文件结构稳定，说明文档只需要写清楚：先进入这个文件夹，再运行哪条命令"
    },
    {
      "id": "s07_c03_2",
      "sceneIndex": 6,
      "start": 157.688,
      "end": 157.921,
      "text": "。"
    },
    {
      "id": "s08_c01",
      "sceneIndex": 7,
      "start": 158.28,
      "end": 164.031,
      "text": "一段 Python 代码进入真实工作之前，先要能被稳定运行。"
    },
    {
      "id": "s08_c02_1",
      "sceneIndex": 7,
      "start": 164.031,
      "end": 170.778,
      "text": "确认 Python 版本，进入正确文件夹，运行 .py 文件，读懂基"
    },
    {
      "id": "s08_c02_2",
      "sceneIndex": 7,
      "start": 170.778,
      "end": 177.129,
      "text": "础输出，这四步完成后，脚本才从一段文字变成一个可重复执行的工具。"
    },
    {
      "id": "s08_c03",
      "sceneIndex": 7,
      "start": 177.129,
      "end": 179.914,
      "text": "下一步再看变量和类型。"
    }
  ],
  "voice": {
    "name": "zh-CN-XiaoxiaoNeural",
    "rate": "-8%",
    "pitch": "-6Hz"
  }
};

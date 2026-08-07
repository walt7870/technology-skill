window.PY_BASICS_EPISODE = {
  "id": "ep01",
  "no": "EP01",
  "title": "把客户名单变成可检查的数据",
  "subtitle": "变量、列表和字典怎样服务真实表格",
  "audience": "第一次接触 Python、但需要处理客户名单和表格的人",
  "status": "planned",
  "scenes": [
    {
      "id": "real-problem",
      "chapter": "真实问题",
      "title": "一张客户名单每天都在重复检查",
      "visual": "table",
      "nodes": [
        "姓名",
        "手机号",
        "城市",
        "来源",
        "最近联系时间"
      ],
      "evidence": "手工筛选会漏，规则无法复用。",
      "narration": [
        "客户名单里有姓名、手机号、城市、来源和最近联系时间。今天只检查二十行，肉眼还能撑住；明天变成两千行，漏掉一个手机号，后续回访就会断。",
        "Python 的入口价值，不是先背一堆语法名词，而是把这张表变成程序可以检查的数据。",
        "只要数据能被命名、保存、遍历和判断，很多重复动作就能从“人工看一遍”变成“规则跑一遍”。"
      ]
    },
    {
      "id": "variables",
      "chapter": "先给值命名",
      "title": "变量让一列数据有了名字",
      "visual": "code",
      "code": [
        "name = \"李雷\"",
        "phone = \"13800000001\"",
        "city = \"上海\""
      ],
      "evidence": "变量把表格单元格变成后续规则可以引用的名字。",
      "narration": [
        "表格里每一格都有含义。姓名不是孤立文字，手机号不是随便一串数字，城市也不是备注。",
        "在 Python 里，变量就是给一个值起名字。",
        "变量的好处是，后面写规则时不用反复复制原始文本，只要说 phone 是否为空，city 是不是上海，程序就知道检查哪个值。"
      ]
    },
    {
      "id": "strings",
      "chapter": "字符串先当文本",
      "title": "手机号不要急着当数字算",
      "visual": "compare",
      "left": [
        "姓名",
        "手机号",
        "城市",
        "来源"
      ],
      "right": [
        "金额",
        "次数",
        "比例"
      ],
      "evidence": "先问这个值要做什么，再决定类型。",
      "narration": [
        "客户名单里大部分内容，第一步都可以先当文本处理，也就是字符串。",
        "姓名是字符串，城市是字符串，来源是字符串，手机号也通常先当字符串。",
        "要展示、匹配、判断空值，就先按字符串处理；真正要计算金额、次数、比例时，再把它转成数字。"
      ]
    },
    {
      "id": "dict",
      "chapter": "一行客户",
      "title": "字典把多个字段放在一起",
      "visual": "dictionary",
      "code": [
        "customer = {",
        "    \"name\": \"李雷\",",
        "    \"phone\": \"13800000001\",",
        "    \"city\": \"上海\"",
        "}"
      ],
      "evidence": "字段名把业务含义留在代码里。",
      "narration": [
        "一位客户不是只有一个值，而是一组字段。",
        "Python 里可以用字典保存这一组信息。字典像一张小卡片，左边是字段名，右边是字段值。",
        "看到 customer 方括号里的 phone，程序就会拿到这位客户的手机号。"
      ]
    },
    {
      "id": "list",
      "chapter": "多行客户",
      "title": "列表保存一批客户",
      "visual": "list",
      "nodes": [
        "customer 1",
        "customer 2",
        "customer 3"
      ],
      "evidence": "客户从一行变成一批，自动检查才有意义。",
      "narration": [
        "一张表通常不止一位客户。多位客户放在一起，就需要列表。",
        "列表可以理解为一个有顺序的盒子，里面放着很多客户字典。",
        "当客户从一行变成一批，循环才有意义，自动检查才有意义。"
      ]
    },
    {
      "id": "rule",
      "chapter": "写第一条规则",
      "title": "缺手机号就标记出来",
      "visual": "code",
      "code": [
        "if not customer[\"phone\"]:",
        "    missing_phone.append(customer)"
      ],
      "evidence": "业务要求写进代码后就变成稳定检查规则。",
      "narration": [
        "客户名单最常见的规则之一，是手机号不能为空。",
        "用 Python 写出来就是：如果这位客户的 phone 没有内容，就把他放进待处理名单。",
        "规则一旦写对，两行、两千行、两万行都按同一套标准检查。"
      ]
    },
    {
      "id": "summary",
      "chapter": "顺手做统计",
      "title": "来源字段可以汇总出客户从哪里来",
      "visual": "counter",
      "nodes": [
        "官网",
        "展会",
        "转介绍"
      ],
      "evidence": "同一批数据既能检查质量，也能提炼业务信息。",
      "narration": [
        "除了找问题，Python 还可以做简单统计。",
        "比如每位客户都有一个来源：官网、展会、转介绍。程序每读到一位客户，就把对应来源的数量加一。",
        "最后得到的不是一堆散乱记录，而是一张小统计表。"
      ]
    },
    {
      "id": "flow",
      "chapter": "完整流程",
      "title": "读数据、建规则、输出结果",
      "visual": "flow",
      "nodes": [
        "客户名单",
        "字典列表",
        "检查规则",
        "待处理名单",
        "来源统计"
      ],
      "evidence": "变量、字符串、字典和列表共同完成一件事。",
      "narration": [
        "把这一集串起来，流程其实很短。",
        "第一，把表格中的字段命名。第二，用字典保存一位客户。第三，用列表保存一批客户。第四，用规则检查每位客户。第五，输出需要补信息的名单和来源统计。",
        "变量、字符串、字典和列表并不是孤立知识点。它们共同完成了一件事：让一张表从只能人工看变成可以被程序检查。"
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "第一课结束时，要能改一条规则",
      "visual": "rules",
      "nodes": [
        "缺手机号",
        "缺城市",
        "来源为空"
      ],
      "evidence": "下一集进入条件判断。",
      "narration": [
        "学完这一课，真正要带走的不是几个名词，而是一个动作：把表格里的一条业务规则写成代码。",
        "今天检查手机号，明天可以检查城市，后天可以检查客户来源。只要数据结构清楚，规则就能继续叠加。",
        "下一步再进入条件判断，看看需要回访、高价值客户、信息不完整这些更接近业务的话，怎样一步一步写成 Python 的 if。"
      ]
    }
  ]
};
window.PY_BASICS_TIMELINE = {
  "duration": 235.592,
  "scenes": [
    {
      "id": "real-problem",
      "sceneIndex": 0,
      "start": 0,
      "end": 33.874,
      "duration": 33.874,
      "audioDuration": 33.624
    },
    {
      "id": "variables",
      "sceneIndex": 1,
      "start": 33.874,
      "end": 60.404,
      "duration": 26.53,
      "audioDuration": 26.28
    },
    {
      "id": "strings",
      "sceneIndex": 2,
      "start": 60.404,
      "end": 87.246,
      "duration": 26.842,
      "audioDuration": 26.592
    },
    {
      "id": "dict",
      "sceneIndex": 3,
      "start": 87.246,
      "end": 107.896,
      "duration": 20.65,
      "audioDuration": 20.4
    },
    {
      "id": "list",
      "sceneIndex": 4,
      "start": 107.896,
      "end": 127.73,
      "duration": 19.834,
      "audioDuration": 19.584
    },
    {
      "id": "rule",
      "sceneIndex": 5,
      "start": 127.73,
      "end": 147.468,
      "duration": 19.738,
      "audioDuration": 19.488
    },
    {
      "id": "summary",
      "sceneIndex": 6,
      "start": 147.468,
      "end": 168.262,
      "duration": 20.794,
      "audioDuration": 20.544
    },
    {
      "id": "flow",
      "sceneIndex": 7,
      "start": 168.262,
      "end": 202.976,
      "duration": 34.714,
      "audioDuration": 34.464
    },
    {
      "id": "close",
      "sceneIndex": 8,
      "start": 202.976,
      "end": 235.592,
      "duration": 32.616,
      "audioDuration": 32.616
    }
  ],
  "captions": [
    {
      "id": "s01_c01",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 6.684,
      "text": "客户名单里有姓名、手机号、城市、来源和最近联系时间。"
    },
    {
      "id": "s01_c02_1",
      "sceneIndex": 0,
      "start": 6.684,
      "end": 14.526,
      "text": "今天只检查二十行，肉眼还能撑住；明天变成两千行，漏掉一个手机号，后续"
    },
    {
      "id": "s01_c02_2",
      "sceneIndex": 0,
      "start": 14.526,
      "end": 15.91,
      "text": "回访就会断。"
    },
    {
      "id": "s01_c03_1",
      "sceneIndex": 0,
      "start": 15.91,
      "end": 22.795,
      "text": "Python 的入口价值，不是先背一堆语法名词，而是把这张表变成程序"
    },
    {
      "id": "s01_c03_2",
      "sceneIndex": 0,
      "start": 22.795,
      "end": 24.415,
      "text": "可以检查的数据。"
    },
    {
      "id": "s01_c04_1",
      "sceneIndex": 0,
      "start": 24.415,
      "end": 31.492,
      "text": "只要数据能被命名、保存、遍历和判断，很多重复动作就能从“人工看一遍”"
    },
    {
      "id": "s01_c04_2",
      "sceneIndex": 0,
      "start": 31.492,
      "end": 33.573,
      "text": "变成“规则跑一遍”。"
    },
    {
      "id": "s02_c01",
      "sceneIndex": 1,
      "start": 33.924,
      "end": 36.496,
      "text": "表格里每一格都有含义。"
    },
    {
      "id": "s02_c02",
      "sceneIndex": 1,
      "start": 36.496,
      "end": 43.452,
      "text": "姓名不是孤立文字，手机号不是随便一串数字，城市也不是备注。"
    },
    {
      "id": "s02_c03",
      "sceneIndex": 1,
      "start": 43.452,
      "end": 47.501,
      "text": "在 Python 里，变量就是给一个值起名字。"
    },
    {
      "id": "s02_c04_1",
      "sceneIndex": 1,
      "start": 47.501,
      "end": 54.421,
      "text": "变量的好处是，后面写规则时不用反复复制原始文本，只要说 phone"
    },
    {
      "id": "s02_c04_2",
      "sceneIndex": 1,
      "start": 54.421,
      "end": 60.083,
      "text": "是否为空，city 是不是上海，程序就知道检查哪个值。"
    },
    {
      "id": "s03_c01",
      "sceneIndex": 2,
      "start": 60.454,
      "end": 67.319,
      "text": "客户名单里大部分内容，第一步都可以先当文本处理，也就是字符串。"
    },
    {
      "id": "s03_c02",
      "sceneIndex": 2,
      "start": 67.319,
      "end": 75.852,
      "text": "姓名是字符串，城市是字符串，来源是字符串，手机号也通常先当字符串。"
    },
    {
      "id": "s03_c03_1",
      "sceneIndex": 2,
      "start": 75.852,
      "end": 84.408,
      "text": "要展示、匹配、判断空值，就先按字符串处理；真正要计算金额、次数、比例"
    },
    {
      "id": "s03_c03_2",
      "sceneIndex": 2,
      "start": 84.408,
      "end": 86.925,
      "text": "时，再把它转成数字。"
    },
    {
      "id": "s04_c01",
      "sceneIndex": 3,
      "start": 87.296,
      "end": 91.716,
      "text": "一位客户不是只有一个值，而是一组字段。"
    },
    {
      "id": "s04_c02",
      "sceneIndex": 3,
      "start": 91.716,
      "end": 95.561,
      "text": "Python 里可以用字典保存这一组信息。"
    },
    {
      "id": "s04_c03",
      "sceneIndex": 3,
      "start": 95.561,
      "end": 101.172,
      "text": "字典像一张小卡片，左边是字段名，右边是字段值。"
    },
    {
      "id": "s04_c04_1",
      "sceneIndex": 3,
      "start": 101.172,
      "end": 106.763,
      "text": "看到 customer 方括号里的 phone，程序就会拿到这位客户"
    },
    {
      "id": "s04_c04_2",
      "sceneIndex": 3,
      "start": 106.763,
      "end": 107.585,
      "text": "的手机号。"
    },
    {
      "id": "s05_c01",
      "sceneIndex": 4,
      "start": 107.946,
      "end": 110.98,
      "text": "一张表通常不止一位客户。"
    },
    {
      "id": "s05_c02",
      "sceneIndex": 4,
      "start": 110.98,
      "end": 114.553,
      "text": "多位客户放在一起，就需要列表。"
    },
    {
      "id": "s05_c03",
      "sceneIndex": 4,
      "start": 114.553,
      "end": 120.694,
      "text": "列表可以理解为一个有顺序的盒子，里面放着很多客户字典。"
    },
    {
      "id": "s05_c04",
      "sceneIndex": 4,
      "start": 120.694,
      "end": 127.406,
      "text": "当客户从一行变成一批，循环才有意义，自动检查才有意义。"
    },
    {
      "id": "s06_c01",
      "sceneIndex": 5,
      "start": 127.78,
      "end": 132.852,
      "text": "客户名单最常见的规则之一，是手机号不能为空。"
    },
    {
      "id": "s06_c02_1",
      "sceneIndex": 5,
      "start": 132.852,
      "end": 138.519,
      "text": "用 Python 写出来就是：如果这位客户的 phone 没有内容，"
    },
    {
      "id": "s06_c02_2",
      "sceneIndex": 5,
      "start": 138.519,
      "end": 140.352,
      "text": "就把他放进待处理名单。"
    },
    {
      "id": "s06_c03",
      "sceneIndex": 5,
      "start": 140.352,
      "end": 147.159,
      "text": "规则一旦写对，两行、两千行、两万行都按同一套标准检查。"
    },
    {
      "id": "s07_c01",
      "sceneIndex": 6,
      "start": 147.518,
      "end": 151.788,
      "text": "除了找问题，Python 还可以做简单统计。"
    },
    {
      "id": "s07_c02",
      "sceneIndex": 6,
      "start": 151.788,
      "end": 157.617,
      "text": "比如每位客户都有一个来源：官网、展会、转介绍。"
    },
    {
      "id": "s07_c03",
      "sceneIndex": 6,
      "start": 157.617,
      "end": 162.495,
      "text": "程序每读到一位客户，就把对应来源的数量加一。"
    },
    {
      "id": "s07_c04",
      "sceneIndex": 6,
      "start": 162.495,
      "end": 167.957,
      "text": "最后得到的不是一堆散乱记录，而是一张小统计表。"
    },
    {
      "id": "s08_c01",
      "sceneIndex": 7,
      "start": 168.312,
      "end": 171.808,
      "text": "把这一集串起来，流程其实很短。"
    },
    {
      "id": "s08_c02",
      "sceneIndex": 7,
      "start": 171.808,
      "end": 175.082,
      "text": "第一，把表格中的字段命名。"
    },
    {
      "id": "s08_c03",
      "sceneIndex": 7,
      "start": 175.082,
      "end": 178.492,
      "text": "第二，用字典保存一位客户。"
    },
    {
      "id": "s08_c04",
      "sceneIndex": 7,
      "start": 178.492,
      "end": 181.998,
      "text": "第三，用列表保存一批客户。"
    },
    {
      "id": "s08_c05",
      "sceneIndex": 7,
      "start": 181.998,
      "end": 185.585,
      "text": "第四，用规则检查每位客户。"
    },
    {
      "id": "s08_c06",
      "sceneIndex": 7,
      "start": 185.585,
      "end": 190.3,
      "text": "第五，输出需要补信息的名单和来源统计。"
    },
    {
      "id": "s08_c07",
      "sceneIndex": 7,
      "start": 190.3,
      "end": 195.558,
      "text": "变量、字符串、字典和列表并不是孤立知识点。"
    },
    {
      "id": "s08_c08",
      "sceneIndex": 7,
      "start": 195.558,
      "end": 202.664,
      "text": "它们共同完成了一件事：让一张表从只能人工看变成可以被程序检查。"
    },
    {
      "id": "s09_c01_1",
      "sceneIndex": 8,
      "start": 203.026,
      "end": 210.662,
      "text": "学完这一课，真正要带走的不是几个名词，而是一个动作：把表格里的一条业"
    },
    {
      "id": "s09_c01_2",
      "sceneIndex": 8,
      "start": 210.662,
      "end": 212.459,
      "text": "务规则写成代码。"
    },
    {
      "id": "s09_c02",
      "sceneIndex": 8,
      "start": 212.459,
      "end": 219.158,
      "text": "今天检查手机号，明天可以检查城市，后天可以检查客户来源。"
    },
    {
      "id": "s09_c03",
      "sceneIndex": 8,
      "start": 219.158,
      "end": 223.465,
      "text": "只要数据结构清楚，规则就能继续叠加。"
    },
    {
      "id": "s09_c04_1",
      "sceneIndex": 8,
      "start": 223.465,
      "end": 230.294,
      "text": "下一步再进入条件判断，看看需要回访、高价值客户、信息不完整这些更接近"
    },
    {
      "id": "s09_c04_2",
      "sceneIndex": 8,
      "start": 230.294,
      "end": 235.516,
      "text": "业务的话，怎样一步一步写成 Python 的 if。"
    }
  ],
  "voice": {
    "name": "zh-CN-XiaoxiaoNeural",
    "rate": "-8%",
    "pitch": "-6Hz"
  }
};

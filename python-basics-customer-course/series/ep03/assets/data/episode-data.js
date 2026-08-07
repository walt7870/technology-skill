window.PY_BASICS_EPISODE = {
  "id": "ep03",
  "no": "EP03",
  "title": "变量和类型怎么服务业务字段",
  "subtitle": "姓名、手机号、金额、日期为什么不能混着处理",
  "status": "planned",
  "scenes": [
    {
      "id": "problem",
      "chapter": "真实问题",
      "title": "字段类型错了，规则就会错",
      "visual": "incident",
      "nodes": [
        "手机号丢零",
        "金额不能求和",
        "空日期误判"
      ],
      "narration": [
        "客户表里有很多看起来相似的内容。手机号是一串数字，订单金额也是数字，最近联系时间也有数字。",
        "但它们不能用同一种方式处理。手机号用来联系，不用来加减；金额要计算；日期要比较天数；空值表示信息缺失。",
        "Python 里的类型，就是告诉程序这个值应该按什么规则使用。"
      ]
    },
    {
      "id": "string",
      "chapter": "字符串",
      "title": "客户字段大多先按文本保存",
      "visual": "cards",
      "nodes": [
        "姓名",
        "手机号",
        "城市",
        "来源"
      ],
      "narration": [
        "姓名、手机号、城市、来源，第一步通常都按字符串保存。",
        "字符串就是文本。它可以展示、拼接、查找，也可以判断是不是空。",
        "当一个字段的主要用途是识别、展示、匹配，字符串通常是更稳的起点。"
      ]
    },
    {
      "id": "number",
      "chapter": "数字",
      "title": "金额和次数才需要计算",
      "visual": "formula",
      "nodes": [
        "订单金额",
        "购买次数",
        "积分"
      ],
      "narration": [
        "金额、购买次数、积分，这些字段通常需要计算。",
        "金额可以求和，可以比较是否大于一千；购买次数可以判断是否超过三次；积分可以累计。",
        "要计算的字段才转成数字。"
      ]
    },
    {
      "id": "bool",
      "chapter": "布尔值",
      "title": "真假字段适合表达开关",
      "visual": "toggles",
      "nodes": [
        "是否会员",
        "是否已回访",
        "是否需提醒"
      ],
      "narration": [
        "有些业务字段天然只有两种状态。",
        "是否会员、是否已回访、是否需要提醒，都可以用布尔值表达。",
        "布尔值不适合保存复杂描述，但很适合保存明确的是与否。"
      ]
    },
    {
      "id": "empty",
      "chapter": "空值",
      "title": "没有内容不是空字符串那么简单",
      "visual": "compare",
      "left": [
        "空字符串",
        "文本字段内容为空"
      ],
      "right": [
        "None",
        "这个值目前不存在"
      ],
      "narration": [
        "客户数据里经常出现缺失信息。",
        "在原始表格里，缺失可能表现为空单元格。进入 Python 后，可能是空字符串，也可能被我们转换成 None。",
        "规则要先区分：这是允许为空，还是必须补齐。"
      ]
    },
    {
      "id": "conversion",
      "chapter": "类型转换",
      "title": "从文件读进来的内容常常先是文本",
      "visual": "pipeline",
      "nodes": [
        "CSV 文本",
        "检查空值",
        "转换金额",
        "计算汇总"
      ],
      "narration": [
        "从 CSV 这类文件读进来的内容，很多时候一开始都是字符串。",
        "表格里写着 1200.50，读入后可能还是文本。要计算金额，就需要把它转换成数字。",
        "转换之前要先检查空值和格式。"
      ]
    },
    {
      "id": "field-spec",
      "chapter": "字段说明表",
      "title": "先写类型约定，再写规则",
      "visual": "table",
      "headers": [
        "字段",
        "推荐类型",
        "用途"
      ],
      "rows": [
        [
          "name",
          "str",
          "展示"
        ],
        [
          "phone",
          "str",
          "联系/判空"
        ],
        [
          "amount",
          "float",
          "计算"
        ],
        [
          "is_vip",
          "bool",
          "分流"
        ]
      ],
      "narration": [
        "客户项目里，最稳妥的习惯是先写字段说明表。",
        "字段说明表看起来不像代码，却能让代码少很多歧义。",
        "当客户、实施和开发都按同一张说明表说话，后面的检查规则才容易稳定。"
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "类型不是概念名，而是使用规则",
      "visual": "flow",
      "nodes": [
        "文本展示",
        "数字计算",
        "真假判断",
        "缺失处理"
      ],
      "narration": [
        "类型不是为了考试记概念，而是为了让程序按正确方式使用字段。",
        "手机号按文本处理，金额按数字处理，是否会员按真假处理，缺失信息要单独标记。",
        "把这些约定写清楚后，下一步就能用列表和字典组织客户数据。"
      ]
    }
  ]
};
window.PY_BASICS_TIMELINE = {
  "duration": 168.958,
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
      "id": "string",
      "sceneIndex": 1,
      "start": 29.602,
      "end": 51.692,
      "duration": 22.09,
      "audioDuration": 21.84
    },
    {
      "id": "number",
      "sceneIndex": 2,
      "start": 51.692,
      "end": 70.398,
      "duration": 18.706,
      "audioDuration": 18.456
    },
    {
      "id": "bool",
      "sceneIndex": 3,
      "start": 70.398,
      "end": 87.04,
      "duration": 16.642,
      "audioDuration": 16.392
    },
    {
      "id": "empty",
      "sceneIndex": 4,
      "start": 87.04,
      "end": 106.706,
      "duration": 19.666,
      "audioDuration": 19.416
    },
    {
      "id": "conversion",
      "sceneIndex": 5,
      "start": 106.706,
      "end": 127.26,
      "duration": 20.554,
      "audioDuration": 20.304
    },
    {
      "id": "field-spec",
      "sceneIndex": 6,
      "start": 127.26,
      "end": 146.566,
      "duration": 19.306,
      "audioDuration": 19.056
    },
    {
      "id": "close",
      "sceneIndex": 7,
      "start": 146.566,
      "end": 168.958,
      "duration": 22.392,
      "audioDuration": 22.392
    }
  ],
  "captions": [
    {
      "id": "s01_c01",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 3.695,
      "text": "客户表里有很多看起来相似的内容。"
    },
    {
      "id": "s01_c02",
      "sceneIndex": 0,
      "start": 3.695,
      "end": 10.842,
      "text": "手机号是一串数字，订单金额也是数字，最近联系时间也有数字。"
    },
    {
      "id": "s01_c03",
      "sceneIndex": 0,
      "start": 10.842,
      "end": 14.225,
      "text": "但它们不能用同一种方式处理。"
    },
    {
      "id": "s01_c04_1",
      "sceneIndex": 0,
      "start": 14.225,
      "end": 22.715,
      "text": "手机号用来联系，不用来加减；金额要计算；日期要比较天数；空值表示信息"
    },
    {
      "id": "s01_c04_2",
      "sceneIndex": 0,
      "start": 22.715,
      "end": 23.464,
      "text": "缺失。"
    },
    {
      "id": "s01_c05",
      "sceneIndex": 0,
      "start": 23.464,
      "end": 29.293,
      "text": "Python 里的类型，就是告诉程序这个值应该按什么规则使用。"
    },
    {
      "id": "s02_c01",
      "sceneIndex": 1,
      "start": 29.652,
      "end": 36.3,
      "text": "姓名、手机号、城市、来源，第一步通常都按字符串保存。"
    },
    {
      "id": "s02_c02",
      "sceneIndex": 1,
      "start": 36.3,
      "end": 38.46,
      "text": "字符串就是文本。"
    },
    {
      "id": "s02_c03",
      "sceneIndex": 1,
      "start": 38.46,
      "end": 43.718,
      "text": "它可以展示、拼接、查找，也可以判断是不是空。"
    },
    {
      "id": "s02_c04",
      "sceneIndex": 1,
      "start": 43.718,
      "end": 51.381,
      "text": "当一个字段的主要用途是识别、展示、匹配，字符串通常是更稳的起点。"
    },
    {
      "id": "s03_c01",
      "sceneIndex": 2,
      "start": 51.742,
      "end": 57.493,
      "text": "金额、购买次数、积分，这些字段通常需要计算。"
    },
    {
      "id": "s03_c02_1",
      "sceneIndex": 2,
      "start": 57.493,
      "end": 65.462,
      "text": "金额可以求和，可以比较是否大于一千；购买次数可以判断是否超过三次；积"
    },
    {
      "id": "s03_c02_2",
      "sceneIndex": 2,
      "start": 65.462,
      "end": 66.868,
      "text": "分可以累计。"
    },
    {
      "id": "s03_c03",
      "sceneIndex": 2,
      "start": 66.868,
      "end": 70.088,
      "text": "要计算的字段才转成数字。"
    },
    {
      "id": "s04_c01",
      "sceneIndex": 3,
      "start": 70.448,
      "end": 74.093,
      "text": "有些业务字段天然只有两种状态。"
    },
    {
      "id": "s04_c02",
      "sceneIndex": 3,
      "start": 74.093,
      "end": 80.628,
      "text": "是否会员、是否已回访、是否需要提醒，都可以用布尔值表达。"
    },
    {
      "id": "s04_c03",
      "sceneIndex": 3,
      "start": 80.628,
      "end": 86.729,
      "text": "布尔值不适合保存复杂描述，但很适合保存明确的是与否。"
    },
    {
      "id": "s05_c01",
      "sceneIndex": 4,
      "start": 87.09,
      "end": 90.722,
      "text": "客户数据里经常出现缺失信息。"
    },
    {
      "id": "s05_c02",
      "sceneIndex": 4,
      "start": 90.722,
      "end": 95.586,
      "text": "在原始表格里，缺失可能表现为空单元格。"
    },
    {
      "id": "s05_c03_1",
      "sceneIndex": 4,
      "start": 95.586,
      "end": 101.063,
      "text": "进入 Python 后，可能是空字符串，也可能被我们转换成 None"
    },
    {
      "id": "s05_c03_2",
      "sceneIndex": 4,
      "start": 101.063,
      "end": 101.224,
      "text": "。"
    },
    {
      "id": "s05_c04",
      "sceneIndex": 4,
      "start": 101.224,
      "end": 106.387,
      "text": "规则要先区分：这是允许为空，还是必须补齐。"
    },
    {
      "id": "s06_c01",
      "sceneIndex": 5,
      "start": 106.756,
      "end": 113.377,
      "text": "从 CSV 这类文件读进来的内容，很多时候一开始都是字符串。"
    },
    {
      "id": "s06_c02",
      "sceneIndex": 5,
      "start": 113.377,
      "end": 119.083,
      "text": "表格里写着 1200.50，读入后可能还是文本。"
    },
    {
      "id": "s06_c03",
      "sceneIndex": 5,
      "start": 119.083,
      "end": 123.186,
      "text": "要计算金额，就需要把它转换成数字。"
    },
    {
      "id": "s06_c04",
      "sceneIndex": 5,
      "start": 123.186,
      "end": 126.936,
      "text": "转换之前要先检查空值和格式。"
    },
    {
      "id": "s07_c01",
      "sceneIndex": 6,
      "start": 127.31,
      "end": 132.409,
      "text": "客户项目里，最稳妥的习惯是先写字段说明表。"
    },
    {
      "id": "s07_c02",
      "sceneIndex": 6,
      "start": 132.409,
      "end": 138.183,
      "text": "字段说明表看起来不像代码，却能让代码少很多歧义。"
    },
    {
      "id": "s07_c03",
      "sceneIndex": 6,
      "start": 138.183,
      "end": 146.254,
      "text": "当客户、实施和开发都按同一张说明表说话，后面的检查规则才容易稳定。"
    },
    {
      "id": "s08_c01",
      "sceneIndex": 7,
      "start": 146.616,
      "end": 153.318,
      "text": "类型不是为了考试记概念，而是为了让程序按正确方式使用字段。"
    },
    {
      "id": "s08_c02_1",
      "sceneIndex": 7,
      "start": 153.318,
      "end": 161.709,
      "text": "手机号按文本处理，金额按数字处理，是否会员按真假处理，缺失信息要单独"
    },
    {
      "id": "s08_c02_2",
      "sceneIndex": 7,
      "start": 161.709,
      "end": 162.449,
      "text": "标记。"
    },
    {
      "id": "s08_c03",
      "sceneIndex": 7,
      "start": 162.449,
      "end": 168.902,
      "text": "把这些约定写清楚后，下一步就能用列表和字典组织客户数据。"
    }
  ],
  "voice": {
    "name": "zh-CN-XiaoxiaoNeural",
    "rate": "-8%",
    "pitch": "-6Hz"
  }
};

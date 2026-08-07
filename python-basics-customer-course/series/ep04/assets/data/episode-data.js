window.PY_BASICS_EPISODE = {
  "id": "ep04",
  "no": "EP04",
  "title": "列表、字典和表格行",
  "subtitle": "一行、多行、字段名怎样在代码里对应",
  "status": "planned",
  "scenes": [
    {
      "id": "record",
      "chapter": "真实问题",
      "title": "表格不是一整块，而是一行一行的记录",
      "visual": "table-split",
      "nodes": [
        "一行客户",
        "多个字段",
        "多行记录"
      ],
      "narration": [
        "客户发来的表格看起来是一整块，但程序处理时，通常会把它拆成一行一行的记录。",
        "每一行代表一位客户，每一列代表一个字段。",
        "Python 里最常见的表达方式，是用字典保存一行，用列表保存多行。"
      ]
    },
    {
      "id": "dict-row",
      "chapter": "一行客户",
      "title": "字典让字段名和字段值绑在一起",
      "visual": "dictionary",
      "code": [
        "customer = {",
        "    \"name\": \"李雷\",",
        "    \"phone\": \"13800000001\",",
        "    \"city\": \"上海\"",
        "}"
      ],
      "narration": [
        "一行客户可以写成一个字典。",
        "字典里每一项都有一个字段名和一个字段值。",
        "字段名让代码可读。看到 customer 方括号里的 city，不用猜第三列是什么。"
      ]
    },
    {
      "id": "key-access",
      "chapter": "取字段",
      "title": "用 key 拿到想要的值",
      "visual": "focus",
      "code": [
        "customer[\"phone\"]",
        "customer[\"source\"]"
      ],
      "narration": [
        "有了字典，取值就可以围绕字段名进行。",
        "customer 方括号里的 phone 表示从这位客户的数据里取手机号。",
        "这种写法非常贴近业务语言。"
      ]
    },
    {
      "id": "list",
      "chapter": "多位客户",
      "title": "列表保存一批记录",
      "visual": "list",
      "nodes": [
        "客户 1",
        "客户 2",
        "客户 3"
      ],
      "narration": [
        "一张客户表通常有很多行。多行客户可以放进列表。",
        "列表像一个有顺序的盒子。第一位客户是一张字典，第二位客户也是一张字典。",
        "放进 customers 之后，程序就能从第一位走到最后一位。"
      ]
    },
    {
      "id": "index",
      "chapter": "列表顺序",
      "title": "索引能取位置，但业务更依赖字段名",
      "visual": "code",
      "code": [
        "first_customer = customers[0]",
        "first_name = first_customer[\"name\"]"
      ],
      "narration": [
        "列表可以按位置取值。customers 方括号里的零是第一位客户。",
        "不过业务规则通常不应该依赖第几位客户，而是依赖这位客户的哪个字段。",
        "位置负责顺序，字段名负责含义。"
      ]
    },
    {
      "id": "safe-get",
      "chapter": "安全取值",
      "title": "字段可能不存在，默认值能保护脚本",
      "visual": "compare",
      "left": [
        "customer[\"level\"]",
        "缺字段时报错"
      ],
      "right": [
        "customer.get(\"level\", \"普通\")",
        "缺字段给默认值"
      ],
      "narration": [
        "客户表并不总是规整。",
        "直接取一个不存在的字段，程序会报错。用 get 可以在字段缺失时给一个默认值。",
        "默认值不是为了掩盖问题，而是为了让脚本在可接受的缺失范围内继续运行。"
      ]
    },
    {
      "id": "nested",
      "chapter": "嵌套结构",
      "title": "复杂信息可以继续放进字典",
      "visual": "nested",
      "nodes": [
        "客户",
        "最近订单",
        "金额",
        "状态"
      ],
      "narration": [
        "一位客户有时还会带更复杂的信息。",
        "比如最近一笔订单可以继续放成一个小字典。这个小字典再放进客户字典里。",
        "基础阶段先掌握一层字典和列表；遇到接口数据时，再逐步处理嵌套。"
      ]
    },
    {
      "id": "template",
      "chapter": "结构模板",
      "title": "先统一结构，再写检查规则",
      "visual": "table",
      "headers": [
        "字段",
        "类型",
        "必填"
      ],
      "rows": [
        [
          "name",
          "str",
          "是"
        ],
        [
          "phone",
          "str",
          "是"
        ],
        [
          "city",
          "str",
          "否"
        ],
        [
          "level",
          "str",
          "否"
        ]
      ],
      "narration": [
        "写检查规则之前，先统一客户结构。",
        "一位客户有哪些字段，哪些字段必须有，哪些字段可以为空，哪些字段有默认值，这些都应该写清楚。",
        "很多脚本混乱，不是因为语法难，而是因为一开始没有把数据结构约定好。"
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "列表和字典把表格变成了规则入口",
      "visual": "flow",
      "nodes": [
        "表格",
        "字典",
        "列表",
        "规则"
      ],
      "narration": [
        "列表和字典解决的是同一个核心问题：让表格数据进入规则。",
        "一行客户用字典保存，多行客户用列表保存，字段名保留业务含义，默认值处理可接受的缺失。",
        "这套结构稳定之后，下一步就可以写条件判断。"
      ]
    }
  ]
};
window.PY_BASICS_TIMELINE = {
  "duration": 172.088,
  "scenes": [
    {
      "id": "record",
      "sceneIndex": 0,
      "start": 0,
      "end": 20.05,
      "duration": 20.05,
      "audioDuration": 19.8
    },
    {
      "id": "dict-row",
      "sceneIndex": 1,
      "start": 20.05,
      "end": 36.212,
      "duration": 16.162,
      "audioDuration": 15.912
    },
    {
      "id": "key-access",
      "sceneIndex": 2,
      "start": 36.212,
      "end": 50.142,
      "duration": 13.93,
      "audioDuration": 13.68
    },
    {
      "id": "list",
      "sceneIndex": 3,
      "start": 50.142,
      "end": 70.552,
      "duration": 20.41,
      "audioDuration": 20.16
    },
    {
      "id": "index",
      "sceneIndex": 4,
      "start": 70.552,
      "end": 88.706,
      "duration": 18.154,
      "audioDuration": 17.904
    },
    {
      "id": "safe-get",
      "sceneIndex": 5,
      "start": 88.706,
      "end": 108.324,
      "duration": 19.618,
      "audioDuration": 19.368
    },
    {
      "id": "nested",
      "sceneIndex": 6,
      "start": 108.324,
      "end": 128.134,
      "duration": 19.81,
      "audioDuration": 19.56
    },
    {
      "id": "template",
      "sceneIndex": 7,
      "start": 128.134,
      "end": 150.56,
      "duration": 22.426,
      "audioDuration": 22.176
    },
    {
      "id": "close",
      "sceneIndex": 8,
      "start": 150.56,
      "end": 172.088,
      "duration": 21.528,
      "audioDuration": 21.528
    }
  ],
  "captions": [
    {
      "id": "s01_c01_1",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 7.707,
      "text": "客户发来的表格看起来是一整块，但程序处理时，通常会把它拆成一行一行的"
    },
    {
      "id": "s01_c01_2",
      "sceneIndex": 0,
      "start": 7.707,
      "end": 8.383,
      "text": "记录。"
    },
    {
      "id": "s01_c02",
      "sceneIndex": 0,
      "start": 8.383,
      "end": 12.894,
      "text": "每一行代表一位客户，每一列代表一个字段。"
    },
    {
      "id": "s01_c03",
      "sceneIndex": 0,
      "start": 12.894,
      "end": 19.741,
      "text": "Python 里最常见的表达方式，是用字典保存一行，用列表保存多行。"
    },
    {
      "id": "s02_c01",
      "sceneIndex": 1,
      "start": 20.1,
      "end": 23.215,
      "text": "一行客户可以写成一个字典。"
    },
    {
      "id": "s02_c02",
      "sceneIndex": 1,
      "start": 23.215,
      "end": 27.862,
      "text": "字典里每一项都有一个字段名和一个字段值。"
    },
    {
      "id": "s02_c03",
      "sceneIndex": 1,
      "start": 27.862,
      "end": 30.511,
      "text": "字段名让代码可读。"
    },
    {
      "id": "s02_c04",
      "sceneIndex": 1,
      "start": 30.511,
      "end": 35.905,
      "text": "看到 customer 方括号里的 city，不用猜第三列是什么。"
    },
    {
      "id": "s03_c01",
      "sceneIndex": 2,
      "start": 36.262,
      "end": 40.478,
      "text": "有了字典，取值就可以围绕字段名进行。"
    },
    {
      "id": "s03_c02_1",
      "sceneIndex": 2,
      "start": 40.478,
      "end": 45.996,
      "text": "customer 方括号里的 phone 表示从这位客户的数据里取手"
    },
    {
      "id": "s03_c02_2",
      "sceneIndex": 2,
      "start": 45.996,
      "end": 46.483,
      "text": "机号。"
    },
    {
      "id": "s03_c03",
      "sceneIndex": 2,
      "start": 46.483,
      "end": 49.826,
      "text": "这种写法非常贴近业务语言。"
    },
    {
      "id": "s04_c01",
      "sceneIndex": 3,
      "start": 50.192,
      "end": 53.321,
      "text": "一张客户表通常有很多行。"
    },
    {
      "id": "s04_c02",
      "sceneIndex": 3,
      "start": 53.321,
      "end": 56.161,
      "text": "多行客户可以放进列表。"
    },
    {
      "id": "s04_c03",
      "sceneIndex": 3,
      "start": 56.161,
      "end": 58.932,
      "text": "列表像一个有顺序的盒子。"
    },
    {
      "id": "s04_c04",
      "sceneIndex": 3,
      "start": 58.932,
      "end": 64.449,
      "text": "第一位客户是一张字典，第二位客户也是一张字典。"
    },
    {
      "id": "s04_c05",
      "sceneIndex": 3,
      "start": 64.449,
      "end": 70.237,
      "text": "放进 customers 之后，程序就能从第一位走到最后一位。"
    },
    {
      "id": "s05_c01",
      "sceneIndex": 4,
      "start": 70.602,
      "end": 73.133,
      "text": "列表可以按位置取值。"
    },
    {
      "id": "s05_c02",
      "sceneIndex": 4,
      "start": 73.133,
      "end": 77.196,
      "text": "customers 方括号里的零是第一位客户。"
    },
    {
      "id": "s05_c03",
      "sceneIndex": 4,
      "start": 77.196,
      "end": 84.614,
      "text": "不过业务规则通常不应该依赖第几位客户，而是依赖这位客户的哪个字段。"
    },
    {
      "id": "s05_c04",
      "sceneIndex": 4,
      "start": 84.614,
      "end": 88.391,
      "text": "位置负责顺序，字段名负责含义。"
    },
    {
      "id": "s06_c01",
      "sceneIndex": 5,
      "start": 88.756,
      "end": 91.355,
      "text": "客户表并不总是规整。"
    },
    {
      "id": "s06_c02",
      "sceneIndex": 5,
      "start": 91.355,
      "end": 95.485,
      "text": "直接取一个不存在的字段，程序会报错。"
    },
    {
      "id": "s06_c03",
      "sceneIndex": 5,
      "start": 95.485,
      "end": 99.915,
      "text": "用 get 可以在字段缺失时给一个默认值。"
    },
    {
      "id": "s06_c04",
      "sceneIndex": 5,
      "start": 99.915,
      "end": 107.999,
      "text": "默认值不是为了掩盖问题，而是为了让脚本在可接受的缺失范围内继续运行。"
    },
    {
      "id": "s07_c01",
      "sceneIndex": 6,
      "start": 108.374,
      "end": 112.304,
      "text": "一位客户有时还会带更复杂的信息。"
    },
    {
      "id": "s07_c02",
      "sceneIndex": 6,
      "start": 112.304,
      "end": 116.91,
      "text": "比如最近一笔订单可以继续放成一个小字典。"
    },
    {
      "id": "s07_c03",
      "sceneIndex": 6,
      "start": 116.91,
      "end": 120.443,
      "text": "这个小字典再放进客户字典里。"
    },
    {
      "id": "s07_c04",
      "sceneIndex": 6,
      "start": 120.443,
      "end": 127.821,
      "text": "基础阶段先掌握一层字典和列表；遇到接口数据时，再逐步处理嵌套。"
    },
    {
      "id": "s08_c01",
      "sceneIndex": 7,
      "start": 128.184,
      "end": 132.318,
      "text": "写检查规则之前，先统一客户结构。"
    },
    {
      "id": "s08_c02_1",
      "sceneIndex": 7,
      "start": 132.318,
      "end": 140.13,
      "text": "一位客户有哪些字段，哪些字段必须有，哪些字段可以为空，哪些字段有默认"
    },
    {
      "id": "s08_c02_2",
      "sceneIndex": 7,
      "start": 140.13,
      "end": 142.658,
      "text": "值，这些都应该写清楚。"
    },
    {
      "id": "s08_c03",
      "sceneIndex": 7,
      "start": 142.658,
      "end": 150.239,
      "text": "很多脚本混乱，不是因为语法难，而是因为一开始没有把数据结构约定好。"
    },
    {
      "id": "s09_c01",
      "sceneIndex": 8,
      "start": 150.61,
      "end": 157.163,
      "text": "列表和字典解决的是同一个核心问题：让表格数据进入规则。"
    },
    {
      "id": "s09_c02_1",
      "sceneIndex": 8,
      "start": 157.163,
      "end": 165.445,
      "text": "一行客户用字典保存，多行客户用列表保存，字段名保留业务含义，默认值处"
    },
    {
      "id": "s09_c02_2",
      "sceneIndex": 8,
      "start": 165.445,
      "end": 167.394,
      "text": "理可接受的缺失。"
    },
    {
      "id": "s09_c03",
      "sceneIndex": 8,
      "start": 167.394,
      "end": 172.027,
      "text": "这套结构稳定之后，下一步就可以写条件判断。"
    }
  ],
  "voice": {
    "name": "zh-CN-XiaoxiaoNeural",
    "rate": "-8%",
    "pitch": "-6Hz"
  }
};

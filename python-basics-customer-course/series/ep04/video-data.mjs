export default {
  id: "ep04",
  no: "EP04",
  title: "列表、字典和表格行",
  subtitle: "一行、多行、字段名怎样在代码里对应",
  status: "planned",
  scenes: [
    {
      id: "record",
      chapter: "真实问题",
      title: "表格不是一整块，而是一行一行的记录",
      visual: "table-split",
      nodes: ["一行客户", "多个字段", "多行记录"],
      narration: [
        "客户发来的表格看起来是一整块，但程序处理时，通常会把它拆成一行一行的记录。",
        "每一行代表一位客户，每一列代表一个字段。",
        "Python 里最常见的表达方式，是用字典保存一行，用列表保存多行。"
      ]
    },
    {
      id: "dict-row",
      chapter: "一行客户",
      title: "字典让字段名和字段值绑在一起",
      visual: "dictionary",
      code: ["customer = {", "    \"name\": \"李雷\",", "    \"phone\": \"13800000001\",", "    \"city\": \"上海\"", "}"],
      narration: [
        "一行客户可以写成一个字典。",
        "字典里每一项都有一个字段名和一个字段值。",
        "字段名让代码可读。看到 customer 方括号里的 city，不用猜第三列是什么。"
      ]
    },
    {
      id: "key-access",
      chapter: "取字段",
      title: "用 key 拿到想要的值",
      visual: "focus",
      code: ["customer[\"phone\"]", "customer[\"source\"]"],
      narration: [
        "有了字典，取值就可以围绕字段名进行。",
        "customer 方括号里的 phone 表示从这位客户的数据里取手机号。",
        "这种写法非常贴近业务语言。"
      ]
    },
    {
      id: "list",
      chapter: "多位客户",
      title: "列表保存一批记录",
      visual: "list",
      nodes: ["客户 1", "客户 2", "客户 3"],
      narration: [
        "一张客户表通常有很多行。多行客户可以放进列表。",
        "列表像一个有顺序的盒子。第一位客户是一张字典，第二位客户也是一张字典。",
        "放进 customers 之后，程序就能从第一位走到最后一位。"
      ]
    },
    {
      id: "index",
      chapter: "列表顺序",
      title: "索引能取位置，但业务更依赖字段名",
      visual: "code",
      code: ["first_customer = customers[0]", "first_name = first_customer[\"name\"]"],
      narration: [
        "列表可以按位置取值。customers 方括号里的零是第一位客户。",
        "不过业务规则通常不应该依赖第几位客户，而是依赖这位客户的哪个字段。",
        "位置负责顺序，字段名负责含义。"
      ]
    },
    {
      id: "safe-get",
      chapter: "安全取值",
      title: "字段可能不存在，默认值能保护脚本",
      visual: "compare",
      left: ["customer[\"level\"]", "缺字段时报错"],
      right: ["customer.get(\"level\", \"普通\")", "缺字段给默认值"],
      narration: [
        "客户表并不总是规整。",
        "直接取一个不存在的字段，程序会报错。用 get 可以在字段缺失时给一个默认值。",
        "默认值不是为了掩盖问题，而是为了让脚本在可接受的缺失范围内继续运行。"
      ]
    },
    {
      id: "nested",
      chapter: "嵌套结构",
      title: "复杂信息可以继续放进字典",
      visual: "nested",
      nodes: ["客户", "最近订单", "金额", "状态"],
      narration: [
        "一位客户有时还会带更复杂的信息。",
        "比如最近一笔订单可以继续放成一个小字典。这个小字典再放进客户字典里。",
        "基础阶段先掌握一层字典和列表；遇到接口数据时，再逐步处理嵌套。"
      ]
    },
    {
      id: "template",
      chapter: "结构模板",
      title: "先统一结构，再写检查规则",
      visual: "table",
      headers: ["字段", "类型", "必填"],
      rows: [["name", "str", "是"], ["phone", "str", "是"], ["city", "str", "否"], ["level", "str", "否"]],
      narration: [
        "写检查规则之前，先统一客户结构。",
        "一位客户有哪些字段，哪些字段必须有，哪些字段可以为空，哪些字段有默认值，这些都应该写清楚。",
        "很多脚本混乱，不是因为语法难，而是因为一开始没有把数据结构约定好。"
      ]
    },
    {
      id: "close",
      chapter: "收束",
      title: "列表和字典把表格变成了规则入口",
      visual: "flow",
      nodes: ["表格", "字典", "列表", "规则"],
      narration: [
        "列表和字典解决的是同一个核心问题：让表格数据进入规则。",
        "一行客户用字典保存，多行客户用列表保存，字段名保留业务含义，默认值处理可接受的缺失。",
        "这套结构稳定之后，下一步就可以写条件判断。"
      ]
    }
  ]
};


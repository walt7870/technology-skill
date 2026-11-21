import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const TEMPLATE = path.join(ROOT, "tools", "episode-template");

const episodes = [
  [5, "基础数据类型：文本、数字、布尔值和空值", "基础数据类型", "一段输入为什么有时能相加，有时只能拼接", ["文本 str", "数值 int / float", "判断 bool", "空值 None"], "类型决定对象可以做什么；不要只看表面长相，要看真实类型。", "age = 18\nname = 'Ada'\nactive = True\nscore = None", "同样的 18、'18' 和 18.0 不是同一类对象，运算规则也不同。", "把输入得到的文本当数字相加，往往得到拼接结果或类型错误。", "None 表示尚未得到值，不等于空字符串、0 或 False。", "运行时用 type(value) 确认类型；类型不确定时先转换再计算。", "EP06 的列表、元组、字典和集合"],
  [6, "容器类型：列表、元组、字典和集合", "容器类型", "多条数据放在一起时，到底该选哪一种容器", ["列表 list", "元组 tuple", "字典 dict", "集合 set"], "容器的区别不在名字，而在是否有顺序、是否允许重复、怎样查找和能不能修改。", "users = ['Ada', 'Lin']\nconfig = {'port': 8000}\ntags = {'python', 'ai'}", "列表按位置取值，字典按键取值，集合适合去重，元组适合表达固定的一组值。", "为了省事把所有数据都塞进列表，后面会丢掉字段名、重复控制和约束。", "容器嵌套时先画出数据结构；别只盯最外层的方括号或花括号。", "根据访问方式选容器：位置、键、去重或固定结构。", "EP07 的条件判断"],
  [7, "条件判断：让程序按规则选择路径", "条件判断", "订单是否发货、用户是否有权限，程序怎么做出不同选择", ["布尔表达式", "if / elif / else", "比较运算", "短路逻辑"], "条件判断把事实变成 True 或 False，再让程序沿着对应分支继续执行。", "score = 82\nif score >= 60:\n    result = '通过'\nelse:\n    result = '未通过'", "条件写的是规则而不是自然语言；缩进决定哪些代码属于同一个分支。", "把多个条件拆成互相矛盾的 if，结果可能被后面的分支覆盖。", "复杂规则要把条件命名，先验证每个布尔值，再组合 and、or、not。", "先打印条件值和输入，再检查分支顺序与边界值。", "EP08 的循环与迭代"],
  [8, "循环与迭代：批量处理数据的基本方式", "循环与迭代", "一百条数据难道要写一百次同样的代码吗", ["for", "while", "range", "可迭代对象"], "循环不是重复敲代码，而是让同一个动作依次作用在一组数据上。", "names = ['Ada', 'Lin', 'Mia']\nfor name in names:\n    print(name)", "for 从可迭代对象依次取出元素；while 则在条件仍为真时持续执行。", "while 忘记更新条件会造成死循环；循环里修改正在遍历的列表也容易漏数据。", "批量任务先明确输入集合、每次处理的元素和结束条件。", "遇到循环问题，先打印当前元素和计数器，确认每一步是否如预期推进。", "EP09 的字符串处理"],
  [9, "字符串处理：文本为什么是 Python 的强项", "字符串处理", "一条用户消息如何拆分、清洗、查找并重新组织", ["索引与切片", "查找与替换", "split / join", "f-string"], "字符串是一段有顺序的文本；处理文本时要先想清楚输入格式和输出格式。", "text = 'Ada,Python,AI'\nparts = text.split(',')\nmessage = f'共 {len(parts)} 项'", "切片取得局部文本，split 把文本拆开，join 把多个片段按规则合回去。", "把字符串当可变列表原地修改会失败；每次处理通常返回一个新字符串。", "外部文本要考虑空格、大小写、编码和异常格式，不要假设输入永远干净。", "先打印 repr(text) 看清不可见字符，再逐步验证处理链。", "EP10 的函数"],
  [10, "函数：把重复逻辑变成可复用动作", "函数", "同一段校验逻辑出现三次，怎样只维护一份", ["def", "参数", "返回值", "作用域"], "函数给一段逻辑起名字，明确它需要什么输入，又会给调用者什么结果。", "def normalize(name):\n    return name.strip().title()\n\nprint(normalize(' ada '))", "参数是函数的输入接口，return 把结果交回去；没有 return 的函数默认返回 None。", "函数既打印又返回，调用者很难复用；参数过多也说明职责可能过杂。", "把函数写成小而完整的动作，名称描述结果而不是内部步骤。", "先用最小输入调用函数，分别检查参数、局部变量和返回值。", "EP11 的模块与包"],
  [11, "模块与包：脚本变多后怎么组织代码", "模块与包", "一个文件越来越长，代码应该从哪里拆开", ["模块", "包", "import", "入口文件"], "模块是一个 Python 文件，包是一组可组织的模块；import 让代码能复用别处的定义。", "project/\n  app.py\n  helpers.py\n\nfrom helpers import format_name", "拆分时按职责组织：业务规则、数据访问、命令入口各自放在容易定位的地方。", "循环导入通常不是语法小问题，而是两个模块职责相互缠绕。", "包内导入要保持稳定的方向，入口文件只负责组装，不堆业务细节。", "遇到导入失败，先确认当前工作目录、包结构和实际导入路径。", "EP12 的标准库"],
  [12, "标准库：安装完 Python 就自带哪些工具", "标准库", "不装第三方库，Python 能不能直接处理路径、时间和 JSON", ["pathlib", "datetime", "json", "logging"], "标准库是 Python 随解释器提供的工具集合，覆盖文件、时间、数据格式、网络和调试等常见问题。", "from pathlib import Path\nimport json\n\nconfig = json.loads('{\"port\": 8000}')", "选择标准库先看问题本身：路径用 pathlib，结构化数据用 json，运行记录用 logging。", "为了一个简单需求就引入很重的第三方依赖，会增加安装、升级和维护成本。", "标准库解决通用能力，第三方库解决更专门或更高层的能力。", "查模块文档时先看输入、返回值和异常，再写到业务代码里。", "EP13 的文件读写"],
  [13, "文件读写：程序如何和文本、CSV、JSON 交换数据", "文件读写", "程序运行结束后，怎样把结果留下并在下次继续使用", ["路径", "编码", "上下文管理", "CSV / JSON"], "文件读写是程序和外部世界交换数据的基础；路径、编码和关闭时机都属于这件事。", "from pathlib import Path\nPath('notes.txt').write_text('hello', encoding='utf-8')", "with 会在使用结束后关闭文件；JSON 适合结构化对象，CSV 常用于表格数据交换。", "默认编码和相对路径在不同电脑上可能不同，导致乱码或找不到文件。", "重要数据写入前要明确目录、编码和覆盖策略，必要时先写临时文件再替换。", "排查时打印绝对路径，检查文件是否真的存在以及内容编码是什么。", "EP14 的异常处理"],
  [14, "异常处理：程序出错时怎样恢复、记录和上抛", "异常处理", "文件不存在或网络超时，程序是直接崩溃还是给出可理解的结果", ["try", "except", "else / finally", "raise"], "异常不是要被藏起来的噪声，而是程序用来报告非正常情况的通道。", "try:\n    value = int(text)\nexcept ValueError:\n    value = 0", "try 放可能失败的最小代码块，except 只捕获你能真正处理的异常。", "用裸 except 吞掉所有错误，会把编程错误也伪装成正常结果。", "能恢复就给出替代路径，不能恢复就保留上下文并向上抛出。", "日志里记录输入、异常类型和堆栈；不要只打印“出错了”。", "EP15 的面向对象"],
  [15, "面向对象入门：类和对象到底解决什么", "面向对象", "同类数据和行为总是一起出现时，怎样让代码更贴近业务对象", ["class", "实例", "属性", "方法"], "类定义一种对象的结构和行为，实例则是这个结构在运行时创建出的具体对象。", "class Account:\n    def __init__(self, name):\n        self.name = name", "属性保存对象状态，方法表达对象能做什么；self 指向当前正在工作的实例。", "为所有事情都建类会增加层级；简单的数据转换用函数往往更直接。", "当数据和操作它的规则长期绑定时，再用类把边界收起来。", "先区分类、实例和属性；打印实例状态，观察方法是否改了预期对象。", "EP16 的数据模型与协议"],
  [16, "数据模型与常用协议：为什么对象能像列表一样工作", "数据模型", "为什么有的对象能被 for 遍历、能用 len、还能直接调用", ["__iter__", "__len__", "__call__", "协议"], "Python 的很多能力来自约定好的特殊方法；实现相应协议，对象就能参与对应语法。", "class Batch:\n    def __len__(self):\n        return 3", "len(x) 会寻找 __len__，for 会依赖迭代协议；这让不同对象可以用统一方式协作。", "只为了显得高级就实现大量特殊方法，会让对象行为难以预测。", "先遵循常见容器和函数的直觉：可迭代就能遍历，有长度就能取 len。", "读文档时从“这个语法会调用哪个协议”反推对象需要实现什么。", "EP17 的虚拟环境和依赖"],
  [17, "虚拟环境和依赖：为什么项目不能混着装库", "虚拟环境和依赖", "两个项目需要同一个库的不同版本，怎样不让它们互相打架", ["venv", "pip", "requirements", "版本约束"], "虚拟环境把一个项目使用的解释器和第三方包隔离起来，避免全局安装互相污染。", "python -m venv .venv\nsource .venv/bin/activate\npip install requests", "激活环境后，python 和 pip 都应指向项目自己的 .venv；依赖清单记录可重建的版本集合。", "直接用系统 Python 安装依赖，过一段时间就很难知道某个项目到底依赖什么。", "每个项目从创建时就建立虚拟环境，依赖变动同步写入清单。", "排查安装问题时先看 which python、python -m pip --version 和当前环境路径。", "EP18 的第三方库生态"],
  [18, "第三方库生态：Python 为什么特别适合扩展", "第三方库生态", "标准库之外，数十万个包如何被发现、安装和可靠使用", ["PyPI", "包版本", "维护者", "依赖树"], "第三方库让 Python 能快速进入 Web、数据、自动化和 AI 等专业领域，但每个依赖都带来维护责任。", "python -m pip install httpx\npython -m pip show httpx", "安装包只是开始，还要看文档、版本兼容性、许可证、更新频率和它带来的间接依赖。", "只看下载量就盲目引库，可能引入不再维护、权限过大或与现有版本冲突的组件。", "优先选择文档清晰、维护活跃、用途明确的库；能用标准库解决就别额外加包。", "遇到依赖冲突，先固定复现环境，再查看依赖树和版本要求。", "EP19 的 Web 框架生态"],
  [19, "Web 框架生态：Python 怎样进入后端和接口服务", "Web 框架生态", "浏览器发来一个请求，Python 服务怎样接住、处理并返回结果", ["路由", "请求与响应", "Flask / Django / FastAPI", "部署"], "Web 框架把 HTTP 请求映射到 Python 代码，再把处理结果组织成 HTML、JSON 或其他响应。", "from fastapi import FastAPI\napp = FastAPI()\n\n@app.get('/health')\ndef health():\n    return {'ok': True}", "路由决定请求去哪，处理函数执行业务逻辑，响应把结果和状态码交回客户端。", "把数据库、鉴权和业务规则全塞进路由函数，服务很快会失去可维护性。", "框架只是入口层；可靠服务还需要配置、日志、测试、数据库连接和部署策略。", "排查接口先看请求路径、方法、状态码、输入和服务端日志。", "EP20 的数据分析生态"],
  [20, "数据分析生态：Python 怎样处理表格与分析", "数据分析生态", "一张几十万行的表格，如何从原始数据走到可解释的结论", ["NumPy", "pandas", "Matplotlib", "数据清洗"], "数据分析通常经历读取、清洗、转换、计算和可视化；Python 生态把这些步骤连接得很紧密。", "import pandas as pd\ndf = pd.read_csv('sales.csv')\nsummary = df.groupby('city')['amount'].sum()", "pandas 用表格结构表达数据，NumPy 提供高效数值计算，图表帮助发现趋势和异常。", "跳过缺失值、单位和时间范围检查，图表再漂亮也可能得出错误结论。", "先定义指标和数据口径，再做清洗；保留可重复运行的数据处理步骤。", "检查数据形状、列类型、缺失值和极端值，再相信最终图表。", "EP21 的 AI 生态"],
  [21, "为什么 AI 领域大量使用 Python", "Python 与 AI", "训练模型、处理数据和把能力接入产品，为什么很多团队都选择 Python", ["数值计算", "机器学习框架", "实验效率", "服务集成"], "Python 在 AI 中的价值不只是语法简单，而是数据、研究框架、推理服务和工程工具能连成完整链路。", "import numpy as np\nx = np.array([1, 2, 3])\nprint(x.mean())", "底层高性能计算常由 C、C++ 或 GPU 完成，Python 负责组织实验、表达模型和连接业务系统。", "把 Python 的易用性误解成不需要工程能力，会在数据、性能、测试和部署阶段付出代价。", "AI 项目要同时管理数据版本、模型版本、提示词、配置和观测信息。", "遇到模型效果或速度问题，先分清瓶颈在数据、算法、推理还是服务调用。", "EP22 的大模型应用基础"],
  [22, "大模型应用基础：一次模型调用里到底发生了什么", "大模型应用", "用户输入一句话，应用怎样把它变成一次可控的模型调用", ["API", "提示词", "上下文", "响应解析"], "大模型应用的最小链路是：整理输入，构造上下文，调用模型，再把返回结果变成用户可用的输出。", "messages = [\n  {'role': 'user', 'content': question}\n]\n# client.responses.create(...) ", "提示词定义任务和约束，上下文提供必要资料，响应解析决定结果能否安全地进入后续流程。", "把用户输入原样拼进高权限提示词，或把模型输出直接执行，都会带来质量和安全风险。", "模型输出是概率结果，应用需要校验、超时、重试、限流和明确的失败提示。", "调试时记录请求摘要、模型版本、耗时和输出结构，注意不要记录敏感内容。", "EP23 的 AI 应用工程化"],
  [23, "AI 应用工程化：一个能落地的小工具还需要什么", "AI 应用工程化", "从一次能跑的模型调用，到真正能给别人使用，中间还缺哪些结构", ["配置", "工具调用", "日志", "兜底"], "工程化的目标不是把代码写复杂，而是让模型调用在真实输入、失败和变化面前仍然可控。", "def answer(question, client):\n    try:\n        return call_model(question, client)\n    except TimeoutError:\n        return '服务暂时不可用'", "配置管理模型和密钥，日志帮助追踪调用，兜底处理失败，工具调用把模型输出连接到受控能力。", "把密钥写进代码、没有超时重试、没有观测记录，演示能跑也很难长期维护。", "先建立最小闭环：输入校验、调用封装、结果校验、日志和用户可理解的失败路径。", "问题出现时按请求 ID 追踪配置、提示词版本、工具调用和最终响应。", "EP24 的学习路线"],
  [24, "学完之后怎么走：从 Python 基础到自己的方向", "学习路线", "基础语法已经看懂，下一步该往 Web、数据、自动化还是 AI 继续", ["项目驱动", "方向选择", "作品集", "持续迭代"], "Python 基础不是终点，它是一套可迁移的编程能力；真正的方向要靠做项目时遇到的问题来选择。", "方向 = ['自动化', 'Web', '数据', 'AI']\nfor item in 方向:\n    print(item)", "自动化强调脚本和接口，Web 强调服务和数据库，数据强调清洗与分析，AI 强调模型调用和工程闭环。", "只不停看新教程而不做小项目，会让知识停留在“好像懂了”的阶段。", "选一个能在两周内交付的小题目，写清输入、输出、边界和复盘记录。", "项目卡住时回到基础：数据结构、函数、异常、模块、环境和日志通常就是排查入口。", "从一个真实问题开始，持续迭代自己的 Python 项目"],
];

function visual(kind, items, code = "") {
  return { kind, items, code };
}

function makeScenes([number, title, shortTitle, opening, concepts, mechanism, code, example, mistake, boundary, debug, next]) {
  const rows = [
    ["opening", "开场", opening, "这件事为什么值得学", `很多 Python 代码的问题，不是语法不会写，而是没有先弄清楚：${opening}。这一集围绕这个真实场景，建立一套可以直接用来读代码和排查问题的判断方式。你会先看到它在 Python 基础里的位置，再拆开关键概念、一个最小例子、容易踩的坑和实际边界。`, visual("cards", concepts)],
    ["map", "地图", `${shortTitle}解决什么`, "先建立全局地图", `${shortTitle}不是孤立知识点。它和 ${concepts.join("、")} 有关系，但每个词回答的问题不同。先把这些角色分开，后面的规则和例子才不会混在一起。真正要掌握的不是记住术语，而是知道面对一段代码时，应该先看什么，再看什么。`, visual("flow", concepts)],
    ["concept-a", concepts[0], `${concepts[0]}：先看它负责什么`, "概念要落到行为", `${concepts[0]} 是这件事的第一个支点。${mechanism} 当代码运行时，不同类型的数据、语句或工具会按照各自的规则协作；看清角色，才能解释输出为什么是现在这个样子。`, visual("cards", [concepts[0], "输入", "规则", "结果"])],
    ["concept-b", concepts[1], `${concepts[1]}：规则从哪里来`, "不要只背写法", `${concepts[1]} 让我们看到，Python 的便利来自一套明确的约定，而不是某种神秘的自动处理。${mechanism} 这也是读文档、读报错和读别人的代码时最有用的角度。`, visual("cards", [concepts[1], concepts[2], concepts[3]])],
    ["mechanism", "机制", "把规则连成一条链", "输入如何变成结果", `把过程连起来看：先识别输入和当前状态，再根据 ${concepts.join("、")} 的规则处理，最后得到一个可以继续使用的结果。${mechanism} 这条链里任何一步理解错了，后面看似合理的输出都可能偏离预期。`, visual("flow", ["输入", concepts[0], concepts[1], "结果"])],
    ["example", "例子", "用一段最小代码验证", "先让现象出现", `看一个尽量小的例子。\n${example}\n\n${mechanism} ${example} 不必急着扩展成完整项目；先把每一行的输入、状态和输出讲清楚，才能确认自己理解的是行为，而不是恰好记住了写法。`, visual("code", [], code)],
    ["mistake", "误区", "最常见的误解是什么", "错误通常发生在假设里", `常见问题是：${mistake} 这类错误往往不会在第一眼就暴露，因为代码可能仍然能运行，只是结果逐渐偏离目标。解决它的关键不是多加几层补丁，而是回到数据、规则和边界，确认每一步到底承诺了什么。`, visual("cards", ["看输入", "看规则", "看边界", "看结果"])],
    ["boundary", "边界", "什么时候要换一种处理方式", "基础规则也有适用范围", `${boundary} 所以基础语法解决的是表达问题，真实工程还需要配合模块划分、测试、日志、配置或合适的第三方工具。先把最小规则用对，再决定是否值得增加复杂度。`, visual("flow", ["最小需求", "基础能力", "工程约束", "选择方案"])],
    ["debug", "排查", "遇到问题时从哪里开始看", "让猜测变成证据", `${debug} 这是一种通用的 Python 排查顺序：先缩小问题，再观察真实值，最后确认规则。比起直接修改多处代码，这样更容易留下可复现的证据，也更能避免把偶然修好当成真正理解。`, visual("cards", ["复现", "观察", "定位", "验证"])],
    ["conclusion", "结论", "这一集要留下什么", "把知识接到下一步", `关于 ${shortTitle}，这一集留下三件事：第一，${concepts[0]} 解决的是一个明确的问题；第二，${mechanism} 第三，代码出问题时先检查输入、规则和边界。掌握这些，你就不只是会照着写，而是能解释代码为什么这样工作。下一集继续进入 ${next}。`, visual("cards", [concepts[0], concepts[1], "规则", "边界"])]
  ];
  return rows.map(([id, nav, sceneTitle, kicker, text, diagram]) => ({ id, nav, title: sceneTitle, kicker, text, diagram }));
}

function markdown(number, title, scenes) {
  return `# EP${String(number).padStart(2, "0")}｜${title}\n\n## 视频定位\n\n- 系列：Python 基础全景课：从语言本身到生态应用\n- 时长目标：4 至 6 分钟\n- 声线：\`zh-CN-YunjianNeural\`，\`rate=-8%\`，\`pitch=-10Hz\`。\n- 状态：built script，local-only。\n\n${scenes.map((scene, index) => `## ${String(index + 1).padStart(2, "0")}｜${scene.title}\n\n视觉关键词：${scene.diagram.kind === "code" ? "最小可运行代码" : scene.diagram.items.join("、")}。\n\n${scene.text}`).join("\n\n")}`;
}

function storyboard(number, title, scenes) {
  return `# EP${String(number).padStart(2, "0")} 分镜｜${title}\n\n- 风格：沿用深墨绿、灰白、金色强调的技术科普画面；字幕保留在底部安全区。\n- 节奏：开场提出真实现象，随后给出地图、机制、最小例子、误区、边界与排查入口。\n\n| 场景 | 标题 | 画面 | 讲解重点 |\n| ---: | --- | --- | --- |\n${scenes.map((scene, index) => `| ${String(index + 1).padStart(2, "0")} | ${scene.title} | ${scene.diagram.kind === "code" ? "代码窗口" : scene.diagram.items.join(" / ")} | ${scene.kicker} |`).join("\n")}\n`;
}

for (const row of episodes) {
  const [number, title, shortTitle] = row;
  const ep = `ep${String(number).padStart(2, "0")}`;
  const dir = path.join(ROOT, ep);
  const full = path.join(dir, "full");
  const scenes = makeScenes(row);
  mkdirSync(dir, { recursive: true });
  if (!existsSync(full)) cpSync(TEMPLATE, full, { recursive: true });
  else cpSync(path.join(TEMPLATE, "tools"), path.join(full, "tools"), { recursive: true, force: true });
  writeFileSync(path.join(dir, "script.md"), markdown(number, title, scenes) + "\n", "utf8");
  writeFileSync(path.join(dir, "storyboard.md"), storyboard(number, title, scenes), "utf8");
  writeFileSync(path.join(full, "episode-spec.json"), JSON.stringify({ number, title, shortTitle, scenes }, null, 2) + "\n", "utf8");
  const html = readFileSync(path.join(TEMPLATE, "index.html"), "utf8")
    .replaceAll("__EP_NUMBER__", String(number).padStart(2, "0"))
    .replaceAll("__EP_TITLE__", title)
    .replaceAll("__EP_SHORT_TITLE__", shortTitle);
  writeFileSync(path.join(full, "index.html"), html, "utf8");
  writeFileSync(path.join(full, "hyperframes.json"), JSON.stringify({ name: `python-basics-v2-${ep}-full`, entry: "index.html", width: 1920, height: 1080, fps: 30 }, null, 2) + "\n", "utf8");
}

console.log(JSON.stringify({ created: episodes.map(([number]) => `ep${String(number).padStart(2, "0")}`) }, null, 2));

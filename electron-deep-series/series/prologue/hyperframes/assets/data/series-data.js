window.__EPISODE = {
  code: 'PROLOGUE',
  badge: 'BASIC USE',
  nav: ['能做什么', '启动窗口', '加载页面', '读取文件', '打包应用', '继续学习'],
  scenes: {
    S01: {title: '把网页界面变成\n<em>可操作的桌面应用</em>', lead: 'DeskLab：显示页面、读取本地示例文档、生成可双击启动的应用。', groups: [['界面','Markdown 标题与内容区'],['动作','点击“打开示例文档”'],['结果','页面显示本地 Markdown'],['交付','生成 DeskLab.app']], foot: '先看结果：界面仍是网页，窗口、文件与打包由 Electron 接到系统'},
    S02: {title: '一条命令，\n启动<em>第一个窗口</em>', lead: 'package.json 把 start 指向 electron .，Electron 从 main.js 开始运行。', groups: [['终端','$ npm run start'],['执行结果','> electron .'],['入口','package.json\n→ main.js'],['可见结果','桌面上出现\nDeskLab 窗口']], foot: '先改一次页面标题、重新运行，确认网页代码已经在桌面窗口内生效'},
    S03: {title: 'Main 创建窗口，\nRenderer<em>显示页面</em>', lead: 'Main 申请 BrowserWindow，再让窗口加载 index.html。', groups: [['Main 代码','app.whenReady()'],['窗口代码','new BrowserWindow()'],['页面代码',"loadFile('index.html')"],['可见结果','Renderer 显示\nHTML 页面']], foot: '没有窗口，先看 Main；有窗口但空白，再看 Renderer 与页面文件'},
    S04: {title: '按钮不碰磁盘，\n通过<em>受控接口</em>读取', lead: '页面只发起请求，Preload 转交，Main 决定是否读取文件。', groups: [['页面动作','openDemoFile()'],['桥接接口','window.deskLab'],['本地动作','读取 demo.md'],['可见结果','内容区更新\n为 Markdown 文本']], foot: '这一条方向足够入门：按钮 → Preload → Main → 页面结果'},
    S05: {title: '开发能跑之后，\n打成<em>桌面产物</em>', lead: 'Package 把应用代码和 Electron 运行时放进目标平台目录。', groups: [['开发运行','$ npm run start'],['打包命令','$ npm run package'],['生成目录','out/DeskLab-...'],['可见结果','DeskLab.app\n可双击启动']], foot: 'start、package、make 是三种不同阶段：运行、应用目录、分发格式'},
    S06: {title: '先完成这个闭环，\n再进入<em>工程细节</em>', lead: '页面、窗口、受控本地操作、打包产物，是整套系列的共同起点。', groups: [['做','改标题并运行'],['看','点击读取示例文档'],['找','打开 out 中的产物'],['学','EP01 → EP03 → EP05']], foot: '基础不是背 API：知道每一步由哪层执行、结果落在哪里'}
  }
};

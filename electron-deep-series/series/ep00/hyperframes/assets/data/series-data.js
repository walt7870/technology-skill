window.__EPISODE = {
  code: 'EP00',
  badge: 'SERIES MAP',
  nav: ['整体问题', '交付对象', '运行链', '产物链', '信任链', '学习路径'],
  scenes: {
    S01: {title: '十个主题，组成一条\n<em>桌面交付链</em>', lead: '从代码到用户机器，必须同时成立的工程边界。', groups: [['运行时','启动 / 多进程'],['能力边界','安全 / 生命周期'],['交付产物','打包 / ASAR / ABI'],['发布信任','签名 / 更新'],['运行观测','性能 / 定位']], foot: 'DeskLab：同一个应用，逐段留下可验证证据'},
    S02: {title: '交付物不是网页，\n而是<em>平台应用</em>', lead: '代码、运行时、二进制、资源与发布元数据共同进入产物。', groups: [['Web 代码','HTML · CSS · JavaScript'],['Electron 运行时','Chromium · Node.js · APIs'],['平台对象','可执行文件 · Helpers'],['发布材料','签名 · 版本 · 更新元数据']], foot: '异常先归层：启动、导航、安装、升级与性能不是同一类问题'},
    S03: {title: '<em>EP01–EP04</em>：应用怎样运行', lead: '先把窗口、进程、权限和生命周期放进同一张图。', groups: [['EP01','OS → Main → BrowserWindow → Renderer'],['EP02','Main · Renderer · GPU · Network'],['EP03','Preload 桥接 · IPC 校验 · 最小权限'],['EP04','ready · close · activate · 退出策略']], foot: '证据：事件顺序、PID、IPC 调用与生命周期状态'},
    S04: {title: '<em>EP05–EP07</em>：代码怎样成为产物', lead: '源码之外的目录、归档与二进制，决定打包态是否能运行。', groups: [['EP05','应用 bundle · 运行时 · 依赖'],['EP06','app.asar · asarUnpack · 真实路径'],['EP07','Node ABI · CPU 架构 · .node 加载']], foot: '证据：目录树、ASAR 内容、解包规则与加载日志'},
    S05: {title: '<em>EP08–EP10</em>：怎样可信地交付', lead: '系统信任、版本迁移与运行数据，决定用户是否稳定使用。', groups: [['EP08','代码签名 · 公证 · 完整性'],['EP09','版本比较 · feed · 下载 · 替换'],['EP10','启动 · 内存 · CPU · 任务归因']], foot: '证据：签名校验、更新元数据和各进程性能样本'},
    S06: {title: '按边界学习，\n按<em>证据排查</em>', lead: '每一集只验证一个环节，但始终保留它与上下游的关系。', groups: [['第一步','入口与窗口'],['第二步','进程与权限'],['第三步','产物与二进制'],['第四步','信任与更新'],['第五步','性能与归因']], foot: '下一集：从 EP01 的启动链开始，逐段展开这条路线'}
  }
};

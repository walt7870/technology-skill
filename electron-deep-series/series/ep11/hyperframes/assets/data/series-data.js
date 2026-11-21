window.__EPISODE = {
  code: 'EP11',
  badge: 'SERIES RECAP',
  nav: ['工程链', '运行模型', '能力边界', '产物边界', '交付信任', '性能结论'],
  scenes: {
    S01: {title: '从网页代码到\n<em>可交付桌面应用</em>', lead: '十个主题收敛为运行、边界、产物、信任与观测五层。', groups: [['运行','OS · Main · Renderer'],['边界','Preload · IPC · 生命周期'],['产物','Bundle · ASAR · ABI'],['信任','签名 · 公证 · 更新'],['观测','启动 · CPU · 内存']], foot: 'DeskLab 为每层保留一份原始证据，而不是只判断“能不能运行”'},
    S02: {title: '先归属症状，\n再读<em>运行证据</em>', lead: '入口、窗口和进程决定问题应该从哪里开始看。', groups: [['无窗口','Main 启动日志 · ready'],['导航失败','BrowserWindow · webContents'],['页面卡顿','Renderer · GPU · 网络任务'],['异常隔离','不同进程有各自的崩溃与资源边界']], foot: 'EP01–EP02：操作系统启动应用，Main 创建窗口，Renderer 承担页面'},
    S03: {title: '权限沿接口流动，\n状态沿<em>事件变化</em>', lead: 'Preload 限制能力暴露；应用事件决定窗口与资源的存续。', groups: [['Renderer','发起受控请求'],['Preload','contextBridge 最小接口'],['Main','校验输入并执行本地能力'],['Lifecycle','ready · activate · window-all-closed']], foot: 'EP03–EP04：安全和稳定都取决于边界是否明确'},
    S04: {title: '打包态才是\n<em>真正的交付对象</em>', lead: 'Bundle、ASAR 与原生模块分别回答“放在哪里、如何读取、能否加载”。', groups: [['Bundle','启动器 · Frameworks · Helpers'],['ASAR','资源归档，不等于权限隔离'],['Unpack','需要真实路径的文件留在归档外'],['Native','Electron ABI · CPU 架构 · .node']], foot: 'EP05–EP07：开发机可运行，不等于目标平台打包态可运行'},
    S05: {title: '信任不能跳过\n<em>构建顺序</em>', lead: '签名、公证和更新把一个版本可靠地交到用户机器。', groups: [['构建','目标平台产物与依赖'],['签名','内容与开发者身份绑定'],['公证','系统侧安全验证'],['更新','版本 · feed · 包 · 校验 · 替换']], foot: 'EP08–EP09：签名后修改内容，或更新元数据不匹配，都会中断证据链'},
    S06: {title: '用数据收束，\n把问题放回<em>正确边界</em>', lead: '性能数据为整条链提供最后一层验证与定位能力。', groups: [['运行异常','启动事件 · 窗口导航 · PID'],['功能异常','Preload 接口 · IPC 校验'],['打包异常','Bundle · ASAR · ABI'],['交付异常','签名 · 公证 · 更新元数据'],['性能异常','Main · Renderer · GPU · 网络时间线']], foot: 'Electron：组织 Chromium、Node.js 与系统能力，使其可交付、可验证、可维护'}
  }
};

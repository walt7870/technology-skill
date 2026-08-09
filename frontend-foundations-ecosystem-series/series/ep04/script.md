# EP04 浏览器 DevTools 技术体系：DOM、网络、运行时与性能

当前阶段：脚本与博客草稿已完成，等待真实配音、时间轴和试产成片

## 01｜本期内容：DevTools 怎么把页面问题拆成证据

这一期看 DevTools 怎么把一个页面问题拆成证据。我们会盯住同一个加载更多页面，依次看 Elements、Console、Sources、Network 和 Performance，判断按钮为什么不见、点击为什么没反应、请求为什么慢、卡顿来自哪里。上一期把 HTML、CSS、JavaScript 的职责分清了，这一期就看浏览器把这些结果放在哪些面板里。

## 02｜Elements 和 Computed 看结构与最终样式

页面里按钮还在 DOM 里，屏幕上却像没了。Elements 面板先看节点是否存在，再到 Computed 看最终样式。只要 `display:none`、`visibility:hidden`、`opacity:0`，或者布局位置出界，DOM 和视觉结果就会不一样。

把 DOM 和 Computed 放一起看，才能区分“节点没了”和“只是被样式藏住了”。如果按钮还在，事件监听也挂着，但页面看不见它，通常先查样式和布局，而不是先怀疑脚本没运行。

## 03｜Console 先暴露运行时错误

点击没反应时，先看 Console。一个 `Cannot read properties of null (reading 'textContent')`，往往说明脚本拿到的是空值；有时也只是节点选择器写错了，页面上的元素和代码里要找的元素不是同一个。

Console 还适合直接试表达式。你可以在里面输入 `document.querySelector(".load-more")`，看当前页面到底有没有那个节点；也可以直接打印数据，确认接口返回值是不是你想的那个结构。这里看到的是运行时结果，不是源码文件。

## 04｜Sources 追到代码和变量

要追到代码哪一行，就去 Sources。断点停住后，看 call stack、scope 和当前变量，知道 click 事件到底跑到了哪一步。如果有 source map，压缩后的 bundle 也能映射回源文件。

这个面板回答的是“代码怎么走到这里”。同样的异常，Console 只告诉你报错了，Sources 才能把报错拉回到具体函数、具体分支和具体输入值。排查复杂交互时，这一步最容易把“感觉”变成“位置”。

## 05｜Network 看请求、响应和缓存

Network 负责请求证据。页面加载慢、接口没回来、资源反复拉取，先看状态码、响应头、缓存命中和时间线。Network 能告诉你请求有没有发出去、服务器回了什么、等在了哪一段。

如果 `fetch` 返回 404，Console 只会看到一个失败结果；Network 才能看到真正的响应码、响应体、耗时和缓存情况。页面卡住有时不是脚本写错，而是请求慢、资源大，或者重复请求把浏览器拖慢了。

## 06｜Performance 看主线程和渲染

Performance 负责主线程和渲染证据。一次点击可能不是网络慢，而是脚本跑太久、布局反复计算、绘制堆得太多。Performance 里的 long task、flame chart、layout shift 和 paint 记录，会告诉你时间花在了哪一步。

它和 Network 不是同一类问题。Network 看的是资源和响应，Performance 看的是浏览器怎样消耗时间。如果接口已经回来，但页面还是很卡，先去看主线程上发生了什么。

## 07｜整体总结：按证据层级选面板

把顺序收回来：先 Elements 和 Computed 看结构和样式，再 Console 看运行时错误，然后 Sources 找代码和变量，接着 Network 看请求，最后 Performance 看卡顿和渲染。DevTools 不是五个散开的盒子，而是一条从现象走到证据的链。

如果页面不对，先确认它是不是被样式藏住；如果交互不对，先看 Console 有没有红错；如果请求有问题，去 Network；如果卡顿明显，去 Performance。下一期回到 HTML，先把语义和原生行为讲透。

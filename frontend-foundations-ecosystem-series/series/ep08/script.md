# EP08 CSS 布局系统：盒模型、Flex 与 Grid

当前阶段：脚本、博客、真实配音、时间轴、工程和 QA 本地生成

## 01｜布局先解决元素怎样占空间

这一期看 CSS 布局系统。我们会从盒模型开始，说明 content、padding、border、margin 怎样决定元素占用空间；再看 normal flow 里 block 和 inline 的排列；最后对比 Flexbox 和 Grid，什么时候用一维对齐，什么时候用二维网格。布局不是背属性，而是建立空间模型。

## 02｜盒模型决定元素的真实尺寸

盒模型把元素拆成 content、padding、border 和 margin。默认情况下，width 和 height 只描述 content 区域；加上 padding 和 border 后，元素实际占用会更大。很多项目会设置 box-sizing:border-box，让 width 包含 padding 和 border，这样组件尺寸更符合直觉。

## 03｜normal flow 是布局的默认起点

normal flow 是浏览器默认布局规则。block 元素通常独占一行，从上到下排列；inline 元素在行内从左到右流动，像文字一样换行。理解默认流很重要，因为 Flex、Grid、position 都是在某个局部改变排列规则，而不是让整个页面从零开始。

## 04｜Flexbox 适合一维分布和对齐

Flexbox 主要解决一维布局。容器有 main axis 和 cross axis，子项可以沿主轴分布，也可以沿交叉轴对齐。比如导航栏两端对齐、按钮组间距一致、卡片在一行里自适应宽度，这些都很适合 Flex。它擅长处理一排或一列里的空间分配。

## 05｜Grid 适合二维区域划分

Grid 主要解决二维布局。你可以同时定义 rows 和 columns，让内容落在明确的网格区域里。比如仪表盘、图片墙、页面主框架，行列关系都很重要，Grid 会比 Flex 更自然。一个简单判断是：只关心一条方向，用 Flex；同时关心行和列，用 Grid。

## 06｜position 用来脱离或偏移常规布局

position 负责特殊位置关系。relative 可以在原位置基础上偏移，也能给 absolute 子元素提供定位上下文；absolute 会脱离普通文档流；fixed 固定在视口；sticky 在滚动中切换普通和固定状态。日常页面骨架优先用 flow、Flex 和 Grid，悬浮层、角标、吸顶再考虑定位。

## 07｜布局选择取决于空间关系

这一期可以这样收：盒模型决定元素占多大，normal flow 决定默认怎么排，Flexbox 处理一维分布和对齐，Grid 处理二维区域，position 处理特殊位置关系。写布局时先画空间关系，再选工具。下一期看响应式设计，页面怎样适配不同屏幕、输入方式和设备能力。

# 浏览器导航流程：URL、DNS、HTTP、DOM 与渲染管线

这篇历史稿已经合并到当前正文：

- 当前正文：`02-browser-navigation-pipeline.md`
- 对应视频：EP02

下面保留一个最小流程图，避免旧入口完全失效。

```mermaid
flowchart LR
    old["历史稿：02-browser-navigation-rendering-pipeline.md"] --> merged{"是否继续维护？"}
    merged -->|否| canonical["转到当前正文：02-browser-navigation-pipeline.md"]
    merged -.->|需要追溯| git["查看 Git 历史或生成报告"]
```

## 说明

后续发布博客、回填视频链接和修订内容，都以 `02-browser-navigation-pipeline.md` 为准。

## 深入展开

完整内容已经迁移到当前正文，避免同一集出现两个版本。

## 排查和验证清单

- 发布前只选择当前正文。
- 如果外部平台已经引用旧文件名，需要把链接改到当前正文。
- 不要在两个文件里分别改同一集内容。

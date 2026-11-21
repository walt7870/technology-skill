# B 站本地发布准备

2026-10-04。状态 `local-draft-not-upload-ready`。本目录不是上传记录；没有稿件、BV、排期或合集 ID，没有执行平台操作。

## 已有资产

- `bilibili-metadata.draft.json`：12 集的当前标题、简介、标签、相对视频/封面路径与阻塞项。标题、标签从单集实际简介读取，不复制陈旧规划。
- `covers/ep01.png` 至 `ep12.png`：12 张 1280×720 封面，浅底、主题与简化技术关系；不是人物背书或外部文章截图。
- `covers/*.html`：可编辑封面源文件；不是视频工程。
- `covers/contact-sheet.jpg`：12 张封面联系表已查看，主题、顺序与机制关系已复核。第五集采用关键词候选 + 向量候选 → 排名融合，避免把两路搜索画成错误串行。
- `covers/cover-layout-check.json`：完整尺寸、溢出/文字区域重叠、非空图像检查与 HTML/PNG 指纹。主标题中文行高曾触发检查，修复后全部重建通过，不是忽略错误。

封面制作侧已复核，不等于用户已批准发布包装。元数据中的 coverReview 保留 pending，表示正式投稿前还需展示与确认；不是否认本轮联系表复核。
封面含合成案例提示，内容不使用“最强”“消灭幻觉”等承诺。现有分类 tid、合集 ID、发布时间、凭据来源保持未选择状态，不沿用其他课程的值。

## 重建与检查

```bash
node tools/prepare-local-publishing.mjs
RAG_MEDIA_RUNTIME=/absolute/path/to/installed/package.json \
RAG_CHROME=/absolute/path/to/chrome-headless-shell \
node tools/render-local-covers.mjs
node --test tools/test-local-publishing.test.mjs
```

命令从系列根目录执行。RAG_MEDIA_RUNTIME 指向已有、能解析 puppeteer-core 和 sharp 的运行时 package.json，不安装新全局依赖；RAG_CHROME 指向已安装浏览器。渲染器结束会关闭自己启动的浏览器。
7 项测试检查草稿不是发布、标题/标签与完整简介和当前来源一致、全部章节时间与真实场景起点一致、PNG 尺寸和融合图的输入关系；章节门禁另覆盖陈旧、缺失和非法秒数。重新生成元数据会重置投稿确认状态；重新生成封面后需再次复核联系表。

## 为什么还不能上传

十二集最终文件均存在，EP10–12已按用户先生成视频的要求完成渲染与自动/最终抽帧检查；EP12开头隐藏图示修复后重新渲染，失败首版另存。全系列完整听感、独立语义/动画验收未完成。元数据统一 `qaAccepted: false`，本地成片不视为上传就绪。直接观看见../../video-review-index.md。
业务实验中格式错误、遗漏条件与缓存错答全部保留在教学内容；客服是教学工程，不宣传生产验收通过。十二篇博客和系列导读均本地，尚无公网地址。

满足制作与 QA 门禁后，重新确认平台分类、版权/禁转载设置、封面、合集目标与发布时间。默认提交间隔草案为 90 秒，但没有生成 `dtime`，也没有可执行上传脚本。
只有得到明确发布授权，才调用系列上传工具生成当时有效的排期、展示完整预览并执行。上传后依据平台证据更新 uploaded/scheduled/published，不能从本清单推断。

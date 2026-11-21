import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const blogRoot = "/Users/niu/project/blog/docs";
const targetDir = join(blogRoot, "docs/devlanguage/python/concurrency-series");
const publishingDir = join(projectRoot, "publishing/bilibili");

mkdirSync(targetDir, { recursive: true });

const articleFiles = readdirSync(join(projectRoot, "articles"))
  .filter((name) => /^\d{2}-.*\.md$/.test(name))
  .sort();

const titleOf = (md) => {
  const first = md.split("\n").find((line) => line.startsWith("# "));
  return first ? first.replace(/^#\s+/, "").trim() : "";
};

const verificationFile = existsSync(publishingDir)
  ? readdirSync(publishingDir)
    .filter((name) => /^bilibili-platform-verification-\d{4}-\d{2}-\d{2}\.json$/.test(name))
    .sort()
    .at(-1)
  : undefined;
const platformVerification = verificationFile
  ? JSON.parse(readFileSync(join(publishingDir, verificationFile), "utf8"))
  : undefined;
const verifiedVideos = new Map((platformVerification?.episodes || []).map((episode) => [episode.ep, episode]));
const collection = platformVerification?.collection;
const verificationTime = platformVerification?.verifiedAtAsiaShanghai || "2026-08-01";

function publicVideoNoteFor(articleName) {
  const ep = `ep${articleName.slice(0, 2)}`;
  const video = verifiedVideos.get(ep);
  if (!video || !collection) {
    return [
      "> 视频入口：B站合集《Python 并发实战：从基础模型到语音工程》在 B站审核/定时发布确认后回填正式链接。",
      "> 本文为视频的工程展开版，补充代码模板、排查链路、状态字段和检查清单。",
    ].join("\n");
  }
  return [
    `> 视频入口：[B站 ${video.ep.toUpperCase()} 定时稿](${video.url})（计划公开：${video.publishAt}）。`,
    `> 对应合集：[Python 并发实战：从基础模型到语音工程](${collection.url})。`,
    "> 本文为视频的工程展开版，补充代码模板、排查链路、状态字段和检查清单。",
  ].join("\n");
}

const exampleMap = {
  "00-python-concurrency-engineering-map.md": "examples/ep00/concurrency_model_selector.py",
  "01-find-the-bottleneck-before-concurrency.md": "examples/ep01/diagnostic_probe.py",
  "04-threadpool-practice.md": "examples/ep04/threadpool_template.py",
  "05-thread-safety-shared-state.md": "examples/ep05/single_writer.py",
  "06-asyncio-event-loop-model.md": "examples/ep06/asyncio_event_loop_demo.py",
  "07-async-task-orchestration.md": "examples/ep07/async_task_orchestration.py",
  "08-sync-blocking-in-async-system.md": "examples/ep08/async_to_thread_boundary.py",
  "09-processpool-cpu-bound-work.md": "examples/ep09/processpool_cpu_template.py",
  "10-producer-consumer-task-queue.md": "examples/ep10/bounded_pipeline.py",
  "11-rate-limit-backpressure-retry.md": "examples/ep11/async_rate_limit_retry.py",
  "12-file-batch-checkpoint.md": "examples/ep12/file_batch_checkpoint.py",
  "13-audio-transcode-preprocess.md": "examples/ep13/ffmpeg_command_pool.py",
  "14-asr-tts-api-concurrency.md": "examples/ep14/asr_api_task_table.py",
  "15-local-model-gpu-inference.md": "examples/ep15/gpu_batch_queue.py",
  "16-realtime-audio-pipeline.md": "examples/ep16/realtime_audio_pipeline.py",
  "17-observability-benchmark.md": "examples/ep17/concurrency_benchmark.py",
  "18-gil-free-threading-future.md": "examples/ep18/runtime_decision_table.py",
};

function makePublicArticle(name) {
  const source = readFileSync(join(projectRoot, "articles", name), "utf8");
  const title = titleOf(source);
  const withoutLocalMeta = source
    .replace(/^> 对应视频：([^\n]+)\n(?:> 本地视频：[^\n]*\n)?(?:> 备用样片：[^\n]*\n)?(?:> 本地脚本：[^\n]*\n)?(?:> 最后核验：[^\n]*\n)?/m, (match, video) => `> 对应视频：${video}\n${publicVideoNoteFor(name)}\n> 最后核验：${verificationTime}\n`)
    .replace(/`output\/ep\d{2}(?:-[^`]+)?\.mp4`/g, "B站视频链接发布后回填")
    .replace(/`ep\d{2}\/script\.md`/g, "创作脚本归档")
    .replace(/完整示例见：\n\n`examples\/[^`]+`\n\n运行：\n\n```bash\npython3 examples\/[^`]+\.py\n```/g, "下方保留可直接阅读的示例代码。")
    .replace(/完整示例见：\n\n`examples\/[^`]+`/g, "下方保留可直接阅读的示例代码。");

  const examplePath = exampleMap[name];
  let exampleBlock = "";
  if (examplePath) {
    const code = readFileSync(join(projectRoot, examplePath), "utf8").trimEnd();
    exampleBlock = `\n\n## 配套示例代码\n\n源码文件：\`${examplePath}\`\n\n\`\`\`python\n${code}\n\`\`\`\n`;
  }

  return `${withoutLocalMeta.trimEnd()}${exampleBlock}\n`;
}

const rows = [];
for (const file of articleFiles) {
  const targetName = file;
  const body = makePublicArticle(file);
  writeFileSync(join(targetDir, targetName), body);
  rows.push({ file: targetName, title: titleOf(body) });
}

const indexRows = rows.map((row, index) => {
  const no = String(index).padStart(2, "0");
  return `| ${no} | [${row.title.replace(/^Python 并发工程全景图：/, "Python 并发工程全景图：")}](./${row.file}) |`;
});

writeFileSync(join(blogRoot, "docs/devlanguage/python/index.md"), `# Python

这里收录 Python 工程实践相关内容，优先覆盖并发、异步、批处理、语音文件处理、API 调用、GPU 推理和性能诊断等真实场景。

## 系列

- [Python 并发实战：从基础模型到语音工程](./concurrency-series/)
`);

writeFileSync(join(targetDir, "index.md"), `# Python 并发实战：从基础模型到语音工程

这是一套面向有一定 Python 基础、想深入学习并发实战的系列文章。视频负责建立直观判断，博客保留更完整的代码模板、排查链路、状态字段和检查清单。

系列不从“线程、协程、进程谁更快”开始，而是先回到真实任务：批量文件处理、语音转码、ASR/TTS API、GPU 推理、实时语音链路和性能压测。每篇都按同一条工程链路展开：先看问题，再判断瓶颈，然后选择工具，最后用指标验证。

> 对应视频合集：${collection ? `[Python 并发实战：从基础模型到语音工程](${collection.url})，19 集已通过审核并进入定时发布。` : "B站《Python 并发实战：从基础模型到语音工程》在 B站审核/定时发布确认后回填正式链接。"}
> 最后核验：${verificationTime}

## 阅读路线

| 篇目 | 主题 |
| --- | --- |
${indexRows.join("\n")}

## 学习方式

如果刚开始系统补并发知识，建议按 00 到 18 顺序阅读。00 到 03 建立总览、瓶颈判断和工具地图；04 到 10 进入线程池、共享状态、asyncio、进程池和队列流水线；11 到 18 聚焦限流背压、批量文件、语音预处理、ASR/TTS API、GPU 推理、实时语音、压测和 GIL/free-threading。

如果已经有工程问题，可以直接按症状进入：

| 症状 | 优先阅读 |
| --- | --- |
| 程序变慢但不知道卡哪里 | 01、17 |
| 线程池越加越乱 | 04、05、10 |
| 写了 async 但没有变快 | 06、07、08 |
| CPU 任务没有吃满多核 | 09、18 |
| 批量文件跑几个小时后难恢复 | 12 |
| 音频转码、ASR/TTS 或实时语音链路不稳定 | 13、14、16 |
| GPU 利用率、显存和排队时间互相冲突 | 15 |
| 下游 API 被打爆、429 和重试风暴 | 11 |

## 核心判断

Python 并发实战不是“多开任务”，而是资源协作：网络、磁盘、CPU、GPU、外部 API、内存和状态恢复都有自己的边界。工具选择要服从瓶颈判断，工程控制要覆盖超时、取消、重试、限流、背压、checkpoint 和观测指标。
`);

console.log(`Prepared ${rows.length} blog docs in ${targetDir}`);

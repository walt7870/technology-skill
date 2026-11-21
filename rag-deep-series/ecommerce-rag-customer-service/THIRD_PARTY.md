# 第三方模型与依赖

本文件用于工程许可证与可复现性，不进入视频画面或上传简介。

| 项目 | 固定版本/标识 | 许可与说明 |
|---|---|---|
| multilingual-e5-small | 614241f622f53c4eeff9890bdc4f31cfecc418b3 | 模型卡 MIT，下载保留 README；https://huggingface.co/intfloat/multilingual-e5-small |
| Qwen3-4B-Instruct-2507 MLX 4bit | 50d427756c6b1b2fe0c0a10f67fbda1fc8e82c1b | 模型卡 Apache-2.0；https://huggingface.co/mlx-community/Qwen3-4B-Instruct-2507-4bit |
| SentenceTransformers | 6.1.0 | Apache-2.0；保留安装包原许可 |
| mlx-lm / MLX | 0.32.0 / 0.32.3 | MIT；保留安装包原许可 |
| PEFT / Accelerate | 0.20.0 / 1.15.0 | Apache-2.0；训练可选依赖，保留安装包原许可；0.18.0因Transformers接口要求失败后调整 |
| psutil | 7.2.2 | BSD-3-Clause；进程资源观测，保留安装包原许可 |
| NetworkX | 3.7 | BSD-3-Clause；EP10手工图路径使用，当前环境已有，不升级其他依赖；保留安装包原许可 |

本工程调用第三方包，不把它们的实现宣称为课程原创；不将模型权重重新分发到 GitHub。
其余传递依赖以锁文件和各安装包 LICENSE 为准；公开代码仓库前仍需检查完整许可清单与课程自有代码的授权方式。

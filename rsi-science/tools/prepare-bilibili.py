import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "publishing/bilibili"
OUT.mkdir(parents=True, exist_ok=True)
font_path = "/System/Library/Fonts/STHeiti Medium.ttc"
image = Image.new("RGB", (1920, 1080), "#F4F6F5")
draw = ImageDraw.Draw(image)


def text(x, y, content, size, color="#18241F"):
    font = ImageFont.truetype(font_path, size)
    box = draw.textbbox((x, y), content, font=font)
    assert box[2] < 1850 and box[3] < 1030
    draw.text((x, y), content, font=font, fill=color)


text(110, 72, "AI 原理与前沿  /  01", 40, "#206C53")
text(104, 170, "RSI", 190, "#206C53")
text(112, 392, "递归自我改进", 116)
text(116, 555, "AI 如何改进自己？", 64)
text(116, 662, "机制 · 用法 · 证据 · 影响", 45, "#52635A")
for x, label, fill, outline in [(112, "提出改进", "#E6F1EA", "#206C53"), (715, "验证收益", "#E5F0F2", "#246B78"), (1318, "帮助下轮", "#FFFFFF", "#345F9A")]:
    draw.rounded_rectangle((x, 805, x + 475, 952), radius=6, fill=fill, outline=outline, width=4)
    text(x + 82, 848, label, 53)
for x in [612, 1215]:
    draw.line((x, 875, x + 70, 875), fill="#52635A", width=5)
    draw.polygon([(x + 70, 875), (x + 48, 861), (x + 48, 889)], fill="#52635A")
cover = OUT / "ep01-cover.jpg"
image.save(cover, quality=95)
description = """RSI 递归自我改进系列第 01 集。

从文件工具反复失败的例子出发，解释 AI 系统如何提出修改、验证收益，并把改进用于下一轮改进。覆盖研究动机、模型与工具的区别、普通用户与开发者的使用方式，以及软件、科研、企业和用户可能受到的影响。

对照 Self-Refine、AlphaEvolve 与 Darwin Gödel Machine。两轮文件工具案例为机制示意；DGM 的 20%→50% 指论文所选 200 道任务上的实验结果。RSI 不自动等于 AGI 或智能爆炸。

章节：
00:00 谁来改进 AI
00:53 模型之外还有什么
02:08 为什么研究自动改进
03:18 递归发生在哪里
04:22 一轮怎样验收
05:37 第一轮留下什么
06:47 第二轮怎样接力
08:00 反思答案算不算
09:05 哪些部分可以改
10:19 不同的人怎么用
11:35 研究证据到哪一步
13:13 与智能爆炸什么关系
14:27 软件和 AI 研发会怎样变
15:42 谁还会受影响
17:01 什么会让改进走偏
18:16 怎样判断自我升级

资料：
DGM：https://arxiv.org/abs/2505.22954
Self-Refine：https://arxiv.org/abs/2303.17651
AlphaEvolve：Google DeepMind 官方介绍与技术报告。
"""
metadata = {
    "collectionName": "RSI 递归自我改进：原理、实践与影响",
    "collectionDescription": "解释递归自我改进的机制、证据、实践方式与影响，区分系统改进、答案修订和智能爆炸。",
    "timezone": "Asia/Shanghai",
    "publishSlots": "20:30",
    "uploadSpacingSeconds": 90,
    "tid": 231,
    "tags": ["RSI", "递归自我改进", "人工智能", "AI", "智能体", "大模型", "AGI", "技术科普"],
    "episodes": [{
        "order": 1,
        "ep": "ep01",
        "title": "EP01 RSI 递归自我改进：AI 如何改进自己，又会改变什么？",
        "videoPath": str(ROOT / "output/rsi-science.mp4"),
        "coverPath": str(cover),
        "desc": description.strip(),
        "dynamic": "RSI 递归自我改进：从两轮机制看清 AI 怎样改进自己、收益如何验证、影响有哪些边界。",
    }],
}
(OUT / "bilibili-metadata.json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n")
print(json.dumps({"cover": str(cover), "metadata": str(OUT / "bilibili-metadata.json")}, ensure_ascii=False))

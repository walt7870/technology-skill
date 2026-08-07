from __future__ import annotations

examples = {
    "FileNotFoundError": "文件路径不对或文件不存在",
    "KeyError": "字典里没有这个字段名",
    "ValueError": "值的格式不能转换成目标类型",
    "TypeError": "值的类型不支持当前操作",
}


def main() -> None:
    print("常见报错阅读卡片：")
    for error, meaning in examples.items():
        print(f"- {error}: {meaning}")


if __name__ == "__main__":
    main()

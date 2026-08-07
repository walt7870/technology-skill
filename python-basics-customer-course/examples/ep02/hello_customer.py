from __future__ import annotations

import platform
import sys
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "customers.csv"


def main() -> None:
    print("Python 客户教程运行检查")
    print(f"- Python 版本：{platform.python_version()}")
    print(f"- 解释器路径：{sys.executable}")
    print(f"- 脚本所在目录：{BASE_DIR}")
    print(f"- 客户表是否存在：{'是' if DATA_FILE.exists() else '否'}")

    if DATA_FILE.exists():
        print(f"- 客户表示例文件：{DATA_FILE.name}")


if __name__ == "__main__":
    main()


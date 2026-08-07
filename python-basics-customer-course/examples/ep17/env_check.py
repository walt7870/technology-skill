from __future__ import annotations

import sys
from pathlib import Path


def main() -> None:
    print(f"Python 版本：{sys.version.split()[0]}")
    print(f"解释器路径：{sys.executable}")
    print(f"requirements 是否存在：{Path(__file__).with_name('requirements.txt').exists()}")


if __name__ == "__main__":
    main()

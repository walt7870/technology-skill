from __future__ import annotations

from pathlib import Path

required = ["README.md", "customers.csv", "run.py", "outputs"]
base = Path(__file__).parent / "delivery_package"
base.mkdir(exist_ok=True)
(base / "outputs").mkdir(exist_ok=True)
(base / "README.md").write_text("运行：python run.py\n输出：outputs/\n", encoding="utf-8")
(base / "customers.csv").write_text("name,phone\n李雷,13800000001\n", encoding="utf-8")
(base / "run.py").write_text("print('客户工具运行完成')\n", encoding="utf-8")


def main() -> None:
    print("交付包检查：")
    for item in required:
        exists = (base / item).exists()
        print(f"- {item}: {'OK' if exists else '缺失'}")


if __name__ == "__main__":
    main()

from __future__ import annotations

from pathlib import Path

base = Path(__file__).parent
input_dir = base / "inputs"
output_dir = base / "outputs"
input_dir.mkdir(exist_ok=True)
output_dir.mkdir(exist_ok=True)

for city in ["shanghai", "hangzhou", "shenzhen"]:
    (input_dir / f"{city}.txt").write_text(f"{city} daily report", encoding="utf-8")


def main() -> None:
    for index, file in enumerate(sorted(input_dir.glob("*.txt")), start=1):
        target = output_dir / f"report-{index:02d}-{file.name}"
        target.write_text(file.read_text(encoding="utf-8"), encoding="utf-8")
        print(f"{file.name} -> {target.name}")


if __name__ == "__main__":
    main()

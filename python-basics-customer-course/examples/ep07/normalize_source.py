from __future__ import annotations

raw_sources = ["官网", " 官网 ", "网站", "Web", "展会", "展会-上海", "转介绍"]

source_aliases = {
    "官网": "官网",
    "网站": "官网",
    "web": "官网",
    "展会": "展会",
    "转介绍": "转介绍",
}


def normalize_source(source: str) -> str:
    text = source.strip().lower()
    if "-" in text:
        text = text.split("-", 1)[0]
    return source_aliases.get(text, "其他")


def main() -> None:
    for source in raw_sources:
        print(f"{source!r} -> {normalize_source(source)}")


if __name__ == "__main__":
    main()

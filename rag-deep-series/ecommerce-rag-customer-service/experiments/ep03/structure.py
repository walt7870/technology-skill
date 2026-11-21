"""Markdown block parsing with exact raw spans; not PDF/OCR parsing."""

from dataclasses import dataclass

from markdown_it import MarkdownIt


@dataclass(frozen=True)
class Span:
    start: int
    end: int
    text: str
    heading_path: tuple[str, ...]
    kind: str
    parent_id: str


def parse_markdown(raw: str) -> tuple[list[Span], dict[str, Span]]:
    lines = raw.splitlines(keepends=True)
    offsets = [0]
    for line in lines:
        offsets.append(offsets[-1] + len(line))
    tokens = MarkdownIt("commonmark").enable("table").parse(raw)
    headings = []
    stack = []
    for i, token in enumerate(tokens):
        if token.type != "heading_open" or token.level != 0:
            continue
        depth = int(token.tag[1:])
        while stack and stack[-1][0] >= depth:
            stack.pop()
        title = tokens[i + 1].content
        stack.append((depth, title))
        headings.append({"depth": depth, "title": title, "start": offsets[token.map[0]], "path": tuple(x[1] for x in stack)})
    parents = {"root": Span(0, len(raw), raw, (), "document", "root")}
    for i, heading in enumerate(headings):
        end = next((x["start"] for x in headings[i + 1:] if x["depth"] <= heading["depth"]), len(raw))
        parent_id = f"section-{i}"
        parents[parent_id] = Span(heading["start"], end, raw[heading["start"]:end], heading["path"], "section", parent_id)
    accepted = {"paragraph_open", "bullet_list_open", "ordered_list_open", "table_open", "fence", "code_block", "blockquote_open", "html_block"}
    blocks = []
    for token in tokens:
        if token.level != 0 or token.type not in accepted or not token.map:
            continue
        start, end = offsets[token.map[0]], offsets[token.map[1]]
        section_ids = [key for key, span in parents.items() if span.start <= start and end <= span.end]
        parent_id = min(section_ids, key=lambda key: parents[key].end - parents[key].start)
        parent = parents[parent_id]
        blocks.append(Span(start, end, raw[start:end], parent.heading_path, token.type, parent_id))
    return blocks, parents


def fixed_windows(raw: str, size: int, overlap: int = 0) -> list[Span]:
    if isinstance(size, bool) or not isinstance(size, int) or size < 1:
        raise ValueError("size must be a positive integer")
    if isinstance(overlap, bool) or not isinstance(overlap, int) or not 0 <= overlap < size:
        raise ValueError("overlap must be an integer in [0,size)")
    result = []
    for start in range(0, len(raw), size - overlap):
        end = min(len(raw), start + size)
        result.append(Span(start, end, raw[start:end], (), "fixed", "root"))
        if end == len(raw):
            break
    return result


def retrieval_text(span: Span) -> str:
    # Heading context is derived metadata, not a false claim about the raw span.
    return " / ".join(span.heading_path) + "\n" + span.text if span.heading_path else span.text


def expand_parents(children: list[Span], parents: dict[str, Span]) -> list[Span]:
    seen = set()
    result = []
    for child in children:
        if child.parent_id not in seen:
            seen.add(child.parent_id)
            result.append(parents[child.parent_id])
    return [span for span in result if not any(
        other.start <= span.start and span.end <= other.end
        and (other.start < span.start or span.end < other.end)
        for other in result
    )]

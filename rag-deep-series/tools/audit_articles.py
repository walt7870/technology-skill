"""Read-only Markdown link, JSON example and explicit shell input-path checks."""
import hashlib
import json
from pathlib import Path
import shlex
from urllib.parse import unquote, urlsplit


def shell_inputs(command):
    words = shlex.split(command, comments=True)
    if not words:
        return []
    inputs = []
    if Path(words[0]).name in {"python", "python3"}:
        if len(words) > 1 and words[1].endswith(".py"):
            inputs.append(words[1])
        for option in ("-s", "-r"):
            for index, word in enumerate(words[:-1]):
                if word == option:
                    inputs.append(words[index+1])
    return inputs


def walk(tokens):
    for token in tokens:
        yield token
        if token.children:
            yield from walk(token.children)


def check_article(path, project_root):
    from markdown_it import MarkdownIt
    tokens = MarkdownIt().parse(path.read_text())
    result = {"file": path.name, "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
              "local_links": [], "shell_inputs": [], "json_examples": 0,
              "shell_blocks": 0, "placeholders": [], "findings": []}
    for token in walk(tokens):
        if token.type in {"link_open", "image"}:
            target = token.attrGet("href" if token.type == "link_open" else "src")
            parsed = urlsplit(target)
            if parsed.scheme or parsed.netloc or not parsed.path:
                continue
            resolved = (path.parent / unquote(parsed.path)).resolve()
            result["local_links"].append(target)
            if not resolved.is_relative_to(project_root.resolve()) or not resolved.exists():
                result["findings"].append({"kind": "missing_or_outside_local_link", "target": target})
        if token.type != "fence":
            continue
        language = token.info.strip().split()[0] if token.info.strip() else ""
        line = token.map[0]+1
        if language == "json":
            result["json_examples"] += 1
            try:
                json.loads(token.content)
            except json.JSONDecodeError as error:
                result["findings"].append({"kind": "invalid_json_example", "line": line,
                                           "error": str(error)})
        if language not in {"bash", "sh", "shell"}:
            continue
        result["shell_blocks"] += 1
        for command in token.content.replace("\\\n", " ").splitlines():
            if "<" in command or ">" in command:
                result["placeholders"].append({"line": line, "command": command})
            try:
                inputs = shell_inputs(command)
            except ValueError as error:
                result["findings"].append({"kind": "invalid_shell_quoting", "line": line,
                                           "error": str(error)})
                continue
            for source in inputs:
                resolved = (project_root / "ecommerce-rag-customer-service" / source).resolve()
                result["shell_inputs"].append(source)
                if not resolved.is_relative_to(project_root.resolve()) or not resolved.exists():
                    result["findings"].append({"kind": "missing_or_outside_command_input",
                                               "line": line, "target": source})
    return result


def audit(root):
    files = sorted((root / "articles").glob("*.md"))
    articles = [check_article(path, root) for path in files]
    findings = [{"article": item["file"], **finding}
                for item in articles for finding in item["findings"]]
    return {"scope": "Local Markdown links, JSON syntax and Python-command explicit script/discovery/requirements paths; no command execution",
            "articles": articles, "findings": findings,
            "local_links_checked": sum(len(a["local_links"]) for a in articles),
            "command_inputs_checked": sum(len(a["shell_inputs"]) for a in articles),
            "json_examples_checked": sum(a["json_examples"] for a in articles),
            "structural_checks_passed": not findings,
            "limitations": ["Does not validate remote URLs, anchor IDs or every inline path",
                "Does not execute commands, load models, validate API output or judge pedagogy/technical semantics",
                "Shell quoting is parsed, not an assertion that the command is safe to run",
                "Virtual environments and generated outputs need not exist in a fresh reader checkout"],
            "commands_executed": False, "blog_published": False, "course_complete": False}


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    report = audit(root)
    (root / "qa/article-structure-audit.json").write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n")
    print(json.dumps({"articles": len(report["articles"]), **{k: report[k] for k in
        ("local_links_checked", "command_inputs_checked", "json_examples_checked", "findings", "structural_checks_passed")}}, ensure_ascii=False))
    raise SystemExit(0 if report["structural_checks_passed"] else 1)

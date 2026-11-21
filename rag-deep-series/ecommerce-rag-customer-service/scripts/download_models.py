"""Download only the pinned model files required by this teaching project."""

import argparse
import json
import shutil
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--role", choices=["embedding", "generation", "all"], default="all")
    args = parser.parse_args()
    from huggingface_hub import snapshot_download

    config = json.loads((ROOT / "model-config.json").read_text(encoding="utf-8"))
    if shutil.disk_usage(ROOT).free < 8 * 1024**3:
        raise RuntimeError("At least 8 GiB free disk space is required before downloading.")
    for role, model in config.items():
        if args.role not in (role, "all"):
            continue
        print(f"Downloading {role}: {model['repo_id']} @ {model['revision']}", flush=True)
        path = snapshot_download(
            repo_id=model["repo_id"],
            revision=model["revision"],
            local_dir=ROOT / model["local_dir"],
            allow_patterns=model["allow_patterns"],
            max_workers=2,
        )
        print(f"Ready: {path}", flush=True)


if __name__ == "__main__":
    main()

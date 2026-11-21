"""Download the pinned cross-encoder without changing the baseline models."""

import json
from pathlib import Path
import shutil

from huggingface_hub import snapshot_download

ROOT = Path(__file__).resolve().parents[2]
config = json.loads(Path(__file__).with_name("model-config.json").read_text())
if shutil.disk_usage(ROOT).free < 3 * 1024**3:
    raise RuntimeError("At least 3 GiB free space is required.")
print(snapshot_download(repo_id=config["repo_id"], revision=config["revision"],
                        local_dir=ROOT / config["local_dir"],
                        allow_patterns=config["allow_patterns"], max_workers=2))

#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd -P)"
source_skill="$repo_root/skills/technology-series-workspace"

if [[ -n "${CODEX_SKILLS_DIR:-}" ]]; then
  skills_root="$CODEX_SKILLS_DIR"
elif [[ -n "${CODEX_HOME:-}" ]]; then
  skills_root="$CODEX_HOME/skills"
else
  skills_root="${HOME:?HOME is required}/.codex/skills"
fi

target_skill="$skills_root/technology-series-workspace"
mkdir -p "$skills_root"

if [[ -L "$target_skill" ]]; then
  resolved_target="$(cd "$target_skill" 2>/dev/null && pwd -P || true)"
  if [[ "$resolved_target" == "$source_skill" ]]; then
    echo "technology-series-workspace already installed: $target_skill"
  else
    echo "refusing to overwrite existing skill symlink: $target_skill" >&2
    exit 1
  fi
elif [[ -e "$target_skill" ]]; then
  echo "refusing to overwrite existing skill path: $target_skill" >&2
  exit 1
else
  ln -s "$source_skill" "$target_skill"
  echo "installed technology-series-workspace: $target_skill -> $source_skill"
fi

echo "tool availability:"
for tool_name in git node python3 ffmpeg ffprobe npx; do
  if tool_path="$(command -v "$tool_name" 2>/dev/null)"; then
    printf '  %-8s %s\n' "$tool_name" "$tool_path"
  else
    printf '  %-8s %s\n' "$tool_name" "missing"
  fi
done

echo "next: bash scripts/verify-repository.sh ."

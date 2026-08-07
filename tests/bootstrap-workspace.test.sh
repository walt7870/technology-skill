#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd -P)"
test_root="$(mktemp -d)"
trap 'rm -rf "$test_root"' EXIT
skills_root="$test_root/skills"
skill_target="$skills_root/technology-series-workspace"

CODEX_SKILLS_DIR="$skills_root" bash "$repo_root/scripts/bootstrap-workspace.sh" >"$test_root/first.out"
[[ -L "$skill_target" ]]
[[ "$(cd "$skill_target" && pwd -P)" == "$repo_root/skills/technology-series-workspace" ]]

CODEX_SKILLS_DIR="$skills_root" bash "$repo_root/scripts/bootstrap-workspace.sh" >"$test_root/second.out"
grep -q 'already installed' "$test_root/second.out"

rm "$skill_target"
mkdir -p "$skill_target"
echo "user-owned" > "$skill_target/keep.txt"
if CODEX_SKILLS_DIR="$skills_root" bash "$repo_root/scripts/bootstrap-workspace.sh" >"$test_root/conflict.out" 2>&1; then
  cat "$test_root/conflict.out"
  echo "expected conflicting skill directory to be preserved" >&2
  exit 1
fi
grep -q 'refusing to overwrite' "$test_root/conflict.out"
grep -q 'user-owned' "$skill_target/keep.txt"

echo "bootstrap-workspace tests passed"

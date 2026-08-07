#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd -P)"
fixture_root="$(mktemp -d)"
trap 'rm -rf "$fixture_root"' EXIT

mkdir -p "$fixture_root/clean" "$fixture_root/forbidden"
cp "$repo_root/tests/fixtures/allowed-memory.md" "$fixture_root/clean/memory.md"
cp "$repo_root/tests/fixtures/allowed-memory.md" "$fixture_root/forbidden/memory.md"
: > "$fixture_root/forbidden/narration.mp3"
: > "$fixture_root/forbidden/.env"

if ! bash "$repo_root/scripts/verify-repository.sh" --fixture "$fixture_root/clean" >"$fixture_root/clean.out" 2>&1; then
  cat "$fixture_root/clean.out"
  echo "expected clean fixture to pass" >&2
  exit 1
fi

if bash "$repo_root/scripts/verify-repository.sh" --fixture "$fixture_root/forbidden" >"$fixture_root/forbidden.out" 2>&1; then
  cat "$fixture_root/forbidden.out"
  echo "expected forbidden fixture to fail" >&2
  exit 1
fi

grep -q 'narration.mp3' "$fixture_root/forbidden.out"
grep -q '] .env$' "$fixture_root/forbidden.out"
grep -q 'audio/video' "$fixture_root/forbidden.out"
grep -q 'credential-like' "$fixture_root/forbidden.out"

echo "verify-repository tests passed"

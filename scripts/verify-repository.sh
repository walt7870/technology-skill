#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "usage: $0 [--fixture] [repository-root]" >&2
}

fixture_mode=0
if [[ "${1:-}" == "--fixture" ]]; then
  fixture_mode=1
  shift
fi
if [[ $# -gt 1 ]]; then
  usage
  exit 2
fi

scan_root="${1:-.}"
scan_root="$(cd "$scan_root" && pwd -P)"
failures=0

report() {
  printf 'ERROR [%s] %s\n' "$1" "$2" >&2
  failures=$((failures + 1))
}

if [[ $fixture_mode -eq 0 ]]; then
  for required in README.md AGENTS.md PROJECT_MEMORY.md SERIES_INDEX.md README_RECOVERY.md; do
    [[ -f "$scan_root/$required" ]] || report "missing-entrypoint" "$required"
  done
fi

paths=()
if [[ $fixture_mode -eq 0 ]] && git -C "$scan_root" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  while IFS= read -r -d '' path; do
    paths+=("$path")
  done < <(git -C "$scan_root" ls-files -z)
else
  while IFS= read -r -d '' absolute_path; do
    paths+=("${absolute_path#"$scan_root"/}")
  done < <(find "$scan_root" -type f -not -path '*/.git/*' -print0)
fi

audio_video_re='\.(mp3|mp4|m4a|m4v|mov|wav|aac|flac|ogg|webm)$'
credential_re='(^|/)(\.env($|\.)|cookies?([-_.].*)?\.json$|credentials?([-_.].*)?\.json$|secrets?([-_.].*)?\.json$|auth([-_.].*)?\.json$|tokens?([-_.].*)?\.json$)|\.(pem|p12|pfx|key)$'

for path in "${paths[@]}"; do
  lower_path="$(printf '%s' "$path" | tr '[:upper:]' '[:lower:]')"
  if [[ "$lower_path" =~ $audio_video_re ]]; then
    report "audio/video" "$path"
  fi
  if [[ "$lower_path" =~ $credential_re ]] && [[ "$lower_path" != *.env.example ]] && [[ "$lower_path" != *.env.sample ]]; then
    report "credential-like" "$path"
  fi
  if [[ -f "$scan_root/$path" ]]; then
    file_size="$(stat -f '%z' "$scan_root/$path" 2>/dev/null || stat -c '%s' "$scan_root/$path")"
    if (( file_size > 100000000 )); then
      report "oversized" "$path ($file_size bytes)"
    fi
  fi
done

if [[ $fixture_mode -eq 0 ]]; then
  while IFS= read -r nested_git; do
    [[ "$nested_git" == "$scan_root/.git" ]] && continue
    report "nested-git" "${nested_git#"$scan_root"/}"
  done < <(find "$scan_root" -type d -name .git -prune -print)
fi

if (( failures > 0 )); then
  printf 'repository verification failed: %d issue(s)\n' "$failures" >&2
  exit 1
fi

printf 'repository verification passed: %d tracked file(s) checked\n' "${#paths[@]}"

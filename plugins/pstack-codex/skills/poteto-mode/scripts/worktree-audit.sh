#!/usr/bin/env bash
set -euo pipefail
base=origin/HEAD
if [[ ${1:-} == -b || ${1:-} == --base ]]; then base=$2; shift 2; fi
cd "${1:-.}"
git rev-parse --verify --end-of-options "$base^{commit}" >/dev/null
printf 'SIZE\tMERGED\tDIRTY\tHEAD\tWORKTREE\n'
git worktree list --porcelain -z | while IFS= read -r -d '' row; do
  [[ $row == worktree\ * ]] || continue
  wt=${row#worktree }
  head=$(git -C "$wt" rev-parse --verify HEAD 2>/dev/null) || { printf 'HOLD\t%q\n' "$wt"; continue; }
  merged=no
  if git merge-base --is-ancestor "$head" "$base"; then merged=yes; fi
  dirty=unknown
  if files=$(git -C "$wt" status --porcelain --ignored --untracked-files=normal); then
    if [[ -n $files ]]; then dirty=yes; else dirty=no; fi
  fi
  size=$(du -sh "$wt" | cut -f1) || size=unknown
  printf '%s\t%s\t%s\t%s\t%q\n' "$size" "$merged" "$dirty" "$head" "$wt"
done

### Opening a PR

Use for a requested PR. Without publication authority, prepare a local summary and stop before pushing or posting.

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits. Run `$pstack-codex:deslop` from this bundle over the diff before commit.

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`.

Stack follow-ups by base branch. Open PRs ready, through the run's PR tool with `draft: false`. Without one, use `gh pr create` without `--draft`, or `origin pr create --status open` for a verified Origin target. Opening a PR does not start a babysit.

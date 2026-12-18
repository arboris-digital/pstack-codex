### Worktree and simulator cleanup

1. Record disk usage and run `bash scripts/worktree-audit.sh -b <base> <repo>` from the installed poteto-mode directory. Use a verified current base. Check squash merges against PR status with the origin-forge skill.
2. Confirm each path with `git worktree list --porcelain`. Check locks, live sessions, active processes, open PRs, unpushed commits, stashes, untracked and ignored files. Unknown ownership or activity means hold. Never infer disposability from age, size or transcript absence.
3. Present candidates with reasons, risks and recoverability. Only remove paths covered by the cleanup request and verified unused. Use `git worktree remove <path>` without force. If it refuses, preserve the worktree and report why.
4. Treat simulator, cache and branch removal as distinct operations requiring their own scope. Never clear a whole tool store on a worktree request.
5. Re-list and compare disk usage. Report what was kept and why.

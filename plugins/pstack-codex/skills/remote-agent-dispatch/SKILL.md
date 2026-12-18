---
name: remote-agent-dispatch
description: "Plan, submit, inspect and recover a Codex Cloud coding task on a published branch, or use a local Codex worker when remote execution is unsuitable."
---

# Delegate work to Codex Cloud

Read [Codex execution](../poteto-mode/references/codex.md) and [forge selection](../origin-forge/SKILL.md). Keep local work local when it needs a simulator, unpushed changes, private files, an interactive app or an unavailable cloud environment. Do not equate a local subagent with a hosted worker.

1. Confirm authorization to send the task and repository context to the selected environment. Check `codex cloud exec --help` and the environment's repository, default branch, dependency setup, network and available verification tools. The environment must have the plugin and instructions provisioned. In the Codex Cloud UI select the correct project and environment if the CLI is unavailable. For Cursor Origin select its verified GitHub mirror with the same branch SHA, or use a local worker. Do not create a mirror implicitly.
2. Write a short, secret-free brief outside the checkout. Include the goal, exact paths, tests, constraints, evidence, time budget, and stop predicate. Never include local cache paths or credentials. The helper resolves the current branch and SHA. Preview with `node <plugin>/bin/pstack.mjs cloud plan ENV REMOTE BRIEF_FILE` from the project. Resolve <plugin> two levels above this skill.
3. With the matching grant use `cloud submit ENV REMOTE BRIEF_FILE` with the same helper. It checks the published tip and calls `codex cloud exec`. Record the returned task ID, repository, base, head, owner and expected output in the run log. On timeout check `codex cloud list` before resubmitting. Never silently duplicate tasks.
4. Use `cloud status ID` and `cloud diff ID`. If a task stalls, inspect it in Cloud, stop it there when permitted, and save a handoff before replacement. The worker returns a patch. The coordinator owns publication, approval and landing. For a protected review run, give the verifier a separate environment or checkout.
5. Inspect the patch for scope and validate the starting SHA again. In a clean isolated worktree at that SHA, use `cloud apply ID` if change application is requested. Inspect git status and diff, rerun checks locally and drive the actual surface. A failed apply or stale base needs reconciliation. Report the task link, evidence and any unverified step.

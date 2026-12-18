# Your first project

A good first task has an outcome you can observe directly. Pick a feature whose failure matters and whose state you can reset. This example uses a notes app. Substitute a CLI, API or mobile simulator when that is where the failure occurs.

## 1. Establish what happened

```text
$pstack-codex:in-your-own-words Users can save a note, but the title disappears when they reopen the app. Restate the problem and what would prove it fixed.
```

A useful response distinguishes a missing title from a missing note, a stale list from lost data, and an immediate refresh from a fresh login. Follow with `$pstack-codex:how` to trace the write and reload paths. Use `$pstack-codex:why` for the commits and design decisions behind them. Ask for the observed path and the remaining assumptions.

## 2. Give the project a verifier

```text
$pstack-codex:create-verification-skill Use a disposable local account. Create a note with a unique title, save it, close the app, reopen it, and compare the title through the UI. Make the check repeatable and clean up only the note it created.
```

Review the result under `.agents/skills/verify-<app>/`. A useful verifier contains launch and readiness checks, a small driver, a map of user actions and an evidence location. It should also recognize an unavailable service and distinguish that from a product failure. Reuse local tooling. The [feature map example](../plugins/pstack-codex/skills/create-verification-skill/references/feature-map-example/README.md) shows how to record a second surface.

| Trial | What should be observable |
| --- | --- |
| Known working path | Exact title appears after a fresh launch |
| Negative control | An intentionally wrong expected title fails and identifies the discrepancy |
| Repeat | A second run starts clean with a new fixture ID |
| Missing prerequisite | A clear blocked result, with no write to shared data |

Keep secrets, personal data, recordings and bulky logs out of version control. Review the verifier as production tooling. When the app changes, use `$pstack-codex:maintain-verification-skill` to repair the driver and rerun an affected scenario. A verifier that only runs unit tests cannot establish what a user saw.

## 3. Fix one failure

```text
$pstack-codex:poteto-mode Reproduce the missing title on the current branch using our verifier. Trace the last place the title is still present. Make the smallest fix, run the same scenario and the nearby regression tests, and show both results. No PR.
```

The report should name the baseline, exact action sequence, observed failure, cause, changed code and result after the change. If only the API was exercised, the UI outcome remains open. If the first reproduction passes, investigate environmental differences before changing code.

## 4. Work backwards on a new feature

```text
$pstack-codex:poteto-mode Design an export command for these notes. Draft the README examples first. Compare two API shapes against a large collection and a failed write. Prototype the uncertain part in scratch space. Stop at a recommendation.
```

Read the examples as a first-time user. Check what happens to an existing destination, how errors surface and whether callers must buffer the whole collection. Once the interface is settled, give Codex the acceptance checks and authorize implementation. For a migration, ask for a dependency-ordered plan first. Specify which changes may ship independently.

## 5. Leave evidence for the next session

Ask for `$pstack-codex:show-me-your-work` on longer runs. The helper records one decision per row in `decisions.tsv`. A pause should leave a brief `.pstack/resume.md` with the goal, branch and head, proof, blockers and next action. Use `.pstack/plans/` for agreed longer plans. Treat these files as private until reviewed. A new worktree or Cloud machine will need an explicit, sanitized handoff.

Use `$pstack-codex:recall` to reconstruct recent context from selected sources. Then ask poteto mode to pick up a specific task. It should compare the handoff against git and rerun the checks affected by any drift.

## Read the original guides

Lauren Tan’s [Part 1](https://x.com/poteto/status/2094457600259842065) explains why agents need a scriptable way to verify real behavior. [Part 2](https://x.com/poteto/status/2097732320606507506) shows how to establish intent, use history and settle design questions through prototypes. The [original source](https://github.com/cursor/plugins/tree/main/pstack) owns the engineering workflows.

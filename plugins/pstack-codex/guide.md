# pstack field guide

Start with `$pstack-codex:setup-pstack`. Then give `$pstack-codex:poteto-mode` a goal, a check and a boundary. This guide ships with the installed plugin. Read [prompting](skills/poteto-help/references/prompting.md) and [example prompts](skills/poteto-help/references/recipes.md) for variations.

## Choose a playbook

Poteto mode matches the goal to one of these files. You can name a playbook in the prompt. A playbook is a set of instructions within the mode, so it does not need a separate command.

| Goal | Playbook | Expected result |
| --- | --- | --- |
| Understand a system | [Investigation](skills/poteto-mode/playbooks/investigation.md) | Cited explanation with no edits |
| Repair a defect | [Bug fix](skills/poteto-mode/playbooks/bug-fix.md) | Reproduction before and after the fix |
| Speed up an operation | [Performance](skills/poteto-mode/playbooks/perf-issue.md) | Baseline, measured cause and comparable rerun |
| Improve a target metric | [Hillclimb](skills/poteto-mode/playbooks/hillclimb.md) | Experiment log and accepted gains |
| Diagnose a running system | [Runtime forensics](skills/poteto-mode/playbooks/runtime-forensics.md) | Instrumented path to the symptom |
| Analyze an existing capture | [Trace forensics](skills/poteto-mode/playbooks/trace-forensics.md) | Evidence from the artifact |
| Add behavior | [Feature](skills/poteto-mode/playbooks/feature.md) | Designed change and live proof |
| Preserve behavior while simplifying | [Refactoring](skills/poteto-mode/playbooks/refactoring.md) | Before and after equivalence |
| Resolve uncertainty cheaply | [Prototype](skills/poteto-mode/playbooks/prototype.md) | Observable comparison before commitment |
| Match an existing surface | [Visual parity](skills/poteto-mode/playbooks/visual-parity.md) | Matched captures and measured differences |
| Write reusable instructions | [Authoring a skill](skills/poteto-mode/playbooks/authoring-a-skill.md) | Validated skill and runnable examples |
| Compare prompts | [Eval](skills/poteto-mode/playbooks/eval.md) | Blinded trials and explicit uncertainty |
| Get a PR ready | [Babysit](skills/poteto-mode/playbooks/babysit.md) | Checks, review resolution and outstanding blockers |
| Land approved work | [Shipping](skills/poteto-mode/playbooks/shipping.md) | Verified contiguous merges and readback |
| Run until a predicate holds | [Autonomous run](skills/poteto-mode/playbooks/autonomous-run.md) | Progress log and a tested exit condition |
| Drive independent PRs | [Autopilot full](skills/poteto-mode/playbooks/autopilot-full.md) | Independent proof before each authorized merge |
| Prepare a dependent stack | [Autopilot stack](skills/poteto-mode/playbooks/autopilot-stack.md) | Verified PRs left for the operator to land |
| Resume a task | [Session pickup](skills/poteto-mode/playbooks/session-pickup.md) | Reconciled progress and first pending step |
| Hand off safely | [Pause safely](skills/poteto-mode/playbooks/pause-safely.md) | Branch, evidence and resume note |
| Plan several changes | [Multi-phase plan](skills/poteto-mode/playbooks/multi-phase-plan.md) | Dependencies and success checks before coding |
| Reclaim space | [Worktree cleanup](skills/poteto-mode/playbooks/worktree-cleanup.md) | Inventory and confirmed safe removals |
| Prepare review | [Opening a PR](skills/poteto-mode/playbooks/opening-a-pr.md) | Scoped commits, rationale and evidence |

## Pick the right kind of parallel work

- **Swarm** divides a task into disjoint slices or races workers. Name the exact inputs and a pass condition. Missing coverage remains a gap.
- **Arena** gives independent workers the same problem. Define the rubric first, compare alternatives, combine the best compatible ideas, then test the result.
- **Architect** traces system boundaries and compares shapes before implementation. Use Arena for competing designs.
- **Interrogate** asks independent reviewers to disprove claims. A report should contain reproduction evidence. This is a review, so fixes need a separate request.
- **Thermos** pairs a correctness review with a maintainability review. Read the combined findings before accepting them.

For same-provider sessions, cross-provider judging is skipped. Review counts and model diversity are separate facts. See [the execution contract](skills/poteto-mode/references/codex.md).

## Before you hand over the keyboard

Name the base, target, allowed writes, evidence, budget, deadline and what should happen on failure. Here is a bounded example.

```text
$pstack-codex:poteto-mode Use the autonomous-run playbook. Work on the fixture import until all 12 cases round-trip or 45 minutes elapse. Keep a decision log. No publishing, merging, deployment or external messages. At the limit, leave a resume note.
```

A live chat can wait between checks. To keep work going after the chat closes, use [automate-goal](skills/automate-goal/SKILL.md) or an explicitly submitted [Cloud task](skills/remote-agent-dispatch/SKILL.md). Verify the resulting ID. A plan for a job is not a running job.

## Review a result

Ask which head was checked, which surface was exercised, what was actually observed and what remains untested. For performance, ask for samples and baselines. For UI, ask for captures from the same viewport and state. For a stack, recheck the current base and head before each merge. Never promote a missing verifier to a pass.

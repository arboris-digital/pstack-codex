---
name: automate-goal
description: "Turn a recurring workflow into a Codex skill and an optional scheduled automation, with an observable goal, bounded writes, dry run, and recovery."
---

# Design a recurring workflow

Use the designer brief at `../../agents/pstack-designer.toml`. Read [the execution contract](../poteto-mode/references/codex.md).

1. Start with a successful example. Separate the outcome from the steps. Name the consumer, input, trigger, timing and timezone, observable output, cost ceiling and failure signal.
2. Walk one real case. Locate the decisions a person makes, counterexamples, required connectors and what must stay private. Ask for only the unresolved choices that change the result. Define which operations may write, who receives messages, and what stops the run.
3. Encode repeatable operations as small tested tools in a project skill. Keep credentials in approved secret storage. Give each input an immutable ID and persist checkpoints outside disposable checkouts. On a retry, look up prior results before repeating any external action. Set a retry limit, backoff, escalation and cancellation path.
4. Run the workflow manually without external effects. Test a success, duplicate input, permission failure and partial completion. Show the intended changes, schedule, cost assumptions and verification to the user.
5. For an authorized recurring run, use the available Codex automation tool or app editor. Check existing automations first. Select the intended project, execution environment and schedule. Use a thread heartbeat for an ongoing task where supported. A polling schedule needs an explicit cursor and dedupe key. If a required event trigger is missing, offer scheduled polling or an approved external event adapter. Never report scheduling without a returned ID or visible saved entry.
6. Confirm the first run's output and how to pause it. If no scheduler exists, hand back the reusable skill and exact schedule proposal. For the two-stage issue workflow, read `../../automations/benny/FOR_AGENTS.md`.

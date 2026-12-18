---
name: get-pr-comments
description: Fetch and summarize review comments from the active pull request
---

# Get PR comments

Read [the Codex execution contract](../poteto-mode/references/codex.md) before delegation, project changes or external operations.

## Trigger

Need a concise, actionable summary of feedback on the active pull request.

## Workflow

1. Resolve the active PR for the current branch.
2. Fetch review comments and discussion comments.
3. Group feedback by severity and actionability.
4. Return a concise action list.

## Output

- Grouped feedback summary
- Action list ordered by priority
- Open questions that still need clarification

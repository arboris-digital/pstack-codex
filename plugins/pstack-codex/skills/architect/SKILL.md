---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for $pstack-codex:architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
---

# Architect

Read [the Codex execution contract](../poteto-mode/references/codex.md) before delegation, project changes or external operations.

Before writing code, trace every system the change touches, then sketch two different shapes for it (types, signatures, module boundaries) and pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. Redesign instead of patching if workarounds repeat.

For a large or contested design, run the **arena** skill instead of sketching alone.

For a contested design, pass the configured architect panel to arena. Check each candidate on the same concrete scenario and revisit the shape if proof fails.

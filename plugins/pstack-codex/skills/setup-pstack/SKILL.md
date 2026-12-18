---
name: setup-pstack
description: "Set up pstack for a Codex project, inspect its forge and verification tools, and choose model routing and optional agent roles."
---

# Set up pstack

Run from the user's project. Resolve `<plugin>` two levels up from this skill folder, using this installed copy. Read [the Codex contract](../poteto-mode/references/codex.md). Setup is local. Do not create remote resources, submit tasks, install dependencies or change global instructions just to diagnose a project.

1. Run `node <plugin>/bin/pstack.mjs doctor`. If Node 22+ is missing, diagnose with git, read existing settings and offer inherited defaults. A missing optional tool only affects its own workflow. Identify the package manager, normal checks, and user-facing surfaces from the repo. Check the selected remote with [origin-forge](../origin-forge/SKILL.md). Distinguish tool presence from authentication.
2. Show the effective roles. Offer inherited models (default), a smaller budget (one writer, only required panels and proof) or custom choices. Use only the client model picker or live model catalog. Ask once for any desired overrides and whether to save them personally or in the project. For a project setup, `node <plugin>/bin/pstack.mjs init` creates `.pstack/codex.json` without overwriting it. To save personally, merge the same keys into `pstack.json` under CODEX_HOME (default ~/.codex) only if requested. Do not overwrite AGENTS.md.
3. Store `{"version":1,"roles":{"swarm":"inherit","arena":["inherit","inherit"]}}` with the requested overrides. Substitute supported IDs, optionally suffixed with `@low`, `@medium`, `@high` or `@xhigh`. The doctor lists all keys. Architect, arena and interrogate are arrays of at least two seats. Other roles use one string. Re-run `models` and confirm effective values. Say explicitly when all seats inherit. Budget guidance belongs in project instructions only if requested.
4. Native workers can read the bundled briefs without installation. For requested named roles, `node <plugin>/bin/pstack.mjs agents install` writes project-local TOML into `.codex/agents/`. Explain that trusted project settings and a new session may be needed. Existing different files are preserved.
5. Reuse `.agents/skills/verify-*/` or the existing harness. For a Cursor handoff, check `.cursor/skills/verify-*/` and agree on one authoritative copy before linking or migrating it. If absent, offer [create-verification-skill](../create-verification-skill/SKILL.md) for a real scenario and [create-formal-verification-skill](../create-formal-verification-skill/SKILL.md) for a critical invariant when applicable. Demonstrate a safe check if possible.
6. Give a short status and a first prompt with the project's actual surface and acceptance check. Point to [poteto-mode](../poteto-mode/SKILL.md). If remote work is requested, preflight [remote dispatch](../remote-agent-dispatch/SKILL.md) separately.

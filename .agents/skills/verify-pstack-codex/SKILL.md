---
name: verify-pstack-codex
description: "Verify a change to this Codex plugin repository, including the installed package and app-server discovery."
---

Run `npm test` from the root. For a plugin, hook or marketplace change run `npm run smoke` with a current Codex CLI. Require a successful temporary install, every enabled plugin skill, a discoverable SessionStart hook and a successful uninstall. Untrusted is the expected state of a brand new hook.

For sync changes use `npm run sync -- --check` or supply a clean local Cursor checkout before `--check`. Check the generated inventory and changed files against the expected upstream revision. For tool changes run the relevant upstream suite from [maintenance](../../../docs/maintaining.md). Report commands, exit codes, skipped environments and the exact artifact checked. Do not launch paid cloud work or send messages during local verification.

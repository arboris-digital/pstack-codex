# Maintain the port

Use Node 22.18+ or 24+, Git and a recent Codex CLI. No root dependency installation is required. Work in a clean branch. Keep the native package under `plugins/pstack-codex` so the marketplace install can copy just that folder.

## Make a change

```sh
npm test
npm run smoke
npm run sync -- --check
```

The first command validates the package and runs offline tests. The second registers the real marketplace in temporary HOME and CODEX_HOME directories, installs it, runs the doctor and hook, checks skill and hook discovery through the Codex app server, and uninstalls it. No model turn is sent. The third checks for drift against the pinned upstream download. With a clean existing checkout of cursor/plugins, use `npm run sync -- /absolute/path/to/plugins --check` instead.

## Take an upstream update

```sh
npm run sync -- --latest --check
npm run sync -- --latest
git diff --stat
npm run catalog
npm test
npm run smoke
npm run sync -- --check
```

The preview exits nonzero on changes. Review the new commit, versions, licensing and any new dependencies before accepting it. The sync fetches pstack, cursor-team-kit and thermos into a temporary sparse checkout. It imports tracked files, adjusts tool-specific instructions, converts agent briefs to TOML and maps upstream explicit-only metadata into `agents/openai.yaml`. Review the playbook changes individually, particularly the publication gates and model selection.

The hash inventory identifies upstream-owned files. Editing a generated file directly causes a collision on sync. Put transformations in [adapt.mjs](../scripts/adapt.mjs), then regenerate from the same pin before upgrading it. Native files stay outside that inventory. When upstream removes a generated file, sync removes only a matching unmodified copy. If a protected section moves or a dependency disappears, update the adapter after examining the new source. Check the [port audit](port.md) and the release notes for stale counts and assumptions.

## Test the original tools

Run in a scratch checkout. The watcher needs Bun and its frozen dependency set. Statechart uses the recorded corpus for offline tests. Optional live checks require their external toolchains.

```sh
(cd plugins/pstack-codex/skills/poteto-mode/scripts && bun install --frozen-lockfile && bun test watch-pr)
(cd plugins/pstack-codex/skills/statechart/scripts && npm install --ignore-scripts --no-package-lock && npm test)
```

Statechart tests exercise signals, child processes and symlinks. Use a normal development environment capable of inspecting its own child processes. Set `TLA2TOOLS` to a verified local tla2tools.jar for live TLC tests. See the [statechart instructions](../plugins/pstack-codex/skills/statechart/SKILL.md) for Lean and rendering requirements.

## Acceptance scenarios

| Prompt or action | Inspect |
| --- | --- |
| Ask `how` to trace a CLI option | File citations, exact entry point and no checkout changes |
| Reproduce an intentionally failing round trip in a disposable app | Matching input before and after the fix, negative control and passing rerun |
| Ask `architect` for two export formats, then `interrogate` the selected one | Separate outputs, the applied rubric, honest model labels and a reproducer for each reported defect |
| Have two workers edit the same file in separate worktrees | Independent patches, clean base checkout, reviewed integration |
| Ask for a read-only PR check against each forge | The right host, authenticated repo identity and no write |
| Plan a Cloud task at a stale remote SHA | Refusal before a paid submission. Test a real submission only in an approved environment. |
| Pause and resume in a new session | Preserved user files, explicit next action, inherited evidence checked against current git state |

## Publish

Bump `version` in [the manifest](../plugins/pstack-codex/.codex-plugin/plugin.json) and update the changelog. Push the reviewed commit to GitHub. For this repository the upstream tracking branch is `github/main`. Check that the Origin mirror reaches the same SHA. Publish a GitHub release and a version tag only for an intended release. Test remote installation with `npm run smoke -- arboris-digital/pstack-codex` and check the [install instructions](install.md) in a fresh profile. Roll back an unwanted change with a new revert commit and a fresh version. Avoid rewriting released tags.

# Source and compatibility audit

The engineering source is [cursor/plugins at 6ddd435](https://github.com/cursor/plugins/tree/6ddd43568b1b1629fa4a51a7e834324e8fae88eb/pstack). [UPSTREAM_SYNC.json](../UPSTREAM_SYNC.json) records the full commit, component versions and generated file digests. The comparison target is [Arboris Digital’s Antigravity port at a5c8883](https://github.com/arboris-digital/pstack-antigravity/tree/a5c88837b519434238930f82f497f07786aa147e). It informed the feature selection. The sync command fetches only Cursor.

## Inventory

| Source | Included | Treatment |
| --- | --- | --- |
| pstack 0.15.51 | All 60 skill names, 24 principles, 22 playbooks, two agent briefs, Benny, statechart and watch-pr | 58 imported skill entries and two Codex implementations for setup and bot UI. Ported the worker contract, model routing, delegation, history, long runs and cleanup. |
| cursor-team-kit 1.2.0 | Eight skills | The three named dependencies are deslop, control-ui and control-cli. Also included fix-ci, fix-merge-conflicts, get-pr-comments, make-pr-easy-to-review and what-did-i-get-done. |
| thermos 1.0.0 | Three review skills and two reviewer briefs | Combined and standalone reviews. The parent reads the actual diff and reconciles reviewer findings. |
| Codex additions | Three skills and two roles | origin-forge, remote-agent-dispatch, automate-goal, pstack-verifier and pstack-designer |

The Antigravity bundle includes 72 skills. Its extra deslop behavior supplements the original team-kit version here. The Codex package also includes the original control-ui and control-cli dependencies. The result is 74 user-facing skills. The 24 principles are already part of this count. Benny’s three internal job files are outside the discovery directory.

## Decisions from the Antigravity audit

| Useful pattern | Codex adaptation |
| --- | --- |
| Forge selection and remote preflight | Git URL host matching, explicit target selection, GitHub SHA check and separate cloud plan and submit commands |
| Named agents and a small installation | Six optional TOML roles. Pass the installed briefs to native workers without modifying the project. |
| Session hints and reusable project history | Opt-in workspace detection, fixed path hints and a switch to silence the hook. No transcript sweep or external lookup. |
| Shared verification, plans and decisions | Project skills in `.agents/skills` with an explicit migration check for existing Cursor verification. Preserve `decisions.tsv` and `.pstack/` handoffs. |
| Goal discovery, delegation and automation | Codex schedules and cloud CLI where available. Support for a private local control panel through the bot UI skill. |
| Protected native skills, synchronization and validation | Hash inventory, collision checks, checks for stale host instructions, clean-room install and a pinned regeneration check |
| Guide and quick reference | [Installed field guide](../plugins/pstack-codex/guide.md), [project walkthrough](first-project.md), ready-to-use prompts and a generated skill index |

## Host differences

Codex provides [subagents](https://developers.openai.com/codex/subagents/), [cloud execution](https://developers.openai.com/codex/cloud) and [plugin packaging](https://developers.openai.com/plugins/build/plugins). These are distinct facilities. The local CLI check uses the Codex-specific manifest because the tested build discovered the session hook only in that format. Trust the hook separately if you want it.

- pstack reads preferences at dispatch time. Choices guide workers within Codex permissions. No model availability or cross-provider review is assumed. An OpenAI-only panel skips the cross-provider judge.
- Hosted agents require a supported environment. There is no assumed direct Origin environment. The coordinator can submit against a verified GitHub mirror. Jobs return patches for inspection. They do not inherit the local plugin or filesystem.
- Cursor’s timed loops become an active session wait or an approved Codex automation. Schedules need a supported client. There is no bundled daemon, Antigravity Python SDK, Google account dependency or persistent webhook service.
- The history skills consume selected threads, exports and project artifacts. They do not index every private Codex session. A missing trace leaves transcript-dependent evaluation inconclusive.
- The cleanup audit checks git state and paths with spaces. It cannot know which conversations are pinned. Any uncertain worktree stays in place.
- Codex controls the active chat. Use the explicit mode prompt when starting a new task or chat. The installation does not inject a permanent mode into unrelated workspaces.

## Evidence boundary

The release checks cover package discovery with the real CLI, direct execution of the session hook, project configuration, CLI argument handling, isolated git fixtures, the upstream watcher and offline statechart tests. The Cloud submission tests substitute a local CLI recorder and an offline remote-tip response. A real hosted job, a scheduled automation, a Slack integration and live formal verification require their respective environments. [Acceptance scenarios](maintaining.md) describe how to evaluate changes on those surfaces.

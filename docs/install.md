# Install, configure and update

## Requirements

Use a recent Codex client that supports plugin marketplaces. The install and discovery checks were developed with Codex CLI 0.167.0. Run `codex --version` and `codex plugin --help`. Git and Node.js 22.18+ or 24+ cover the core tools. On Windows, use WSL for the Bash helpers and the installation tests.

| Optional tool | Used for |
| --- | --- |
| GitHub CLI (`gh`) | GitHub PRs and checks |
| Cursor Origin CLI (`origin`) | Origin PRs, checks, review threads and stacks |
| Bun | The bundled GitHub watcher. Its first run installs the frozen dependencies under the watcher’s scripts folder. Use `gh pr checks` if Bun, network access or a writable cache is unavailable. |
| Browser tooling or a project driver | Runtime reproduction and screenshots |
| TLC and Java, or Lean | Live formal models. [Statechart](../plugins/pstack-codex/skills/statechart/SKILL.md) describes versions and first-run downloads. |
| Codex Cloud environment | Hosted tasks only |

## Pick one source

For GitHub, run the two [quick start commands](../README.md#install). For Cursor Origin, authenticate to the mirror and use the following instead.

```sh
codex plugin marketplace add https://origin.cursor.com/arboris-digital/pstack-codex.git
codex plugin add pstack-codex@arboris-pstack
```

Both sources publish the same marketplace ID. Choose one. For a pinned install add `--ref v0.1.0` to the GitHub marketplace command. For a local checkout run `codex plugin marketplace add "$PWD"` from the repository root, then the same `plugin add` command. An installed copy is cached. Editing the checkout alone may leave the active cache unchanged.

## Verify the install

```sh
codex plugin marketplace list
codex plugin list --marketplace arboris-pstack --json
```

Look for `pstack-codex@arboris-pstack` with `enabled` true. In a fresh chat type `$pstack-codex:poteto-help`. If another plugin uses similar skill names, choose the full name from the picker. A prompt can also refer to the installed SKILL.md by path.

The optional SessionStart hook reports the default forge and the names of existing handoff paths in pstack workspaces. It reads no chat content, makes no network calls and never runs a task. Review it under `/hooks` or Settings → Hooks. A changed hook may need a fresh trust decision. Set `PSTACK_SESSION_HOOK=off` in the launching environment to silence it. No approval is required to leave it off.

## Model choices and agents

`$pstack-codex:setup-pstack` runs a doctor check from the target project. It lists installed command names, known remotes, verification skills and model selections. It never tests authorization by submitting work.

With no settings, workers inherit the main session. Each panel has two independent seats. To save preferences in the repo ask setup to initialize `.pstack/codex.json`. Personal settings use `$CODEX_HOME/pstack.json`, normally `~/.codex/pstack.json`. Project roles replace just the corresponding personal roles. Here is a valid minimal example.

```json
{
  "version": 1,
  "roles": {
    "feature": "inherit",
    "verification": "inherit",
    "arena": ["inherit", "inherit"],
    "interrogate": ["inherit", "inherit"]
  }
}
```

Replace an inherited choice with an ID from the live model picker, optionally followed by `@high` or another supported effort. The plugin checks syntax. Codex determines which choices it can actually run. This file guides pstack's delegation and does not change the parent chat. Use the setup prompt to inspect the effective choices. The role keys are `feature`, `refactoring`, `bug-fix`, `perf-issue`, `hillclimb`, `judgment`, `verification`, `swarm`, `how`, `why`, `reflect`, `arena`, `architect`, `interrogate` and `judge`. The three panel keys accept arrays with at least two seats.

Named agents are optional. Ask setup to install them for the current project. From a local checkout you can also set `PSTACK` to the absolute path to `plugins/pstack-codex/bin/pstack.mjs` and run the following from the target repository.

```sh
node "$PSTACK" doctor
node "$PSTACK" agents install
```

Inspect `.codex/agents/` before sharing it. Codex loads project agents according to workspace trust. Restart the chat after installation. Fresh native workers can read the same briefs directly if you prefer no files in the project. [Codex subagent guidance](https://developers.openai.com/codex/subagents/)

## Update

```sh
codex plugin marketplace upgrade arboris-pstack
codex plugin add pstack-codex@arboris-pstack
codex plugin list --marketplace arboris-pstack --json
```

Compare the installed version with [releases](https://github.com/arboris-digital/pstack-codex/releases). Restart the client. If the version stays unchanged, check for a pinned Git ref or a local source. Update a local checkout with `git pull --ff-only`, then remove and add the plugin. Remove and re-add the marketplace to change its source or pin. Optional project roles are copies. Before upgrading them, remove unchanged roles using the old helper and reinstall with the new one. Reconcile any local edits by hand.

## Remove

To remove named roles, run `node "$PSTACK" agents remove` before removing the plugin. It refuses to delete changed files. Keep project verification skills and handoff notes if they are useful.

```sh
codex plugin remove pstack-codex@arboris-pstack
codex plugin marketplace remove arboris-pstack
```

Remove any scheduled jobs separately through the Codex automation UI. Removing instructions does not cancel work that was already submitted.

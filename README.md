<img src="plugins/pstack-codex/assets/logo.png" alt="" width="90" align="right">

# pstack for Codex

Give Codex a goal and a way to tell when it has succeeded. **Poteto mode** picks a workflow, investigates the code, delegates independent work and checks the result against the product.

A native Codex port of [Lauren Tan’s pstack](https://github.com/cursor/plugins/tree/6ddd43568b1b1629fa4a51a7e834324e8fae88eb/pstack), maintained by Arboris Digital. The plugin bundles 74 skills, 22 playbooks, 24 engineering principles and six optional agent roles. It works with GitHub and Cursor Origin.

## Install

Use a current Codex CLI with `codex plugin add`, Git and Node.js 22.18+ or 24+. Run these commands once.

```sh
codex plugin marketplace add arboris-digital/pstack-codex
codex plugin add pstack-codex@arboris-pstack
```

Open a new chat in the project where you want to use pstack. In the desktop app, restart after adding the marketplace and look for **pstack for Codex** under **Arboris Digital · pstack**. If prompted to review the optional [session hook](plugins/pstack-codex/hooks/hooks.json), inspect it before trusting it. Core workflows work with the hook disabled.

## Try it

Paste each prompt into Codex. Use the plugin prefix so Codex selects this installation.

```text
$pstack-codex:setup-pstack Check this repository. Use my current model and show me how to verify a change.
```

```text
$pstack-codex:create-verification-skill Build a repeatable check for the first thing a new user does in this app. Run it twice and show the evidence.
```

```text
$pstack-codex:poteto-mode A saved draft disappears after refresh. Reproduce it in the browser, find the cause, fix it, and show that the draft survives a fresh session. Keep the change local.
```

Replace the draft example with a real problem. If the project already has a reliable driver, reuse it. For a read-only first run, try `$pstack-codex:how Where does this app first persist user input?`

## Learn the workflow

| Start here | What you’ll learn |
| --- | --- |
| [Installation and updates](docs/install.md) | Install from either forge, configure model choices and optional roles, troubleshoot, update or remove |
| [Your first project](docs/first-project.md) | Turn a report into a reproducible check, a fix and evidence |
| [Field guide](plugins/pstack-codex/guide.md) | Choose a playbook, review changes and hand work to the next session |
| [Agents, Cloud and automation](docs/remote.md) | Run parallel work, set up hosted tasks and recover safely |
| [Skill catalog](docs/skills.md) | Browse every bundled skill and open its instructions |
| [Port audit](docs/port.md) | See what came from Cursor, what the Antigravity port contributed and what differs in Codex |
| [Maintenance](docs/maintaining.md) | Rebuild from the pinned source, run tests and publish an update |

## What installation changes

Codex installs a cached plugin. Project settings, named agents and verification tools are opt-in. A setup request can create `.pstack/codex.json`. The plugin leaves existing `AGENTS.md` and global model choices alone. No cloud account, automation, message, repository or PR is created by installing it.

The plugin supplies instructions and tools. Codex controls access, model availability, approvals and scheduling. Parallel workers consume additional usage. See [host requirements and limitations](docs/remote.md) before running unattended.

[GitHub](https://github.com/arboris-digital/pstack-codex) · [Cursor Origin](https://origin.cursor.com/arboris-digital/pstack-codex) · [License and credits](NOTICE.md) · [Release notes](CHANGELOG.md)

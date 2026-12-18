# Local workers, Codex Cloud and automation

Three independent choices matter. The git host stores your branch. The execution environment runs a task. The scheduler determines when another run starts. You can work on Cursor Origin locally, submit a task against its GitHub mirror, and still keep publication under the local coordinator’s control.

## Choose an execution environment

| Situation | Recommended route | Verify |
| --- | --- | --- |
| Read-only investigation across modules | Native subagents | Distinct scopes and cited files |
| Competing implementations | Separate local git worktrees | Base SHA, paths, results and independent checks |
| Local desktop app, private data or unpushed edits | Local execution | Access to the actual app and safe test data |
| Independent task on a pushed branch | [Codex Cloud](https://developers.openai.com/codex/cloud) | Environment, account access, published SHA and worker evidence |
| Recurring maintenance | Codex automation | Actual schedule, owner, latest result and stop rule |

Use `$pstack-codex:swarm` to delegate independent work. Native workers may share the checkout. Separate competing writers before dispatch and batch to the client’s concurrency limit. With no available workers, a single agent can carry out separable steps, but mandatory independent verification remains open.

## Run a hosted task

The [remote dispatch skill](../plugins/pstack-codex/skills/remote-agent-dispatch/SKILL.md) wraps the experimental `codex cloud` commands. Confirm they exist on the machine and that the environment is connected to the intended GitHub repository. A local installation does not install pstack in a hosted environment. Provision the plugin there, or supply a reviewed copy of its skills directory and role briefs through the environment setup. Include the actual remote location of `poteto-mode/worker.md` in the task brief. Verify the environment can run the project’s build and verifier. No environment ID is selected automatically.

Set `PSTACK` to the absolute path of `plugins/pstack-codex/bin/pstack.mjs` in a local checkout. In the target project, choose the GitHub remote from `doctor`. Replace `ENV_ID` with the Codex Cloud environment ID. Save the brief outside the repository so the worktree stays clean.

```sh
node "$PSTACK" doctor
brief=$(mktemp)
printf '%s\n' 'Trace a failing import. Run the project verifier. Return a proposed patch and the before/after output. Do not publish.' > "$brief"
node "$PSTACK" cloud plan ENV_ID github "$brief"
```

Read the preview. It includes the project, branch, starting commit and text that would leave the machine. Do not include secrets. When authorized to start the job, use the same inputs.

```sh
node "$PSTACK" cloud submit ENV_ID github "$brief"
node "$PSTACK" cloud status TASK_ID
node "$PSTACK" cloud diff TASK_ID
```

The submit command compares the remote branch SHA with local HEAD. The prompt asks the worker to stop if the SHA changed before startup. The CLI chooses the actual repository through the environment. The helper cannot inspect this account-level mapping. Verify it yourself or through the authorized Cloud UI.

Record the task ID and starting SHA. If submission times out, inspect `codex cloud list` before retrying. Inspect the diff before applying. In a clean scratch worktree at the recorded starting SHA, run `node "$PSTACK" cloud apply TASK_ID`. Review every changed file and rerun local verification. A cloud patch does not imply an approved push, PR, or merge.

## Work across forges

Use [origin-forge](../plugins/pstack-codex/skills/origin-forge/SKILL.md). In this repository `origin` points at Cursor Origin and `github` points at GitHub. In a regular GitHub clone, `origin` usually points at GitHub. The host in the URL determines which tool to use. If a mirror lags, compare `git ls-remote --heads origin main` with `git ls-remote --heads github main`. Wait for replication or fix the mirror before delegating. Don't create an unrelated branch or submit against a stale mirror.

## Run unattended

Use `$pstack-codex:automate-goal` and start with a manual dry run. For example, ask it to check the project verifier every weekday at 09:00 in a named timezone, report only failures and stop after two consecutive environment errors. Inspect the schedule in the app. Distinguish a recurring automation from an active chat that is waiting. Keep retries bounded and the status record accessible to the next run.

[Benny](../plugins/pstack-codex/automations/benny/README.md) is an optional pair of workflows for issue triage and reproduction. It requires authorized messaging and issue tracker integrations, a thread-safe test, a project driver and reliable event delivery or approved polling. There is no automatic Slack subscription. Unconfigured jobs stay dormant.

The [bot UI skill](../plugins/pstack-codex/skills/make-bot-ui/SKILL.md) can guide construction of a local panel for a specific workflow. No web server, listener, webhook URL or public tunnel is created by installation.

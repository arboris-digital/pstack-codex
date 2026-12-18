// Adapt instructions only. Leave fixtures, algorithms and executable examples intact.
const contract = 'Read [the Codex execution contract](../poteto-mode/references/codex.md) before delegation, project changes or external operations.';
const history = 'Use only the current thread, explicitly selected project conversations or exports, and this project’s decisions.tsv, .pstack/plans/ and .pstack/resume.md. Report history gaps. Never sweep unrelated chats.';
function sections(text, start, end, content) {
  const a = text.indexOf(start), b = text.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw Error('Upstream section moved: '+start);
  return text.slice(0,a) + content.trim() + '\n\n' + text.slice(b);
}
function lead(text, statement) {
  return text.replace(/^# .+$/m, title => title+'\n\n'+statement);
}
function mode(text) {
  text = sections(text,'## Autonomy','**No is an acceptable answer.',[
    '## Autonomy', '',
    'Read [Codex execution](references/codex.md) first. Resolve all playbook and script paths from this folder. Work to the requested outcome and stay within the granted scope. For a local task stop before external publication. A long run extends time, never permissions.',
  ].join('\n'));
  return sections(text,'## Subagents','## Writing the reply',[
    '## Subagents','',
    'The main chat owns the plan and verifies each delegate’s work. Use native Codex subagents, named roles or the bundled role briefs per [Codex execution](references/codex.md). Start each local brief with the full path to worker.md. Use the poteto-agent brief for implementation. Pass the goal, allowed paths, starting commit, proof and reporting requirements. Give each writer independent output. Inspect the diff yourself.',
    '',
    'Read effective model choices via `node <plugin>/bin/pstack.mjs models`. Inherit unless a valid choice is available and authorized. Distinguish independent workers from distinct models and providers. Preserve review separation and disclose missing seats. For hosted work follow [remote-agent-dispatch](../remote-agent-dispatch/SKILL.md).',
  ].join('\n'))
    .replace(/^- Starting any agent.*$/m,'- Give every worker the operator’s goal and the scoped brief below. Resolve paths inside the actual execution environment.')
    .replace("not Cursor's built-in babysit skill", 'use the bundled watcher for GitHub only')
    .replace('todolist tool','available plan tracker or a Markdown checklist');
}
function workflows(text) {
  return text
    .replace(/^3\. Pick the runners .*$/m,'3. Read the Codex contract. Use the `arena` seats (or `architect` or `interrogate` when called by that skill). Choose at least two independent candidates. Label any repeated models and dropped seats. A lone result is inconclusive as a comparison.')
    .replace(/^After all Phase B candidates .*$/m,'After all candidates finish, select the configured `judge` only if a different provider is actually available and authorized. Otherwise explicitly skip cross-provider judging. When available, have the independent judge score blinded outputs by path label against the rubric and recommend a base while you read. A same-provider second opinion is optional and must be labeled.')
    .replace(/^3\. Pick the worker model .*$/m,'3. Use the configured `swarm` role, or `verification` for proof. For a model race name each available model up front. Inherit when unspecified.')
    .replace(/^Spawn all N workers .*$/m,'Dispatch native Codex workers in parallel within available capacity. When hosted work was requested and preflight succeeds, use [remote-agent-dispatch](../remote-agent-dispatch/SKILL.md) for independent Cloud tasks. Keep local-only inputs in separate local worktrees.')
    .replace(/^When a worker must start .*$/m,'Pin a non-default branch by name and SHA in each brief. For Cloud verify that SHA on the selected GitHub remote before submission.')
    .replace('the `interrogate reviewers` line in place of `arena runners`','`interrogate` seats in place of `arena` seats')
    .replace('as `generalPurpose`','as an independent Codex reviewer')
    .replace('Spawn one Task subagent with `subagent_type: generalPurpose` and `readonly: true`','Spawn one native Codex subagent with a read-only brief')
    .replace('Spawn `Task` with `subagent_type: "comment-sicko"`','Spawn a native worker with the [comment-sicko role](../../agents/comment-sicko.toml)')
    .replaceAll('with `run_in_background: true`','using the available native Codex subagents')
    .replace(/`subagent_type: "([^"]+)"`/g, '[$1](../../agents/$1.toml)')
    .replace(/from the `cursor-team-kit` plugin|from `cursor-team-kit`/g,'from this bundle')
    .replace(/ \(default `claude-[^`]+`\)/g,' (default inherit)')
    .replace('`claude-opus-5-5-medium-fast`','the inherited model')
    .replace('spawn a subagent on another vendor\'s model than the one that did the work','request an independent reviewer, preferably on a different provider when available. Disclose a missing cross-provider review')
    .replace('in agent mode because readonly strips MCP access','with read-only instructions and only the relevant available connectors')
    .replaceAll('todolist','checklist');
}
function playbook(text) {
  return text
    .replace(/GitHub CLI .*?record the fallback\./g,'Use the bundled origin-forge skill to select and verify the forge.')
    .replace("Use `gh` by default, or `origin pr` when Origin's CLI resolves the repository.",'Use origin-forge for the chosen PR host.')
    .replace('when Origin\'s CLI resolves the repository','for a verified Origin target')
    .replaceAll('a Cursor cloud agent','an isolated Codex worker')
    .replace('the root agent\'s store (path in the system prompt)','the coordinator’s agreed durable handoff location')
    .replace('arm `/loop 1h`','use an authorized hourly Codex automation or active session wait')
    .replace('re-reads this playbook from trunk','re-reads this installed playbook')
    .replace('Replace a stuck agent at once, without waiting for its stop to land.', 'Confirm the old writer has stopped or isolate its replacement before assigning writes.')
    .replace('Each owner is an isolated Codex worker','For Cloud tasks the local coordinator owns git publication and landing on behalf of the worker. Each local owner is an isolated Codex worker')
    .replace(/^2\. Pick the wake mechanism.*$/m,'2. Use a watcher for an event, or bounded in-session waits at meaningful intervals. For a recurring wake use the automate-goal skill with a clear stop predicate and authorization. Record the actual schedule ID or state that this run requires an active session.')
    .replace("Cursor's `/loop` command",'the autonomous-run playbook')
    .replaceAll('`/loop` per component','Repeat per component')
    .replaceAll('under `/loop`','with bounded waits')
    .replace(/Read each candidate's local transcript .*?unrelated projects\./,'Use only candidate-specific traces or user-selected exports. If unavailable, mark adherence unknown and the affected conclusion inconclusive.')
    .replace(/A local transcript under .*?or a pushed branch\./,'Start with .pstack/resume.md, decisions.tsv, a user-selected thread or export, a Codex Cloud task ID, or a pushed branch.')
    .replace(/For the compaction trigger write .*?resume\.md`\./,'Write the note to `.pstack/resume.md`, or an agreed private path for sensitive work.')
    .replace('Commit uncommitted edits','When authorized, commit only your own uncommitted edits')
    .replace('Invoked at the end of every other playbook.', 'Use for a requested PR. Without publication authority, prepare a local summary and stop before pushing or posting.')
    .replace('`gh pr merge <pr> --squash`','`gh pr merge <pr> --squash --match-head-commit <verified-sha>`')
    .replace('**create-skill** skill (Cursor’s built-in for authoring SKILL.md files)','Codex **skill-creator** skill')
    .replace("**create-skill** skill (Cursor's built-in for authoring SKILL.md files)",'Codex **skill-creator** skill');
}
export function adapt(path, text, names) {
  const skill = path.split('/')[1];
  if (path === 'skills/poteto-mode/SKILL.md') text = mode(text);
  if (path === 'skills/poteto-help/SKILL.md') {
    text = sections(text,'## Find out what they need','## Pick a skill',
      '## Get started\n\nRead [setup-pstack](../setup-pstack/SKILL.md). Run [poteto-mode](../poteto-mode/SKILL.md) with a goal and a check. See [recipes](references/recipes.md) and [prompting](references/prompting.md). For PRs, use origin-forge. Review cloud prerequisites via remote-agent-dispatch.');
    text = text.split('Close calls:')[0] + 'For troubleshooting and all playbooks read the [installed guide](../../guide.md). Give one concrete prompt for the user’s case.';
    text = text.replace('a Grok Bot over a webhook','a Codex workflow').replace('as cloud agents','as local or hosted workers');
  }
  text = workflows(text)
    .replace('via create-skill + unslop','via skill-creator and unslop')    .replace('a Custom Mode keeps it on','new chats can invoke the skill again')
    .replace('https://github.com/cursor/plugins/blob/main/pstack/','https://github.com/arboris-digital/pstack-codex/blob/main/plugins/pstack-codex/')
    .replace('`allow_multiple: true` for category questions','allowing multiple choices when supported')
    .replaceAll('`/visualize`','an available Codex visualization tool')
    .replaceAll('a an available Codex visualization tool chart','a chart from an available Codex visualization tool')
    .replace('Resolve the active PR and inspect','Resolve the active PR using origin-forge. On Origin use `origin pr view N --checks`. On GitHub inspect')
    .replace('4. Push, re-check','4. When publishing is authorized, push, re-check')
    .replace('Do not park reversible work for the human or use a user question.', 'Resolve reversible questions through evidence.')
    .replaceAll('/verify-<app>','$verify-<app>')
    .replace(/^paths: \[.*\]\n/m,'')
    .replace('Put out-of-band fixes in their own PR.', 'Record unrelated fixes as follow-ups. Only publish if requested.')
    .replace('Use `gh pr checks` as the source of truth','Use the selected forge’s PR checks as the source of truth')
    .replace('Keep `gh pr checks` as the source of truth','Keep the selected forge’s PR checks as the source of truth');
  if (path.includes('/playbooks/')) text = playbook(text);
  if (path === 'skills/poteto-mode/worker.md') text = 'Follow the user’s scope, project permissions and the [Codex contract](references/codex.md). This brief grants no extra authority. Return blockers to the coordinator.\n\n' + text;
  if (path.endsWith('/SKILL.md') && !['poteto-mode','poteto-help'].includes(skill) && !skill.startsWith('principle-')) text = lead(text,contract);
  if (skill === 'deslop') text += '\nInspect staged, unstaged and branch changes against the actual target base. Keep only in-scope cleanup. Re-run the affected checks and report any remaining uncertainty.\n';
  if (skill === 'architect') text += '\nFor a contested design, pass the configured architect panel to arena. Check each candidate on the same concrete scenario and revisit the shape if proof fails.\n';
  text = text
    .replace(/^Transcripts live at .*$/m, history)
    .replace(/^Locate the active workspace's transcripts .*$/m, history)
    .replace(/Read this run's transcript under .*?private chats\./,'Use the visible run or an explicitly supplied export. State what could not be audited.')
    .replaceAll("Cursor's built-in `create-skill`",'Codex `skill-creator`')
    .replaceAll('`create-skill`','`skill-creator`')
    .replaceAll('`AskQuestion`','a user question')
    .replace('Use the a user question tool (structured multi-choice)','Use a structured question when available')
    .replace('`disable-model-invocation: true` by default','`name` and `description`. Set `policy.allow_implicit_invocation: false` in agents/openai.yaml for explicit invocation')
    .replaceAll('~/.cursor/skills','~/.agents/skills')
    .replaceAll('.cursor/skills','.agents/skills')
    .replaceAll('.cursor/rules/**','.codex/agents/**')
    .replaceAll('`/loop`','the autonomous-run playbook')
    .replaceAll('/loop until done','repeat until done')
    .replace(/^(?:disable-model-invocation: true|icon: crown|color: yellow)\n/gm,'');
  return text.trimEnd().replace(/(^|[`\s("'[])\/([a-z][a-z-]+)(?=[`\s"',.:?!)]|$)/gm,
    (whole,before,name)=> names.has(name) ? before+'$pstack-codex:'+name : whole) + '\n';
}
export function benny(path,text) {
  if (path === 'automations/benny/skills/setup-benny/SKILL.md') {
    text = sections(text,'## 1. Copy','## 2. Adapt',
      '## 1. Copy the pack\n\nRead ../../FOR_AGENTS.md and follow its Codex setup. Keep project configuration outside this pack. Verify both jobs can read the operational files and shared pstack skills from the target environment.');
    text = sections(text,'## 7. Prepare','- Name `benny-triage`.',
      '## 7. Prepare the live automations\n\nUse automate-goal to prepare two reviewed automation drafts. Check existing schedules by ID before creating either. Require a supported event trigger, or explicitly approved polling with durable thread deduplication. Confirm permissions, routing and dry-run results before activation.\n\n### Triage');
    text = sections(text,'Do not duplicate `automate`','## 8. Test','Keep both workflows paused until tested on an authorized channel. Record IDs and rollback instructions.');
  }
  return text.replaceAll('.cursor/settings.json`, `','').replaceAll('.cursor/','.pstack/')
    .replaceAll('Cursor','Codex').replaceAll('the built-in `/automate` skill','the automation owner')
    .replaceAll('`automate`','the automation owner').replace('After the triage editor handoff is complete, give the automation owner this complete repro and fix intent:', '### Reproduction and fix')
    .replaceAll('disable-model-invocation: true\n','');
}

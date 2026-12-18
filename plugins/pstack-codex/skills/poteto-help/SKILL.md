---
name: poteto-help
description: Guides users through pstack setup, $pstack-codex:poteto-mode, and picking the skill, playbook, or principle for a task. Type $pstack-codex:poteto-help with a question.
---

# Poteto help

Answer the user's question about pstack, hand them a prompt they can send, and link the file the answer came from. For a help question, don't start the work. The user asked how, and a pstack run spends real tokens, so let them send the prompt.

A message that asks for work, such as "use pstack to fix this bug", is not a help question. Read [`poteto-mode`](../poteto-mode/SKILL.md), do the work under it, and mention once that new chats can invoke the skill again.

This file maps questions to the skills and guide pages that hold the answers. Those files own the details. Read the file you route to before you quote it, and trust it when it disagrees with this map. The links here point into the installed plugin, which the user may not be able to open, so give the user the file's public copy: `https://github.com/arboris-digital/pstack-codex/blob/main/plugins/pstack-codex/` followed by its path.

## Get started

Read [setup-pstack](../setup-pstack/SKILL.md). Run [poteto-mode](../poteto-mode/SKILL.md) with a goal and a check. See [recipes](references/recipes.md) and [prompting](references/prompting.md). For PRs, use origin-forge. Review cloud prerequisites via remote-agent-dispatch.

## Pick a skill

The default answer is `$pstack-codex:poteto-mode`, which runs most of the others when its steps need them. Name a skill directly when the user wants more or less of something than the playbook gives. Read the skill before you recommend it, and give one example prompt.

| The user wants to | Skill |
|---|---|
| Do any non-trivial task with rigor | [`$pstack-codex:poteto-mode`](../poteto-mode/SKILL.md) |
| Check that the agent understood their goal and the problem before it starts | [`$pstack-codex:in-your-own-words`](../in-your-own-words/SKILL.md) |
| Get a prompt rewritten deeper, not bigger, before sending it: what a top professional would add, their raw material and methods, and an outside check. It returns the prompt and doesn't do the task | [`$pstack-codex:sharpen`](../sharpen/SKILL.md) |
| Learn the expert words for what they're building, including words borrowed from neighboring fields, with every cited source checked, and get their description rewritten with them | [`$pstack-codex:reframe`](../reframe/SKILL.md) |
| Know how code works now, or where new code should live | [`$pstack-codex:how`](../how/SKILL.md) |
| Know why code is shaped this way, or where a number came from | [`$pstack-codex:why`](../why/SKILL.md) |
| Understand a change or subsystem, explained plainly | [`$pstack-codex:teach`](../teach/SKILL.md) |
| Catch up on their own recent work on a topic | [`$pstack-codex:recall`](../recall/SKILL.md) |
| Catch up on what changed in this chat since their last message, in plain words and small visuals, with every item waiting on them listed and decidable from the reply alone | [`$pstack-codex:ketchup`](../ketchup/SKILL.md) |
| Catch up like `$pstack-codex:ketchup`, in a short subtitled video of slides, with the waiting calls as text under it | [`$pstack-codex:ketchup-video`](../ketchup-video/SKILL.md) |
| Know what a small diff could break outside itself | [`$pstack-codex:blast-radius`](../blast-radius/SKILL.md) |
| Settle types and module shape before code that crosses a function boundary | [`$pstack-codex:architect`](../architect/SKILL.md) |
| Get several attempts at one brief, merged into the best one | [`$pstack-codex:arena`](../arena/SKILL.md) |
| Run parallel checks over slices, or race workers, as local or hosted workers | [`$pstack-codex:swarm`](../swarm/SKILL.md) |
| Have different models review a diff and try to break it | [`$pstack-codex:interrogate`](../interrogate/SKILL.md) |
| Fix a bug test-first when a cheap local test exists | [`$pstack-codex:tdd`](../tdd/SKILL.md) |
| Apply TypeScript rules to `.ts` or `.tsx` work | [`$pstack-codex:typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| Strip comments before review, using a reviewer that didn't write them | [`$pstack-codex:no-comments`](../no-comments/SKILL.md) |
| Clean AI tells out of prose | [`$pstack-codex:unslop`](../unslop/SKILL.md) |
| Write docs, an RFC, a README, a PR description, or a commit message to a standard | [`$pstack-codex:technical-writing`](../technical-writing/SKILL.md) |
| Hear the last reply again in plain words | [`$pstack-codex:bro`](../bro/SKILL.md) |
| Give agents a scripted way to drive the app and prove behavior | [`$pstack-codex:create-verification-skill`](../create-verification-skill/SKILL.md) |
| Bring a verification skill and its feature map back in line with the app | [`$pstack-codex:maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| Formally verify a race, invariant, or other property that tests rarely reach | [`$pstack-codex:create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md) |
| Bring a formal verification back in line after the code it covers changed, and learn whether a failure is drift or a bug | [`$pstack-codex:maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md) |
| Show a TLA+ model or a Lean 4 proof as Mermaid charts, with the shortest path to each rule break or unproven gap | [`$pstack-codex:statechart`](../statechart/SKILL.md) |
| Vet a performance number before reporting or acting on it | [`$pstack-codex:benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| Run a large or cross-cutting change, or one to review after stepping away | [`$pstack-codex:figure-it-out`](../figure-it-out/SKILL.md) |
| Keep a decision log during a run, and review it afterward | [`$pstack-codex:show-me-your-work`](../show-me-your-work/SKILL.md) |
| Pick a model for each role and a reasoning budget | [`$pstack-codex:setup-pstack`](../setup-pstack/SKILL.md) |
| Turn their own working habits into a personal mode skill | [`$pstack-codex:automate-me`](../automate-me/SKILL.md) |
| Turn what a finished task taught into skill edits | [`$pstack-codex:reflect`](../reflect/SKILL.md) |
| Stop agents from repeating the same mistakes in this repo | [`$pstack-codex:correct`](../correct/SKILL.md) |
| Audit agent-facing prose, replace enforceable rules with code and checks, and prune the rest by blinded ablation | [`$pstack-codex:no-prose`](../no-prose/SKILL.md) |
| Build a page whose buttons wake a Codex workflow | [`$pstack-codex:make-bot-ui`](../make-bot-ui/SKILL.md) |
| Find their way around pstack | `$pstack-codex:poteto-help` |

If a skill directory next to this one is missing from the table, read its frontmatter and route by its description. The `principle-*` directories are covered under principles below.

For troubleshooting and all playbooks read the [installed guide](../../guide.md). Give one concrete prompt for the user’s case.

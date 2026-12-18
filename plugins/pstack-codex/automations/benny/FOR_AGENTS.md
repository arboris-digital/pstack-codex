# Set up Benny on Codex

This dormant pack covers triage and a separate reproduction workflow. Installation never creates jobs. Use the bundled automate-goal skill for scheduling. Do not activate jobs, send messages or open PRs unless the user explicitly requests those actions.

Copy the pack to `.pstack/automations/benny/` in the target repository when asked. Diff any existing pack first. Keep user settings and mappings under `.pstack/benny/` and secrets in the host's secret store. Use [setup](skills/setup-benny/SKILL.md) to configure channel, tracker, identity, repository, verification and routing. Verify pstack and the control skill are available to the execution environment. Keep job instructions pointed at these committed operational files, never a personal plugin cache.

Use an event connection only when the host supports it. For approved polling, claim each (workspace, channel, root thread timestamp, stage) once, lock concurrent retries, and recheck for existing results before posting. When reading polling inputs, use the matching top-level message as the trigger for the operational skill. A missing identity, permitted trigger or durable deduplication store blocks activation. Return draft instructions and gaps. Verify both jobs on a test thread before enabling normal traffic.

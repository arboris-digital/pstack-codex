# Benny

[Setup and safety](FOR_AGENTS.md) · [Triage](skills/triage-issue-reports/SKILL.md) · [Reproduction](skills/reproduce-and-fix-issues/SKILL.md) · [Configuration template](templates/configuration.example.yaml)

The triage job classifies an incoming report and responds in its thread. The second job waits for a trusted marker, reproduces the issue on the actual surface and prepares an authorized fix. A missing or unsupported connector leaves the job dormant.

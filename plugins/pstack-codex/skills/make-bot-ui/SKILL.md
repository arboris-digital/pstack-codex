---
name: make-bot-ui
description: "Build a small local control panel for a Codex workflow, with bounded server-side actions, status, and optional authenticated webhook delivery."
---

# A local control panel

Read [automate-goal](../automate-goal/SKILL.md). Define a small set of actions, the approval boundary, the result shown to the operator and the job states. Reuse a project UI when possible.

1. Use a server bound to loopback on an unused port. Render a form per action, input validation, a preview of intended effects, pending state, last result, actionable failures and a stop control. Use accessible labels and keyboard navigation. Validate Host and Origin and require CSRF protection for writes.
2. Map action IDs to fixed server-side functions. For a Codex Cloud action, use the preview and submission helper from [remote-agent-dispatch](../remote-agent-dispatch/SKILL.md) with a fixed repo and environment. Keep the request data separate from commands. Never pass user text to a shell. Do not expose an arbitrary prompt runner to the network.
3. For an existing webhook, confirm its documented payload, trusted HTTPS origin and authorization. Supply secrets server-side through an approved secret store. Never send keys to the page, repository, logs or chat. Bound payloads, reject redirects and replayed requests, track an idempotency key and validate the response. Do not invent a Codex webhook endpoint.
4. Show a local preview and confirm state before and after one harmless action. Prove invalid input and duplicate clicks cannot cause a second write. Test failed authorization and timeouts. For requested tailnet access use the user's approved authenticated private proxy, preserve access control, test from the target device and provide a shutdown command. No public exposure by default.

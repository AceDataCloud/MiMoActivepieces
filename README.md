# Ace Data Cloud MiMo for Activepieces

Run one MiMo 2.6 text completion from an Activepieces flow using its own Ace Data Cloud application key. Map the answer, finish reason, reported model and token counts into later steps. [Public API](https://docs.acedata.cloud/openapi/mimo.json)

## Quick start

1. Install `@acedatacloud/piece-mimo` in Activepieces CE 0.94.0 or later.
2. Add **Complete text with MiMo 2.6** and configure an Ace Data Cloud application key with MiMo access. Select Pro or Flash, enter or map one text prompt of up to 8000 characters, then enable **Confirm billable request**. [Applications](https://platform.acedata.cloud/console/applications?utm_source=activepieces&utm_medium=referral&utm_campaign=evergreen)
3. Run the action once and pass `answer` downstream. The default is `mimo-v2.6-pro`; `mimo-v2.6-flash` is also available. This single-turn text action disables thinking and sets a 2048-token completion budget. `finishReason: length` identifies a shortened response. Usage fields are null when absent. The MiMo API is currently Beta; check its current pricing before running a flow.

Leave step retries off. After a timeout, check application history before running the action again. The manual quickstart starts with an empty connection and billing confirmation disabled. [Quickstart](examples/mimo-quickstart.json)

## Development

Use Node.js 24. Run `npm ci`, `npm test`, and `npm pack --dry-run`. The tests use fixtures. [MIT license](LICENSE)

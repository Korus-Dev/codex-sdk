# Changelog

## 0.177.4

- Target codex-cli 0.177.4 with 14 new client requests and two new notifications. These include streaming thread search, search cancellation, turn metadata, approved plan preparation, and model provider settings.
- Allow callers to omit optional request parameters such as those for `account/voiceSettings/read`.
- **Breaking types:** Remove `currentTime/read` and its request and response types. Update locally constructed protocol values for new required fields, including `Turn.clientTurnId` and `ThreadTurnsListTurn.metadata`. Both fields allow `null`.

## 0.167.1

- Define the public package entry points with an explicit exports map.
- Standardize ESM builds, installed-package verification, documentation, and release workflows.
- Add quiet agent test runs with failure details and a completion marker.
- Continue targeting the unchanged codex-cli 0.167.0 protocol schema.

## 0.167.0

- Typed Codex app-server requests, notifications, and server-request responders using the codex-cli 0.167.0 schema.
- Stdio and Unix control-socket transports, executable discovery, and explicit discovery opt-out.
- Request lifecycle timing hooks with isolated observer errors and no protocol payloads.
- ESM runtime exports and TypeScript declarations for bundler-based projects.
- VitePress guides, API inventory, quality CI, and npm publishing workflows.

# AngryVPN Cloudflare Monorepo
[![Checked with Biome](https://img.shields.io/badge/Checked_with-Biome-60a5fa?style=flat&logo=biome)](https://biomejs.dev)

AngryVPN is a Cloudflare-first monorepo for a Telegram-driven VPN commerce and operations platform.

This repository contains the early public codebase for:
- a Telegram bot
- an internal data-services backend
- a dashboard web application
- shared internal packages for domain models, contracts, infrastructure adapters, provider integrations, and i18n

## Status

This project is in active early development.

The architecture is centered around:
- Cloudflare Workers
- D1, KV, Queues, and related Cloudflare platform primitives
- Effect for core application logic
- grammY for the Telegram bot
- TanStack Start for the dashboard
- pnpm workspaces + Turborepo for monorepo management

## Monorepo layout

```text
apps/
  telegram-bot/
  data-services/
  dashboard/

packages/
  model/
  contracts/
  core/
  platform-cloudflare/
  provider-vpn/
  i18n/
  testing/
```

## Design goals

- single source of truth for schemas and shared domain definitions
- clean separation between deployable apps and internal packages
- effect-first business logic
- Cloudflare-native deployment model
- typed internal contracts between services
- clean Git history and disciplined contribution flow

## Applications

`apps/telegram-bot`
Telegram bot runtime for user-facing flows, notifications, and chat-based interaction.

`apps/data-services`
Internal business backend and system-of-record service for:
- users
- wallet and ledger logic
- orders and payments
- usage settlement
- provider orchestration
- notifications
- support/admin actions

`apps/dashboard` 
Dashboard web application for admin, support, and selected public user-facing pages.

## Packages
`packages/model`
Canonical schema, identifiers, and shared domain types.

`packages/contracts`
Shared transport contracts and DTOs.

`packages/core`
Effect-first domain workflows and policies.

`packages/platform-cloudflare`
Cloudflare-specific runtime adapters and infrastructure helpers.

`packages/provider-vpn`
VPN provider ports and adapters.

`packages/i18n`
Shared localization resources and locale helpers.

`packages/testing`
Shared fixtures, fakes, and test helpers.

## Development

This repository uses:

- pnpm workspaces
- Turborepo
- TypeScript
- Biome
- Wrangler
- Vite where required by the dashboard

Common commands:
```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
```

## Branching model
- `main` is the protected primary branch.
- All work should happen in short-lived topic branches created from `main`.
- Pull requests should target `main`.
- Release tags use the form vX.Y.Z.

Recommended branch prefixes:

- `feat/`
- `fix/`
- `refactor/`
- `docs/`
- `chore/`
- `ci/`

## Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md)
 before opening a pull request.

For security issues, do not open a public issue. Follow [SECURITY.md](./SECURITY.md).

## License

This repository is intended to use a custom, source-available, non-commercial license. Follow [LICENSE.md](./LICENSE.md) for more info.

## Roadmap

The exact roadmap is still evolving, but current focus areas include:

- monorepo foundation
- core schema and domain modeling
- provider abstraction
- Telegram bot runtime
- dashboard foundation
- billing and usage settlement
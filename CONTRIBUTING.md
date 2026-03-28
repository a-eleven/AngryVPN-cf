# Contributing to angryvpn-cf

Thank you for contributing to AngryVPN.

## Ground rules

- Be respectful and constructive.
- Prefer small, focused pull requests.
- Discuss larger changes in an issue before implementing them.
- Keep architecture changes aligned with the monorepo boundaries:
  - `apps/*` for deployable applications
  - `packages/*` for shared internal packages
- Do not duplicate schemas, shared types, or canonical domain models across packages.

## Development flow

1. Branch from `main`.
2. Use a descriptive branch name:
   - `feat/<scope>-<slug>`
   - `fix/<scope>-<slug>`
   - `refactor/<scope>-<slug>`
   - `docs/<scope>-<slug>`
   - `chore/<scope>-<slug>`
   - `ci/<scope>-<slug>`
3. Make focused commits.
4. Run the project checks locally:
   - `pnpm lint`
   - `pnpm typecheck`
   - `pnpm build`
5. Open a pull request into `main`.
6. Address review feedback.
7. Merge with **Squash and merge** unless the maintainer asks otherwise.

## Commit style

Use short, clear commit messages.

Recommended prefixes:
- `feat:`
- `fix:`
- `refactor:`
- `docs:`
- `chore:`
- `ci:`
- `test:`

Examples:
- `feat: add wallet ledger domain types`
- `fix: handle xray usage counter reset`
- `docs: clarify branch naming policy`

## Pull request expectations

A pull request should:
- explain what changed
- explain why it changed
- mention any follow-up work
- update documentation when behavior changes
- avoid unrelated refactors

If your change affects behavior, include a short test plan.

## Version bumps and releases

Version bumps should be submitted as explicit pull requests.

After the version bump is merged to `main`, the maintainer creates a signed annotated tag for the release commit.

## Security

Do not open public issues for security vulnerabilities.
Please follow the process in `SECURITY.md`.

## Questions

If you are unsure where a change belongs, open an issue first.
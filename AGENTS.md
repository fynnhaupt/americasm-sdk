## Project

AmericasM SDK: a monorepo of public npm packages for building on [AmericasM](https://github.com/Vonsek/AmericasM).

## Stack

pnpm workspace, Turborepo, Node 26.

- Language: TypeScript 6
- Tooling: `eslint` (`typescript-eslint`, per package), `prettier`, `husky`, `lint-staged`
- Releases: `@changesets/cli`, `@changesets/changelog-github`

There are no tests and no build step.

## Layout

- `packages/ts-types/` — `@americasm-sdk/ts-types`: types for server scripts in TypeScript that run on Node.js, and for NUI, DUI and loading screen pages
- `packages/tstl-types/` — `@americasm-sdk/tstl-types`: types for TypeScript compiled to Lua with TypeScriptToLua
- `docs/` — conventions and glossary
- `.changeset/` — pending changesets and their config
- `turbo.json` — the tasks Turborepo runs across packages

Before working in a package, read its `AGENTS.md`. Each package has its own ESLint, Prettier and TypeScript config; the root has no ESLint or TypeScript config.

## Commands

Run from the root:

| Command                     | Purpose                             |
| --------------------------- | ----------------------------------- |
| `pnpm turbo run type-check` | Check types in every package        |
| `pnpm turbo run lint`       | ESLint, zero warnings allowed       |
| `pnpm turbo run lint:fix`   | ESLint with fixes                   |
| `pnpm turbo run format`     | Prettier check, root files included |
| `pnpm turbo run format:fix` | Prettier, root files included       |
| `pnpm format`               | Prettier check for root files only  |
| `pnpm changeset`            | Add a changeset                     |

For one package, add a filter, such as `--filter @americasm-sdk/ts-types`.

A Husky pre-commit hook runs lint-staged (Prettier only). The Check workflow runs `format`, `lint` and `type-check` on every PR.

## Releases

Every change that should ship needs a changeset that names the affected packages. On push to `main`, the Deploy workflow opens a release PR; merging it publishes the packages via `pnpm publish-package` (format, lint, type-check, then `changeset publish`).

## Conventions

- Before starting any work, read [docs/CONVENTIONS.md](docs/CONVENTIONS.md) and follow its pointers.

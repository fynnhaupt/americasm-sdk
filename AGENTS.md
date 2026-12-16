## Project

AmericasM Types: TypeScript type definitions for [AmericasM](https://github.com/Vonsek/AmericasM). Shipped as a public npm package (`americasm-types`) on npm. Types only: no runtime code is published.

## Stack

pnpm, Node 26.

- Language: TypeScript 6, `tsc`
- Tooling: `eslint` (`typescript-eslint`), `prettier`, `husky`, `lint-staged`
- Releases: `@changesets/cli`, `@changesets/changelog-github`

## Layout

Source files hold global declarations: consumers' scripts use them, not this package.

- `src/client/` — `/client` entry: types for client scripts
- `src/server/` — `/server` entry: types for server scripts
- `src/shared/` — `/shared` entry: types for shared scripts
- `src/*/index.ts` — the side's default entry
- `src/*/lua.ts` — the side's `/lua` entry, for TypeScriptToLua
- `dist/` — compiled output (git-ignored); only its `.d.ts` files get published

Every entry point is listed in both `exports` and `typesVersions` in `package.json`; keep the two in sync.

## Commands

| Command           | Purpose                       |
| ----------------- | ----------------------------- |
| `pnpm dev`        | Compile in watch mode         |
| `pnpm build`      | Compile to `dist/`            |
| `pnpm lint`       | ESLint, zero warnings allowed |
| `pnpm lint:fix`   | ESLint with fixes             |
| `pnpm format`     | Prettier check                |
| `pnpm format:fix` | Prettier                      |

A Husky pre-commit hook runs lint-staged. There is no test suite.

## Releases

Every change that should ship needs a changeset (`pnpm changeset`). On push to `main`, the Deploy workflow opens a release PR; merging it publishes the package via `pnpm publish-package` (format, lint, build, then `changeset publish`).

## Conventions

- Before starting any work, read [docs/CONVENTIONS.md](docs/CONVENTIONS.md) and follow its pointers.

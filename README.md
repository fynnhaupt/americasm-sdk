# AmericasM Types

<div>
  <img src="https://img.shields.io/badge/Status-WIP-blue" alt="Status">
  <a href="https://github.com/fynnhaupt/americasm-types/actions/workflows/deploy.yaml">
    <img src="https://github.com/fynnhaupt/americasm-types/actions/workflows/deploy.yaml/badge.svg" alt="Deploy">
  </a>
  <a href="https://github.com/fynnhaupt/americasm-types/actions/workflows/audit.yaml">
    <img src="https://github.com/fynnhaupt/americasm-types/actions/workflows/audit.yaml/badge.svg" alt="Audit">
  </a>
</div>

## What is this?

TypeScript type definitions for [AmericasM](https://github.com/Vonsek/AmericasM).

Released as a public npm package on [npm](https://www.npmjs.com/package/americasm-types).

## Installation

```sh
pnpm add -D americasm-types
```

Then add the types for the side you are scripting to your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "types": ["americasm-types/client"]
  }
}
```

Use `americasm-types/server` for server scripts and `americasm-types/shared` for shared ones.

Each side also has a `/lua` entry point with the types for [TypeScriptToLua](https://typescripttolua.github.io):

| Side   | Default                  | Lua                          |
| ------ | ------------------------ | ---------------------------- |
| Client | `americasm-types/client` | `americasm-types/client/lua` |
| Server | `americasm-types/server` | `americasm-types/server/lua` |
| Shared | `americasm-types/shared` | `americasm-types/shared/lua` |

Requires TypeScript 5.0 or later. Works with both CommonJS and ES modules, and with every `moduleResolution` from `node10` to `bundler`.

## Development

Requires [Node.js](https://nodejs.org) 26 and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `pnpm dev`        | Compile in watch mode          |
| `pnpm build`      | Build to `dist/`               |
| `pnpm lint`       | Lint with ESLint               |
| `pnpm lint:fix`   | Lint and fix with ESLint       |
| `pnpm format`     | Check formatting with Prettier |
| `pnpm format:fix` | Fix formatting with Prettier   |

Releases are managed with [Changesets](https://github.com/changesets/changesets): add one with `pnpm changeset` for every change that should land in a release.

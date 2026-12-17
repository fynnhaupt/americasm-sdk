## Package

`@americasm-sdk/ts-types`: global TypeScript type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts that are not compiled to Lua. Types for TypeScriptToLua belong in [`../ts2lua-types`](../ts2lua-types).

## Stack

- TypeScript 6 (peer dependency), checked with `tsc --noEmit`

## Layout

- `index.d.ts` — the package's only entry; currently a placeholder declaration

Every `.d.ts` file in the package gets published. There is no build step and no `dist/`.

## Commands

Run from this directory:

| Command           | Purpose                       |
| ----------------- | ----------------------------- |
| `pnpm type-check` | Check types with `tsc`        |
| `pnpm lint`       | ESLint, zero warnings allowed |
| `pnpm lint:fix`   | ESLint with fixes             |
| `pnpm format`     | Prettier check                |
| `pnpm format:fix` | Prettier                      |

## Rules

- Don't reference Lua types or TypeScriptToLua extensions here.

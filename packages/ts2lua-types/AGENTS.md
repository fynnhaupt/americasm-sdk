## Package

`@americasm-sdk/ts2lua-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts written in TypeScript and compiled to Lua 5.4 with [TypeScriptToLua](https://typescripttolua.github.io). Types for scripts that stay TypeScript or JavaScript belong in [`../ts-types`](../ts-types).

## Stack

- TypeScript 6, checked with `tsc --noEmit`
- `typescript-to-lua` (peer dependency): needs the exact TypeScript version it asks for, so upgrade the two together
- `lua-types` and `@typescript-to-lua/language-extensions`: regular dependencies, because the published types reference them

## Layout

- `index.d.ts` — the package's only entry: references the Lua 5.4 and language extension types; its own declaration is currently a placeholder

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

`type-check` doesn't compile anything to Lua.

## Rules

- AmericasM's sandbox removes parts of the Lua standard library that `lua-types` declares; see "Sandbox" in `README.md`.

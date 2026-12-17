## Package

`@americasm-sdk/tstl-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts written in TypeScript and compiled to Lua 5.4 with [TypeScriptToLua](https://typescripttolua.github.io). Types for scripts that stay TypeScript or JavaScript belong in [`../ts-types`](../ts-types).

## Stack

- TypeScript 6, checked with `tsc --noEmit`
- `typescript-to-lua` (peer dependency): needs the exact TypeScript version it asks for, so upgrade the two together
- `lua-types` and `@typescript-to-lua/language-extensions`: regular dependencies, because the published types reference them. `lua-types` is pinned to an exact version, because `core/sandbox.d.ts` references its internal files and copies from them

## Layout

- `client/index.d.ts`, `server/index.d.ts`, `shared/index.d.ts` — the package's entries, one per side, listed in `exports` in `package.json`; each references the files next to it
- `functions.d.ts` in each side's folder — the functions of that side, after the types they use and the built-in events; `client/` and `server/` don't repeat shared ones
- `client/natives.d.ts` — the named game natives, as their own entry `./client/natives`, because they need the `americasm-compat-fivem` resource. `server/natives.d.ts` is the entry `./server/natives`, empty because natives are client-only. Never reference either from an `index.d.ts`
- `core/sandbox.d.ts` — the Lua 5.4 standard library without what AmericasM's sandbox removes, plus the language extension types; not an entry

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

- Never reference `lua-types/5.4`: it declares functions that AmericasM's sandbox removes (see "Sandbox" in `README.md`). Reference `core/sandbox.d.ts` instead.
- When upgrading `lua-types`, compare the copied declarations in `core/sandbox.d.ts` with the new version.

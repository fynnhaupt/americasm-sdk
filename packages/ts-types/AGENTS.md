## Package

`@americasm-sdk/ts-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) server scripts in JavaScript or TypeScript that run on Node.js. Clients don't run JavaScript, so there are no client types. Types for TypeScriptToLua belong in [`../tstl-types`](../tstl-types).

## Stack

- TypeScript 6 (peer dependency), checked with `tsc --noEmit`

## Layout

- `index.d.ts` — the package's only entry: the types, the built-in events, then the shared and server functions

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
- Type values as AmericasM's Node.js bridge passes them: several results as a tuple, `nil` as `null`, no result as `void`. Leave out functions the bridge doesn't offer (`CreateThread`, `SetTimeout`); its `Wait` returns a promise.

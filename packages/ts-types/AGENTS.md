## Package

`@americasm-sdk/ts-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts: client and shared TypeScript, which AmericasM compiles to Lua itself, and server JavaScript or TypeScript that runs on Node.js. Types for TypeScriptToLua belong in [`../tstl-types`](../tstl-types).

## Stack

- TypeScript 6 (peer dependency), checked with `tsc --noEmit`

## Layout

- `server/index.d.ts` — the entry `./server` for Node.js: the types, the built-in events, then the shared and server functions
- `client/index.d.ts`, `client/natives.d.ts`, `shared/index.d.ts` — the entries `./client`, `./client/natives` and `./shared`; they only reference the same entries of `@americasm-sdk/tstl-types`
- `client/tsconfig.json` — checks the client and shared entries apart from `server/`, because Lua and Node.js declare the same names differently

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

- Don't reference Lua types or TypeScriptToLua extensions in `server/`.
- In `server/`, type values as AmericasM's Node.js bridge passes them: several results as a tuple, `nil` as `null`, no result as `void`. Leave out functions the bridge doesn't offer (`CreateThread`, `SetTimeout`); its `Wait` returns a promise.

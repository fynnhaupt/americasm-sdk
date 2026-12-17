## Package

`@americasm-sdk/ts-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts: client and shared TypeScript, which AmericasM compiles to Lua itself, and server JavaScript or TypeScript that runs on Node.js. Types for TypeScriptToLua belong in [`../tstl-types`](../tstl-types).

## Stack

- TypeScript 6 (peer dependency), checked with `tsc --noEmit`
- `lua-types` and `@typescript-to-lua/language-extensions`: regular dependencies, because `client/` and `shared/` reference them

## Layout

- `server/index.d.ts` — the entry `./server` for Node.js: the types, the built-in events, then the shared and server functions
- `client/`, `shared/` — the entries `./client`, `./client/natives` and `./shared`, with Lua types because AmericasM compiles these scripts to Lua. They are copies of the same files in `../tstl-types`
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

- Don't depend on `@americasm-sdk/tstl-types`. When a file in `client/` or `shared/` changes, make the same change in `../tstl-types`.
- Don't reference Lua types or TypeScriptToLua extensions in `server/`.
- In `server/`, type values as AmericasM's Node.js bridge passes them: several results as a tuple, `nil` as `null`, no result as `void`. Leave out functions the bridge doesn't offer (`CreateThread`, `SetTimeout`); its `Wait` returns a promise.

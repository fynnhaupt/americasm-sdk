## Package

`@americasm-sdk/ts-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) server scripts written in TypeScript that run on Node.js. AmericasM compiles all other TypeScript scripts to Lua; their types belong in [`../tstl-types`](../tstl-types).

## Stack

- TypeScript 6 (peer dependency), checked with `tsc --noEmit`
- `@types/node` (peer dependency): the published types reference it; development uses the oldest major version that AmericasM supports

## Layout

- `server/index.d.ts` — the package's only entry, listed in `exports` in `package.json`; references the files next to it
- `server/functions.d.ts` — the server and shared functions from `sdk.json`, after the types they use and the built-in events
- `server/runtime.d.ts` — the globals AmericasM adds on Node, such as `onNet` and `setTick`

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
- Don't declare `CreateThread` or `SetTimeout`: AmericasM doesn't offer them on Node.
- Don't declare `exports`: `@types/node` already does, as `any`.

## Package

`@americasm-sdk/ts-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) TypeScript that runs as JavaScript: server scripts on Node.js, and the pages of NUI, DUI and loading screens. AmericasM compiles all other TypeScript scripts to Lua; their types belong in [`../tstl-types`](../tstl-types).

## Stack

- TypeScript 6, checked with `tsc --noEmit`
- `@types/node` (optional peer dependency): only `server/` references it; development uses the oldest major version that AmericasM supports

## Layout

- `server/index.d.ts` — the entry for server scripts; references the files next to it
- `server/functions.d.ts` — the server and shared functions from `sdk.json`, after the types they use and the built-in events
- `server/runtime.d.ts` — the globals AmericasM adds on Node, such as `onNet` and `setTick`
- `ui/index.d.ts` — the entry for pages: the messages between a page and its resource
- `ui/compat.d.ts` — the entry for pages that load the script of the `americasm-compat-fivem` resource. Never reference it from `ui/index.d.ts`

The entries are listed in `exports` in `package.json`.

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
- Don't reference `server/` or `@types/node` in `ui/`: pages run in a browser.
- Don't declare `CreateThread` or `SetTimeout`: AmericasM doesn't offer them on Node.
- Declare `exports` with `var`, as `@types/node` does: its type then replaces `@types/node`'s `any`. Keep `skipLibCheck: true` in `tsconfig.json`, because TypeScript reports the clash inside `@types/node` (see [0005](../../docs/decisions/0005-type-the-exports-global.md)).

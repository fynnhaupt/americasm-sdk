## Package

`@americasm-sdk/ts-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) TypeScript that runs as JavaScript: server scripts on Node.js, and the pages of NUI, DUI and loading screens. AmericasM compiles all other TypeScript scripts to Lua; their types belong in [`../tstl-types`](../tstl-types).

## Stack

- TypeScript 6, checked with `tsc` through `scripts/type-check.mjs`
- `@types/node` (optional peer dependency): only `server/` references it; development uses the oldest major version that AmericasM supports

## Layout

- `server/index.d.ts` — the entry for server scripts; references the files next to it
- `server/functions.d.ts` — the server and shared functions from `sdk.json`, after the types they use and `AmericasmServerEvents`, which holds the server and shared built-in events: ts-types has no shared side, so there is no `AmericasmSharedEvents` (see [0008](../../docs/decisions/0008-declare-events-by-side.md))
- `server/runtime.d.ts` — the globals AmericasM adds on Node, after `nodeGlobals` and the `node` forms of `scriptGlobals` in `sdk.json`, such as `onNet`, `setTick`, `source` and `Citizen`, and the `exports` global with the empty `AmericasmServerExports`
- `server/exports.d.ts` — the entry for the exports of the built-in resources, merged into `AmericasmServerExports`, because each needs its resource running. Never reference it from `server/index.d.ts`
- `server/mysql.d.ts` — the entry for the alias exports `oxmysql`, `mysql-async` and `ghmattimysql`, merged into `AmericasmServerExports`, because they exist only in scripts whose resource imports `@americasm-mysql/lib/MySQL.lua`. They follow `importExports` in `sdk.json`, with every form, because the entries' `runtimes` include `node`: callback, result and info. The helper types they name follow the `typesFile` of the `MySQL` import until [#322](https://github.com/Vonsek/AmericasM/issues/322) (see [0007](../../docs/decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)). There is no `MySQL` or `lib` global: `imports` are Lua files. Never reference it from `server/index.d.ts`
- `ui/index.d.ts` — the entry for pages: the messages between a page and its resource, after `pageMessages` in `sdk.json`, and the empty `AmericasmNuiCallbacks` that `AmericasmNuiCallback` and `AmericasmNuiReply` read. `tstl-types/client` declares the same interface, `AmericasmNuiCallbackName` and `AmericasmNuiPayload` for `RegisterNUICallback`; keep both copies the same, except the fallback for unknown names (see [0009](../../docs/decisions/0009-type-nui-callbacks-by-name.md)). It also holds `AmericasmMessageUnion`, the empty `AmericasmNuiMessages`, `AmericasmDuiMessages` and `AmericasmLoadingScreenMessages`, and their unions `AmericasmNuiMessage`, `AmericasmDuiMessage` and `AmericasmLoadingScreenMessage`, which `tstl-types/client` declares the same way for `SendNUIMessage`, `SendDuiMessage` and `SendLoadingScreenMessage`; keep both copies the same, except where the doc comments name the fallback (see [0010](../../docs/decisions/0010-type-nui-messages-by-type.md))
- `ui/compat.d.ts` — the entry for pages that load the script of the `americasm-compat-fivem` resource: `GetParentResourceName`, after `pageGlobals` in `sdk.json`. Never reference it from `ui/index.d.ts`

The entries are listed in `exports` in `package.json`.

Every `.d.ts` file in the package gets published. There is no build step and no `dist/`.

`scripts/type-check.mjs` runs `tsc` for `pnpm type-check`. It is not published.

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
- Declare `exports` with `var`, as `@types/node` does: its type then replaces `@types/node`'s `any`. TypeScript reports the clash inside `@types/node`, so a project that loads `server` with `@types/node` needs `skipLibCheck: true` (see [0005](../../docs/decisions/0005-type-the-exports-global.md)). Don't turn it on in this package's `tsconfig.json`: every file here is a declaration file, so it would check nothing. `scripts/type-check.mjs` ignores that one error instead.

## Package

`@americasm-sdk/ts-types`: global type definitions for [AmericasM](https://git.gtahub.st/Vonsek/AmericasM) TypeScript that runs as JavaScript: server scripts on Node.js, and the pages of NUI, DUI and loading screens. AmericasM compiles all other TypeScript scripts to Lua; their types belong in [`../tstl-types`](../tstl-types).

## Stack

- TypeScript 6, checked with `tsc`
- No dependencies: the package declares Node 26 itself, in the Node core (see [0012](../../docs/decisions/0012-declare-node-after-the-americasm-host.md)). So the `server` types need Node resources on Node 26 or newer and TypeScript 5.8 or newer, although AmericasM accepts Node 22

## Layout

- `core/` — the Node core: `@types/node` 26.6.12 in its own file layout, with `undici-types` 8.9.0 in `core/undici-types/`, each with its MIT `LICENSE`. Only `server/runtime.d.ts` references it, and it is not an entry. Keep it as upstream ships it, except these edits: `module.d.ts` declares no `__dirname`, `__filename`, `exports` or `module`; the imports of `undici-types` point to `core/undici-types/`; `core/undici-types/` has no `/// <reference types="node" />` and no `webidl.d.ts`, which nothing references and which doesn't type-check against `@types/node` 26.6.12. Each edit of an upstream line has an `// AmericasM:` comment where it isn't obvious. ESLint and Prettier skip it
- `server/index.d.ts` — the entry for server scripts; references the files next to it
- `server/functions.d.ts` — the server and shared functions from `sdk.json`, after the types they use and `AmericasmServerEvents`, which holds the server and shared built-in events: ts-types has no shared side, so there is no `AmericasmSharedEvents` (see [0008](../../docs/decisions/0008-declare-events-by-side.md)). It also holds `AmericasmDefineEvents`, the define type that checks a project's events are functions (see [0013](../../docs/decisions/0013-check-declared-entries-with-opt-in-define-types.md))
- `server/runtime.d.ts` — the globals AmericasM adds on Node, after `nodeGlobals` and the `node` forms of `scriptGlobals` in `sdk.json`, such as `onNet`, `setTick`, `source` and `Citizen`, and the `exports` global with the empty `AmericasmServerExports` and its define type `AmericasmDefineExports`, which checks a project's exports are functions (see [0013](../../docs/decisions/0013-check-declared-entries-with-opt-in-define-types.md))
- `server/exports.d.ts` — the entry for the exports of the built-in resources, merged into `AmericasmServerExports`, because each needs its resource running. Never reference it from `server/index.d.ts`
- `server/mysql.d.ts` — the entry for the alias exports `oxmysql`, `mysql-async` and `ghmattimysql`, merged into `AmericasmServerExports`, because they exist only in scripts whose resource imports `@americasm-mysql/lib/MySQL.lua`. They follow `importExports` in `sdk.json`, with every form, because the entries' `runtimes` include `node`: callback, result and info. The helper types they name follow the `typesFile` of the `MySQL` import until [#322](https://github.com/Vonsek/AmericasM/issues/322) (see [0007](../../docs/decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)). There is no `MySQL` or `lib` global: `imports` are Lua files. Never reference it from `server/index.d.ts`
- `ui/index.d.ts` — the entry for pages: the messages between a page and its resource, after `pageMessages` in `sdk.json`, and the empty `AmericasmNuiCallbacks` that `AmericasmNuiCallback` and `AmericasmNuiReply` read. `tstl-types/client` declares the same interface, `AmericasmNuiCallbackName` and `AmericasmNuiPayload` for `RegisterNUICallback`; keep both copies the same, except the fallback for unknown names (see [0009](../../docs/decisions/0009-type-nui-callbacks-by-name.md)). It also holds the empty `AmericasmNuiMessages` and `AmericasmNuiMessage`, one pair for NUI pages, DUI pages and the loading screen, which `tstl-types/client` declares the same way for `SendNUIMessage`, `SendDuiMessage` and `SendLoadingScreenMessage`; keep both copies the same, except where the doc comment of `AmericasmNuiMessage` names its fallback (see [0010](../../docs/decisions/0010-type-nui-messages-by-type.md)). The define types `AmericasmDefineNuiCallbacks` and `AmericasmDefineNuiMessages`, and the `AmericasmExact` and `AmericasmNotFunction` they are built from, also exist in `tstl-types`; keep both copies the same (see [0013](../../docs/decisions/0013-check-declared-entries-with-opt-in-define-types.md))
- `ui/compat.d.ts` — the entry for pages that load the script of the `americasm-compat-fivem` resource: `GetParentResourceName`, after `pageGlobals` in `sdk.json`. Never reference it from `ui/index.d.ts`

The entries are listed in `exports` in `package.json`.

Every `.d.ts` file in the package gets published, and the two `LICENSE` files of `core/`. There is no build step and no `dist/`.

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
- Don't reference `server/` or `core/` in `ui/`: pages run in a browser.
- Don't declare `CreateThread` or `SetTimeout`: AmericasM doesn't offer them on Node.
- Declare `exports` with `var`: AmericasM sets it on `globalThis`. The Node core declares no `exports`, so nothing clashes with it and projects need no `skipLibCheck` (see [0005](../../docs/decisions/0005-type-the-exports-global.md)).
- Don't reference `@types/node` or `undici-types`: the Node core replaces both.

## Package

`@americasm-sdk/tstl-types`: global type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) scripts written in TypeScript and compiled to Lua 5.4 with [TypeScriptToLua](https://typescripttolua.github.io). Types for server scripts that run on Node.js and for pages belong in [`../ts-types`](../ts-types).

## Stack

- TypeScript 6, checked with `tsc --noEmit`
- `typescript-to-lua` (dev dependency only, because the published types don't reference it): needs the exact TypeScript version it asks for, so upgrade the two together
- `@typescript-to-lua/language-extensions`: required peer dependency, because the published types reference it; also a dev dependency, so `type-check` finds it. `lua-types` is not a dependency: the package declares the standard library itself (see [0011](../../docs/decisions/0011-declare-the-lua-standard-library-after-the-sandbox.md))

## Layout

- `client/index.d.ts`, `server/index.d.ts`, `shared/index.d.ts` — the package's entries, one per side, listed in `exports` in `package.json`; each references the files next to it
- `functions.d.ts` in each side's folder — the functions of that side, after the types they use and the built-in events; `client/` and `server/` don't repeat shared ones
- `shared/runtime.d.ts` — the globals that every side gets without an import: the `lua` forms of `source`, `GlobalState` and `Citizen` in `scriptGlobals` of `sdk.json`. All three `index.d.ts` reference it. `print` comes from `core/global.d.ts`. There is no `console`: Lua has none at runtime, and only AmericasM's own compiler rewrites `console.log` to `print`
- `core/` — the Lua 5.4 standard library as AmericasM's sandbox offers it on every side, by [0011](../../docs/decisions/0011-declare-the-lua-standard-library-after-the-sandbox.md), one file per part as in `lua-types/core`: `global.d.ts` (the base functions, `LuaThread` and `LuaUserdata`), `metatable.d.ts` (`LuaMetatable`), and one file per library: `coroutine`, `math`, `os` (with the date tables), `string`, `table` and `utf8`. Signatures and doc comments come from `lua-types` 2.15.0; what it lacks, such as `warn`, `coroutine.close` and the `lax` arguments of `utf8`, follows the Lua 5.4 reference manual, with doc comments written here. A doc comment says where the sandbox behaves differently, and is corrected where `lua-types` describes an older Lua
  - `core/index.d.ts` — references `@typescript-to-lua/language-extensions` and every part, and holds the MIT notice of `lua-types`, which each part points to. Each side's `functions.d.ts` references `../core`, so each side's check covers the folder. Add a new part to `index.d.ts`, and never reference a part from outside `core/`
- `client/runtime.d.ts` — the client's members of those globals: `Citizen.InvokeNative`. `client/index.d.ts` references it
- `compat.d.ts` in each side's folder — the globals of the `americasm-compat-fivem` resource, as their own entries `./client/compat`, `./server/compat` and `./shared/compat`, because they need the resource. The globals follow `compat.functions` in `sdk.json` by `side`; the helper types they name, such as `AmericasmCompat`, follow the files in `compat.typesFiles` for that version until [Vonsek/AmericasM#322](https://github.com/Vonsek/AmericasM/issues/322) adds them to `sdk.json` (see [0007](../../docs/decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)). The `luaWithCompat` members of `Citizen` go into `AmericasmCitizen` in `shared/compat.d.ts`
  - `shared/compat.d.ts` — the compat globals of both sides, such as `Compat`, `json`, the vectors and `promise`. References only `./functions` and `./runtime`, so the shared check covers it
  - `server/compat.d.ts` and `client/compat.d.ts` — reference `../shared/compat`, merge their side's members into `AmericasmCompat` and add their side's globals. They depend only on the shared declarations and their side's functions, so each side's check covers its file. `server/compat.d.ts` also holds the server globals that the resource installs but `sdk.json` lists only as client natives, such as `GetPlayerPed`: they follow `server/compat.lua` at that tag until [Vonsek/AmericasM#323](https://github.com/Vonsek/AmericasM/issues/323)
  - `client/compat.d.ts` also holds the named game natives from `sdk.json`, after the compat functions. AmericasM lists natives for the client only. Where a compat function has the name of a native, the native's declaration stays
  - Never reference a `compat.d.ts` from an `index.d.ts`
- `shared/functions.d.ts` also holds the three exports interfaces and `AmericasmSideExports`, which merges one side's interface with the shared one per resource: `AmericasmSharedExports` for exports that both sides have, declared once, and `AmericasmClientExports` and `AmericasmServerExports` for those of one side only (see [0006](../../docs/decisions/0006-declare-shared-exports-in-their-own-interface.md)). Each side declares the `exports` global itself: `client/` and `server/` in their `functions.d.ts`, from `AmericasmSideExports`, `shared/` in `shared/globals.d.ts`, from `AmericasmSharedExports` alone. So `client/index.d.ts` and `server/index.d.ts` reference `../shared/functions`, never the `shared` entry
- `shared/functions.d.ts` also holds the three events interfaces, each built-in event under its `side` in `sdk.json`: `AmericasmSharedEvents` with the shared events, and the empty `AmericasmClientEvents` and `AmericasmServerEvents`, which `client/functions.d.ts` and `server/functions.d.ts` fill with their side's (see [0008](../../docs/decisions/0008-declare-events-by-side.md)). `AddEventHandler` is declared once, there, and knows `AmericasmSharedEvents` merged with the empty hook `AmericasmSideEvents`. `client/functions.d.ts` and `server/functions.d.ts` make the hook extend their side's interface, so it stays empty in the `shared` entry
- `client/functions.d.ts` also holds the empty `AmericasmNuiCallbacks` that `RegisterNUICallback` reads. `ts-types/ui` declares the same interface, `AmericasmNuiCallbackName` and `AmericasmNuiPayload` for pages; keep both copies the same, except the fallback for unknown names (see [0009](../../docs/decisions/0009-type-nui-callbacks-by-name.md)). It also holds the empty `AmericasmNuiMessages` and `AmericasmNuiMessage`, one pair for NUI pages, DUI pages and the loading screen, which `SendNUIMessage` and `SendLoadingScreenMessage` read and `ts-types/ui` declares the same way for pages; keep both copies the same, except where the doc comment of `AmericasmNuiMessage` names its fallback (see [0010](../../docs/decisions/0010-type-nui-messages-by-type.md))
- `exports.d.ts` in each side's folder — the exports of the built-in resources, as their own entries `./client/exports`, `./server/exports` and `./shared/exports`, because each needs its resource running. `shared/exports.d.ts` holds the shared ones, by the rule in 0006, and references only `./functions`; `client/exports.d.ts` and `server/exports.d.ts` hold only their side's and reference `../shared/exports`. Never reference them from an `index.d.ts`
- `shared/lib.d.ts` — the `lib` global, as its own entry `./lib` for all sides, because it needs the resource to import `@americasm-lib/init.lua`. It lives in `shared/` so the shared check covers it, and references only `./functions`. It follows the `lib` entry of `imports` in `sdk.json`, with its `namespaces`; the helper types it names follow the entry's `typesFile` until [#322](https://github.com/Vonsek/AmericasM/issues/322) (see [0007](../../docs/decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)). It also declares the global `require` that `init.lua` installs when the sandbox has none, after `resources/americasm-lib/init.lua` at that tag (see [0011](../../docs/decisions/0011-declare-the-lua-standard-library-after-the-sandbox.md)). Never reference it from an `index.d.ts`
- `server/mysql.d.ts` — the `MySQL` global and the alias exports `oxmysql`, `mysql-async` and `ghmattimysql`, merged into `AmericasmServerExports`, as their own entry `./server/mysql`, because they exist only in scripts whose resource imports `@americasm-mysql/lib/MySQL.lua`. `MySQL` follows the `MySQL` entry of `imports` in `sdk.json`, the exports follow `importExports`; the helper types they name follow the entry's `typesFile` until [#322](https://github.com/Vonsek/AmericasM/issues/322) (see [0007](../../docs/decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)). References only `../shared/functions`. Never reference it from an `index.d.ts`
- `tsconfig.json` in each side's folder — checks that side on its own, extending `tsconfig.base.json`: each side declares its own `exports` global and fills `AmericasmSideEvents`, so they can't be checked together

Every `.d.ts` file in the package gets published. There is no build step and no `dist/`.

## Commands

Run from this directory:

| Command           | Purpose                               |
| ----------------- | ------------------------------------- |
| `pnpm type-check` | Check types with `tsc`, once per side |
| `pnpm lint`       | ESLint, zero warnings allowed         |
| `pnpm lint:fix`   | ESLint with fixes                     |
| `pnpm format`     | Prettier check                        |
| `pnpm format:fix` | Prettier                              |

`type-check` doesn't compile anything to Lua.

## Rules

- Reference `@typescript-to-lua/language-extensions` and the standard library in `core/` in each side's `functions.d.ts`. Never reference `lua-types`.

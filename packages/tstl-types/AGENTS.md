## Package

`@americasm-sdk/tstl-types`: global type definitions for [AmericasM](https://git.gtahub.st/Vonsek/AmericasM) scripts written in TypeScript and compiled to Lua 5.4 with [TypeScriptToLua](https://typescripttolua.github.io). Types for server scripts that run on Node.js and for pages belong in [`../ts-types`](../ts-types).

## Stack

- TypeScript 6, checked with `tsc --noEmit`
- `ajv` (dev dependency): checks `sdk.json` against its schema
- `typescript-to-lua` (dev dependency only, because the published types don't reference it; the tests compile samples with it): needs the exact TypeScript version it asks for, so upgrade the two together
- `@typescript-to-lua/language-extensions`: required peer dependency, because the published types reference it; also a dev dependency, so `type-check` finds it. `lua-types` is not a dependency: the package declares the standard library itself (see [0011](../../docs/decisions/0011-declare-the-lua-standard-library-after-the-sandbox.md))

## Layout

Every `.d.ts` file is either generated or handwritten; a generated one says so in its first line. The script writes the generated ones from `sdk.json` and `sdk.schema.json` in the root of the repository (see [0014](../../docs/decisions/0014-generate-tstl-types-from-sdk-json.md)).

Entries, listed in `exports` in `package.json`:

- `client/index.d.ts`, `server/index.d.ts`, `shared/index.d.ts` — the normal entries, handwritten; each only references its side's `functions.d.ts`. All others are opt-in entries: never reference one from an `index.d.ts`
- `compat.d.ts` in each side's folder — what `americasm-compat-fivem` gives. `client/compat.d.ts` also holds the named game natives. Those of a side reference `../shared/compat`
- `exports.d.ts` in each side's folder — the exports of the built-in resources. `shared/exports.d.ts` holds the shared ones, by the rule in [0006](../../docs/decisions/0006-declare-shared-exports-in-their-own-interface.md); those of a side reference it
- `shared/lib.d.ts` — `lib`, `xLib` and what else `@americasm-lib/init.lua` installs, such as `require`, for every side as the entry `./lib`
- `server/mysql.d.ts` — `MySQL` and the exports that `@americasm-mysql/lib/MySQL.lua` installs

Behind the normal entries, in each side's folder:

- `functions.d.ts` — generated: the globals of that side. References everything else the side needs. `client/` and `server/` reference `../shared/functions`, never the `shared` entry, because each side declares its own `exports`
- `types.d.ts` — generated: the tables that its declarations use. A type that several entries use stands in the closest one that all of them see
- `events.d.ts` — generated: the built-in events of that side, merged into the interfaces of [0008](../../docs/decisions/0008-declare-events-by-side.md)
- `mergeable.d.ts` — handwritten: the mergeable interfaces, their define types and what reads them. `shared/` has the events, the exports and `GlobalState`, and the types that every define type is built from; `client/` the NUI callbacks and messages; `client/` and `server/` make `AmericasmSideEvents` and `exports` those of their side
- `shared/globals.d.ts` — handwritten: `exports` of a shared script, only for the `shared` entry
- `shared/vectors.d.ts`, `client/handles.d.ts` — handwritten: the exceptions among the types

`ts-types/ui` declares `AmericasmNuiCallbacks`, `AmericasmNuiMessages`, their define types and the types they are built from as well. Keep both copies the same, except the fallbacks for unknown names (see [0009](../../docs/decisions/0009-type-nui-callbacks-by-name.md), [0010](../../docs/decisions/0010-type-nui-messages-by-type.md) and [0013](../../docs/decisions/0013-check-declared-entries-with-opt-in-define-types.md)).

`core/` — handwritten: the Lua 5.4 standard library as AmericasM's sandbox offers it, by [0011](../../docs/decisions/0011-declare-the-lua-standard-library-after-the-sandbox.md), one file per library, `global.d.ts` for the base functions and `metatable.d.ts` for `LuaMetatable`. `index.d.ts` references every part and holds the MIT notice of `lua-types`, where most signatures and doc comments come from. Add a new part there, and never reference a part from outside `core/`.

`scripts/` — the generator and its tests, run directly by Node and not published:

- `generate.mts` — the command; `generate/run.mts` is one run, which writes only after everything succeeded
- `generate/read.mts` — reads and validates the input; `sdk.mts` has the types of what the script reads
- `generate/typescript.mts` and `docs.mts` — turn a type expression into TypeScript, and descriptions into doc comments
- `generate/entries.mts`, `definitions.mts`, `tables.mts` and `declarations.mts` — walk the `api` index and collect the declarations of each entry
- `generate/overloads.mts` — puts the signatures of a function in an order in which none hides a more precise one
- `generate/handwritten.mts` — the type names that the handwritten files declare, which no generated type may take
- `generate/files.mts` — which file holds what, and comparing and writing them
- `generate/exceptions.mts` — the exceptions, each with the signature that `sdk.json` had when its declaration was written; `check-exceptions.mts` compares them, `check-core.mts` compares `core/`
- `test/` — tests of the type conversion, of small SDK objects, of the failures, that every name of the index is declared in its entry, and that sample projects compile, also to Lua

`tsconfig.json` in each side's folder checks that side on its own, because each declares its own `exports`; the one in `scripts/` checks the script. It takes Node's types from the Node core of `ts-types`.

Every `.d.ts` file in the package gets published, so tests keep their samples in strings. There is no build step and no `dist/`.

## Commands

Run from this directory:

| Command               | Purpose                                               |
| --------------------- | ----------------------------------------------------- |
| `pnpm generate`       | Write the generated files, and remove stale ones      |
| `pnpm generate:check` | Fail when a generated file differs                    |
| `pnpm test`           | Run the tests                                         |
| `pnpm type-check`     | Check types with `tsc`, once per side and the scripts |
| `pnpm lint`           | ESLint, zero warnings allowed                         |
| `pnpm lint:fix`       | ESLint with fixes                                     |
| `pnpm format`         | Prettier check                                        |
| `pnpm format:fix`     | Prettier                                              |

## Rules

- When the generator stops at an exception, fit its declaration to the new signature first, then the record in `scripts/generate/exceptions.mts`. Add an exception only when a generated declaration can't work, and say why in a comment.
- When the generator stops at `core/`, add or remove the names by hand, with doc comments written here.
- Reference `@typescript-to-lua/language-extensions` and `core/` in `shared/functions.d.ts`. Never reference `lua-types`.

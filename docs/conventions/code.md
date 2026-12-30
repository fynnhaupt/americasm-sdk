# Code

- Format with Prettier: single quotes, semicolons, no trailing commas, 100 columns (`pnpm turbo run format:fix`).
- Run `pnpm turbo run format lint type-check generate:check test` from the root before calling a change done.
- Use an installed dependency before adding a new one, and add it to the package that uses it, not to the root.
- When a change affects how a package is installed or used, update that package's `README.md`: it is its npm page.

## Types

- Write the types of `ts-types` by hand in `.d.ts` files, and never edit a generated file of `tstl-types`: its first line says that it is one. Change the script or a handwritten file instead, and run `pnpm generate` (see [0014](../decisions/0014-generate-tstl-types-from-sdk-json.md)). Add no runtime code to a published package. The Node core is copied, not written (see [0012](../decisions/0012-declare-node-after-the-americasm-host.md)).
- Keep `.d.ts` files free of top-level `import` and `export`, so their declarations stay global. Pull in other types with `/// <reference types="..." />`. The Node core keeps upstream's imports and exports.
- Take names, signatures, sides and descriptions from [sdk.json](https://americasm.tech/api/v1/sdk.json), not from memory or another source, and declare nothing without an entry there. Every section counts, the globals, page messages, `imports`, `importExports` and `compat` included (see [0002](../decisions/0002-use-sdk-json-as-the-source-of-truth.md)). [0009](../decisions/0009-type-nui-callbacks-by-name.md), [0010](../decisions/0010-type-nui-messages-by-type.md), [0011](../decisions/0011-declare-the-lua-standard-library-after-the-sandbox.md) and [0012](../decisions/0012-declare-node-after-the-americasm-host.md) say which declarations this doesn't cover.
- In `ts-types`, where a description in `sdk.json` names the only values of a field or the members of a table, type them as literals or members (e.g. `status: 403 | 404 | 503`), not as the wider type its signature gives (see [0002](../decisions/0002-use-sdk-json-as-the-source-of-truth.md)).
- In `tstl-types`, take only the structured types of `sdk.json`. Add no list of corrections: report the gap to AmericasM (see [0014](../decisions/0014-generate-tstl-types-from-sdk-json.md)).
- In `ts-types`, declare a helper type after the type file that its entry links for that version: `imports[].typesFile` for `MySQL`. Update them with every new `sdk.json` (see [0007](../decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)).
- In `tstl-types`, a native that `sdk.json` marks `shadowedByFunction` is declared twice: as the native in `client/compat` and as the function in its side's normal entry, each with its own signature and description. The two global declarations merge as overloads, so scripts get the function with or without `client/compat` (e.g. `GetBlipCoords(blip)` in `client/functions.d.ts` and `GetBlipCoords(p0)` in `client/compat.d.ts`).
- From AmericasM's type files and code, take only names and signatures, and write every doc comment yourself: AmericasM is AGPL-3.0, the packages are MIT (see [0007](../decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)).
- When AmericasM's guides or source code at that version don't fit its `sdk.json`, tell the user and ask whether to open an issue in [Vonsek/AmericasM](https://git.gtahub.st/Vonsek/AmericasM/issues). Implement only what fits `sdk.json`, unless, in `ts-types`, the user allows the code for that issue in this update (see [0002](../decisions/0002-use-sdk-json-as-the-source-of-truth.md)).
- Name the type of a table `Americasm` plus its name in the `types` section of `sdk.json` (e.g. `AmericasmServerVehicleOptions` for `ServerVehicleOptions`).
- Look up the latest AmericasM version in [versions.json](https://americasm.tech/api/v1/versions.json), under `latest`. Read the `sdk.json` of that version at `https://americasm.tech/api/v1/<version>.json` (e.g. [3.6.0.json](https://americasm.tech/api/v1/3.6.0.json)): `sdk.json` itself always describes the latest version.
- To move `tstl-types` to a new version, replace `sdk.json` and `sdk.schema.json` in the root with the published files of that version, `<version>.json` and `<version>.schema.json`, unchanged (those of 6.4.0, 6.5.0 and 6.5.1 differ in some entries, see [0014](../decisions/0014-generate-tstl-types-from-sdk-json.md)), and run `pnpm generate`. Fix what it stops at, read the diff, compare the descriptions of the declarations in `scripts/generate/exceptions.mts` with their handwritten doc comments, and name the declarations that went in the changeset.
- When the types move to a new version of `sdk.json`, update the version in `README.md` and in the package's `README.md`.
- When `ts-types` moves to a new version of `sdk.json`, compare its names with the declared ones using a throwaway script that you don't commit, and report the gaps it finds in the PR.
- In `tstl-types`, when `luaRuntime` in `sdk.json` changes, read its signatures and notes and update `core/`: the generator only compares the names (see [0011](../decisions/0011-declare-the-lua-standard-library-after-the-sandbox.md)).
- In `ts-types`, when the types move to a new version of `sdk.json`, compare the globals of the Node core with `bootstrap.js` of `americasm-script-node` at its tag (see [0012](../decisions/0012-declare-node-after-the-americasm-host.md)).
- Names that describe AmericasM's API match the API exactly. The naming rules below apply only to names a package invents.
- Start boolean names with `is` or `has` (e.g. `isPopular`, `isSamePathname`).
- Spell names out and pair related ones (e.g. `newUrl` / `currentUrl`).
- Type tables with unknown fields as `Record<string, unknown>`; use `any` only for free-form values that a script gets, such as custom event arguments, and `unknown` for those it passes in.
- In `ts-types/server`, declare a function only if its `runtimes` in `sdk.json` include `node` (see [0004](../decisions/0004-limit-ts-types-to-typescript-that-runs-as-javascript.md)).
- In `ts-types/server`, type values as they reach Node: Lua's `nil` as `null`, a field missing from a table as optional, several results as a tuple, and no result at all as `undefined`. Type an export's result from its `callerReceives.node`. Where a function behaves differently on Node, add a sentence starting with "On Node" to its description.
- In `tstl-types`, type every function and callback with `this: void`, so TypeScriptToLua passes no extra argument. Leave it out only for methods that Lua calls with a colon, such as `state:set(...)`.

## Tests

- Test with Node's built-in runner (`node:test`), in `scripts/test/*.test.mts` of the package. Test what a project sees: the generated files and what compiles against them, not the script's inner functions, except for the type conversion.
- Take the expected value from a literal or from `sdk.json`, not from the code under test.
- Don't edit `sdk.json` for a test: change a copy in memory, or use `smallSdk`.

# Code

- Format with Prettier: single quotes, semicolons, no trailing commas, 100 columns (`pnpm turbo run format:fix`).
- Run `pnpm turbo run format lint type-check` from the root before calling a change done.
- Use an installed dependency before adding a new one, and add it to the package that uses it, not to the root.
- When a change affects how a package is installed or used, update that package's `README.md`: it is its npm page.

## Types

- Write types by hand in `.d.ts` files, and add no runtime code to a package.
- Keep `.d.ts` files free of top-level `import` and `export`, so their declarations stay global. Pull in other types with `/// <reference types="..." />`.
- Take names, signatures, sides and descriptions from [sdk.json](https://americasm.tech/api/v1/sdk.json), not from memory or another source, and declare no function, native or event without an entry there (see [0002](../decisions/0002-use-sdk-json-as-the-source-of-truth.md)). The globals that AmericasM adds on Node and the types for pages, both in `ts-types`, have no entry but stay: change them only to match `sdk.json` or as the next rule allows, and add no others (see [0004](../decisions/0004-limit-ts-types-to-typescript-that-runs-as-javascript.md)). Interfaces that projects fill in, such as `AmericasmNuiCallbacks`, and the helper types that read them don't count (see [0009](../decisions/0009-type-nui-callbacks-by-name.md)). The `exports` global in both packages is an exception, and the same rule applies to it (see [0005](../decisions/0005-type-the-exports-global.md)).
- Declare a global that `sdk.json` has no entry for after the type files that `sdk.json` links for its version: `sdk.typescriptToLua` in `tstl-types`, `sdk.typescript` in `ts-types` for what the modding guide offers on Node. Declare the MySQL alias exports after `resources/americasm-mysql/lib/MySQL.lua` at that tag. Update them with every new `sdk.json` (see [0007](../decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)).
- In `tstl-types`, declare a native that `sdk.json` marks `shadowedByFunction` twice: as the native in `client/compat` and as the function in its side's functions module, each with its own signature and description. The two global declarations merge as overloads, so scripts get the function with or without `client/compat` (e.g. `GetBlipCoords(blip)` in `client/functions.d.ts` and `GetBlipCoords(p0)` in `client/compat.d.ts`).
- From AmericasM's type files and code, take only names and signatures, and write every doc comment yourself: AmericasM is AGPL-3.0, the packages are MIT (see [0007](../decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md)).
- When AmericasM's guides or source code at that version don't fit its `sdk.json`, tell the user and ask whether to open an issue in [Vonsek/AmericasM](https://github.com/Vonsek/AmericasM/issues). Implement only what fits `sdk.json`, unless the user allows the code for that issue in this update (see [0002](../decisions/0002-use-sdk-json-as-the-source-of-truth.md)).
- Name the type of a table `Americasm` plus its name in the `types` section of `sdk.json` (e.g. `AmericasmServerVehicleOptions` for `ServerVehicleOptions`).
- Look up the latest AmericasM version in [versions.json](https://americasm.tech/api/v1/versions.json), under `latest`. Read the `sdk.json` of that version at `https://americasm.tech/api/v1/<version>.json` (e.g. [3.6.0.json](https://americasm.tech/api/v1/3.6.0.json)): `sdk.json` itself always describes the latest version.
- When the types move to a new version of `sdk.json`, update the version in `README.md` and in the package's `README.md`.
- Names that describe AmericasM's API match the API exactly. The naming rules below apply only to names a package invents.
- Start boolean names with `is` or `has` (e.g. `isPopular`, `isSamePathname`).
- Spell names out and pair related ones (e.g. `newUrl` / `currentUrl`).
- Type tables with unknown fields as `Record<string, unknown>`; use `any` only for free-form values, such as custom event arguments.
- In `ts-types/server`, type values as they reach Node: Lua's `nil` as `null`, a field missing from a table as optional, several results as a tuple, and no result at all as `undefined`. Where a function behaves differently on Node, add a sentence starting with "On Node" to its description.
- In `tstl-types`, type every function and callback with `this: void`, so TypeScriptToLua passes no extra argument. Leave it out only for methods that Lua calls with a colon, such as `state:set(...)`.

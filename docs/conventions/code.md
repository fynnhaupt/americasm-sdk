# Code

- Format with Prettier: single quotes, semicolons, no trailing commas, 100 columns (`pnpm turbo run format:fix`).
- Run `pnpm turbo run format lint type-check` from the root before calling a change done.
- Use an installed dependency before adding a new one, and add it to the package that uses it, not to the root.
- When a change affects how a package is installed or used, update that package's `README.md`: it is its npm page.

## Types

- Write types by hand in `.d.ts` files, and add no runtime code to a package.
- Keep `.d.ts` files free of top-level `import` and `export`, so their declarations stay global. Pull in other types with `/// <reference types="..." />`.
- Take names, signatures, sides and descriptions from [sdk.json](https://americasm.tech/api/v1/sdk.json), not from memory or another source, and declare no function, native or event without an entry there (see [0002](../decisions/0002-use-sdk-json-as-the-source-of-truth.md)). Only the globals that AmericasM adds on Node and the types for pages, both in `ts-types`, come from other sources (see [0004](../decisions/0004-limit-ts-types-to-typescript-that-runs-as-javascript.md)).
- Look up the latest AmericasM version in [versions.json](https://americasm.tech/api/v1/versions.json), under `latest`. It also links the `sdk.json` of each listed version.
- When the types move to a new version of `sdk.json`, update the version in `README.md` and in the package's `README.md`.
- Names that describe AmericasM's API match the API exactly. The naming rules below apply only to names a package invents.
- Start boolean names with `is` or `has` (e.g. `isPopular`, `isSamePathname`).
- Spell names out and pair related ones (e.g. `newUrl` / `currentUrl`).
- Type tables with unknown fields as `Record<string, unknown>`; use `any` only for free-form values, such as custom event arguments.
- In `ts-types/server`, type values as they reach Node: Lua's `nil` as `null`, a field missing from a table as optional, several results as a tuple, and no result at all as `undefined`. Where a function behaves differently on Node, add a sentence starting with "On Node" to its description.
- In `tstl-types`, type every function and callback with `this: void`, so TypeScriptToLua passes no extra argument. Leave it out only for methods that Lua calls with a colon, such as `state:set(...)`.

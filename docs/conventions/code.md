# Code

- Format with Prettier: single quotes, semicolons, no trailing commas, 100 columns (`pnpm turbo run format:fix`).
- Run `pnpm turbo run format lint type-check` from the root before calling a change done.
- Use an installed dependency before adding a new one, and add it to the package that uses it, not to the root.
- When a change affects how a package is installed or used, update that package's `README.md`: it is its npm page.

## Types

- Write types by hand in `.d.ts` files, and add no runtime code to a package.
- Keep `.d.ts` files free of top-level `import` and `export`, so their declarations stay global. Pull in other types with `/// <reference types="..." />`.
- Take names, signatures and sides from [americasm.tech/api](https://americasm.tech/api), not from memory or another source (see [0001](../decisions/0001-use-the-api-reference-as-the-source-of-truth.md)).
- Names that describe AmericasM's API match the API exactly. The naming rules below apply only to names a package invents.
- Start boolean names with `is` or `has` (e.g. `isPopular`, `isSamePathname`).
- Spell names out and pair related ones (e.g. `newUrl` / `currentUrl`).
- Type tables with unknown fields as `Record<string, unknown>`; use `any` only for free-form values, such as custom event arguments.
- In `ts2lua-types`, type every function and callback with `this: void`, so TypeScriptToLua passes no extra argument. Leave it out only for methods that Lua calls with a colon, such as `state:set(...)`.

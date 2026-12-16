# Code

- Format with Prettier: single quotes, semicolons, no trailing commas, 100 columns (`pnpm format:fix`).
- List every entry in both `exports` and `typesVersions` in `package.json`, and keep the two in sync.
- Use an installed dependency before adding a new one.
- Names that describe AmericasM's API match the API exactly. The rules below apply only to names this package invents.
- Start boolean names with `is` or `has` (e.g. `isPopular`, `isSamePathname`).
- Spell names out and pair related ones (e.g. `newUrl` / `currentUrl`).
- Run `pnpm test` (which builds first), `pnpm lint` and `pnpm format` before calling a change done.
- Never edit generated types by hand: change the generator, its overrides, or the pinned tag, then run `pnpm generate` (see [0002](../decisions/0002-generate-types-from-a-pinned-americasm-release.md)).
- Run `pnpm generate` after adding or removing a global in the client or shared `compat.ts`: the generator leaves out named natives whose name is taken.
- Type every function and callback in a `/lua` entry with `this: void`, so TypeScriptToLua passes no extra argument. Leave it out only for methods that Lua calls with a colon, such as `state:set(...)`.
- Type tables with unknown fields as `Record<string, unknown>`; use `any` only for free-form values, such as custom event arguments.
- Keep files in `src/` free of top-level `import` and `export`, so their declarations stay global.

# Code

- Format with Prettier: single quotes, semicolons, no trailing commas, 100 columns (`pnpm format:fix`).
- List every entry point in both `exports` and `typesVersions` in `package.json`, and keep the two in sync.
- Use an installed dependency before adding a new one.
- Names that describe AmericasM's API match the API exactly. The rules below apply only to names this package invents.
- Start boolean names with `is` or `has` (e.g. `isPopular`, `isSamePathname`).
- Spell names out and pair related ones (e.g. `newUrl` / `currentUrl`).
- Run `pnpm build`, `pnpm lint` and `pnpm format` before calling a change done.

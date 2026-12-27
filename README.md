# AmericasM SDK

<div>
  <a href="https://github.com/fynnhaupt/americasm-sdk/actions/workflows/deploy.yaml">
    <img src="https://github.com/fynnhaupt/americasm-sdk/actions/workflows/deploy.yaml/badge.svg" alt="Deploy">
  </a>
  <a href="https://github.com/fynnhaupt/americasm-sdk/actions/workflows/audit.yaml">
    <img src="https://github.com/fynnhaupt/americasm-sdk/actions/workflows/audit.yaml/badge.svg" alt="Audit">
  </a>
</div>

## What is this?

A collection of npm packages for building on [AmericasM](https://git.gtahub.st/Vonsek/AmericasM).

The packages are a work in progress. They are made from AmericasM's [sdk.json](https://americasm.tech/api/v1/sdk.json), except where a package's README says otherwise: `tstl-types` is generated from version 6.4.0, `ts-types` is written after version 3.7.1.

## Packages

| Package                                            | Use it for                                                                                                       |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [`@americasm-sdk/ts-types`](packages/ts-types)     | Type definitions for server scripts in TypeScript that run on Node.js, and for NUI, DUI and loading screen pages |
| [`@americasm-sdk/tstl-types`](packages/tstl-types) | Type definitions for TypeScript compiled to Lua with [TypeScriptToLua](https://typescripttolua.github.io)        |

Each package's README covers its installation and usage.

## Development

Requires [Node.js](https://nodejs.org) 26 and [pnpm](https://pnpm.io). The repository is a pnpm workspace, with tasks run by [Turborepo](https://turborepo.dev).

```sh
pnpm install
```

Run these from the root to cover every package:

| Command                     | What it does                   |
| --------------------------- | ------------------------------ |
| `pnpm turbo run type-check` | Check types with TypeScript    |
| `pnpm turbo run lint`       | Lint with ESLint               |
| `pnpm turbo run lint:fix`   | Lint and fix with ESLint       |
| `pnpm turbo run format`     | Check formatting with Prettier |
| `pnpm turbo run format:fix` | Fix formatting with Prettier   |
| `pnpm turbo run test`       | Run the tests                  |

The declarations of `tstl-types` are generated from `sdk.json` and `sdk.schema.json` in the root, AmericasM's description of its API and the schema of it. The current ones are the published 6.4.0, except that `sdk.json` lists the known values of 13 fields and parameters that the published file only types as strings, and already has the corrected types of nine functions (see [0014](docs/decisions/0014-generate-tstl-types-from-sdk-json.md)). To move to another version of AmericasM, replace both with the published files of that version, `https://americasm.tech/api/v1/<version>.json` and `https://americasm.tech/api/v1/<version>.schema.json`, and run `pnpm generate`. It needs no network, and stops without a change when it finds something it doesn't know. `pnpm generate --check` only tells whether the declarations are up to date.

To run a task for one package, add a filter, such as `--filter @americasm-sdk/ts-types`.

## Releases

Releases are managed with [Changesets](https://github.com/changesets/changesets). Add one with `pnpm changeset` for every change that should land in a release. On push to `main`, the Deploy workflow opens a release PR; merging it publishes the packages to npm.

## License

[MIT](LICENSE)

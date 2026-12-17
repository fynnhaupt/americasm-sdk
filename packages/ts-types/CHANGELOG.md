# @americasm-sdk/ts-types

## 0.1.0-rc.0

### Minor Changes

- [#21](https://github.com/fynnhaupt/americasm-sdk/pull/21) [`7ea66b1`](https://github.com/fynnhaupt/americasm-sdk/commit/7ea66b1eb07c46dc38ba36e958c0b6017a3b96fc) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `@americasm-sdk/ts-types/server` entry: types for server scripts that run on Node.js, made from AmericasM 3.5.0's [sdk.json](https://americasm.tech/api/v1/sdk.json). `typescript` is no longer a peer dependency.

  Breaking changes:

  - The package has no default entry any more. Use `@americasm-sdk/ts-types/server` in `types`.
  - `@types/node` is a new, optional peer dependency. Install it to use this entry.

- [#24](https://github.com/fynnhaupt/americasm-sdk/pull/24) [`67620c0`](https://github.com/fynnhaupt/americasm-sdk/commit/67620c0c6e454dd7c09e7a295f35672afe705bed) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `@americasm-sdk/ts-types/web` entry: types for the messages of NUI, DUI and loading screen pages. `@americasm-sdk/ts-types/web/compat` adds `GetParentResourceName` for pages that load the script of `americasm-compat-fivem`. Neither needs `@types/node`.

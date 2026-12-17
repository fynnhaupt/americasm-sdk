---
'@americasm-sdk/ts-types': minor
---

Add the `@americasm-sdk/ts-types/server` entry: types for server scripts that run on Node.js, made from AmericasM 3.5.0's [sdk.json](https://americasm.tech/api/v1/sdk.json). `typescript` is no longer a peer dependency.

Breaking changes:

- The package has no default entry any more. Use `@americasm-sdk/ts-types/server` in `types`.
- `@types/node` is a new, optional peer dependency. Install it to use this entry.

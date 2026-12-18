# Type the exports global

Both packages declare the `exports` global, which registers an export and calls one, so the exports of the built-in resources in `sdk.json` can be called with types. It follows its entry in `scriptGlobals`. Until 3.7.0, `sdk.json` had no entry for it, and it followed AmericasM's modding guide as an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md).

## Considered options

- Cast `exports` in ts-types instead of redeclaring it: keeps `@types/node`'s `any` without `skipLibCheck`, but every script needs a cast.
- The built-in resources' exports in each side's normal entry: they exist only when the server runs that resource, so they are opt-in through the `/exports` entries.

## Consequences

- ts-types `server` redeclares `exports`, which `@types/node` types as `any`. TypeScript merges `@types/node`'s declaration, a global augmentation in a module, after plain script globals, so the package's type wins whatever the load order. It reports the clash inside `@types/node`, so a project that loads `server` with `@types/node` needs `skipLibCheck: true`.
- A project types its own exports by merging into `AmericasmClientExports` and `AmericasmServerExports`, and in `tstl-types` its shared exports into `AmericasmSharedExports` (see [0006](0006-declare-shared-exports-in-their-own-interface.md)). The types can't check a registered function against that type, because they don't know which resource a script belongs to.

# Type the exports global

Both packages declare the `exports` global, which registers an export and calls one, although `sdk.json` lists only the exports of each built-in resource and has no entry for the global itself. It follows AmericasM's [modding guide](https://github.com/Vonsek/AmericasM/blob/v3.6.2/docs/MODDING_SDK.md), an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md) and to the rule in [0004](0004-limit-ts-types-to-typescript-that-runs-as-javascript.md) that no new Node globals are added, because without it the exports in `sdk.json` can't be called with types.

## Considered options

- Cast `exports` in ts-types instead of redeclaring it: keeps `@types/node`'s `any` without `skipLibCheck`, but every script needs a cast.
- A third interface for shared exports: a shared script runs once on each side, so what it can call is what the client and server interfaces have in common.
- The built-in resources' exports in each side's normal entry: they exist only when the server runs that resource, so they are opt-in through the `/exports` entries.

## Consequences

- The global is frozen like the Node globals in 0004: it changes only to match `sdk.json`. AmericasM is asked to describe it there in [#308](https://github.com/Vonsek/AmericasM/issues/308).
- ts-types `server` redeclares `exports`, which `@types/node` types as `any`. TypeScript merges `@types/node`'s declaration, a global augmentation in a module, after plain script globals, so the package's type wins whatever the load order. It reports the clash inside `@types/node`, so a project that loads `server` with `@types/node` needs `skipLibCheck: true`.
- A project types its own exports by merging into `AmericasmClientExports` and `AmericasmServerExports`. The types can't check a registered function against that type, because they don't know which resource a script belongs to.

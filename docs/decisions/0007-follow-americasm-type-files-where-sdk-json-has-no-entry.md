# Follow AmericasM's type files where sdk.json has no entry

`ts-types` declares each helper type after the type file that `sdk.json` links for its version: `imports[].typesFile` for `MySQL`. `tstl-types` did the same until `sdk.json` described these types itself (see [0014](0014-generate-tstl-types-from-sdk-json.md)). It is an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md): these files are tied to the version that `sdk.json` names, so the types can follow them reproducibly instead of waiting for `sdk.json`.

## Considered options

- `Record<string, unknown>` until `sdk.json` defines them: `Compat`, `lib` and `MySQL` would be nearly useless.
- Freeze them, as 0004 and 0005 once froze theirs: the source is versioned, so freezing would only let them go stale.

## Consequences

- Helper types are not frozen. With every `sdk.json` update of `ts-types` they follow the files it then links, until it describes them.
- AmericasM is AGPL-3.0 and the packages are MIT, so only names and signatures come from its files. Every doc comment is written anew.
- Declarations that need a resource or an import go in opt-in entries: the compat globals in `client/compat`, `server/compat` and `shared/compat`, `lib` in `lib`, and `MySQL` with the alias exports in `server/mysql`.
- `sdk.json` 5.5.5 describes the helper types in `types`, so the exception ends for `ts-types` when it moves to that version.

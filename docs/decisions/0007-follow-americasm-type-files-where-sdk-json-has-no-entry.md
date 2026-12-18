# Follow AmericasM's type files where sdk.json has no entry

The packages declare each helper type after the type file that `sdk.json` links for its version: `compat.typesFiles` for the compat globals, `imports[].typesFile` for `lib` and `MySQL`. It is an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md): these files are tied to the version that `sdk.json` names, so the types can follow them reproducibly instead of waiting for `sdk.json`.

## Considered options

- `Record<string, unknown>` until `sdk.json` defines them: `Compat`, `lib` and `MySQL` would be nearly useless.
- Freeze them, as 0004 and 0005 once froze theirs: the source is versioned, so freezing would only let them go stale.

## Consequences

- Helper types are not frozen. With every `sdk.json` update they follow the files it then links.
- AmericasM is AGPL-3.0 and the packages are MIT, so only names and signatures come from its files. Every doc comment is written anew.
- Declarations that need a resource or an import go in opt-in entries: the compat globals in `client/compat`, `server/compat` and `shared/compat`, `lib` in `lib`, and `MySQL` with the alias exports in `server/mysql`.
- AmericasM is asked to define the helper types in `sdk.json` in [#322](https://github.com/Vonsek/AmericasM/issues/322). Before 3.7.0, the compat, `lib`, `MySQL` and runtime globals themselves followed these files; `sdk.json` has described them since [#312](https://github.com/Vonsek/AmericasM/issues/312).

# Follow AmericasM's type files where sdk.json has no entry

Where AmericasM offers a global that `sdk.json` has no entry for, the packages declare it after the type files that `sdk.json` links for its version: tstl-types after `sdk.typescriptToLua`, ts-types after `sdk.typescript`, but only for what the modding guide offers on Node. The MySQL alias exports `oxmysql`, `mysql-async` and `ghmattimysql` follow `resources/americasm-mysql/lib/MySQL.lua` at the same tag, because no type file describes them. It is an exception to [0002](0002-use-sdk-json-as-the-source-of-truth.md): these files are tied to the version that `sdk.json` names, so the types can follow them reproducibly instead of waiting for `sdk.json`.

## Considered options

- Wait for `sdk.json`: scripts lack types for globals they use every day, such as `source`.
- Freeze them, as [0004](0004-limit-ts-types-to-typescript-that-runs-as-javascript.md) and [0005](0005-type-the-exports-global.md) freeze theirs: the source is versioned, so freezing would only let them go stale.

## Consequences

- These declarations are not frozen. With every `sdk.json` update they follow the files it then links.
- AmericasM is AGPL-3.0 and the packages are MIT, so only names and signatures come from its files. Every doc comment is written anew.
- Declarations that need a resource or an import go in opt-in entries: the compat globals in `client/compat`, `server/compat` and `shared/compat`, `lib` in `lib`, and `MySQL` with the alias exports in `server/mysql`.
- AmericasM is asked to describe them in `sdk.json` in [#312](https://github.com/Vonsek/AmericasM/issues/312).

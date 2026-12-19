# Glossary

**Built-in resource**:
A resource that ships with AmericasM, listed under `resourceExports` in `sdk.json`, such as `americasm-admin`.

**Define type**:
A generic type that a project passes its entries for a mergeable interface to, so a wrong entry fails to compile, such as `AmericasmDefineNuiCallbacks`.
_Avoid_: helper, helper type

**Export**:
A function that a resource registers with `exports('fn', fn)` so that other resources can call it.
_Avoid_: resource export

**Helper type**:
A type that a signature in `sdk.json` names but that `sdk.json` doesn't define, such as `AmericasmCompat` or `AmericasmMySqlCall`.

**Mergeable interface**:
An interface that a package declares for projects to fill in with their own entries by declaration merging, such as `AmericasmNuiCallbacks` or `AmericasmGlobalState`.

**Node core**:
The copy of `@types/node` and its `undici-types` in ts-types that declares Node's API as AmericasM's Node host offers it, for the `server` entry.
_Avoid_: Node module, Node types

**Normal entry**:
An entry of a package that a script loads for its side: `client`, `server` or `shared` in tstl-types, `server` or `ui` in ts-types.

**Opt-in entry**:
An entry of a package that no normal entry references, for declarations that exist only when a script imports a resource or the server runs one, such as `client/compat` or `server/exports`.

**Shared event**:
An event that AmericasM or a resource raises on both sides, so a shared script can handle it, such as `onResourceStart`.
_Avoid_: common event

**Shared export**:
An export that a resource offers on both sides, so a shared script can call it.
_Avoid_: common export

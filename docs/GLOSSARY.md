# Glossary

**Built-in resource**:
A resource that ships with AmericasM, listed under `resourceExports` in `sdk.json`, such as `americasm-admin`.

**Export**:
A function that a resource registers with `exports('fn', fn)` so that other resources can call it.
_Avoid_: resource export

**Shared export**:
An export that a resource offers on both sides, so a shared script can call it.
_Avoid_: common export

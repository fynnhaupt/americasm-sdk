---
'@americasm-sdk/tstl-types': minor
---

Declare the globals that AmericasM gives every Lua script without an import: the `client`, `server` and `shared` entries now declare `source`, `GlobalState` and `Citizen`. Type the keys of `GlobalState` by extending `AmericasmGlobalState`.

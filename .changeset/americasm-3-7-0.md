---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

Update the types to AmericasM 3.7.0.

- Add the 62 functions that AmericasM 3.7.0 adds: `tstl-types` gets all of them, `ts-types/server` the 17 that run on Node, such as `SetHttpHandler`, `GetResourceMetadata`, `GetStateBagKeys`, the external KVP readers and the profiler scopes. `tstl-types/client` also gets the raw key reads (`IsRawKeyDown` and the like), the new gearbox, wheel and population getters, `GetVehicleNativeHandle`, `GetPlayerPedNativeHandle` and `InvokeNativeHandle`.
- Update the descriptions of `TriggerServerEvent`, `TriggerClientEvent`, `GetPlayerIdentifiers`, `GetPlayerIdentifierByType` and `GetFrameTime`.

**Breaking changes**

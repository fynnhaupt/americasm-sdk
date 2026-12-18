---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

Update the types to AmericasM 3.7.0.

- Add the 62 functions that AmericasM 3.7.0 adds: `tstl-types` gets all of them, `ts-types/server` the 17 that run on Node, such as `SetHttpHandler`, `GetResourceMetadata`, `GetStateBagKeys`, the external KVP readers and the profiler scopes. `tstl-types/client` also gets the raw key reads (`IsRawKeyDown` and the like), the new gearbox, wheel and population getters, `GetVehicleNativeHandle`, `GetPlayerPedNativeHandle` and `InvokeNativeHandle`.
- Update the descriptions of `TriggerServerEvent`, `TriggerClientEvent`, `GetPlayerIdentifiers`, `GetPlayerIdentifierByType` and `GetFrameTime`.
- The exports entries know the built-in resources `americasm-devtools`, `americasm-oxinventory`, `americasm-playermenu`, `americasm-polyzone` and `americasm-target`, and the new exports of `americasm-compat-fivem`, `americasm-emotes`, `americasm-inventory`, `americasm-lib` and `americasm-vehicles`. `tstl-types` types their results as Lua receives them, `ts-types` as Node receives them.
- `tstl-types`: `OxSelfTest` of `americasm-lib` and `Items` of `americasm-oxinventory` are shared exports, in `AmericasmSharedExports`.
- `ts-types`: the Node globals follow `nodeGlobals` and the `node` forms of `scriptGlobals` in `sdk.json`, and the page messages and `GetParentResourceName` follow `pageMessages` and `pageGlobals`. Their doc comments no longer describe details that only AmericasM's code gives, such as the limits on callback names.
- `ts-types`: `Citizen` with `trace`, `wait`, `setTick` and `clearTick` on Node.

**Breaking changes**

- Export parameters whose description names their only values take just those values, such as `mode: 0 | 1 | 2` of `SetEntityOrphanMode`, `rangeId` of `SetPlayerRange` in `americasm-voice-ui`, and `account` of `GetMoney`, `kind` of `RegisterContainer` and `state` of `Despawn` in the `asx-*` resources.
- Export results whose description names their members are typed with those members instead of `Record<string, unknown>`, such as `{ ok, checks, failures }` of the self-tests and `GetCall` of `americasm-voice-ui`, whose `state` is `'idle' | 'ringing' | 'active'`. `GetGroup` of `asx-core` returns `'user' | 'mod' | 'admin' | 'superadmin'`.
- `ts-types`: `source` is `number | null`, because it is `null` outside an event handler or command. Check it, for example with `if (source === null) return;`, before passing it on.
- `ts-types`: the `data` of an `AmericasmNuiReply` whose handler failed is `null` instead of `unknown`.

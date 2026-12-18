---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

Update the types to AmericasM 3.7.0. The declarations now follow its `sdk.json`, including the globals, the page messages, the compat functions, `lib`, `MySQL` and the MySQL alias exports, which came from AmericasM's guides, code or type files before. Two exceptions remain: the helper types that `sdk.json` names but doesn't define yet follow AmericasM's type files ([Vonsek/AmericasM#322](https://github.com/Vonsek/AmericasM/issues/322)), and some server compat globals follow AmericasM's code ([Vonsek/AmericasM#323](https://github.com/Vonsek/AmericasM/issues/323)).

- Both: add the 62 functions that AmericasM 3.7.0 adds. `tstl-types` gets all of them, `ts-types/server` the 17 that run on Node, such as `SetHttpHandler`, `GetResourceMetadata`, `GetStateBagKeys`, the external KVP readers and the profiler scopes. `tstl-types/client` also gets the raw key reads (`IsRawKeyDown` and the like), the new gearbox, wheel and population getters, `GetVehicleNativeHandle`, `GetPlayerPedNativeHandle` and `InvokeNativeHandle`.
- Both: new descriptions for `TriggerServerEvent`, `TriggerClientEvent`, `GetPlayerIdentifiers`, `GetPlayerIdentifierByType` and `GetFrameTime`.
- Both: the exports entries know the built-in resources `americasm-devtools`, `americasm-oxinventory`, `americasm-playermenu`, `americasm-polyzone` and `americasm-target`, and the new exports of `americasm-compat-fivem`, `americasm-emotes`, `americasm-inventory`, `americasm-lib` and `americasm-vehicles`. `tstl-types` types their results as Lua receives them, `ts-types` as Node receives them.
- Both: `getState` of `MySQL` and `oxmysql` gives the state as `'initializing' | 'available' | 'failed'`, and `mysql_fetch_all` of `mysql-async` passes rows.
- `ts-types`: the Node globals follow `nodeGlobals` and the `node` forms of `scriptGlobals`, with `Citizen` and its `trace`, `wait`, `setTick` and `clearTick`. The page messages and `GetParentResourceName` follow `pageMessages` and `pageGlobals`; their doc comments no longer describe details that only AmericasM's code gives, such as the limits on callback names.
- `ts-types`: the alias exports in `server/mysql` follow `importExports` and gain the result forms, such as `querySync` and `single_async`, and `isReady`, `awaitConnection`, `getState` and `getLastError` of `oxmysql`, and `is_ready` of `mysql-async`.
- `tstl-types`: `source`, `GlobalState` and `Citizen` follow the Lua forms of `scriptGlobals`. `Citizen.InvokeNative` is new on the client.
- `tstl-types`: the compat entries follow `compat.functions`. The server globals that `sdk.json` lists only as client natives, such as `GetPlayerPed` and `GetEntityCoords`, stay and follow AmericasM's code until [Vonsek/AmericasM#323](https://github.com/Vonsek/AmericasM/issues/323).
- `tstl-types`: `lib` follows the `lib` entry of `imports`, `MySQL` its `MySQL` entry, and the alias exports in `server/mysql` follow `importExports`. New: `lib.callback.awaitWithTimeout`, and `lib.zones.step`, `queryPoint`, `getActive` and `clear`.
- `tstl-types`: `OxSelfTest` of `americasm-lib` and `Items` of `americasm-oxinventory` are shared exports, in `AmericasmSharedExports`.

**Breaking changes**

- Both: export parameters whose description names their only values take just those values, such as `mode: 0 | 1 | 2` of `SetEntityOrphanMode`, `rangeId` of `SetPlayerRange` in `americasm-voice-ui`, and `account` of `GetMoney`, `kind` of `RegisterContainer` and `state` of `Despawn` in the `asx-*` resources.
- Both: export results whose description names their members are typed with those members instead of `Record<string, unknown>`, such as `{ ok, checks, failures }` of the self-tests and `GetCall` of `americasm-voice-ui`, whose `state` is `'idle' | 'ringing' | 'active'`. `GetGroup` of `asx-core` returns `'user' | 'mod' | 'admin' | 'superadmin'`.
- `ts-types`: `source` is `number | null`, because it is `null` outside an event handler or command. Check it, for example with `if (source === null) return;`, before passing it on.
- `ts-types`: the `data` of an `AmericasmNuiReply` whose handler failed is `null` instead of `unknown`.
- `tstl-types`: `source` is `number | undefined`, because it is nil before the first handler runs.
- `tstl-types`: `client/compat` no longer declares its own `DoScreenFadeOut` and `DoScreenFadeIn`, because `sdk.json` 3.7.0 doesn't list them as compat functions. The ones in `client/functions` stay.
- `tstl-types`: `lib.callback.await` takes no timeout and returns the answer and `true`, or `undefined` and the error; use `awaitWithTimeout` for a timeout.
- `tstl-types`: `lib.zones.remove` is gone: call `remove()` on the zone, which now returns whether it removed it. `lib.zones.tick` returns the zones that contain the point.
- `tstl-types`: `lib` has only the members `sdk.json` lists; other keys are no longer typed as `any`.
- `tstl-types`: `MySQL.single` and `single.await` give an `AmericasmDbRow`, whose values are strings, numbers or `undefined`.

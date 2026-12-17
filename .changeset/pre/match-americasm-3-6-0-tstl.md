---
'@americasm-sdk/tstl-types': minor
---

Match AmericasM 3.6.0's [sdk.json](https://americasm.tech/api/v1/3.6.0.json).

New for client scripts:

- `SendDuiMouseMove`, `SendDuiMouseDown`, `SendDuiMouseUp`, `SendDuiMouseWheel` and `DrawSpritePoly`
- `PointerValueFloat`, `PointerValueVector` and `PointerValueHandle`
- The aliases of `AddTextComponentString`, such as `AddTextComponentSubstringPlayerName`
- The natives `DeleteEntity`, `DeleteObject`, `DeletePed`, `DeleteVehicle` and `Set*AsNoLongerNeeded` in `client/compat`
- The `sprite` and `colour` of `AddBlipForCoord`

New for server scripts: the event `onNetEventRateLimited`.

More tables have typed fields, such as the `data` of `explosionEvent` and the result of a write in `MySqlExecute`. `GetShopZones` also returns each zone's position and radius.

Breaking changes:

- Some types have new names: `AmericasmVehicleOptions` is `AmericasmServerVehicleOptions`, `AmericasmPropOptions` is `AmericasmWorldPropOptions`, `AmericasmPedOptions` is `AmericasmServerPedOptions`, `AmericasmSoundOptions` is `AmericasmPlayerSoundOptions`, `AmericasmAppearance` is `AmericasmAppearancePatch`, and `AmericasmShot` is `AmericasmShotFiredData`.
- The `data` of `explosionEvent`, `weaponDamageEvent` and the weapon drop events, and the result of `MySqlExecute`, only have the fields that AmericasM describes.
- `PerformHttpRequest` has one signature for each of its two forms, and its first result is no longer `any`.
- The `scale` and `color` of `RegisterWorldMarker` must be tables.

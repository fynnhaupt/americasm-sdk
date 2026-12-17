---
'@americasm-sdk/ts-types': minor
---

Match AmericasM 3.6.0.

- `server`: adds the event `onNetEventRateLimited`. More tables have typed fields, such as the `data` of `explosionEvent` and the result of a write in `MySqlExecute`, and `GetShopZones` also returns each zone's position and radius.
- `ui`: `AmericasmNuiCallback` has a `target`, to call a callback of another resource. `AmericasmNuiReply` covers refused calls, with `empty: true` and a `status` of 403, 404 or 503. DUI pages can send callbacks too, and a handler may call `cb` after it returns.

Breaking changes:

- Some types have new names: `AmericasmVehicleOptions` is `AmericasmServerVehicleOptions`, `AmericasmPropOptions` is `AmericasmWorldPropOptions`, `AmericasmPedOptions` is `AmericasmServerPedOptions`, `AmericasmSoundOptions` is `AmericasmPlayerSoundOptions`, `AmericasmAppearance` is `AmericasmAppearancePatch`, and `AmericasmShot` is `AmericasmShotFiredData`.
- The `data` of `explosionEvent`, `weaponDamageEvent` and the weapon drop events, and the result of `MySqlExecute`, only have the fields that AmericasM describes.
- The message that `PerformHttpRequest` returns without a callback can be `null`.

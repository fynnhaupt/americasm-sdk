---
'@americasm-sdk/tstl-types': minor
---

Rebuild the types from AmericasM 3.5.0's [sdk.json](https://americasm.tech/api/v1/sdk.json). This adds 29 functions, such as `PlayAudioStream`, `GetVehicleState` and `SetNetEventRateLimit`, and 19 natives.

Breaking changes:

- The Lua standard library comes from `lua-types/5.4`. Functions that AmericasM's sandbox removes, such as `io.open` and `require`, are no longer compile errors.
- Natives take positions as `x, y, z` instead of one `vector3`, and many parameters and results have other types.
- `PointerValueFloat`, `PointerValueVector` and the built-in events `americasm:photoMode` and `onNetEventRateLimited` are gone, because `sdk.json` has no entry for them.
- Tables only have the fields that `sdk.json` names. Others, such as the `data` of `explosionEvent` and database rows, are `Record<string, unknown>`.

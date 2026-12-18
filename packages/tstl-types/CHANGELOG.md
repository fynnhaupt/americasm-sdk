# @americasm-sdk/tstl-types

## 0.1.0-rc.5

### Minor Changes

- [#45](https://github.com/fynnhaupt/americasm-sdk/pull/45) [`955e95f`](https://github.com/fynnhaupt/americasm-sdk/commit/955e95f6424d2089128871f1213bdc69766439c2) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type the `exports` global: register an export with `exports('name', fn)` and call another resource's with `exports['resource'].name(...)`. Add your resources to `AmericasmClientExports` and `AmericasmServerExports`. The new entries `client/exports`, `server/exports` and `shared/exports` add the exports of AmericasM's built-in resources.

## 0.1.0-rc.4

### Minor Changes

- [#39](https://github.com/fynnhaupt/americasm-sdk/pull/39) [`33b5435`](https://github.com/fynnhaupt/americasm-sdk/commit/33b54352ac633fb1043ac7646db4b57a392bb9be) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Match AmericasM 3.6.2's [sdk.json](https://americasm.tech/api/v1/3.6.2.json).

## 0.1.0-rc.3

### Minor Changes

- [#35](https://github.com/fynnhaupt/americasm-sdk/pull/35) [`8b5d1dd`](https://github.com/fynnhaupt/americasm-sdk/commit/8b5d1ddabec7b0bef4e6e0a1c1a2b2cbadcdc921) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Match AmericasM 3.6.0's [sdk.json](https://americasm.tech/api/v1/3.6.0.json).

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

## 0.1.0-rc.2

### Minor Changes

- [#27](https://github.com/fynnhaupt/americasm-sdk/pull/27) [`c62bb87`](https://github.com/fynnhaupt/americasm-sdk/commit/c62bb874020eaa0fa539431ea02e1a8f877fb4a6) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Remove the empty `server/compat` entry. AmericasM only lists natives for the client.

  Breaking change: remove `@americasm-sdk/tstl-types/server/compat` from `types`. No declarations are lost, because the entry had none.

## 0.1.0-rc.1

### Minor Changes

- [#23](https://github.com/fynnhaupt/americasm-sdk/pull/23) [`5a3ff7e`](https://github.com/fynnhaupt/americasm-sdk/commit/5a3ff7eb759402576edf37139434259d9fe30fd1) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Make `lua-types` and `@typescript-to-lua/language-extensions` peer dependencies. Install both next to this package, because its types reference them.

- [#19](https://github.com/fynnhaupt/americasm-sdk/pull/19) [`e166904`](https://github.com/fynnhaupt/americasm-sdk/commit/e16690498ef4396ef73661f2beb7916074519f0d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Rebuild the types from AmericasM 3.5.0's [sdk.json](https://americasm.tech/api/v1/sdk.json). This adds 29 functions, such as `PlayAudioStream`, `GetVehicleState` and `SetNetEventRateLimit`, and 19 natives.

  Breaking changes:

  - The Lua standard library comes from `lua-types/5.4`. Functions that AmericasM's sandbox removes, such as `io.open` and `require`, are no longer compile errors.
  - Natives take positions as `x, y, z` instead of one `vector3`, and many parameters and results have other types.
  - `PointerValueFloat`, `PointerValueVector` and the built-in events `americasm:photoMode` and `onNetEventRateLimited` are gone, because `sdk.json` has no entry for them.
  - Tables only have the fields that `sdk.json` names. Others, such as the `data` of `explosionEvent` and database rows, are `Record<string, unknown>`.

- [#25](https://github.com/fynnhaupt/americasm-sdk/pull/25) [`548bbc4`](https://github.com/fynnhaupt/americasm-sdk/commit/548bbc4363f06da7ba5d85f39c055f0c3f146489) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Rename the `client/natives` and `server/natives` entries to `client/compat` and `server/compat`, after the `americasm-compat-fivem` resource that the natives need.

  Breaking change: replace `@americasm-sdk/tstl-types/client/natives` with `@americasm-sdk/tstl-types/client/compat` in `types`, and the server entry likewise.

### Patch Changes

- [#21](https://github.com/fynnhaupt/americasm-sdk/pull/21) [`15d6bcf`](https://github.com/fynnhaupt/americasm-sdk/commit/15d6bcff74ec11b650bada6a0b99b45279705a2c) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Say in the README that `@americasm-sdk/ts-types` is for server scripts that run on Node.js.

- [#24](https://github.com/fynnhaupt/americasm-sdk/pull/24) [`67620c0`](https://github.com/fynnhaupt/americasm-sdk/commit/67620c0c6e454dd7c09e7a295f35672afe705bed) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Say in the README that `@americasm-sdk/ts-types` also has the types for NUI, DUI and loading screen pages.

- [#23](https://github.com/fynnhaupt/americasm-sdk/pull/23) [`5a3ff7e`](https://github.com/fynnhaupt/americasm-sdk/commit/5a3ff7eb759402576edf37139434259d9fe30fd1) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Remove the `typescript-to-lua` peer dependency. Install it yourself if you compile your scripts; scripts that AmericasM compiles itself don't need it.

## 0.1.0-rc.0

### Minor Changes

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `client/natives` entry with the named game natives, and an empty `server/natives` entry. The natives need the `americasm-compat-fivem` resource at runtime.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the functions that are only available on the client or only on the server.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare only the parts of the Lua 5.4 standard library that AmericasM's sandbox keeps, so using a removed function is a compile error.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the functions that are available on both the client and the server.

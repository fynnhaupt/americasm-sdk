# @americasm-sdk/tstl-types

## 1.0.0-rc.8

### Minor Changes

- [#75](https://github.com/fynnhaupt/americasm-sdk/pull/75) [`aea53f5`](https://github.com/fynnhaupt/americasm-sdk/commit/aea53f57cb55e83e3dd20483d949f4053ec5f54f) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type NUI callbacks by name. Breaking for pages that pass a type to `AmericasmNuiCallback` or `AmericasmNuiReply`. Declare your callbacks in `AmericasmNuiCallbacks`, in a `.d.ts` file that your client scripts and your page both include: `payload` is what the page sends, `reply` what the handler passes to `cb`.

  ```ts
  interface AmericasmNuiCallbacks {
    'shop:buy': { payload: { item: string }; reply: { balance: number } };
  }
  ```

  - `tstl-types`: `RegisterNUICallback('shop:buy', (data, cb) => ...)` types `data` and `cb` from it. Other names keep `Record<string, unknown>` and any reply.
  - `ts-types`: `AmericasmNuiCallback` and `AmericasmNuiReply` take a callback name instead of a payload or data type, such as `AmericasmNuiReply<'shop:buy'>`. A page that passed a type, such as `AmericasmNuiCallback<{ item: string }>`, must declare the callback and pass its name instead.

## 1.0.0-rc.7

### Major Changes

- [#74](https://github.com/fynnhaupt/americasm-sdk/pull/74) [`a5f7226`](https://github.com/fynnhaupt/americasm-sdk/commit/a5f722611aa053b0262a727be72164a33561bbab) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare events by the side that handles them, as for exports: `AmericasmSharedEvents`, `AmericasmClientEvents` and `AmericasmServerEvents`. `AddEventHandler` in a client script knows the shared and the client events, in a server script the shared and the server events, and in a shared script only the shared ones. AmericasM's built-in events moved to their side, so `onClientResourceStart` no longer shows up on the server. `AmericasmBuiltinEvents` is removed.

  To move an event that you added to `AmericasmBuiltinEvents`, declare it once in the interface of the side whose scripts handle it: `AmericasmSharedEvents` if both sides do. Until you do, its handlers take any arguments:

  ```ts
  interface AmericasmClientEvents {
    'bank:paid': (this: void, amount: number) => void;
  }
  ```

### Patch Changes

- [#70](https://github.com/fynnhaupt/americasm-sdk/pull/70) [`04478a0`](https://github.com/fynnhaupt/americasm-sdk/commit/04478a0c196861c0cfe4edfa6075b261a5bb1d7b) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add a table of all entries to the README, with when to add each one.

## 1.0.0-rc.6

### Major Changes

- [#53](https://github.com/fynnhaupt/americasm-sdk/pull/53) [`4ba7bf6`](https://github.com/fynnhaupt/americasm-sdk/commit/4ba7bf6ba6cfea346ae5f0121afa4980971de040) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare shared exports once in the new `AmericasmSharedExports`. `AmericasmClientExports` and `AmericasmServerExports` now hold only the exports of their own side, and each side's `exports` offers its own together with the shared ones, merged per resource. A shared script's `exports` offers exactly `AmericasmSharedExports`; `AmericasmCommonExports`, `AmericasmIsSameExport` and `AmericasmCommonExportFunctions` are removed.

  To move an export that a shared script registers, delete it from both `AmericasmClientExports` and `AmericasmServerExports` and declare it once in `AmericasmSharedExports`. Until you do, shared scripts no longer see it:

  ```ts
  interface AmericasmSharedExports {
    shop: {
      price(this: void, item: string): number;
    };
  }
  ```

  The `shared/exports` entry now holds `SafeExport` and `SelfTest` of `americasm-compat-fivem`; `client/exports` and `server/exports` include it.

### Minor Changes

- [#61](https://github.com/fynnhaupt/americasm-sdk/pull/61) [`a5c1326`](https://github.com/fynnhaupt/americasm-sdk/commit/a5c13265793745172ad8a8a03adc9c30bcbe36c4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the globals that AmericasM gives every Lua script without an import: the `client`, `server` and `shared` entries now declare `source`, `GlobalState` and `Citizen`. Type the keys of `GlobalState` by extending `AmericasmGlobalState`.

- [#68](https://github.com/fynnhaupt/americasm-sdk/pull/68) [`fc12632`](https://github.com/fynnhaupt/americasm-sdk/commit/fc126328122f635c13b322d323350fdc07cd87d4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 3.6.3.

  - New server function `IsPlayerReady`, and new descriptions for `SetPlayerSpawnHold`, `SetPlayerInvincible` and `SetPlayerAppearance`.
  - `server/exports`: `TryCompat` of `americasm-compat-fivem`.
  - `tstl-types` only: the client functions `IsLocalPlayerReady`, `DoScreenFadeOut`, `DoScreenFadeIn`, `IsScreenFadedOut`, `IsScreenFadedIn`, `IsScreenFadingOut` and `IsScreenFadingIn`, and in `client/exports` `CallCompat` of `americasm-compat-fivem` and the FiveM `spawnmanager` exports `setAutoSpawn`, `setAutoSpawnCallback`, `spawnPlayer`, `isAutoSpawnEnabled` and `forceRespawn`.

- [#64](https://github.com/fynnhaupt/americasm-sdk/pull/64) [`44046c7`](https://github.com/fynnhaupt/americasm-sdk/commit/44046c74628fbc8a0d8a8db68ab6af3ab0490cba) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the globals of `americasm-compat-fivem` on every side. The new opt-in entries `shared/compat` and `server/compat` declare them for shared and server scripts, such as `Compat`, `json`, `vector3`, `promise`, `msgpack` and `CreateVehicle`. `client/compat` now includes `shared/compat` and adds the client globals it lacked, such as `LocalPlayer`, `PlayerId` and the `Mumble` functions. Add your side's entry to `types` if your resource imports `americasm-compat-fivem`:

  ```json
  "types": ["@americasm-sdk/tstl-types/server", "@americasm-sdk/tstl-types/server/compat"]
  ```

- [#62](https://github.com/fynnhaupt/americasm-sdk/pull/62) [`049ff2c`](https://github.com/fynnhaupt/americasm-sdk/commit/049ff2c2ea5370e9be00c9fc03fe08b4770d2f58) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the opt-in entry `lib`, which declares the `lib` global of `@americasm-lib` for all sides. Add it to `types` next to your side's entry if your resource imports `@americasm-lib/init.lua`:

  ```json
  "types": ["@americasm-sdk/tstl-types/client", "@americasm-sdk/tstl-types/lib"]
  ```

- [#63](https://github.com/fynnhaupt/americasm-sdk/pull/63) [`d775a6b`](https://github.com/fynnhaupt/americasm-sdk/commit/d775a6b587babf9be8a94e7daea63d5ca2cccdb4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the opt-in entry `server/mysql` for server scripts whose resource imports `@americasm-mysql/lib/MySQL.lua`. It types the exports `oxmysql`, `mysql-async` and `ghmattimysql`, such as `exports.oxmysql.query(sql, params, callback)`.

  - `tstl-types`: also declares the `MySQL` global, and every form of the exports, including `Sync` forms such as `exports.oxmysql.querySync`.
  - `ts-types`: only the forms that answer with a callback, which AmericasM's modding guide tells Node scripts to use.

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

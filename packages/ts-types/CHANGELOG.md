# @americasm-sdk/ts-types

## 0.1.0-rc.6

### Minor Changes

- [#75](https://github.com/fynnhaupt/americasm-sdk/pull/75) [`aea53f5`](https://github.com/fynnhaupt/americasm-sdk/commit/aea53f57cb55e83e3dd20483d949f4053ec5f54f) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type NUI callbacks by name. Breaking for pages that pass a type to `AmericasmNuiCallback` or `AmericasmNuiReply`. Declare your callbacks in `AmericasmNuiCallbacks`, in a `.d.ts` file that your client scripts and your page both include: `payload` is what the page sends, `reply` what the handler passes to `cb`.

  ```ts
  interface AmericasmNuiCallbacks {
    'shop:buy': { payload: { item: string }; reply: { balance: number } };
  }
  ```

  - `tstl-types`: `RegisterNUICallback('shop:buy', (data, cb) => ...)` types `data` and `cb` from it. Other names keep `Record<string, unknown>` and any reply.
  - `ts-types`: `AmericasmNuiCallback` and `AmericasmNuiReply` take a callback name instead of a payload or data type, such as `AmericasmNuiReply<'shop:buy'>`. A page that passed a type, such as `AmericasmNuiCallback<{ item: string }>`, must declare the callback and pass its name instead.

## 0.1.0-rc.5

### Minor Changes

- [#74](https://github.com/fynnhaupt/americasm-sdk/pull/74) [`a5f7226`](https://github.com/fynnhaupt/americasm-sdk/commit/a5f722611aa053b0262a727be72164a33561bbab) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Rename `AmericasmBuiltinEvents` to `AmericasmServerEvents`, to match `AmericasmServerExports` and the event interfaces of `tstl-types`. It still holds every built-in event, and `AddEventHandler` and `on` know them as before.

  To move an event that you added to `AmericasmBuiltinEvents`, rename the interface you extend. Until you do, its handlers take any arguments:

  ```ts
  interface AmericasmServerEvents {
    'bank:paid': (playerId: number, amount: number) => void;
  }
  ```

### Patch Changes

- [#70](https://github.com/fynnhaupt/americasm-sdk/pull/70) [`04478a0`](https://github.com/fynnhaupt/americasm-sdk/commit/04478a0c196861c0cfe4edfa6075b261a5bb1d7b) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add a table of all entries to the README, with when to add each one.

## 0.1.0-rc.4

### Minor Changes

- [#68](https://github.com/fynnhaupt/americasm-sdk/pull/68) [`fc12632`](https://github.com/fynnhaupt/americasm-sdk/commit/fc126328122f635c13b322d323350fdc07cd87d4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 3.6.3.

  - New server function `IsPlayerReady`, and new descriptions for `SetPlayerSpawnHold`, `SetPlayerInvincible` and `SetPlayerAppearance`.
  - `server/exports`: `TryCompat` of `americasm-compat-fivem`.
  - `tstl-types` only: the client functions `IsLocalPlayerReady`, `DoScreenFadeOut`, `DoScreenFadeIn`, `IsScreenFadedOut`, `IsScreenFadedIn`, `IsScreenFadingOut` and `IsScreenFadingIn`, and in `client/exports` `CallCompat` of `americasm-compat-fivem` and the FiveM `spawnmanager` exports `setAutoSpawn`, `setAutoSpawnCallback`, `spawnPlayer`, `isAutoSpawnEnabled` and `forceRespawn`.

- [#63](https://github.com/fynnhaupt/americasm-sdk/pull/63) [`d775a6b`](https://github.com/fynnhaupt/americasm-sdk/commit/d775a6b587babf9be8a94e7daea63d5ca2cccdb4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the opt-in entry `server/mysql` for server scripts whose resource imports `@americasm-mysql/lib/MySQL.lua`. It types the exports `oxmysql`, `mysql-async` and `ghmattimysql`, such as `exports.oxmysql.query(sql, params, callback)`.

  - `tstl-types`: also declares the `MySQL` global, and every form of the exports, including `Sync` forms such as `exports.oxmysql.querySync`.
  - `ts-types`: only the forms that answer with a callback, which AmericasM's modding guide tells Node scripts to use.

## 0.1.0-rc.3

### Minor Changes

- [#47](https://github.com/fynnhaupt/americasm-sdk/pull/47) [`20a69bc`](https://github.com/fynnhaupt/americasm-sdk/commit/20a69bcc47dd1a010a3d65ee47bd98456840af5f) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type the `exports` global in `server`: register an export with `exports('name', fn)` and call another resource's with `exports['resource'].name(...)`. Add your resources to `AmericasmServerExports`. The new entry `server/exports` adds the server exports of AmericasM's built-in resources. A project that loads `server` together with `@types/node` now needs `skipLibCheck: true`.

## 0.1.0-rc.2

### Minor Changes

- [#39](https://github.com/fynnhaupt/americasm-sdk/pull/39) [`33b5435`](https://github.com/fynnhaupt/americasm-sdk/commit/33b54352ac633fb1043ac7646db4b57a392bb9be) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Match AmericasM 3.6.2.

## 0.1.0-rc.1

### Minor Changes

- [#35](https://github.com/fynnhaupt/americasm-sdk/pull/35) [`8b5d1dd`](https://github.com/fynnhaupt/americasm-sdk/commit/8b5d1ddabec7b0bef4e6e0a1c1a2b2cbadcdc921) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Match AmericasM 3.6.0.

  - `server`: adds the event `onNetEventRateLimited`. More tables have typed fields, such as the `data` of `explosionEvent` and the result of a write in `MySqlExecute`, and `GetShopZones` also returns each zone's position and radius.
  - `ui`: `AmericasmNuiCallback` has a `target`, to call a callback of another resource. `AmericasmNuiReply` covers refused calls, with `empty: true` and a `status` of 403, 404 or 503. DUI pages can send callbacks too, and a handler may call `cb` after it returns.

  Breaking changes:

  - Some types have new names: `AmericasmVehicleOptions` is `AmericasmServerVehicleOptions`, `AmericasmPropOptions` is `AmericasmWorldPropOptions`, `AmericasmPedOptions` is `AmericasmServerPedOptions`, `AmericasmSoundOptions` is `AmericasmPlayerSoundOptions`, `AmericasmAppearance` is `AmericasmAppearancePatch`, and `AmericasmShot` is `AmericasmShotFiredData`.
  - The `data` of `explosionEvent`, `weaponDamageEvent` and the weapon drop events, and the result of `MySqlExecute`, only have the fields that AmericasM describes.
  - The message that `PerformHttpRequest` returns without a callback can be `null`.

- [#30](https://github.com/fynnhaupt/americasm-sdk/pull/30) [`d569613`](https://github.com/fynnhaupt/americasm-sdk/commit/d5696136f3fd2de9577d448f14f73035cd6bdab6) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Rename the `web` and `web/compat` entries to `ui` and `ui/compat`, because they only cover NUI, DUI and loading screen pages, not websites in general.

  Breaking change: replace `@americasm-sdk/ts-types/web` with `@americasm-sdk/ts-types/ui` in `types`, and `@americasm-sdk/ts-types/web/compat` with `@americasm-sdk/ts-types/ui/compat`. The declarations are unchanged.

## 0.1.0-rc.0

### Minor Changes

- [#21](https://github.com/fynnhaupt/americasm-sdk/pull/21) [`7ea66b1`](https://github.com/fynnhaupt/americasm-sdk/commit/7ea66b1eb07c46dc38ba36e958c0b6017a3b96fc) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `@americasm-sdk/ts-types/server` entry: types for server scripts that run on Node.js, made from AmericasM 3.5.0's [sdk.json](https://americasm.tech/api/v1/sdk.json). `typescript` is no longer a peer dependency.

  Breaking changes:

  - The package has no default entry any more. Use `@americasm-sdk/ts-types/server` in `types`.
  - `@types/node` is a new, optional peer dependency. Install it to use this entry.

- [#24](https://github.com/fynnhaupt/americasm-sdk/pull/24) [`67620c0`](https://github.com/fynnhaupt/americasm-sdk/commit/67620c0c6e454dd7c09e7a295f35672afe705bed) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `@americasm-sdk/ts-types/web` entry: types for the messages of NUI, DUI and loading screen pages. `@americasm-sdk/ts-types/web/compat` adds `GetParentResourceName` for pages that load the script of `americasm-compat-fivem`. Neither needs `@types/node`.

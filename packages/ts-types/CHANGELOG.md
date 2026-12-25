# @americasm-sdk/ts-types

## 0.1.0

### Minor Changes

- [#21](https://github.com/fynnhaupt/americasm-sdk/pull/21) [`7ea66b1`](https://github.com/fynnhaupt/americasm-sdk/commit/7ea66b1eb07c46dc38ba36e958c0b6017a3b96fc) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `@americasm-sdk/ts-types/server` entry: types for server scripts that run on Node.js, made from AmericasM 3.5.0's [sdk.json](https://americasm.tech/api/v1/sdk.json). `typescript` is no longer a peer dependency.

  Breaking changes:

  - The package has no default entry any more. Use `@americasm-sdk/ts-types/server` in `types`.
  - `@types/node` is a new, optional peer dependency. Install it to use this entry.

- [#24](https://github.com/fynnhaupt/americasm-sdk/pull/24) [`67620c0`](https://github.com/fynnhaupt/americasm-sdk/commit/67620c0c6e454dd7c09e7a295f35672afe705bed) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `@americasm-sdk/ts-types/web` entry: types for the messages of NUI, DUI and loading screen pages. `@americasm-sdk/ts-types/web/compat` adds `GetParentResourceName` for pages that load the script of `americasm-compat-fivem`. Neither needs `@types/node`.

- [#68](https://github.com/fynnhaupt/americasm-sdk/pull/68) [`fc12632`](https://github.com/fynnhaupt/americasm-sdk/commit/fc126328122f635c13b322d323350fdc07cd87d4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 3.6.3.

  - New server function `IsPlayerReady`, and new descriptions for `SetPlayerSpawnHold`, `SetPlayerInvincible` and `SetPlayerAppearance`.
  - `server/exports`: `TryCompat` of `americasm-compat-fivem`.
  - `tstl-types` only: the client functions `IsLocalPlayerReady`, `DoScreenFadeOut`, `DoScreenFadeIn`, `IsScreenFadedOut`, `IsScreenFadedIn`, `IsScreenFadingOut` and `IsScreenFadingIn`, and in `client/exports` `CallCompat` of `americasm-compat-fivem` and the FiveM `spawnmanager` exports `setAutoSpawn`, `setAutoSpawnCallback`, `spawnPlayer`, `isAutoSpawnEnabled` and `forceRespawn`.

- [#87](https://github.com/fynnhaupt/americasm-sdk/pull/87) [`c402fea`](https://github.com/fynnhaupt/americasm-sdk/commit/c402feac45cfd78761ec017f76c452a20d06bcd4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 3.7.0. The declarations now follow its `sdk.json`, including the globals, the page messages, the compat functions, `lib`, `MySQL` and the MySQL alias exports, which came from AmericasM's guides, code or type files before. Two exceptions remain: the helper types that `sdk.json` names but doesn't define yet follow AmericasM's type files ([Vonsek/AmericasM#322](https://github.com/Vonsek/AmericasM/issues/322)), and some server compat globals follow AmericasM's code ([Vonsek/AmericasM#323](https://github.com/Vonsek/AmericasM/issues/323)).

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

- [#107](https://github.com/fynnhaupt/americasm-sdk/pull/107) [`d381b68`](https://github.com/fynnhaupt/americasm-sdk/commit/d381b68924def0d28bd1ab1b44a998fcb9d6b5ea) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add define types that check the entries you declare: `AmericasmDefineNuiCallbacks` and `AmericasmDefineNuiMessages` in both packages, `AmericasmDefineEvents` and `AmericasmDefineExports` for events and exports, and `AmericasmDefineGlobalState` in `tstl-types`. Extend an interface with one, as in `interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{ … }> {}`, and TypeScript reports a wrong entry at your declaration instead of giving wrong types: a NUI callback key other than `payload` and `reply`, a `payload` that isn't an object, a message `data` or `GlobalState` value that is a function, a `GlobalState` key that isn't optional, and in `tstl-types` a handler or export without `this: void`. Extending the interfaces directly still works, unchecked.

- [#97](https://github.com/fynnhaupt/americasm-sdk/pull/97) [`0e652cc`](https://github.com/fynnhaupt/americasm-sdk/commit/0e652cc894a7a0b8b114358737e86c1dabb3116a) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Combine the message interfaces: `AmericasmNuiMessages` now types the messages of NUI pages, DUI pages and the loading screen. `AmericasmDuiMessages`, `AmericasmDuiMessage`, `AmericasmLoadingScreenMessages` and `AmericasmLoadingScreenMessage` are removed, so move their entries into `AmericasmNuiMessages` and use `AmericasmNuiMessage` instead.

  ```ts
  interface AmericasmNuiMessages {
    'tips:show': { text: string };
  }
  ```

  - `tstl-types`: `SendLoadingScreenMessage` takes `AmericasmNuiMessage`, like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmNuiMessage` before you encode it.
  - `ts-types`: a DUI page and a loading screen narrow `AmericasmNuiMessage` by `type`, like a NUI page.

- [#103](https://github.com/fynnhaupt/americasm-sdk/pull/103) [`fcc780f`](https://github.com/fynnhaupt/americasm-sdk/commit/fcc780f44ee39d8da5e78dca5633cf974e8994bb) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare Node.js in the package, after `@types/node` 26.6.12 and AmericasM's Node host, so the `server` entry needs no `skipLibCheck`. `module`, `__filename` and `__dirname` are gone, because AmericasM's scripts don't have them. Remove `@types/node` from your project and from `types`, run your Node resources on Node.js 26 or newer, and drop `skipLibCheck` if you only needed it for this package.

- [#35](https://github.com/fynnhaupt/americasm-sdk/pull/35) [`8b5d1dd`](https://github.com/fynnhaupt/americasm-sdk/commit/8b5d1ddabec7b0bef4e6e0a1c1a2b2cbadcdc921) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Match AmericasM 3.6.0.

  - `server`: adds the event `onNetEventRateLimited`. More tables have typed fields, such as the `data` of `explosionEvent` and the result of a write in `MySqlExecute`, and `GetShopZones` also returns each zone's position and radius.
  - `ui`: `AmericasmNuiCallback` has a `target`, to call a callback of another resource. `AmericasmNuiReply` covers refused calls, with `empty: true` and a `status` of 403, 404 or 503. DUI pages can send callbacks too, and a handler may call `cb` after it returns.

  Breaking changes:

  - Some types have new names: `AmericasmVehicleOptions` is `AmericasmServerVehicleOptions`, `AmericasmPropOptions` is `AmericasmWorldPropOptions`, `AmericasmPedOptions` is `AmericasmServerPedOptions`, `AmericasmSoundOptions` is `AmericasmPlayerSoundOptions`, `AmericasmAppearance` is `AmericasmAppearancePatch`, and `AmericasmShot` is `AmericasmShotFiredData`.
  - The `data` of `explosionEvent`, `weaponDamageEvent` and the weapon drop events, and the result of `MySqlExecute`, only have the fields that AmericasM describes.
  - The message that `PerformHttpRequest` returns without a callback can be `null`.

- [#39](https://github.com/fynnhaupt/americasm-sdk/pull/39) [`33b5435`](https://github.com/fynnhaupt/americasm-sdk/commit/33b54352ac633fb1043ac7646db4b57a392bb9be) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Match AmericasM 3.6.2.

- [#63](https://github.com/fynnhaupt/americasm-sdk/pull/63) [`d775a6b`](https://github.com/fynnhaupt/americasm-sdk/commit/d775a6b587babf9be8a94e7daea63d5ca2cccdb4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the opt-in entry `server/mysql` for server scripts whose resource imports `@americasm-mysql/lib/MySQL.lua`. It types the exports `oxmysql`, `mysql-async` and `ghmattimysql`, such as `exports.oxmysql.query(sql, params, callback)`.

  - `tstl-types`: also declares the `MySQL` global, and every form of the exports, including `Sync` forms such as `exports.oxmysql.querySync`.
  - `ts-types`: only the forms that answer with a callback, which AmericasM's modding guide tells Node scripts to use.

- [#30](https://github.com/fynnhaupt/americasm-sdk/pull/30) [`d569613`](https://github.com/fynnhaupt/americasm-sdk/commit/d5696136f3fd2de9577d448f14f73035cd6bdab6) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Rename the `web` and `web/compat` entries to `ui` and `ui/compat`, because they only cover NUI, DUI and loading screen pages, not websites in general.

  Breaking change: replace `@americasm-sdk/ts-types/web` with `@americasm-sdk/ts-types/ui` in `types`, and `@americasm-sdk/ts-types/web/compat` with `@americasm-sdk/ts-types/ui/compat`. The declarations are unchanged.

- [#74](https://github.com/fynnhaupt/americasm-sdk/pull/74) [`a5f7226`](https://github.com/fynnhaupt/americasm-sdk/commit/a5f722611aa053b0262a727be72164a33561bbab) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Rename `AmericasmBuiltinEvents` to `AmericasmServerEvents`, to match `AmericasmServerExports` and the event interfaces of `tstl-types`. It still holds every built-in event, and `AddEventHandler` and `on` know them as before.

  To move an event that you added to `AmericasmBuiltinEvents`, rename the interface you extend. Until you do, its handlers take any arguments:

  ```ts
  interface AmericasmServerEvents {
    'bank:paid': (playerId: number, amount: number) => void;
  }
  ```

- [#95](https://github.com/fynnhaupt/americasm-sdk/pull/95) [`c9d1d4a`](https://github.com/fynnhaupt/americasm-sdk/commit/c9d1d4ae254d96788e2c65c6237b35e8d9a508b6) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type DUI and loading screen messages by type, like NUI messages, each with its own interface: `AmericasmDuiMessages` with `AmericasmDuiMessage`, and `AmericasmLoadingScreenMessages` with `AmericasmLoadingScreenMessage`. Any client resource can send to the loading screen, so declare the messages of every resource that does.

  ```ts
  interface AmericasmLoadingScreenMessages {
    'tips:show': { text: string };
  }
  ```

  - `tstl-types`: `SendLoadingScreenMessage({ type: 'tips:show', data: { text: 'Hi' } })` is checked like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmDuiMessage` before you encode it.
  - `ts-types`: a DUI page and a loading screen narrow `AmericasmDuiMessage` and `AmericasmLoadingScreenMessage` by `type`.

- [#75](https://github.com/fynnhaupt/americasm-sdk/pull/75) [`aea53f5`](https://github.com/fynnhaupt/americasm-sdk/commit/aea53f57cb55e83e3dd20483d949f4053ec5f54f) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type NUI callbacks by name. Breaking for pages that pass a type to `AmericasmNuiCallback` or `AmericasmNuiReply`. Declare your callbacks in `AmericasmNuiCallbacks`, in a `.d.ts` file that your client scripts and your page both include: `payload` is what the page sends, `reply` what the handler passes to `cb`.

  ```ts
  interface AmericasmNuiCallbacks {
    'shop:buy': { payload: { item: string }; reply: { balance: number } };
  }
  ```

  - `tstl-types`: `RegisterNUICallback('shop:buy', (data, cb) => ...)` types `data` and `cb` from it. Other names keep `Record<string, unknown>` and any reply.
  - `ts-types`: `AmericasmNuiCallback` and `AmericasmNuiReply` take a callback name instead of a payload or data type, such as `AmericasmNuiReply<'shop:buy'>`. A page that passed a type, such as `AmericasmNuiCallback<{ item: string }>`, must declare the callback and pass its name instead.

- [#77](https://github.com/fynnhaupt/americasm-sdk/pull/77) [`c8b7122`](https://github.com/fynnhaupt/americasm-sdk/commit/c8b712230702c9fcbb46e659c2c150cfeb99efcb) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type NUI messages by type. Declare your messages in `AmericasmNuiMessages`, in a `.d.ts` file that your client scripts and your page both include: each entry is the `data` of its message, and the message is `{ type, data }`. Use `undefined` for a message without `data`.

  ```ts
  interface AmericasmNuiMessages {
    'hud:update': { speed: number };
    'hud:hide': undefined;
  }
  ```

  - `tstl-types`: `SendNUIMessage({ type: 'hud:update', data: { speed: 64 } })` is checked against it. Once you declare a message, it takes only declared ones as a table; a JSON string isn't checked.
  - `ts-types`: `AmericasmNuiMessage` is the union of the declared messages, for `MessageEvent<AmericasmNuiMessage>`.

- [#47](https://github.com/fynnhaupt/americasm-sdk/pull/47) [`20a69bc`](https://github.com/fynnhaupt/americasm-sdk/commit/20a69bcc47dd1a010a3d65ee47bd98456840af5f) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type the `exports` global in `server`: register an export with `exports('name', fn)` and call another resource's with `exports['resource'].name(...)`. Add your resources to `AmericasmServerExports`. The new entry `server/exports` adds the server exports of AmericasM's built-in resources. A project that loads `server` together with `@types/node` now needs `skipLibCheck: true`.

### Patch Changes

- [#94](https://github.com/fynnhaupt/americasm-sdk/pull/94) [`21344b1`](https://github.com/fynnhaupt/americasm-sdk/commit/21344b19723f9b09eddae5280e647b1ad7282f2f) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 3.7.1. Its `sdk.json` and the type files it links are the same as in 3.7.0, so no declaration changes.

- [#115](https://github.com/fynnhaupt/americasm-sdk/pull/115) [`8eaa942`](https://github.com/fynnhaupt/americasm-sdk/commit/8eaa942e0f9b7ba3f42a7d9ab258b39444e65e50) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Link AmericasM's repository at its new address in the README.

- [#70](https://github.com/fynnhaupt/americasm-sdk/pull/70) [`04478a0`](https://github.com/fynnhaupt/americasm-sdk/commit/04478a0c196861c0cfe4edfa6075b261a5bb1d7b) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add a table of all entries to the README, with when to add each one.

## 0.1.0-rc.11

### Patch Changes

- [#115](https://github.com/fynnhaupt/americasm-sdk/pull/115) [`8eaa942`](https://github.com/fynnhaupt/americasm-sdk/commit/8eaa942e0f9b7ba3f42a7d9ab258b39444e65e50) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Link AmericasM's repository at its new address in the README.

## 0.1.0-rc.10

### Minor Changes

- [#107](https://github.com/fynnhaupt/americasm-sdk/pull/107) [`d381b68`](https://github.com/fynnhaupt/americasm-sdk/commit/d381b68924def0d28bd1ab1b44a998fcb9d6b5ea) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add define types that check the entries you declare: `AmericasmDefineNuiCallbacks` and `AmericasmDefineNuiMessages` in both packages, `AmericasmDefineEvents` and `AmericasmDefineExports` for events and exports, and `AmericasmDefineGlobalState` in `tstl-types`. Extend an interface with one, as in `interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{ … }> {}`, and TypeScript reports a wrong entry at your declaration instead of giving wrong types: a NUI callback key other than `payload` and `reply`, a `payload` that isn't an object, a message `data` or `GlobalState` value that is a function, a `GlobalState` key that isn't optional, and in `tstl-types` a handler or export without `this: void`. Extending the interfaces directly still works, unchecked.

- [#103](https://github.com/fynnhaupt/americasm-sdk/pull/103) [`fcc780f`](https://github.com/fynnhaupt/americasm-sdk/commit/fcc780f44ee39d8da5e78dca5633cf974e8994bb) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare Node.js in the package, after `@types/node` 26.6.12 and AmericasM's Node host, so the `server` entry needs no `skipLibCheck`. `module`, `__filename` and `__dirname` are gone, because AmericasM's scripts don't have them. Remove `@types/node` from your project and from `types`, run your Node resources on Node.js 26 or newer, and drop `skipLibCheck` if you only needed it for this package.

## 0.1.0-rc.9

### Minor Changes

- [#97](https://github.com/fynnhaupt/americasm-sdk/pull/97) [`0e652cc`](https://github.com/fynnhaupt/americasm-sdk/commit/0e652cc894a7a0b8b114358737e86c1dabb3116a) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Combine the message interfaces: `AmericasmNuiMessages` now types the messages of NUI pages, DUI pages and the loading screen. `AmericasmDuiMessages`, `AmericasmDuiMessage`, `AmericasmLoadingScreenMessages` and `AmericasmLoadingScreenMessage` are removed, so move their entries into `AmericasmNuiMessages` and use `AmericasmNuiMessage` instead.

  ```ts
  interface AmericasmNuiMessages {
    'tips:show': { text: string };
  }
  ```

  - `tstl-types`: `SendLoadingScreenMessage` takes `AmericasmNuiMessage`, like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmNuiMessage` before you encode it.
  - `ts-types`: a DUI page and a loading screen narrow `AmericasmNuiMessage` by `type`, like a NUI page.

## 0.1.0-rc.8

### Minor Changes

- [#95](https://github.com/fynnhaupt/americasm-sdk/pull/95) [`c9d1d4a`](https://github.com/fynnhaupt/americasm-sdk/commit/c9d1d4ae254d96788e2c65c6237b35e8d9a508b6) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type DUI and loading screen messages by type, like NUI messages, each with its own interface: `AmericasmDuiMessages` with `AmericasmDuiMessage`, and `AmericasmLoadingScreenMessages` with `AmericasmLoadingScreenMessage`. Any client resource can send to the loading screen, so declare the messages of every resource that does.

  ```ts
  interface AmericasmLoadingScreenMessages {
    'tips:show': { text: string };
  }
  ```

  - `tstl-types`: `SendLoadingScreenMessage({ type: 'tips:show', data: { text: 'Hi' } })` is checked like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmDuiMessage` before you encode it.
  - `ts-types`: a DUI page and a loading screen narrow `AmericasmDuiMessage` and `AmericasmLoadingScreenMessage` by `type`.

## 0.1.0-rc.7

### Minor Changes

- [#87](https://github.com/fynnhaupt/americasm-sdk/pull/87) [`c402fea`](https://github.com/fynnhaupt/americasm-sdk/commit/c402feac45cfd78761ec017f76c452a20d06bcd4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 3.7.0. The declarations now follow its `sdk.json`, including the globals, the page messages, the compat functions, `lib`, `MySQL` and the MySQL alias exports, which came from AmericasM's guides, code or type files before. Two exceptions remain: the helper types that `sdk.json` names but doesn't define yet follow AmericasM's type files ([Vonsek/AmericasM#322](https://github.com/Vonsek/AmericasM/issues/322)), and some server compat globals follow AmericasM's code ([Vonsek/AmericasM#323](https://github.com/Vonsek/AmericasM/issues/323)).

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

- [#77](https://github.com/fynnhaupt/americasm-sdk/pull/77) [`c8b7122`](https://github.com/fynnhaupt/americasm-sdk/commit/c8b712230702c9fcbb46e659c2c150cfeb99efcb) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type NUI messages by type. Declare your messages in `AmericasmNuiMessages`, in a `.d.ts` file that your client scripts and your page both include: each entry is the `data` of its message, and the message is `{ type, data }`. Use `undefined` for a message without `data`.

  ```ts
  interface AmericasmNuiMessages {
    'hud:update': { speed: number };
    'hud:hide': undefined;
  }
  ```

  - `tstl-types`: `SendNUIMessage({ type: 'hud:update', data: { speed: 64 } })` is checked against it. Once you declare a message, it takes only declared ones as a table; a JSON string isn't checked.
  - `ts-types`: `AmericasmNuiMessage` is the union of the declared messages, for `MessageEvent<AmericasmNuiMessage>`.

### Patch Changes

- [#94](https://github.com/fynnhaupt/americasm-sdk/pull/94) [`21344b1`](https://github.com/fynnhaupt/americasm-sdk/commit/21344b19723f9b09eddae5280e647b1ad7282f2f) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 3.7.1. Its `sdk.json` and the type files it links are the same as in 3.7.0, so no declaration changes.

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

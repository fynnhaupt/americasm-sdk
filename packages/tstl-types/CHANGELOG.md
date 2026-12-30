# @americasm-sdk/tstl-types

## 1.0.3

### Patch Changes

- [#127](https://github.com/fynnhaupt/americasm-sdk/pull/127) [`0e65cac`](https://github.com/fynnhaupt/americasm-sdk/commit/0e65cacc5f10760e91ca7557fbe8ed3ea9128fb5) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 6.5.1, from its [published `sdk.json`](https://americasm.tech/api/v1/6.5.1.json). The corrected types of [AmericasM#237](https://git.gtahub.st/Vonsek/AmericasM/issues/237) stay, because 6.5.1 does not have them yet.

  - New on the client: `EntityNumberOf`. On both sides: `GetVehicleField`, which gives one field of `GetVehicleState`.
  - `lib` has `lib.dui`, a web page to draw as a texture, and `lib.marker.new`, a marker to draw every frame. Both only work on the client.
  - New exports: `GetBridge` of `americasm-lib`, `SendBusinessBill` of `asx-billing` and `PayInvoice` of `asx-businesses`. `AddAlcohol` of `asx-consumables` no longer needs its `amount`.

- [#124](https://github.com/fynnhaupt/americasm-sdk/pull/124) [`0118b86`](https://github.com/fynnhaupt/americasm-sdk/commit/0118b86bd28512d7a999b135bf5567525a890c7e) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 6.5.0, from its [published `sdk.json`](https://americasm.tech/api/v1/6.5.0.json). Some functions of compat and `lib` already have corrected types that AmericasM has not released yet ([AmericasM#237](https://git.gtahub.st/Vonsek/AmericasM/issues/237)).

  - New on the client: the game's animated scenes with `CreateGameScene`, `StartGameScene` and what belongs to them, `GetGpsRoutePoints`, `AddWeaponObjectComponent`, `GetEntityBoneCount`, `GetVehicleSyncOffset` and `IsControlEnabled`. `CaptureCameraPhoto` takes a `camera`, and `SetNuiFocusKeepInput` takes options for the mouse and key mappings.
  - New on the server: `SetWeatherPlan`, and `lowerOnly` for `SetPlayerWeaponAmmo`. On both sides: `GetWeatherForecast`, and `ownPace` for `OnTick`. `FlushResourceKvp` and `SetResourceKvpNoSync` no longer need compat.
  - `client/compat` has about 940 more functions that FiveM scripts expect, such as `AddRope`, `CreateSynchronizedScene` and `AttachVehicleToTowTruck`. `server/compat` has more too, such as `TaskCombatPed`, `TaskEnterVehicle` and `SetPlayerWantedLevel`, and `shared/compat` has `SetPedToRagdoll`, `TaskPlayAnimAdvanced` and `GlobalState.set`.
  - New exports: `GetItems`, `Inventory` and `SetItem` of `americasm-oxinventory`, `GetMoveNumber` of `americasm-inventory`, `HoldVehicleNeonOff`, `SetVehicleOil` and `VehicleOil` of `americasm-compat-fivem`, and `CanPlayCue` and `PlayCue` of `asx-core`. On both sides, `lib` has `xLib.streaming.requestStreamedTextureDict` and `xLib.streaming.requestWeaponAsset`.
  - In `client/compat`, `CreateCam` no longer needs its second argument, and `RequestAnimSet` also takes a name.
  - Many functions of compat take an `AmericasmEntity` on the client, so what `PlayerPedId` returns needs no cast: for example `GetVehiclePedIsIn`, `TaskPlayAnim`, `GetEntityVelocity`, `PedToNet`, `VehToNet`, `SetPedComponentVariation` and `GiveWeaponToPed`.

  **Breaking changes**

  - `IsTaskAnimPlaying` returns two values, whether the animation plays and how far it is. Write `const [isPlaying] = IsTaskAnimPlaying(dict, clip)`. Check every use, because two forms still compile without an error: `!IsTaskAnimPlaying(dict, clip)` is always `false`, and `x && IsTaskAnimPlaying(dict, clip)`, also inside an `if`, always counts the call as true.
  - Gone from `client/compat`: `SetVehicleNumberPlateText`, which only printed a warning there. It stays in `server/compat`.
  - Gone from the `Compat` table, because AmericasM marks them as internal: `Compat.SetResourceKvp`, `Compat.MapCalls.SetRadarZoom`, and `SetCamDofStrength`, `SetCamFarDof` and `SetCamNearDof` of `Compat.ScreenSound`. The globals with these names stay.
  - `GetVehicleLightsState` moves from `shared/compat` to `client/compat` and `server/compat`. On the client it returns three values, `found`, `lightsOn` and `highBeamsOn`, the last two 0 or 1.
  - `SetResourceKvpNoSync` returns nothing instead of a boolean.
  - In `client/compat`, `GetEntityQuaternion` takes an entity instead of `x, y, z`, and returns four numbers.
  - In `client/compat`, `GetGamePool` and `Compat.GetGamePool` return `AmericasmEntity[]` instead of `number[]`.
  - In `client/compat`, these natives return a number where they had a `vector3`: `GetCurrWeatherState` (third value), `GetGroundZAndNormalFor_3dCoord` (the height), `GetHudScreenPositionFromWorldPosition` (both), `GetNavmeshRouteDistanceRemaining`, `GetPedCurrentMoveBlendRatio` (both), `GetWaterHeight`, `GetWaterHeightNoWaves`, `SpawnpointsGetSearchResult` (all three) and `TestVerticalProbeAgainstAllWater`.

## 1.0.2

### Patch Changes

- [#122](https://github.com/fynnhaupt/americasm-sdk/pull/122) [`e160044`](https://github.com/fynnhaupt/americasm-sdk/commit/e160044f8c2dbcc41a87bfcd4bce1c0e3edb7b3d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Correct the types of nine functions ahead of the next AmericasM version. They rejected calls that AmericasM accepts ([AmericasM#209](https://git.gtahub.st/Vonsek/AmericasM/issues/209)).

  - `LoadResourceFile` returns `string | undefined` instead of nothing, on both sides.
  - `table.map`, `lib.table.map` and `xLib.table.map` take an array again and return one.
  - `TaskStartScenarioInPlace`, `TaskStartScenarioInPlace_2`, `GetVehicleHeadlightsColour` and `GetVehicleXenonLightsColor` take an `AmericasmEntity`, so what `PlayerPedId` returns needs no cast.
  - `SetAudioStreamCoords`, `World3dToScreen2d` and `SetDrawOrigin` also take one place, such as a `vector3`, instead of three numbers.
  - `SetPedLookAt` takes a player's server id or a place, and no longer an `AmericasmNativeHandle`, which never worked.

## 1.0.1

### Patch Changes

- [#120](https://github.com/fynnhaupt/americasm-sdk/pull/120) [`1ade005`](https://github.com/fynnhaupt/americasm-sdk/commit/1ade0058c1f2f9df8d82afaa8e42cf2faa31d6cd) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 6.4.0, from its [published `sdk.json`](https://americasm.tech/api/v1/6.4.0.json). Some strings keep the known values that the published file has lost ([AmericasM#208](https://git.gtahub.st/Vonsek/AmericasM/issues/208)).

  - New: the functions, events and exports that AmericasM added since 5.5.5, with the tables they use, such as `CreateLocalPed`, `PlayGameSound`, `StartGpsRouteToCoord` and `SetVehicleUnderglow` on the client, `CreateWeaponPickup`, `SetPedWalk`, `CreateVoiceChannel` and `ExecuteServerCommand` on the server, `GetVehicleTuning` and `SetVehicleTuning` on both sides, and the events `playerArrested`, `entityDamaged`, `gameEventTriggered`, `playerEnteredScope` and `OnVehicleDamage`.
  - `SetPlayerArmour` also works on the server, as `SetPlayerArmour(playerId, armour)`, and `PlayEmote` takes `duration`, `blendIn`, `blendOut`, `phase` and `speed`.
  - `client/compat` has about 470 more named natives, and 480 natives say in their doc comment what they do.
  - The compat entries have more of what FiveM scripts expect, such as `ClearPedTasks`, `GetEntityVelocity` and `SetVehicleDoorOpen` on the server, `ClearPedProp`, `os.microtime` and `string.strtrim` on both sides, and `io` on the server.
  - `lib` has more members, such as `lib.player`, `lib.framework`, `lib.addRadialItem`, `lib.table.freeze` and `xLib.vehiclePlate`, and the entry declares the functions that it adds to `table`.
  - The standard library has `load` again. It only runs the unchanged text of a script file that `LoadResourceFile` returned.
  - `Notify` takes `text` and `message` too, and no longer needs a `description`.

  **Breaking changes**

  - Gone from `client/compat`, because AmericasM no longer lists them: `GetAnimSceneAuxiliaryState`, `GetAnimSceneEntityByIndex`, `GetAnimScenePlaybackState`, `GetAnimSceneState`, `GetPedToPlayerWeaponDamageModifier`, `GetTvVolume`, `GetVehicleEnveffScale`, `IsAudioSceneActive`, `IsPedAimingFromCover`, `IsPedCowering`, `IsPedGoingIntoCover`, `ReleaseScriptAudioBank`, `RemoveScriptFirePosition`, `SetNextDesiredMoveState`, `SetPedEmissiveScale`, `SetPedPlaysHeadOnHornAnimWhenDiesInVehicle`, `SetPedWetnessEnabledThisFrame`, `SetVehicleAllowHomingMissleLockonSynced`, `SetWindDirection` and `TryRegisterAnimScene`.
  - Gone from the `Compat` table: `Compat.GetPedInVehicleSeat` and `Compat.IsVehicleSeatFree` in `client/compat`, `Compat.GetPlayerGuid` in `server/compat`, and `Compat.GetConvarBool` and `Compat.StateGetters.GetVehicleType` in `shared/compat`. The globals `GetPedInVehicleSeat`, `IsVehicleSeatFree`, `GetPlayerGuid`, `GetConvarBool` and `GetVehicleType` stay.
  - `RequestModel` takes only the model. `GetNumPlayerTokens`, `GetPlayerGuid` and `GetPlayerToken` take the player id only as a number, and `GetPlayerToken` returns the token.
  - In `client/compat`, `GetEntityRotationVelocity`, `GetEntitySpeedVector`, `GetPedUsingScenarioPoint`, `GetScenarioPointType` and `IsScenarioPointFlagSet` take an entity in place of their first parameters. `SetVehicleDoorsLockedForPlayer` takes `vehicle, player, locked`, `GetVehicleDoorsLockedForPlayer` takes `vehicle, player`, and `GetShapeTestResultIncludingMaterial` needs an entity as its second argument and returns its two positions as plain `vector3`, without methods such as `add`.
  - In `client/compat`, `CreateCam` needs its second argument. `TaskStartScenarioInPlace`, `TaskStartScenarioInPlace_2` and `GetVehicleXenonLightsColor` take entities only as numbers, so what `PlayerPedId` returns needs a cast, the `isEnterAnimPlayed` of `TaskStartScenarioInPlace` takes only a boolean, and `TaskStartScenarioInPlace_2` has its heading as the sixth parameter. `NetToObj` and `Compat.NetworkGetEntityFromNetworkId` return an `AmericasmEntity` instead of a number. The members of `Compat` with the names of changed functions changed with them.
  - `GetControlTargetRatioE4`, `IsControlTargetFlag_34Bit_0SetWithFilter` and `SetStreamedTxdAsNoLongerNeeded` have a type for their parameter, which was `unknown`.
  - `Citizen.CreateThreadNow` returns the thread's id instead of a boolean.
  - Some strings take only their known values: the `type` of `Notify`, the `button` of `SendDuiMouseDown` and `SendDuiMouseUp`, the `key` of `SetVoiceStudioOption`, and `action` and `deliveryMode` of `AmericasmNativeShopCheckoutDecision`.
  - `lib.table.map` takes any table and returns a `Record` with its keys, instead of an array. A call with an array, such as `lib.table.map([1, 2, 3], (v) => v * 2)`, no longer compiles: give the types yourself, as in `lib.table.map<number, number, number>(list, (v) => v * 2)`. The result has no array methods.
  - `lib.table.merge` adds two numbers under the same key together, unless its new third argument `addNumbers` is `false`.
  - Exports: `pickSpawnPoint` of `americasm-spawnmanager` can return `undefined`; `dict`, `clip` and `flags` of `GetEmotes` in `americasm-emotes` and `class` and `seats` of `listModels` in `americasm-vehicles` can be missing; `alerted` of `ReportEscape` in `asx-prison` is a boolean.

## 1.0.0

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

- [#74](https://github.com/fynnhaupt/americasm-sdk/pull/74) [`a5f7226`](https://github.com/fynnhaupt/americasm-sdk/commit/a5f722611aa053b0262a727be72164a33561bbab) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare events by the side that handles them, as for exports: `AmericasmSharedEvents`, `AmericasmClientEvents` and `AmericasmServerEvents`. `AddEventHandler` in a client script knows the shared and the client events, in a server script the shared and the server events, and in a shared script only the shared ones. AmericasM's built-in events moved to their side, so `onClientResourceStart` no longer shows up on the server. `AmericasmBuiltinEvents` is removed.

  To move an event that you added to `AmericasmBuiltinEvents`, declare it once in the interface of the side whose scripts handle it: `AmericasmSharedEvents` if both sides do. Until you do, its handlers take any arguments:

  ```ts
  interface AmericasmClientEvents {
    'bank:paid': (this: void, amount: number) => void;
  }
  ```

### Minor Changes

- [#61](https://github.com/fynnhaupt/americasm-sdk/pull/61) [`a5c1326`](https://github.com/fynnhaupt/americasm-sdk/commit/a5c13265793745172ad8a8a03adc9c30bcbe36c4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the globals that AmericasM gives every Lua script without an import: the `client`, `server` and `shared` entries now declare `source`, `GlobalState` and `Citizen`. Type the keys of `GlobalState` by extending `AmericasmGlobalState`.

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

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the `client/natives` entry with the named game natives, and an empty `server/natives` entry. The natives need the `americasm-compat-fivem` resource at runtime.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the functions that are only available on the client or only on the server.

- [#97](https://github.com/fynnhaupt/americasm-sdk/pull/97) [`0e652cc`](https://github.com/fynnhaupt/americasm-sdk/commit/0e652cc894a7a0b8b114358737e86c1dabb3116a) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Combine the message interfaces: `AmericasmNuiMessages` now types the messages of NUI pages, DUI pages and the loading screen. `AmericasmDuiMessages`, `AmericasmDuiMessage`, `AmericasmLoadingScreenMessages` and `AmericasmLoadingScreenMessage` are removed, so move their entries into `AmericasmNuiMessages` and use `AmericasmNuiMessage` instead.

  ```ts
  interface AmericasmNuiMessages {
    'tips:show': { text: string };
  }
  ```

  - `tstl-types`: `SendLoadingScreenMessage` takes `AmericasmNuiMessage`, like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmNuiMessage` before you encode it.
  - `ts-types`: a DUI page and a loading screen narrow `AmericasmNuiMessage` by `type`, like a NUI page.

- [#64](https://github.com/fynnhaupt/americasm-sdk/pull/64) [`44046c7`](https://github.com/fynnhaupt/americasm-sdk/commit/44046c74628fbc8a0d8a8db68ab6af3ab0490cba) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the globals of `americasm-compat-fivem` on every side. The new opt-in entries `shared/compat` and `server/compat` declare them for shared and server scripts, such as `Compat`, `json`, `vector3`, `promise`, `msgpack` and `CreateVehicle`. `client/compat` now includes `shared/compat` and adds the client globals it lacked, such as `LocalPlayer`, `PlayerId` and the `Mumble` functions. Add your side's entry to `types` if your resource imports `americasm-compat-fivem`:

  ```json
  "types": ["@americasm-sdk/tstl-types/server", "@americasm-sdk/tstl-types/server/compat"]
  ```

- [#115](https://github.com/fynnhaupt/americasm-sdk/pull/115) [`8eaa942`](https://github.com/fynnhaupt/americasm-sdk/commit/8eaa942e0f9b7ba3f42a7d9ab258b39444e65e50) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 5.5.5, and generate them from its `sdk.json` from now on. The one used is slightly newer than the [published 5.5.5](https://americasm.tech/api/v1/5.5.5.json): `string.strsplit`, `table.type` and the compat global `vector` aren't in the published one, and `vec` in the compat entries joins vectors and numbers and leaves a single number a number, while the published one describes only the vector that matches the number of arguments. The entries and the interfaces you extend, such as `AmericasmClientEvents` and `AmericasmNuiMessages`, stay as they are.

  - New: every function, event and export that AmericasM added since 3.7.1, with the tables they use.
  - `lib` knows many more members, such as `lib.points`, `lib.timer`, `lib.table` and `lib.registerMenu`, and the `lib` entry declares `xLib` and `locale`.
  - `json` is in the normal entries, because every script has it now. `msgpack` is in `shared/compat`.
  - The standard library has what AmericasM's sandbox adds or brought back: `debug.traceback`, `debug.getinfo`, `string.strsplit`, `table.clone`, `table.create`, `table.type`, `table.wipe`, and `math.pow`, `log10`, `atan2`, `cosh`, `sinh`, `tanh`, `frexp` and `ldexp`.
  - Results of exports and callbacks have their fields, instead of `Record<string, unknown>`.
  - Doc comments name defaults, limits, units and errors.

  **Breaking changes**

  - Parameters and results of the exports of built-in resources changed in general, because they now have the types that AmericasM describes. This list names examples, not all of them: type-check your calls after the update.
  - `CreateCharacter`, `LoadCharacter` and `SetSkin` of `asx-core` return one table, `{ ok, value, error }`, instead of several results.
  - `ExecuteAction` of `americasm-admin-menu` takes its `args` as a list. `ChangeMoneyWith`, `SocietyDeposit` and `SocietyWithdraw` of `asx-core` take `steps` as a list of `{ query, values }`. `Burst` of `asx-integration` takes a list of `[name, args]`.
  - `ProcessQueue` returns a list of strings, and `GetBills` can return `undefined`.
  - `SendDuiMouseMove` and the `entity` of `PlayAudioStream` take only a number. The `scale` of `RegisterWorldMarker` needs `x` when it is a table with names.
  - What you pass in for a free-form value is `unknown` instead of `any`, such as the arguments of `TriggerEvent` or the value of `SetStateBag`. Calls compile as before; a function that you assign the declared one to may not.
  - Some types are wider, because only structured types count: a value whose description names the possible texts is a `string`, such as the `type` of `Notify`, the `key` of `GetResourceMetadata`, the `button` of `SendDuiMouseDown` and the `weather` of `SetWeather` in `americasm-devtools`, and `getState` of `MySQL`.
  - Functions that take a position take only what `sdk.json` lists: `World3dToScreen2d`, `SetDrawOrigin` and `SetAudioStreamCoords` need `x, y, z`, not a `vector3`.
  - `DisableControlAction` and `EnableControlAction` need their third argument.
  - `Notify` needs a `description`; `text` and `message` are gone. The value of a `list` row of `AddSettingsTab` is a number.
  - `Citizen.Await` takes only a promise.
  - `lib.zones.getActive` and `lib.target.getZones` return a `Record` by number instead of a `LuaTable`: read it with `zones[id]`.
  - `vec` needs at least one argument.
  - `GetClosestObjectOfType` takes `x, y, z, p1, model, p3, p4, p5`. `GetGroundZAndMaterialFor_3dCoord` has five parameters, without `entity`, and returns three numbers instead of a `vector3`. `GetNthClosestVehicleNodeFavourDirection` has eight parameters and returns several results instead of a boolean.
  - `exports.oxmysql.query` and `exports.oxmysql.transaction` take the callback only as their third argument: pass `undefined` or `[]` as the second. `MySQL.query(sql, callback)` still works.
  - `promise.new()` gives a promise of `unknown`: write `promise.new<number>()` to use what `Citizen.Await` returns.
  - `CreateObjectNoOffset` returns an `AmericasmEntity` on the server, which `DeleteEntity` there doesn't take, because it wants a number.
  - `MySqlExecute` returns a `MySqlWriteResult`. Cast it through `unknown` to read the rows of a `SELECT`.
  - `GetPlayerName` in the compat entries can return `undefined`.
  - Renamed types: `AmericasmCitizen` is `AmericasmLuaCitizen`, `AmericasmPointerValue` is `AmericasmNativePointer`, `AmericasmShopAppearance` is `AmericasmShopAppearancePatch`. `AmericasmEmoteProp`, `AmericasmResourceMetadataKey`, `AmericasmHttpCallback` and the types behind `MySQL`, such as `AmericasmMySqlLibrary`, are gone.
  - 23 named game natives that `sdk.json` no longer lists are gone from `client/compat`: `AttachEntityToEntityPhysically`, `CancelScriptCallback`, `GetPedWeaponGuidAtAttachPoint`, `GivePlayerRagdollControl`, `InventoryGetFullInventoryItemData`, `NetworkHandleFromMemberId`, `NetworkHandleFromUserId`, `NetworkUseLogarithmicBlendingThisFrame`, `PushVolumeComponentTypeC2`, `RegisterFlowFlag`, `RemoveVegModifierSphere`, `ReportCrime`, `RequestStreamedTextureDict`, `SetAmmoInClip`, `StatIdSetBool`, `TaskConfront`, `TaskEnterAnimScene`, `TaskFollowNavMeshToCoord`, `TaskGrapple`, `TaskMelee`, `TaskPutPedDirectlyIntoGrapple`, `TaskPutPedDirectlyIntoMelee` and `TryGetContextPlacementByKeys`. Call them with `InvokeNative` and their hash.

- [#62](https://github.com/fynnhaupt/americasm-sdk/pull/62) [`049ff2c`](https://github.com/fynnhaupt/americasm-sdk/commit/049ff2c2ea5370e9be00c9fc03fe08b4770d2f58) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the opt-in entry `lib`, which declares the `lib` global of `@americasm-lib` for all sides. Add it to `types` next to your side's entry if your resource imports `@americasm-lib/init.lua`:

  ```json
  "types": ["@americasm-sdk/tstl-types/client", "@americasm-sdk/tstl-types/lib"]
  ```

- [#23](https://github.com/fynnhaupt/americasm-sdk/pull/23) [`5a3ff7e`](https://github.com/fynnhaupt/americasm-sdk/commit/5a3ff7eb759402576edf37139434259d9fe30fd1) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Make `lua-types` and `@typescript-to-lua/language-extensions` peer dependencies. Install both next to this package, because its types reference them.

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

- [#39](https://github.com/fynnhaupt/americasm-sdk/pull/39) [`33b5435`](https://github.com/fynnhaupt/americasm-sdk/commit/33b54352ac633fb1043ac7646db4b57a392bb9be) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Match AmericasM 3.6.2's [sdk.json](https://americasm.tech/api/v1/3.6.2.json).

- [#19](https://github.com/fynnhaupt/americasm-sdk/pull/19) [`e166904`](https://github.com/fynnhaupt/americasm-sdk/commit/e16690498ef4396ef73661f2beb7916074519f0d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Rebuild the types from AmericasM 3.5.0's [sdk.json](https://americasm.tech/api/v1/sdk.json). This adds 29 functions, such as `PlayAudioStream`, `GetVehicleState` and `SetNetEventRateLimit`, and 19 natives.

  Breaking changes:

  - The Lua standard library comes from `lua-types/5.4`. Functions that AmericasM's sandbox removes, such as `io.open` and `require`, are no longer compile errors.
  - Natives take positions as `x, y, z` instead of one `vector3`, and many parameters and results have other types.
  - `PointerValueFloat`, `PointerValueVector` and the built-in events `americasm:photoMode` and `onNetEventRateLimited` are gone, because `sdk.json` has no entry for them.
  - Tables only have the fields that `sdk.json` names. Others, such as the `data` of `explosionEvent` and database rows, are `Record<string, unknown>`.

- [#63](https://github.com/fynnhaupt/americasm-sdk/pull/63) [`d775a6b`](https://github.com/fynnhaupt/americasm-sdk/commit/d775a6b587babf9be8a94e7daea63d5ca2cccdb4) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add the opt-in entry `server/mysql` for server scripts whose resource imports `@americasm-mysql/lib/MySQL.lua`. It types the exports `oxmysql`, `mysql-async` and `ghmattimysql`, such as `exports.oxmysql.query(sql, params, callback)`.

  - `tstl-types`: also declares the `MySQL` global, and every form of the exports, including `Sync` forms such as `exports.oxmysql.querySync`.
  - `ts-types`: only the forms that answer with a callback, which AmericasM's modding guide tells Node scripts to use.

- [#27](https://github.com/fynnhaupt/americasm-sdk/pull/27) [`c62bb87`](https://github.com/fynnhaupt/americasm-sdk/commit/c62bb874020eaa0fa539431ea02e1a8f877fb4a6) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Remove the empty `server/compat` entry. AmericasM only lists natives for the client.

  Breaking change: remove `@americasm-sdk/tstl-types/server/compat` from `types`. No declarations are lost, because the entry had none.

- [#25](https://github.com/fynnhaupt/americasm-sdk/pull/25) [`548bbc4`](https://github.com/fynnhaupt/americasm-sdk/commit/548bbc4363f06da7ba5d85f39c055f0c3f146489) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Rename the `client/natives` and `server/natives` entries to `client/compat` and `server/compat`, after the `americasm-compat-fivem` resource that the natives need.

  Breaking change: replace `@americasm-sdk/tstl-types/client/natives` with `@americasm-sdk/tstl-types/client/compat` in `types`, and the server entry likewise.

- [#101](https://github.com/fynnhaupt/americasm-sdk/pull/101) [`e5ebe12`](https://github.com/fynnhaupt/americasm-sdk/commit/e5ebe126ab4f3b8fc3eb8fa6c278b7cfc27cdf3c) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the Lua standard library as AmericasM's sandbox offers it, instead of referencing `lua-types`. `io`, `package`, `debug`, `require`, `load`, `loadfile`, `dofile`, `collectgarbage`, `string.dump`, every `os` function but `time`, `clock`, `date` and `difftime`, and the metatable fields `__gc` and `__close` are now type errors, as they fail at runtime. `warn`, `coroutine.close` and the `lax` arguments of `utf8` are new, `utf8.offset` compiles to a plain call, and the `lib` entry declares the global `require` that `@americasm-lib/init.lua` installs.

  `lua-types` is no longer a peer dependency. Remove it from your project and from `types`: it clashes with the new declarations.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare only the parts of the Lua 5.4 standard library that AmericasM's sandbox keeps, so using a removed function is a compile error.

- [#17](https://github.com/fynnhaupt/americasm-sdk/pull/17) [`0a09534`](https://github.com/fynnhaupt/americasm-sdk/commit/0a09534f8e1ad8e212e8ec9217e3df6fd45b453d) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the functions that are available on both the client and the server.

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

- [#45](https://github.com/fynnhaupt/americasm-sdk/pull/45) [`955e95f`](https://github.com/fynnhaupt/americasm-sdk/commit/955e95f6424d2089128871f1213bdc69766439c2) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type the `exports` global: register an export with `exports('name', fn)` and call another resource's with `exports['resource'].name(...)`. Add your resources to `AmericasmClientExports` and `AmericasmServerExports`. The new entries `client/exports`, `server/exports` and `shared/exports` add the exports of AmericasM's built-in resources.

### Patch Changes

- [#94](https://github.com/fynnhaupt/americasm-sdk/pull/94) [`21344b1`](https://github.com/fynnhaupt/americasm-sdk/commit/21344b19723f9b09eddae5280e647b1ad7282f2f) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 3.7.1. Its `sdk.json` and the type files it links are the same as in 3.7.0, so no declaration changes.

- [#21](https://github.com/fynnhaupt/americasm-sdk/pull/21) [`15d6bcf`](https://github.com/fynnhaupt/americasm-sdk/commit/15d6bcff74ec11b650bada6a0b99b45279705a2c) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Say in the README that `@americasm-sdk/ts-types` is for server scripts that run on Node.js.

- [#24](https://github.com/fynnhaupt/americasm-sdk/pull/24) [`67620c0`](https://github.com/fynnhaupt/americasm-sdk/commit/67620c0c6e454dd7c09e7a295f35672afe705bed) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Say in the README that `@americasm-sdk/ts-types` also has the types for NUI, DUI and loading screen pages.

- [#105](https://github.com/fynnhaupt/americasm-sdk/pull/105) [`518b4cc`](https://github.com/fynnhaupt/americasm-sdk/commit/518b4cc88307c3b51a114a75486c57dfa714cd4b) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - `os.date('!*t')` now returns the date table, `LuaDateInfoResult`, as `os.date('*t')` does, instead of `string`.

- [#70](https://github.com/fynnhaupt/americasm-sdk/pull/70) [`04478a0`](https://github.com/fynnhaupt/americasm-sdk/commit/04478a0c196861c0cfe4edfa6075b261a5bb1d7b) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add a table of all entries to the README, with when to add each one.

- [#23](https://github.com/fynnhaupt/americasm-sdk/pull/23) [`5a3ff7e`](https://github.com/fynnhaupt/americasm-sdk/commit/5a3ff7eb759402576edf37139434259d9fe30fd1) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Remove the `typescript-to-lua` peer dependency. Install it yourself if you compile your scripts; scripts that AmericasM compiles itself don't need it.

## 1.0.0-rc.13

### Minor Changes

- [#115](https://github.com/fynnhaupt/americasm-sdk/pull/115) [`8eaa942`](https://github.com/fynnhaupt/americasm-sdk/commit/8eaa942e0f9b7ba3f42a7d9ab258b39444e65e50) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Update the types to AmericasM 5.5.5, and generate them from its `sdk.json` from now on. The one used is slightly newer than the [published 5.5.5](https://americasm.tech/api/v1/5.5.5.json): `string.strsplit`, `table.type` and the compat global `vector` aren't in the published one, and `vec` in the compat entries joins vectors and numbers and leaves a single number a number, while the published one describes only the vector that matches the number of arguments. The entries and the interfaces you extend, such as `AmericasmClientEvents` and `AmericasmNuiMessages`, stay as they are.

  - New: every function, event and export that AmericasM added since 3.7.1, with the tables they use.
  - `lib` knows many more members, such as `lib.points`, `lib.timer`, `lib.table` and `lib.registerMenu`, and the `lib` entry declares `xLib` and `locale`.
  - `json` is in the normal entries, because every script has it now. `msgpack` is in `shared/compat`.
  - The standard library has what AmericasM's sandbox adds or brought back: `debug.traceback`, `debug.getinfo`, `string.strsplit`, `table.clone`, `table.create`, `table.type`, `table.wipe`, and `math.pow`, `log10`, `atan2`, `cosh`, `sinh`, `tanh`, `frexp` and `ldexp`.
  - Results of exports and callbacks have their fields, instead of `Record<string, unknown>`.
  - Doc comments name defaults, limits, units and errors.

  **Breaking changes**

  - Parameters and results of the exports of built-in resources changed in general, because they now have the types that AmericasM describes. This list names examples, not all of them: type-check your calls after the update.
  - `CreateCharacter`, `LoadCharacter` and `SetSkin` of `asx-core` return one table, `{ ok, value, error }`, instead of several results.
  - `ExecuteAction` of `americasm-admin-menu` takes its `args` as a list. `ChangeMoneyWith`, `SocietyDeposit` and `SocietyWithdraw` of `asx-core` take `steps` as a list of `{ query, values }`. `Burst` of `asx-integration` takes a list of `[name, args]`.
  - `ProcessQueue` returns a list of strings, and `GetBills` can return `undefined`.
  - `SendDuiMouseMove` and the `entity` of `PlayAudioStream` take only a number. The `scale` of `RegisterWorldMarker` needs `x` when it is a table with names.
  - What you pass in for a free-form value is `unknown` instead of `any`, such as the arguments of `TriggerEvent` or the value of `SetStateBag`. Calls compile as before; a function that you assign the declared one to may not.
  - Some types are wider, because only structured types count: a value whose description names the possible texts is a `string`, such as the `type` of `Notify`, the `key` of `GetResourceMetadata`, the `button` of `SendDuiMouseDown` and the `weather` of `SetWeather` in `americasm-devtools`, and `getState` of `MySQL`.
  - Functions that take a position take only what `sdk.json` lists: `World3dToScreen2d`, `SetDrawOrigin` and `SetAudioStreamCoords` need `x, y, z`, not a `vector3`.
  - `DisableControlAction` and `EnableControlAction` need their third argument.
  - `Notify` needs a `description`; `text` and `message` are gone. The value of a `list` row of `AddSettingsTab` is a number.
  - `Citizen.Await` takes only a promise.
  - `lib.zones.getActive` and `lib.target.getZones` return a `Record` by number instead of a `LuaTable`: read it with `zones[id]`.
  - `vec` needs at least one argument.
  - `GetClosestObjectOfType` takes `x, y, z, p1, model, p3, p4, p5`. `GetGroundZAndMaterialFor_3dCoord` has five parameters, without `entity`, and returns three numbers instead of a `vector3`. `GetNthClosestVehicleNodeFavourDirection` has eight parameters and returns several results instead of a boolean.
  - `exports.oxmysql.query` and `exports.oxmysql.transaction` take the callback only as their third argument: pass `undefined` or `[]` as the second. `MySQL.query(sql, callback)` still works.
  - `promise.new()` gives a promise of `unknown`: write `promise.new<number>()` to use what `Citizen.Await` returns.
  - `CreateObjectNoOffset` returns an `AmericasmEntity` on the server, which `DeleteEntity` there doesn't take, because it wants a number.
  - `MySqlExecute` returns a `MySqlWriteResult`. Cast it through `unknown` to read the rows of a `SELECT`.
  - `GetPlayerName` in the compat entries can return `undefined`.
  - Renamed types: `AmericasmCitizen` is `AmericasmLuaCitizen`, `AmericasmPointerValue` is `AmericasmNativePointer`, `AmericasmShopAppearance` is `AmericasmShopAppearancePatch`. `AmericasmEmoteProp`, `AmericasmResourceMetadataKey`, `AmericasmHttpCallback` and the types behind `MySQL`, such as `AmericasmMySqlLibrary`, are gone.
  - 23 named game natives that `sdk.json` no longer lists are gone from `client/compat`: `AttachEntityToEntityPhysically`, `CancelScriptCallback`, `GetPedWeaponGuidAtAttachPoint`, `GivePlayerRagdollControl`, `InventoryGetFullInventoryItemData`, `NetworkHandleFromMemberId`, `NetworkHandleFromUserId`, `NetworkUseLogarithmicBlendingThisFrame`, `PushVolumeComponentTypeC2`, `RegisterFlowFlag`, `RemoveVegModifierSphere`, `ReportCrime`, `RequestStreamedTextureDict`, `SetAmmoInClip`, `StatIdSetBool`, `TaskConfront`, `TaskEnterAnimScene`, `TaskFollowNavMeshToCoord`, `TaskGrapple`, `TaskMelee`, `TaskPutPedDirectlyIntoGrapple`, `TaskPutPedDirectlyIntoMelee` and `TryGetContextPlacementByKeys`. Call them with `InvokeNative` and their hash.

## 1.0.0-rc.12

### Minor Changes

- [#107](https://github.com/fynnhaupt/americasm-sdk/pull/107) [`d381b68`](https://github.com/fynnhaupt/americasm-sdk/commit/d381b68924def0d28bd1ab1b44a998fcb9d6b5ea) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Add define types that check the entries you declare: `AmericasmDefineNuiCallbacks` and `AmericasmDefineNuiMessages` in both packages, `AmericasmDefineEvents` and `AmericasmDefineExports` for events and exports, and `AmericasmDefineGlobalState` in `tstl-types`. Extend an interface with one, as in `interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{ … }> {}`, and TypeScript reports a wrong entry at your declaration instead of giving wrong types: a NUI callback key other than `payload` and `reply`, a `payload` that isn't an object, a message `data` or `GlobalState` value that is a function, a `GlobalState` key that isn't optional, and in `tstl-types` a handler or export without `this: void`. Extending the interfaces directly still works, unchecked.

- [#101](https://github.com/fynnhaupt/americasm-sdk/pull/101) [`e5ebe12`](https://github.com/fynnhaupt/americasm-sdk/commit/e5ebe126ab4f3b8fc3eb8fa6c278b7cfc27cdf3c) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Declare the Lua standard library as AmericasM's sandbox offers it, instead of referencing `lua-types`. `io`, `package`, `debug`, `require`, `load`, `loadfile`, `dofile`, `collectgarbage`, `string.dump`, every `os` function but `time`, `clock`, `date` and `difftime`, and the metatable fields `__gc` and `__close` are now type errors, as they fail at runtime. `warn`, `coroutine.close` and the `lax` arguments of `utf8` are new, `utf8.offset` compiles to a plain call, and the `lib` entry declares the global `require` that `@americasm-lib/init.lua` installs.

  `lua-types` is no longer a peer dependency. Remove it from your project and from `types`: it clashes with the new declarations.

### Patch Changes

- [#105](https://github.com/fynnhaupt/americasm-sdk/pull/105) [`518b4cc`](https://github.com/fynnhaupt/americasm-sdk/commit/518b4cc88307c3b51a114a75486c57dfa714cd4b) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - `os.date('!*t')` now returns the date table, `LuaDateInfoResult`, as `os.date('*t')` does, instead of `string`.

## 1.0.0-rc.11

### Minor Changes

- [#97](https://github.com/fynnhaupt/americasm-sdk/pull/97) [`0e652cc`](https://github.com/fynnhaupt/americasm-sdk/commit/0e652cc894a7a0b8b114358737e86c1dabb3116a) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Combine the message interfaces: `AmericasmNuiMessages` now types the messages of NUI pages, DUI pages and the loading screen. `AmericasmDuiMessages`, `AmericasmDuiMessage`, `AmericasmLoadingScreenMessages` and `AmericasmLoadingScreenMessage` are removed, so move their entries into `AmericasmNuiMessages` and use `AmericasmNuiMessage` instead.

  ```ts
  interface AmericasmNuiMessages {
    'tips:show': { text: string };
  }
  ```

  - `tstl-types`: `SendLoadingScreenMessage` takes `AmericasmNuiMessage`, like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmNuiMessage` before you encode it.
  - `ts-types`: a DUI page and a loading screen narrow `AmericasmNuiMessage` by `type`, like a NUI page.

## 1.0.0-rc.10

### Minor Changes

- [#95](https://github.com/fynnhaupt/americasm-sdk/pull/95) [`c9d1d4a`](https://github.com/fynnhaupt/americasm-sdk/commit/c9d1d4ae254d96788e2c65c6237b35e8d9a508b6) Thanks [@fynnhaupt](https://github.com/fynnhaupt)! - Type DUI and loading screen messages by type, like NUI messages, each with its own interface: `AmericasmDuiMessages` with `AmericasmDuiMessage`, and `AmericasmLoadingScreenMessages` with `AmericasmLoadingScreenMessage`. Any client resource can send to the loading screen, so declare the messages of every resource that does.

  ```ts
  interface AmericasmLoadingScreenMessages {
    'tips:show': { text: string };
  }
  ```

  - `tstl-types`: `SendLoadingScreenMessage({ type: 'tips:show', data: { text: 'Hi' } })` is checked like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmDuiMessage` before you encode it.
  - `ts-types`: a DUI page and a loading screen narrow `AmericasmDuiMessage` and `AmericasmLoadingScreenMessage` by `type`.

## 1.0.0-rc.9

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

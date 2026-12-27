---
'@americasm-sdk/tstl-types': major
---

Update the types to AmericasM 6.4.0, from the `sdk.json` at its tag `v6.4.0`. They don't cover all of 6.4.0: the [published `sdk.json`](https://americasm.tech/api/v1/6.4.0.json) also has 23 engine functions, such as `GetVehicleTuning`, `CreateWeaponPickup` and `SetPedWalk`, some compat and door functions and three server events, and gives servers `SetPlayerArmour` and `playerArrested`, which only client scripts have here.

- New: the functions, events and exports that this `sdk.json` adds since 5.5.5, with the tables they use, such as `CreateLocalPed`, `PlayGameSound`, `StartGpsRouteToCoord` and `SetVehicleUnderglow` on the client, `CreateVoiceChannel`, `ExecuteServerCommand` and `GetPlayerMotion` on the server, and the events `entityDamaged`, `gameEventTriggered`, `playerEnteredScope` and `OnVehicleDamage`.
- `client/compat` has about 470 more named natives, and 480 natives say in their doc comment what they do.
- The compat entries have more of what FiveM scripts expect, such as `ClearPedTasks` and `GetEntityVelocity` on the server, `ClearPedProp`, `os.microtime` and `string.strtrim` on both sides, and `io` on the server.
- `lib` has more members, such as `lib.player`, `lib.framework`, `lib.addRadialItem`, `lib.table.freeze` and `xLib.vehiclePlate`, and the entry declares the functions that it adds to `table`.
- The standard library has `load` again. It only runs the unchanged text of a script file that `LoadResourceFile` returned.
- `Notify` takes `text` and `message` too, and no longer needs a `description`.

**Breaking changes**

- Gone from `client/compat`, because AmericasM no longer lists them: `GetAnimSceneAuxiliaryState`, `GetAnimSceneEntityByIndex`, `GetAnimScenePlaybackState`, `GetAnimSceneState`, `GetPedToPlayerWeaponDamageModifier`, `GetTvVolume`, `GetVehicleEnveffScale`, `IsAudioSceneActive`, `IsPedAimingFromCover`, `IsPedCowering`, `IsPedGoingIntoCover`, `ReleaseScriptAudioBank`, `RemoveScriptFirePosition`, `SetNextDesiredMoveState`, `SetPedEmissiveScale`, `SetPedPlaysHeadOnHornAnimWhenDiesInVehicle`, `SetPedWetnessEnabledThisFrame`, `SetVehicleAllowHomingMissleLockonSynced`, `SetWindDirection` and `TryRegisterAnimScene`.
- Gone from the `Compat` table: `Compat.GetPedInVehicleSeat` and `Compat.IsVehicleSeatFree` in `client/compat`, `Compat.GetPlayerGuid` in `server/compat`, and `Compat.GetConvarBool` and `Compat.StateGetters.GetVehicleType` in `shared/compat`. The globals `GetPedInVehicleSeat`, `IsVehicleSeatFree`, `GetPlayerGuid`, `GetConvarBool` and `GetVehicleType` stay.
- `RequestModel` takes only the model. `GetNumPlayerTokens`, `GetPlayerGuid` and `GetPlayerToken` take the player id only as a number, and `GetPlayerToken` returns the token.
- In `client/compat`, `GetEntityRotationVelocity`, `GetEntitySpeedVector`, `GetPedUsingScenarioPoint`, `GetScenarioPointType` and `IsScenarioPointFlagSet` take an entity in place of their first parameters. `SetVehicleDoorsLockedForPlayer` takes `vehicle, player, locked`, `GetVehicleDoorsLockedForPlayer` takes `vehicle, player`, and `GetShapeTestResultIncludingMaterial` needs an entity as its second argument.
- In `client/compat`, `CreateCam` needs its second argument. `TaskStartScenarioInPlace`, `TaskStartScenarioInPlace_2` and `GetVehicleXenonLightsColor` take entities only as numbers, so what `PlayerPedId` returns needs a cast, and `TaskStartScenarioInPlace_2` has its heading as the sixth parameter. `NetToObj` returns an `AmericasmEntity` instead of a number.
- Natives whose parameters were `unknown` or a plain number now have types, such as `GetControlTargetRatioE4`, `IsControlTargetFlag_34Bit_0SetWithFilter` and `SetStreamedTxdAsNoLongerNeeded`.
- Some strings take only their known values: the `type` of `Notify`, the `button` of `SendDuiMouseDown` and `SendDuiMouseUp`, the `key` of `SetVoiceStudioOption`, and `action` and `deliveryMode` of `AmericasmNativeShopCheckoutDecision`.
- `lib.table.map` returns a `Record` with the keys of the table it gets, instead of an array.
- Exports: `pickSpawnPoint` of `americasm-spawnmanager` can return `undefined`; `dict`, `clip` and `flags` of `GetEmotes` in `americasm-emotes` and `class` and `seats` of `listModels` in `americasm-vehicles` can be missing; `alerted` of `ReportEscape` in `asx-prison` is a boolean.

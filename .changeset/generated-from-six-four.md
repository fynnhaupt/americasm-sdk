---
'@americasm-sdk/tstl-types': patch
---

Update the types to AmericasM 6.4.0, from its [published `sdk.json`](https://americasm.tech/api/v1/6.4.0.json). Some strings keep the known values that the published file has lost ([AmericasM#208](https://git.gtahub.st/Vonsek/AmericasM/issues/208)).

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

---
'@americasm-sdk/tstl-types': patch
---

Update the types to AmericasM 6.5.0, from its [published `sdk.json`](https://americasm.tech/api/v1/6.5.0.json), now without any change to that file.

- New on the client: the game's animated scenes with `CreateGameScene`, `StartGameScene` and what belongs to them, `GetGpsRoutePoints`, `AddWeaponObjectComponent`, `GetEntityBoneCount`, `GetVehicleSyncOffset` and `IsControlEnabled`. `CaptureCameraPhoto` takes a `camera`, and `SetNuiFocusKeepInput` takes options for the mouse and key mappings.
- New on the server: `SetWeatherPlan`, and `lowerOnly` for `SetPlayerWeaponAmmo`. On both sides: `GetWeatherForecast`, and `ownPace` for `OnTick`. `FlushResourceKvp` and `SetResourceKvpNoSync` no longer need compat.
- `client/compat` has about 940 more functions that FiveM scripts expect, such as `AddRope`, `CreateSynchronizedScene` and `AttachVehicleToTowTruck`. `server/compat` has more too, such as `TaskCombatPed`, `TaskEnterVehicle` and `SetPlayerWantedLevel`, and `shared/compat` has `SetPedToRagdoll`, `TaskPlayAnimAdvanced` and `GlobalState.set`.
- New exports: `GetItems`, `Inventory` and `SetItem` of `americasm-oxinventory`, `GetMoveNumber` of `americasm-inventory`, `HoldVehicleNeonOff`, `SetVehicleOil` and `VehicleOil` of `americasm-compat-fivem`, and `CanPlayCue` and `PlayCue` of `asx-core`. `lib` has `xLib.streaming.requestStreamedTextureDict` and `xLib.streaming.requestWeaponAsset`.
- In `client/compat`, `CreateCam` no longer needs its second argument, and `RequestAnimSet` also takes a name.

**Breaking changes**

- `IsTaskAnimPlaying` returns two values, whether the animation plays and how far it is. Write `const [isPlaying] = IsTaskAnimPlaying(dict, clip)`. Check every use, because two forms still compile without an error: `!IsTaskAnimPlaying(dict, clip)` is always `false`, and `x && IsTaskAnimPlaying(dict, clip)`, also inside an `if`, always counts the call as true.
- Gone from `client/compat`: `SetVehicleNumberPlateText`, which only printed a warning there. It stays in `server/compat`.
- Gone from the `Compat` table, because AmericasM marks them as internal: `Compat.SetResourceKvp`, `Compat.MapCalls.SetRadarZoom`, and `SetCamDofStrength`, `SetCamFarDof` and `SetCamNearDof` of `Compat.ScreenSound`. The globals with these names stay.
- `SetResourceKvpNoSync` returns nothing instead of a boolean.
- In `client/compat`, `GetEntityQuaternion` takes an entity instead of `x, y, z`, and returns four numbers.
- In `client/compat`, `GetGamePool` and `Compat.GetGamePool` return `AmericasmEntity[]` instead of `number[]`.
- In `client/compat`, these natives return a number where they had a `vector3`: `GetCurrWeatherState` (third value), `GetGroundZAndNormalFor_3dCoord` (the height), `GetHudScreenPositionFromWorldPosition` (both), `GetNavmeshRouteDistanceRemaining`, `GetPedCurrentMoveBlendRatio` (both), `GetWaterHeight`, `GetWaterHeightNoWaves`, `SpawnpointsGetSearchResult` (all three) and `TestVerticalProbeAgainstAllWater`.

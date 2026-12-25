---
'@americasm-sdk/tstl-types': minor
---

Update the types to AmericasM 5.5.5, and generate them from its `sdk.json` from now on. The one used is slightly newer than the [published 5.5.5](https://americasm.tech/api/v1/5.5.5.json): `string.strsplit`, `table.type` and the compat global `vector` aren't in the published one, and `vec` in the compat entries joins vectors and numbers and leaves a single number a number, while the published one describes only the vector that matches the number of arguments. The entries and the interfaces you extend, such as `AmericasmClientEvents` and `AmericasmNuiMessages`, stay as they are.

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

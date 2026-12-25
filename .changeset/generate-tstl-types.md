---
'@americasm-sdk/tstl-types': minor
---

Update the types to AmericasM 5.5.5, and generate them from its [sdk.json](https://americasm.tech/api/v1/5.5.5.json) from now on. The entries and the interfaces you extend, such as `AmericasmClientEvents` and `AmericasmNuiMessages`, stay as they are.

- New: every function, event and export that AmericasM added since 3.7.1, with the tables they use.
- `lib` knows many more members, such as `lib.points`, `lib.timer`, `lib.table` and `lib.registerMenu`, and the `lib` entry declares `xLib` and `locale`.
- `json` is in the normal entries, because every script has it now. `msgpack` is in `shared/compat`.
- The standard library has what AmericasM's sandbox adds or brought back: `debug.traceback`, `debug.getinfo`, `string.strsplit`, `table.clone`, `table.create`, `table.type`, `table.wipe`, and `math.pow`, `log10`, `atan2`, `cosh`, `sinh`, `tanh`, `frexp` and `ldexp`.
- Results of exports and callbacks have their fields, instead of `Record<string, unknown>`.
- Doc comments name defaults, limits, units and errors.

**Breaking changes**

- What you pass in for a free-form value is `unknown` instead of `any`, such as the arguments of `TriggerEvent` or the value of `SetStateBag`. Calls compile as before; a function that you assign the declared one to may not.
- Some types are wider, because only structured types count: a value whose description names the possible texts is a `string`, such as the `type` of `Notify`, the `key` of `GetResourceMetadata`, the `button` of `SendDuiMouseDown` and the `weather` of `SetWeather` in `americasm-devtools`, and `getState` of `MySQL`.
- Functions that take a position take only what `sdk.json` lists: `World3dToScreen2d`, `SetDrawOrigin` and `SetAudioStreamCoords` need `x, y, z`, not a `vector3`.
- `DisableControlAction` and `EnableControlAction` need their third argument.
- `Notify` needs a `description`; `text` and `message` are gone. The value of a `list` row of `AddSettingsTab` is a number.
- `Citizen.Await` takes only a promise.
- `lib.zones.getActive` and `lib.target.getZones` return a `Record` by number instead of a `LuaTable`: read it with `zones[id]`.
- `GetPlayerName` in the compat entries can return `undefined`.
- Renamed types: `AmericasmCitizen` is `AmericasmLuaCitizen`, `AmericasmPointerValue` is `AmericasmNativePointer`, `AmericasmShopAppearance` is `AmericasmShopAppearancePatch`. `AmericasmEmoteProp`, `AmericasmResourceMetadataKey`, `AmericasmHttpCallback` and the types behind `MySQL`, such as `AmericasmMySqlLibrary`, are gone.
- 23 named game natives that `sdk.json` no longer lists are gone from `client/compat`: `AttachEntityToEntityPhysically`, `CancelScriptCallback`, `GetPedWeaponGuidAtAttachPoint`, `GivePlayerRagdollControl`, `InventoryGetFullInventoryItemData`, `NetworkHandleFromMemberId`, `NetworkHandleFromUserId`, `NetworkUseLogarithmicBlendingThisFrame`, `PushVolumeComponentTypeC2`, `RegisterFlowFlag`, `RemoveVegModifierSphere`, `ReportCrime`, `RequestStreamedTextureDict`, `SetAmmoInClip`, `StatIdSetBool`, `TaskConfront`, `TaskEnterAnimScene`, `TaskFollowNavMeshToCoord`, `TaskGrapple`, `TaskMelee`, `TaskPutPedDirectlyIntoGrapple`, `TaskPutPedDirectlyIntoMelee` and `TryGetContextPlacementByKeys`. Call them with `InvokeNative` and their hash.

---
'@americasm-sdk/tstl-types': patch
---

Correct the types of nine functions ahead of the next AmericasM version. They rejected calls that AmericasM accepts ([AmericasM#209](https://git.gtahub.st/Vonsek/AmericasM/issues/209)).

- `LoadResourceFile` returns `string | undefined` instead of nothing, on both sides.
- `table.map`, `lib.table.map` and `xLib.table.map` take an array again and return one.
- `TaskStartScenarioInPlace`, `TaskStartScenarioInPlace_2`, `GetVehicleHeadlightsColour` and `GetVehicleXenonLightsColor` take an `AmericasmEntity`, so what `PlayerPedId` returns needs no cast.
- `SetAudioStreamCoords`, `World3dToScreen2d` and `SetDrawOrigin` also take one place, such as a `vector3`, instead of three numbers.
- `SetPedLookAt` takes a player's server id or a place, and no longer an `AmericasmNativeHandle`, which never worked.

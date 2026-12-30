# Generate tstl-types from sdk.json

A script in `tstl-types` writes the package's declarations from `sdk.json`, because writing thousands of them by hand for every AmericasM release left the types two major versions behind. `sdk.json` and its schema are checked in at the root of the repository, unchanged, and so are the generated files, so an update is a reviewable diff that needs no network and no AI. `ts-types` stays handwritten.

The first `sdk.json` holds what AmericasM's main branch had in `docs/americasm-api.json`: it is labelled 5.5.5, but also has `string.strsplit`, `table.type` and the compat global `vector`, which the published 5.5.5 lacks, and describes a newer `vec` in compat, which joins vectors and numbers. Updates take the published file of a version and its schema.

Three updates since differ from their published file. The `sdk.json` of 6.4.0 kept literal types that the published one had lost ([AmericasM#208](https://git.gtahub.st/Vonsek/AmericasM/issues/208)), and had the corrected types of nine functions early ([AmericasM#209](https://git.gtahub.st/Vonsek/AmericasM/issues/209)). The published 6.5.0 has them all.

The `sdk.json` of 6.5.0 and that of 6.5.1 have the changes proposed in [AmericasM#237](https://git.gtahub.st/Vonsek/AmericasM/issues/237) before AmericasM made them, because without them the types reject calls that AmericasM accepts, such as `GetVehiclePedIsIn(PlayerPedId())`:

- The functions listed there take an `AmericasmEntity` on the client. Those with one entry for both sides take it on the server too.
- `GiveWeaponToPed`, `RemoveWeaponFromPed`, `GetVehicleLightsState` and `SetPedHairTint` have an entry of their own for the client, with what they return there.
- `xLib.streaming.requestStreamedTextureDict` and `xLib.streaming.requestWeaponAsset` are listed for both sides.
- `SetPlayerControl` has a corrected description, and `SetFuelConsumptionState` has one form instead of two.

AmericasM has accepted them, but the published 6.5.1 has none of them yet, so they were carried over unchanged.

The next update replaces the file whole. If its published file still lacks any of this, decide then whether to accept that.

## Considered options

- Generate at publish time and keep the files out of Git: nobody would see what an update changes for scripts.
- A list of corrections on top of `sdk.json`, for what it describes too loosely: each correction goes stale unseen, and AmericasM never learns of the gap.
- Mix generated and handwritten declarations in one file: the script would have to find and keep the handwritten parts.

## Consequences

- A file is either generated or handwritten. The generated type wins, even where a handwritten one was more precise. Values that only a description names stay `string`, and a gap is fixed in AmericasM (see [0002](0002-use-sdk-json-as-the-source-of-truth.md)).
- Handwritten are the mergeable interfaces with their define types and what reads them, `core/`, and the exceptions: `AddEventHandler`, `RegisterNUICallback`, `SendNUIMessage`, `SendLoadingScreenMessage`, `exports`, `GlobalState`, and the types `AmericasmSwizzles` and `AmericasmNativeHandle`. For each exception the script holds the signature that `sdk.json` had when it was written, and stops when that changes. Members that `sdk.json` gives to an exception, such as `GlobalState.set` of compat, are generated into its handwritten interface.
- The script stops before it writes anything when the input breaks its schema or has a form it doesn't know, or when `core/` doesn't match the sandbox. A new form in `sdk.json` therefore needs a change to the script before the update.
- `any` in `sdk.json` becomes `unknown` where a script passes the value, and stays `any` where a script gets it, so scripts can use free-form results without a cast.
- A type that only JavaScript scripts and pages meet isn't declared. One that nothing refers to is, in the entry of its side or the shared one.
- What a resource adds to a library of Lua, such as `americasm-compat-fivem` to `string`, goes in that resource's entry, not in `core/`.

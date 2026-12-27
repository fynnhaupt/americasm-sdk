/// <reference types="./functions" />

/*
 * Written by hand: sdk.json has one type for the handles of the engine's functions and one for the
 * handles of the named natives, but both are the same handle, and each goes where the other does.
 * `scripts/generate/exceptions.mts` records what sdk.json says.
 */

/**
 * An entity handle of the game, as `InvokeNativeHandle`, `GetVehicleNativeHandle`,
 * `GetPlayerPedNativeHandle`, `CreateLocalObject` and the named natives return it. Its contents are private: pass it to
 * `InvokeNative*` or to the functions that take a handle.
 */
type AmericasmNativeHandle = AmericasmEntityHandle;

/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- export arguments and results are free-form */

/*
 * The shared exports of AmericasM 3.6.2's built-in resources, from https://americasm.tech/api/v1/sdk.json.
 *
 * sdk.json has no shared list, so an export counts as shared when a resource lists it under `client`
 * and `server` with the same name, the same parameter names and types, and the same results; it
 * takes the server's description (see decision 0006). Each resource's exports exist only while the
 * server runs that resource. References only the shared declarations, so that the `client/exports`
 * and `server/exports` entries can include it without the shared `exports` global.
 */

interface AmericasmSharedExports {
  /** Opt-in clean-room FiveM-style compatibility layer: json, vector3, promise, Citizen.Await, player/entity natives, OneSync-style entity shims, ExecuteCommand ACE/convars, and a NUI fetch() bridge. Converted fxmanifest.lua resources import it automatically. */
  'americasm-compat-fivem': {
    /** Invokes another resource's export inside pcall and returns (ok, resultOrError). */
    SafeExport(
      this: void,
      resourceName: string,
      exportName: string,
      ...args: any[]
    ): LuaMultiReturn<[boolean, any]>;
    /** Runs the json/vector/promise/helper self-checks and returns { ok, checks, failures }. */
    SelfTest(this: void): Record<string, unknown>;
  };
}

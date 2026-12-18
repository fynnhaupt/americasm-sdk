/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- export arguments and results are free-form */

/*
 * The shared exports of AmericasM 3.7.0's built-in resources, from https://americasm.tech/api/v1/sdk.json.
 *
 * Which exports count as shared follows decision 0006. Each resource's exports exist only while the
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
    SelfTest(this: void): { ok: unknown; checks: unknown; failures: unknown };
  };
  /** Standard AmericasM V2 framework developer kit (lib.callback, lib.zones, lib.math, lib.table, lib.cache, lib.notify, lib.showTextUI, lib.registerContext, lib.progressBar, lib.skillCheck, lib.inputDialog, lib.blips, lib.markers) */
  'americasm-lib': {
    /** Runs the ox_lib-style helper checks (string, class, array, grid, cron, waitFor) and returns { ok, checks, failures }. */
    OxSelfTest(this: void): { ok: unknown; checks: unknown; failures: unknown };
  };
  /** Stand-in for ox_inventory: answers exports.ox_inventory on both sides over americasm-inventory (player inventories) plus its own stashes. Items, AddItem, RemoveItem, Search, GetItemCount, CanCarryItem, GetInventory, RegisterStash, usable items through server.export / client.event. Add your items to data/items.lua. No metadata, durability, shops or weapons. */
  'americasm-oxinventory': {
    /** All item definitions, or one item by name. */
    Items(this: void, name?: string): Record<string, unknown> | undefined;
  };
}

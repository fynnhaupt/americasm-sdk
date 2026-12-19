/// <reference types="@typescript-to-lua/language-extensions" />
/// <reference types="../core" />

/* eslint-disable @typescript-eslint/no-explicit-any -- event arguments and state bag values are free-form */

// Types

/** A position or direction. */
interface vector3 {
  x: number;
  y: number;
  z: number;
}

/** A clothing or barber shop zone registered by the server. */
interface AmericasmShopZone {
  /** Zone id. */
  id: string;
  /** Display name. */
  name: string;
  /** Shop kind, for example clothing or barber. */
  kind: string;
  /** World X of the centre. */
  x: number;
  /** World Y of the centre. */
  y: number;
  /** World Z of the centre. */
  z: number;
  /** Radius in metres. */
  radius: number;
}

/** A notification for Notify and NotifyPlayer. */
interface AmericasmNotice {
  /** Title line. */
  title?: string;
  /** Text. */
  description?: string;
  /** Used in place of `description`. */
  text?: string;
  /** Used in place of `description`. */
  message?: string;
  /** info (or inform), success, warning or error. */
  type?: 'info' | 'inform' | 'success' | 'warning' | 'error';
  /** How long it shows, in milliseconds. */
  duration?: number;
}

/** A car's tracked state (GetVehicleState). */
interface AmericasmVehicleState {
  /** Model hash. */
  model: number;
  /** World X. */
  x: number;
  /** World Y. */
  y: number;
  /** World Z. */
  z: number;
  /** Heading. */
  heading: number;
  /** Speed. */
  speed: number;
  /** Seat (0 is the driver) to player id. */
  occupants: Record<number, number>;
  /**
   * 0 off or game-controlled, 1 low beam, 2 high beam. Nil for a car known only from a player's
   * report.
   */
  lights?: 0 | 1 | 2;
  /** Indicator state. Nil for a car known only from a player's report. */
  indicators?: { left: boolean; right: boolean };
  /** False after SetVehicleEngineOn(false). Nil for a car known only from a player's report. */
  engine_on?: boolean;
  /** Current gear (0 reverse, 1 first). Client only, while the gearbox is awake. */
  gear?: number;
}

/** A manifest key that GetResourceMetadata and GetNumResourceMetadata read. */
type AmericasmResourceMetadataKey =
  'name' | 'version' | 'author' | 'description' | 'dependency' | 'provide' | 'fx_version' | 'lua54';

/** A command that a loaded resource registered (GetRegisteredCommands). */
interface AmericasmRegisteredCommand {
  /** The resource that registered it. */
  resource: string;
  /** Command name, without the slash. */
  name: string;
}

// Define types

/** Forbids every key of `Entry` but `Keys`: each other key must be `never`. */
type AmericasmExact<Entry, Keys extends PropertyKey> = Record<Exclude<keyof Entry, Keys>, never>;

/** `Value`, or `Message` when `Value` is or includes a function, so the check names the rule. */
type AmericasmNotFunction<Value, Message extends string> = [
  Extract<Value, (...args: never[]) => unknown>
] extends [never]
  ? Value
  : Message;

/**
 * `Value` when it is a function that declares `this: void`, or a message saying so. Without it,
 * TypeScriptToLua passes an extra `self` argument, and every argument shifts by one.
 */
type AmericasmVoidThis<Value> = Value extends (...args: never[]) => unknown
  ? unknown extends ThisParameterType<Value>
    ? 'Declare `this: void` as the first parameter'
    : Value
  : (this: void, ...args: never[]) => unknown;

// Events

/**
 * The events that scripts on both sides handle, by name, with their handlers. Extend it to type an
 * event that both sides handle, once: client, server and shared scripts all see it. Holds
 * AmericasM's shared events. Pass your events through `AmericasmDefineEvents`, so each handler is
 * checked.
 */
interface AmericasmSharedEvents {
  /** A resource started (this one included). */
  onResourceStart: (this: void, resourceName: string) => void;
  /** A resource is stopping. Clean up here. */
  onResourceStop: (this: void, resourceName: string) => void;
}

/**
 * The events that only client scripts handle, by name, with their handlers. Extend it to type an
 * event that client scripts handle; one that both sides handle goes in `AmericasmSharedEvents`.
 * Client scripts see these together with the shared ones. The `client` entry adds AmericasM's
 * client events. Pass your events through `AmericasmDefineEvents`, so each handler is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmClientEvents {}

/**
 * The events that only server scripts handle, by name, with their handlers. Extend it to type an
 * event that server scripts handle; one that both sides handle goes in `AmericasmSharedEvents`.
 * Server scripts see these together with the shared ones. The `server` entry adds AmericasM's
 * server events. Pass your events through `AmericasmDefineEvents`, so each handler is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmServerEvents {}

/**
 * The events of the side a script runs on: the `client` entry extends it with
 * `AmericasmClientEvents`, the `server` entry with `AmericasmServerEvents`. Empty in shared scripts.
 * Don't extend it yourself; extend the interface of the side that handles the event.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmSideEvents {}

/** The events that a script knows the handlers of: the shared ones and its side's. */
type AmericasmEvents = AmericasmSharedEvents & AmericasmSideEvents;

/** The handler of a known event, or any handler for another event name. */
type AmericasmEventHandler<Name extends string> = Name extends keyof AmericasmEvents
  ? AmericasmEvents[Name]
  : (this: void, ...args: any[]) => void;

/**
 * Checks the events you add to `AmericasmSharedEvents`, `AmericasmClientEvents` or
 * `AmericasmServerEvents`, and gives them back: every handler must declare `this: void`, or
 * TypeScript reports the event. Extend the interface with it:
 *
 * ```ts
 * interface AmericasmClientEvents extends AmericasmDefineEvents<{
 *   'bank:paid': (this: void, amount: number) => void;
 * }> {}
 * ```
 */
type AmericasmDefineEvents<
  Events extends { [Name in keyof Events]: AmericasmVoidThis<Events[Name]> }
> = Events;

// Exports

/**
 * The exports that resources offer to both sides, by resource name. Extend it to type an export
 * from a shared script, once: client, server and shared scripts all see it. The `shared/exports`
 * entry adds the built-in resources. Pass your exports through `AmericasmDefineExports`, so each
 * function is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmSharedExports {}

/**
 * The exports that resources offer to client scripts only, by resource name. Extend it to type an
 * export from a client script; one from a shared script goes in `AmericasmSharedExports`. Client
 * scripts see these together with the shared ones. The `client/exports` entry adds the built-in
 * resources. Pass your exports through `AmericasmDefineExports`, so each function is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmClientExports {}

/**
 * The exports that resources offer to server scripts only, by resource name. Extend it to type an
 * export from a server script; one from a shared script goes in `AmericasmSharedExports`. Server
 * scripts see these together with the shared ones. The `server/exports` entry adds the built-in
 * resources. Pass your exports through `AmericasmDefineExports`, so each function is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmServerExports {}

/** The `exports` global, called as a function. */
interface AmericasmExportsRegistrar {
  /**
   * Registers a function of this resource, so other resources can call it with
   * `exports['<this resource>'].<exportName>(...)`.
   * @param exportName Name other resources call it by.
   * @param handler The function to export.
   */
  (this: void, exportName: string, handler: (this: void, ...args: any[]) => any): void;
}

/**
 * The exports that one side's scripts can call, from `AmericasmSharedExports` and `SideExports`
 * (`AmericasmClientExports` or `AmericasmServerExports`): for each resource in either, its shared
 * functions together with that side's.
 */
type AmericasmSideExports<SideExports> = {
  [
    Resource in keyof AmericasmSharedExports | keyof SideExports
  ]: (Resource extends keyof AmericasmSharedExports ? AmericasmSharedExports[Resource] : unknown) &
    (Resource extends keyof SideExports ? SideExports[Resource] : unknown);
};

/**
 * Checks the exports you add to `AmericasmSharedExports`, `AmericasmClientExports` or
 * `AmericasmServerExports`, by resource name, and gives them back: every function must declare
 * `this: void`, or TypeScript reports the export. Extend the interface with it:
 *
 * ```ts
 * interface AmericasmSharedExports extends AmericasmDefineExports<{
 *   shop: { price(this: void, item: string): number };
 * }> {}
 * ```
 */
type AmericasmDefineExports<
  Exports extends {
    [Resource in keyof Exports]: {
      [Name in keyof Exports[Resource]]: AmericasmVoidThis<Exports[Resource][Name]>;
    };
  }
> = Exports;

// Commands

/**
 * Registers a chat or console command with an optional restricted admin flag.
 * @param commandName Command name without leading slash.
 * @param handler Callback executed when the command is invoked.
 * @param restricted If true, requires Ed25519 admin privileges.
 */
declare function RegisterCommand(
  this: void,
  commandName: string,
  handler: (this: void, source: number, args: string[], raw: string) => void,
  restricted?: boolean
): void;

// ConVars

/**
 * Reads a string ConVar value by name, returning defaultValue if unset.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param defaultValue Fallback string returned when the ConVar is not set.
 */
declare function GetConvar(this: void, name: string, defaultValue: string): string;

/**
 * Reads one of the server's [story] switches by name, or nil for an unknown name.
 * @param name Switch name, for example 'disable_native_weapon_wheel'.
 */
declare function GetStorySwitch(this: void, name: string): boolean | undefined;

/**
 * Reads an integer ConVar value by name, returning defaultValue if unset or non-numeric.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param defaultValue Fallback integer returned when the ConVar is unset or unparseable.
 */
declare function GetConvarInt(this: void, name: string, defaultValue: number): number;

// Debugging

/**
 * Opens a named span in the trace that `profiler record` (console or F8) saves; close it with
 * ProfilerExitScope. Free while nothing records.
 * @param name What the span measures, as the saved trace shows it.
 */
declare function ProfilerEnterScope(this: void, name: string): void;

/** Closes the span that the last ProfilerEnterScope opened. */
declare function ProfilerExitScope(this: void): void;

/** True while `profiler record` runs, so a script can add detail only then. */
declare function ProfilerIsRecording(this: void): boolean;

// Events

/**
 * Marks an event name as network-callable and optionally attaches a handler function.
 * @param eventName Name of the network event.
 * @param handler Optional Lua callback invoked when the event fires.
 */
declare function RegisterNetEvent(
  this: void,
  eventName: string,
  handler?: (this: void, ...args: any[]) => void
): void;

/**
 * Registers a handler function for a local, engine-originated, or registered network event.
 * Built-in server events include `playerConnecting`, `playerJoining`, `playerDropped`,
 * `playerDied`, `OnWeaponDamage`, `americasm:playerReady` (once per connection, with `source`,
 * when the player is in the world on the server's spawn as their saved character; clients get it
 * too, with `x, y, z, heading`), `onNetEventRateLimited(player, eventName)` (see
 * `SetNetEventRateLimit`), and `americasm:shotFired(source, data)` where `data` is `{ source,
 * weaponHash, x, y, z, hit, victimId, count }` (coalesced to <= ~10 events/s per player via
 * `count`).
 * @param eventName Name of the event to listen for (e.g. `onResourceStart`, `americasm:shotFired`).
 * @param handler Callback receiving event arguments.
 */
declare function AddEventHandler<Name extends keyof AmericasmEvents | (string & {})>(
  this: void,
  eventName: Name,
  handler: AmericasmEventHandler<Name>
): void;

/**
 * Triggers a local event across all loaded resources on the current side.
 * @param eventName Event identifier.
 * @param args Bounded serializable arguments (<= 64 KiB).
 */
declare function TriggerEvent(this: void, eventName: string, ...args: any[]): void;

/**
 * Cancels the currently dispatching cancellable hook (such as OnEntityCreating, OnWeaponDamage,
 * OnWeaponDrop, or OnWeaponPickup).
 */
declare function CancelEvent(this: void): void;

/** Returns true if CancelEvent() was invoked during the current event dispatch. */
declare function WasEventCanceled(this: void): boolean;

// KVP

/**
 * Reads a persistent string KVP value owned strictly by the calling resource, or nil if unset.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetResourceKvpString(this: void, key: string): string | undefined;

/**
 * Reads a persistent integer KVP value owned strictly by the calling resource (returns 0 if unset).
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetResourceKvpInt(this: void, key: string): number;

/**
 * Reads a persistent floating-point KVP value owned strictly by the calling resource (returns 0.0
 * if unset).
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetResourceKvpFloat(this: void, key: string): number;

/**
 * Stores a persistent string KVP entry strictly namespaced to the calling resource (max 128 B key,
 * 64 KiB value; server SQLite WAL / client isolated <data-mp>\kvp\).
 * @param key KVP key (1..=128 bytes, no NUL).
 * @param value String value (<= 64 KiB, no NUL).
 */
declare function SetResourceKvp(this: void, key: string, value: string): void;

/**
 * Stores a persistent 64-bit integer KVP entry strictly namespaced to the calling resource.
 * @param key KVP key (1..=128 bytes, no NUL).
 * @param value Signed 64-bit integer value.
 */
declare function SetResourceKvpInt(this: void, key: string, value: number): void;

/**
 * Stores a persistent finite floating-point KVP entry strictly namespaced to the calling resource.
 * @param key KVP key (1..=128 bytes, no NUL).
 * @param value Finite floating-point number.
 */
declare function SetResourceKvpFloat(this: void, key: string, value: number): void;

/**
 * Deletes a persistent KVP entry owned by the calling resource. Returns true if the key existed.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function DeleteResourceKvp(this: void, key: string): boolean;

/**
 * Starts a per-resource KVP prefix scan and returns a handle (>= 1). Capped at 32 active handles
 * per resource.
 * @param prefix Key prefix filter (empty string matches all keys in the calling resource).
 */
declare function StartFindKvp(this: void, prefix: string): number;

/**
 * Advances a per-resource KVP find handle and returns the next matching key, or nil when exhausted.
 * @param handle Iterator handle returned by StartFindKvp.
 */
declare function FindKvp(this: void, handle: number): string | undefined;

/**
 * Closes a per-resource KVP find handle and releases its slot.
 * @param handle Iterator handle returned by StartFindKvp.
 */
declare function EndFindKvp(this: void, handle: number): boolean;
/**
 * Reads a string KVP value of another resource, without writing. Only works when that resource
 * sets `kvp_shared = true` under `[capabilities]` (`kvp_shared 'yes'` in its fxmanifest); otherwise
 * the value reads as unset (nil).
 * @param resource The resource that owns the value.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetExternalKvpString(
  this: void,
  resource: string,
  key: string
): string | undefined;

/**
 * Reads an integer KVP value of another resource, without writing. 0 when unset, or when that
 * resource doesn't set `kvp_shared`.
 * @param resource The resource that owns the value.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetExternalKvpInt(this: void, resource: string, key: string): number;

/**
 * Reads a float KVP value of another resource, without writing. 0.0 when unset, or when that
 * resource doesn't set `kvp_shared`.
 * @param resource The resource that owns the value.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetExternalKvpFloat(this: void, resource: string, key: string): number;

/**
 * Starts a search over the KVP keys of another resource, without writing; go on with FindKvp and
 * EndFindKvp. Finds nothing unless that resource sets `kvp_shared`.
 * @param resource The resource that owns the values.
 * @param prefix Only keys that start with it.
 */
declare function StartFindExternalKvp(this: void, resource: string, prefix?: string): number;

// Math

/**
 * Distance between two points; with `useZ == false` (or nil) height is ignored.
 * @param x1 First point (x1, y1, z1).
 * @param x2 Second point (x2, y2, z2).
 * @param useZ Count height.
 */
declare function GetDistanceBetweenCoords(
  this: void,
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number,
  useZ: boolean
): number;

/**
 * 3D distance between two points.
 * @param x1 First point (x1, y1, z1).
 * @param x2 Second point (x2, y2, z2).
 */
declare function Vdist(
  this: void,
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number
): number;

/**
 * Squared 3D distance (no square root: compare with a squared range).
 * @param x1 First point (x1, y1, z1).
 * @param x2 Second point (x2, y2, z2).
 */
declare function Vdist2(
  this: void,
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number
): number;

/**
 * Heading in degrees (0..360, 0 = north/+Y, counter-clockwise like entity headings) of the
 * direction `(dx, dy)`.
 * @param dx X delta.
 * @param dy Y delta.
 */
declare function GetHeadingFromVector_2d(this: void, dx: number, dy: number): number;

/**
 * Monotonic milliseconds (integer) since the scripting layer started; use differences for timeouts.
 */
declare function GetGameTimer(this: void): number;

// Players

/**
 * Returns true while a server script holds the player at the spawn (SetPlayerSpawnHold). On a
 * client, no id means the local player.
 * @param playerId The player's server id (client: defaults to the local player).
 */
declare function IsPlayerSpawnHeld(this: void, playerId?: number): boolean;

/**
 * Returns true while a server script made the player invincible (SetPlayerInvincible). On a client,
 * no id means the local player.
 * @param playerId The player's server id (client: defaults to the local player).
 */
declare function IsPlayerInvincible(this: void, playerId?: number): boolean;

/** Returns the number of currently connected players in the session. */
declare function GetPlayersCount(this: void): number;

/** Returns the connected player IDs as an ascending array of strings (use tonumber on each). */
declare function GetPlayers(this: void): string[];

/**
 * Returns a character's display name, or nil until the appearance is available.
 * @param playerId Connected player ID (`1..=65535`).
 */
declare function GetPlayerCharacterName(this: void, playerId: number): string | undefined;

/**
 * Returns a player's latest world position as (x, y, z), or the local player's coords when playerId
 * is omitted on client.
 * @param playerId Optional PlayerId (defaults to the local player on client).
 */
declare function GetPlayerCoords(
  this: void,
  playerId?: number
): LuaMultiReturn<[x: number | undefined, y: number | undefined, z: number | undefined]>;

/**
 * Returns a player's heading in radians (or local player heading when omitted on client).
 * @param playerId Optional PlayerId (defaults to the local player on client).
 */
declare function GetPlayerHeading(this: void, playerId?: number): number | undefined;

/**
 * Returns a player's current health value (or local player health when omitted on client).
 * @param playerId Optional PlayerId (defaults to the local player on client).
 */
declare function GetPlayerHealth(this: void, playerId?: number): number | undefined;

/**
 * Returns true if the specified player (or local player when omitted on client) is seated in a
 * vehicle.
 * @param playerId Optional PlayerId (defaults to the local player on client).
 */
declare function IsPlayerInVehicle(this: void, playerId?: number): boolean;

/**
 * The seatbelt flag set with SetPlayerSeatbelt; false when never set.
 * @param playerId The player; the local player when left out.
 */
declare function GetPlayerSeatbelt(this: void, playerId?: number): boolean;

// Resources

/**
 * Returns "started" when the named resource is loaded on this side, otherwise "missing".
 * @param resourceName Resource folder name.
 */
declare function GetResourceState(this: void, resourceName: string): string;

/** Returns the canonical name of the currently executing resource VM. */
declare function GetCurrentResourceName(this: void): string;

/**
 * Returns the name of the resource that called the currently running export, or nil when no other
 * resource invoked it (engine/host calls, events, ticks).
 */
declare function GetInvokingResource(this: void): string | undefined;
/**
 * Runs a `.lua` file of this resource (one its manifest lists in its scripts or files) and returns
 * what the file returns. `lib.require` and `require` use it.
 * @param path Path inside the resource, such as "modules/utils.lua".
 * @param resource This resource's name, if given.
 */
declare function LoadResourceModule(this: void, path: string, resource?: string): any;

/**
 * Reads a value from a resource's manifest, as FiveM does: name, version, author, description,
 * dependency, provide, fx_version and lua54. Nil when the resource or the value is unknown.
 * @param resource Resource name (or a name that another resource provides).
 * @param key Manifest key, such as "version".
 * @param index Which value, from 0, for a key with several values (dependency). 0 by default.
 */
declare function GetResourceMetadata(
  this: void,
  resource: string,
  key: AmericasmResourceMetadataKey,
  index?: number
): string | undefined;

/**
 * How many values a resource's manifest has for a key (0 for none).
 * @param resource Resource name.
 * @param key Manifest key, such as "dependency".
 */
declare function GetNumResourceMetadata(
  this: void,
  resource: string,
  key: AmericasmResourceMetadataKey
): number;

/** Every command that loaded resources registered with `RegisterCommand`. */
declare function GetRegisteredCommands(this: void): AmericasmRegisteredCommand[];

/**
 * The names of the commands one resource registered with `RegisterCommand` (an empty list for
 * none).
 * @param resource Resource name.
 */
declare function GetResourceCommands(this: void, resource: string): string[];

/** How many resources this side has loaded, the calling one included. */
declare function GetNumResources(this: void): number;

/**
 * The name of the loaded resource at `index` (from 0, by name), or nil past the last one.
 * @param index From 0 to `GetNumResources() - 1`.
 */
declare function GetResourceByFindIndex(this: void, index: number): string | undefined;

/**
 * The value of a script limit by name (such as `event_payload`, `runaway_server` or `memory_hard`),
 * or nil for an unknown name. AmericasM's docs/LIMITS.md lists them all.
 * @param name Limit name, from docs/LIMITS.md.
 */
declare function GetLimit(this: void, name: string): number | undefined;

// Scheduling

/**
 * Registers a per-tick callback guarded by the Lua 5.4 CPU watchdog (0.5 ms warn / 2 ms abort).
 * @param handler Tick callback receiving elapsed milliseconds.
 */
declare function OnTick(this: void, handler: (this: void, dtMs: number) => void): void;

/**
 * Spawns a cooperative Lua 5.4 coroutine thread (also aliased as Citizen.CreateThread) guarded by
 * the CPU watchdog and per-VM active thread cap (64).
 * @param fn Coroutine body function executed cooperatively across server/client ticks.
 */
declare function CreateThread(this: void, fn: (this: void) => void): void;

/**
 * Yields the active CreateThread/SetTimeout coroutine for at least ms milliseconds (also aliased as
 * Citizen.Wait; Wait(0) yields until the next tick).
 * @param ms Minimum delay in milliseconds (0 yields to the next tick).
 */
declare function Wait(this: void, ms: number): void;

/**
 * Schedules a one-shot callback to run after delayMs milliseconds inside a watchdog-guarded
 * coroutine.
 * @param delayMs Delay in milliseconds before invoking fn.
 * @param fn Callback function invoked once the timer elapses.
 */
declare function SetTimeout(this: void, delayMs: number, fn: (this: void) => void): void;

// StateBags

/**
 * Reads a State Bag key for 'global', 'player:<id>', or 'entity:<net_id>'.
 * @param bagName Target bag ('global', 'player:1', or 'entity:42').
 * @param key State Bag key name.
 */
declare function GetStateBag(this: void, bagName: string, key: string): any;

/**
 * Sets a State Bag key (coalesced 1x/tick with equality deduplication).
 * @param bagName Target bag ('global', 'player:1', or 'entity:42').
 * @param key State Bag key name.
 * @param value Primitive value (nil, boolean, integer, number, string).
 * @param replicated Defaults to true; replicate to interested peers.
 */
declare function SetStateBag(
  this: void,
  bagName: string,
  key: string,
  value: any,
  replicated?: boolean
): void;

/**
 * Registers a reactive listener fired whenever matching State Bag keys change (auto-disposed on
 * resource stop/restart).
 * @param keyFilter Exact key name to watch, or nil to watch all keys.
 * @param bagFilter Target bag filter (`'global'`, `'player:1'`, `'player:'`, `'entity:'`), or nil
 * for all bags.
 * @param handler Callback invoked when a matching State Bag entry changes.
 */
declare function AddStateBagChangeHandler(
  this: void,
  keyFilter: string | undefined,
  bagFilter: string | undefined,
  handler: (
    this: void,
    bagName: string,
    key: string,
    value: any,
    reserved: number,
    replicated: boolean
  ) => void
): number;

/**
 * Unregisters a State Bag change handler previously returned by AddStateBagChangeHandler.
 * @param cookie Numeric watcher cookie returned by AddStateBagChangeHandler.
 */
declare function RemoveStateBagChangeHandler(this: void, cookie: number): boolean;
/**
 * The keys that a state bag holds now, sorted. Takes the bag names that `GetStateBag` takes:
 * `global`, `player:<id>` or `entity:<netId>`.
 * @param bagName State bag name.
 */
declare function GetStateBagKeys(this: void, bagName: string): string[];

// Vehicles

/**
 * The car a player sits in and the seat: (netId, seat), or (0, -1) when the player is on foot. Seat
 * 0 is the driver.
 * @param playerId The player; the local player when left out.
 */
declare function GetPlayerVehicle(
  this: void,
  playerId?: number
): LuaMultiReturn<[netId: number, seat: number]>;

/**
 * The network ids of every car the script side knows about: on a client the cars in its snapshot,
 * on the server every world car.
 */
declare function GetKnownVehicles(this: void): number[];

/**
 * A car's tracked state by network id, or nil for an unknown car. Fields: model, x, y, z, heading,
 * speed, occupants (seat to player id). From the flags the driver's client sends: lights (0 off or
 * game-controlled normal, 1 low beam, 2 high beam: the game's real light state cannot be read, so
 * the H key and script light calls are what is tracked), indicators ({left, right}, set by script
 * calls and the three indicator keys) and engine_on (true unless a script called
 * SetVehicleEngineOn(false)). A car known only from a player's report has no lights, indicators or
 * engine_on (nil). gear (0 is reverse, 1 first, same as GetVehicleGear) is set on a client only,
 * and only while the game has the car's gearbox awake. No rpm, no exact light state and no true
 * neutral yet.
 * @param netId The car's network id.
 */
declare function GetVehicleState(this: void, netId: number): AmericasmVehicleState | undefined;

// World

/** Returns all server-registered RP Clothing and Barber shop zones. */
declare function GetShopZones(this: void): AmericasmShopZone[];

/**
 * The server's world clock: hour, minute, second, and whether it is frozen. On a client, nothing
 * while the server does not control the clock.
 */
declare function GetWorldTime(
  this: void
): LuaMultiReturn<
  [
    hour: number | undefined,
    minute: number | undefined,
    second: number | undefined,
    frozen: boolean | undefined
  ]
>;

/**
 * The server's weather preset name (on a client, nil while the server does not control the
 * weather).
 */
declare function GetWorldWeather(this: void): string | undefined;

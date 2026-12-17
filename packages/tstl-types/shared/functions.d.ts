/// <reference types="../core/sandbox" />

/* eslint-disable @typescript-eslint/no-explicit-any -- event arguments and state bag values are free-form */

// Types

/** A position or direction. */
interface vector3 {
  x: number;
  y: number;
  z: number;
}

/** A clothing or barber shop zone. */
interface AmericasmShopZone {
  id: string;
  name: string;
  kind: string;
  x: number;
  y: number;
  z: number;
  radius: number;
}

/** A notification, shaped as ox_lib's `lib.notify` takes it. */
interface AmericasmNotice {
  title?: string;
  description?: string;
  /** Used when `description` is missing. */
  text?: string;
  /** Used when `description` and `text` are missing. */
  message?: string;
  type?: 'info' | 'inform' | 'success' | 'warning' | 'error';
  /** Milliseconds, 1000 to 30000. */
  duration?: number;
}

// Built-in events

/**
 * The events AmericasM raises itself, with their handlers. Each side adds its own.
 * Extend it to type the events of your resource.
 */
interface AmericasmBuiltinEvents {
  /** A resource started, this one included. */
  onResourceStart: (this: void, resourceName: string) => void;
  /** A resource is stopping. Clean up here. */
  onResourceStop: (this: void, resourceName: string) => void;
}

/** The handler of a built-in event, or any handler for another event name. */
type AmericasmEventHandler<Name extends string> = Name extends keyof AmericasmBuiltinEvents
  ? AmericasmBuiltinEvents[Name]
  : (this: void, ...args: any[]) => void;

// Commands

/**
 * Registers a chat or console command.
 * @param commandName Command name without the leading slash.
 * @param handler Called when the command is invoked.
 * @param restricted If true, the command requires Ed25519 admin privileges.
 */
declare function RegisterCommand(
  this: void,
  commandName: string,
  handler: (this: void, source: number, args: string[], raw: string) => void,
  restricted?: boolean
): void;

// ConVars

/**
 * Reads a string ConVar.
 * @param name ConVar key (1 to 128 ASCII characters: `A-Z a-z 0-9 _ . : -`).
 * @param defaultValue Returned when the ConVar is not set.
 */
declare function GetConvar(this: void, name: string, defaultValue: string): string;

/**
 * Reads an integer ConVar.
 * @param name ConVar key (1 to 128 ASCII characters: `A-Z a-z 0-9 _ . : -`).
 * @param defaultValue Integer returned when the ConVar is not set or not numeric.
 */
declare function GetConvarInt(this: void, name: string, defaultValue: number): number;

/**
 * Reads one of the server's `[story]` switches.
 * @param name Switch name, for example `disable_native_weapon_wheel`.
 * @returns The switch's value, or `nil` for an unknown name.
 */
declare function GetStorySwitch(this: void, name: string): boolean | undefined;

// Events

/**
 * Marks an event name as callable over the network and optionally attaches a handler.
 * @param eventName Name of the network event.
 * @param handler Called when the event fires.
 */
declare function RegisterNetEvent(
  this: void,
  eventName: string,
  handler?: (this: void, ...args: any[]) => void
): void;

/**
 * Registers a handler for a local, engine or registered network event.
 *
 * Built-in server events include `playerConnecting`, `playerJoining`, `playerDropped`,
 * `playerDied`, `OnWeaponDamage` and `americasm:shotFired(source, data)`, where `data` is
 * `{ source, weaponHash, x, y, z, hit, victimId, count }`. Shots are merged to about 10 events per
 * second and player; `count` holds how many.
 * @param eventName Name of the event, for example `onResourceStart`.
 * @param handler Receives the event's arguments. They are typed for the events in
 * `AmericasmBuiltinEvents`.
 */
declare function AddEventHandler<Name extends keyof AmericasmBuiltinEvents | (string & {})>(
  this: void,
  eventName: Name,
  handler: AmericasmEventHandler<Name>
): void;

/**
 * Triggers a local event in all loaded resources on the current side.
 * @param eventName Name of the event.
 * @param args Serializable arguments (at most 64 KiB).
 */
declare function TriggerEvent(this: void, eventName: string, ...args: any[]): void;

/**
 * Cancels the cancellable hook that is currently dispatching, such as `OnEntityCreating`,
 * `OnWeaponDamage`, `OnWeaponDrop` or `OnWeaponPickup`.
 */
declare function CancelEvent(this: void): void;

/** Returns whether `CancelEvent` was called during the current event dispatch. */
declare function WasEventCanceled(this: void): boolean;

// KVP

/**
 * Reads a persistent string owned by the calling resource.
 * @param key KVP key (1 to 128 bytes, no NUL).
 * @returns The value, or `nil` if unset.
 */
declare function GetResourceKvpString(this: void, key: string): string | undefined;

/**
 * Reads a persistent integer owned by the calling resource.
 * @param key KVP key (1 to 128 bytes, no NUL).
 * @returns The value, or `0` if unset.
 */
declare function GetResourceKvpInt(this: void, key: string): number;

/**
 * Reads a persistent floating-point number owned by the calling resource.
 * @param key KVP key (1 to 128 bytes, no NUL).
 * @returns The value, or `0.0` if unset.
 */
declare function GetResourceKvpFloat(this: void, key: string): number;

/**
 * Stores a persistent string for the calling resource.
 * @param key KVP key (1 to 128 bytes, no NUL).
 * @param value String value (at most 64 KiB, no NUL).
 */
declare function SetResourceKvp(this: void, key: string, value: string): void;

/**
 * Stores a persistent integer for the calling resource.
 * @param key KVP key (1 to 128 bytes, no NUL).
 * @param value Signed 64-bit integer.
 */
declare function SetResourceKvpInt(this: void, key: string, value: number): void;

/**
 * Stores a persistent floating-point number for the calling resource.
 * @param key KVP key (1 to 128 bytes, no NUL).
 * @param value Finite floating-point number.
 */
declare function SetResourceKvpFloat(this: void, key: string, value: number): void;

/**
 * Deletes a persistent entry owned by the calling resource.
 * @param key KVP key (1 to 128 bytes, no NUL).
 * @returns Whether the key existed.
 */
declare function DeleteResourceKvp(this: void, key: string): boolean;

/**
 * Starts a scan over the calling resource's KVP keys. A resource can have 32 active handles.
 * @param prefix Key prefix; an empty string matches all keys.
 * @returns A handle (at least 1) for `FindKvp` and `EndFindKvp`.
 */
declare function StartFindKvp(this: void, prefix: string): number;

/**
 * Advances a KVP scan.
 * @param handle Handle returned by `StartFindKvp`.
 * @returns The next matching key, or `nil` when there are no more.
 */
declare function FindKvp(this: void, handle: number): string | undefined;

/**
 * Closes a KVP scan and releases its handle.
 * @param handle Handle returned by `StartFindKvp`.
 */
declare function EndFindKvp(this: void, handle: number): boolean;

// Math

/**
 * Returns the distance between two points.
 * @param useZ Whether to count height.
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

/** Returns the 3D distance between two points. */
declare function Vdist(
  this: void,
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number
): number;

/** Returns the squared 3D distance between two points; compare it with a squared range. */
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
 * Returns the heading of a direction in degrees (0 to 360, 0 is north/+Y, counter-clockwise like
 * entity headings).
 * @param dx X delta.
 * @param dy Y delta.
 */
declare function GetHeadingFromVector_2d(this: void, dx: number, dy: number): number;

/** Returns the milliseconds since the scripting layer started, as a monotonic integer. */
declare function GetGameTimer(this: void): number;

// Players

/** Returns the number of connected players. */
declare function GetPlayersCount(this: void): number;

/** Returns the IDs of the connected players in ascending order, as strings. */
declare function GetPlayers(this: void): string[];

/**
 * Returns a character's display name.
 * @param playerId Connected player ID (1 to 65535).
 * @returns The name, or `nil` until the appearance is available.
 */
declare function GetPlayerCharacterName(this: void, playerId: number): string | undefined;

/**
 * Returns a player's latest world position as `x, y, z`.
 * @param playerId Defaults to the local player on the client.
 */
declare function GetPlayerCoords(
  this: void,
  playerId?: number
): LuaMultiReturn<[x: number | undefined, y: number | undefined, z: number | undefined]>;

/**
 * Returns a player's heading in radians.
 * @param playerId Defaults to the local player on the client.
 */
declare function GetPlayerHeading(this: void, playerId?: number): number | undefined;

/**
 * Returns a player's current health.
 * @param playerId Defaults to the local player on the client.
 */
declare function GetPlayerHealth(this: void, playerId?: number): number | undefined;

/**
 * Returns whether a player is seated in a vehicle.
 * @param playerId Defaults to the local player on the client.
 */
declare function IsPlayerInVehicle(this: void, playerId?: number): boolean;

// Resources

/**
 * Returns `started` when a resource is loaded on this side, otherwise `missing`.
 * @param resourceName Resource folder name.
 */
declare function GetResourceState(this: void, resourceName: string): string;

/** Returns the name of the resource that is currently executing. */
declare function GetCurrentResourceName(this: void): string;

/**
 * Returns the name of the resource that called the currently running export.
 * @returns The name, or `nil` when no other resource invoked it (engine calls, events, ticks).
 */
declare function GetInvokingResource(this: void): string | undefined;

// Scheduling

/**
 * Registers a callback that runs every tick. The CPU watchdog warns after 0.5 ms and aborts the
 * callback after 2 ms.
 * @param handler Receives the elapsed milliseconds.
 */
declare function OnTick(this: void, handler: (this: void, dtMs: number) => void): void;

/**
 * Starts a coroutine that runs cooperatively across ticks, guarded by the CPU watchdog. A resource
 * can have 64 active threads.
 * @param fn Coroutine body; call `Wait` in it to yield.
 */
declare function CreateThread(this: void, fn: (this: void) => void): void;

/**
 * Yields the active `CreateThread` or `SetTimeout` coroutine.
 * @param ms Minimum delay in milliseconds; `0` yields until the next tick.
 */
declare function Wait(this: void, ms: number): void;

/**
 * Runs a callback once after a delay, in a coroutine guarded by the CPU watchdog.
 * @param delayMs Delay in milliseconds.
 * @param fn Called once the delay is over.
 */
declare function SetTimeout(this: void, delayMs: number, fn: (this: void) => void): void;

// State bags

/**
 * Reads a state bag key.
 * @param bagName `global`, `player:<id>` or `entity:<net_id>`.
 * @param key State bag key.
 */
declare function GetStateBag(this: void, bagName: string, key: string): any;

/**
 * Sets a state bag key. Changes are sent once per tick, and equal values are skipped.
 * @param bagName `global`, `player:<id>` or `entity:<net_id>`.
 * @param key State bag key.
 * @param value Primitive value: `nil`, boolean, number or string.
 * @param replicated Whether to replicate to interested peers. Defaults to true.
 */
declare function SetStateBag(
  this: void,
  bagName: string,
  key: string,
  value: any,
  replicated?: boolean
): void;

/**
 * Registers a listener for state bag changes. It is removed when the resource stops or restarts.
 * @param keyFilter Exact key to watch, or `nil` for all keys.
 * @param bagFilter Bags to watch (`global`, `player:1`, `player:`, `entity:`), or `nil` for all bags.
 * @param handler Called when a matching entry changes.
 * @returns A cookie for `RemoveStateBagChangeHandler`.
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
 * Removes a state bag change listener.
 * @param cookie Cookie returned by `AddStateBagChangeHandler`.
 */
declare function RemoveStateBagChangeHandler(this: void, cookie: number): boolean;

// World

/** Returns all clothing and barber shop zones registered by the server. */
declare function GetShopZones(this: void): AmericasmShopZone[];

/**
 * Returns the server's world clock as `hour, minute, second, frozen`.
 *
 * On the client, every value is `nil` while the server does not control the clock.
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
 * Returns the name of the server's weather preset.
 * @returns The name, or `nil` on the client while the server does not control the weather.
 */
declare function GetWorldWeather(this: void): string | undefined;

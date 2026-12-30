/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- event arguments and export results are free-form */

/*
 * The interfaces that projects fill in, the define types that check their entries, and what reads
 * them. Written by hand, because sdk.json can't describe types that follow a project's own
 * declarations. The generator leaves these files alone: `scripts/generate/exceptions.mts` records
 * the signatures that AddEventHandler and GlobalState have in sdk.json.
 */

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
 * event that both sides handle, once: client, server and shared scripts all see it. `events.d.ts`
 * adds AmericasM's shared events. Pass your events through `AmericasmDefineEvents`, so each handler
 * is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmSharedEvents {}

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

/**
 * Registers a handler function for a local, engine-originated, or registered network event.
 * Built-in server events include `playerConnecting`, `playerJoining`, `playerDropped`,
 * `playerDied`, `playerArrested` (the game's police got them; clients get it for their own player
 * too), `OnWeaponDamage`, `americasm:playerReady` (once per connection, with `source`, when the
 * player is in the world on the server's spawn as their saved character; clients get it too, with
 * `x, y, z, heading`), `onNetEventRateLimited(player, eventName)` (see `SetNetEventRateLimit`), and
 * `americasm:shotFired(source, data)` where `data` is `{ source, weaponHash, x, y, z, hit, victimId,
 * count }` (coalesced to <= ~10 events/s per player via `count`). Legacy events such as
 * `gameEventTriggered`, `entityDamaged`, `playerEnteredScope` and `onPlayerBucketChange` are listed
 * in the migration guide.
 * @param eventName Name of the event to listen for (e.g. `onResourceStart`, `americasm:shotFired`).
 * @param handler Callback receiving event arguments.
 */
declare function AddEventHandler<Name extends keyof AmericasmEvents | (string & {})>(
  this: void,
  eventName: Name,
  handler: AmericasmEventHandler<Name>
): void;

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

// Global state

/**
 * The keys of `GlobalState`. Extend it to type the keys your resource reads or writes; other keys
 * stay `any`. Kept apart from `AmericasmStateBag`, so the keys don't reach other state bags. Pass
 * your keys through `AmericasmDefineGlobalState`, so each key is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmGlobalState extends AmericasmStateBag {}

/**
 * Checks the keys you add to `AmericasmGlobalState`, and gives them back: every key must be
 * optional, as it is `nil` until something sets it, and no value can be a function, as functions
 * can't cross the state bag. Otherwise TypeScript reports the key. Extend the interface with it:
 *
 * ```ts
 * interface AmericasmGlobalState extends AmericasmDefineGlobalState<{
 *   weather?: string;
 * }> {}
 * ```
 */
type AmericasmDefineGlobalState<
  Keys extends {
    [Key in keyof Keys]: Partial<Pick<Keys, Key>> extends Pick<Keys, Key>
      ? AmericasmNotFunction<Keys[Key], "A GlobalState value can't be a function">
      : 'Declare the key as optional: it is nil until something sets it';
  }
> = Keys;

/**
 * The global state bag. Reading `GlobalState.key` gives the value of a key, as
 * `GetStateBag('global', key)` does; writing it sets the key for the server and every client, as
 * `SetStateBag('global', key, value, true)` does. With `americasm-compat-fivem`,
 * `GlobalState.set(key, value, replicated)` writes a key too.
 */
declare const GlobalState: AmericasmGlobalState;

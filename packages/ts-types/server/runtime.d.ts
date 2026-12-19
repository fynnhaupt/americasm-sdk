/// <reference types="../core" />
/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- event arguments are free-form */

// The globals AmericasM adds for scripts on Node: `nodeGlobals` and the `node` forms of
// `scriptGlobals` in sdk.json.

/**
 * While an event handler or command runs, the player who sent the network event or ran the
 * command; `null` otherwise. Read it before the first `await`.
 */
declare const source: number | null;

// Events

/**
 * Adds a handler for a local, built-in or registered network event. The same as `AddEventHandler`.
 * @param eventName Event name.
 * @param handler Gets the event's arguments. May be async.
 */
declare function on<Name extends keyof AmericasmServerEvents | (string & {})>(
  eventName: Name,
  handler: AmericasmEventHandler<Name>
): void;

/**
 * Marks an event as network-callable, as `RegisterNetEvent` does, and adds a handler for it. In
 * the handler, `source` is the player who sent the event.
 * @param eventName Event name.
 * @param handler Gets the event's arguments. May be async.
 */
declare function onNet(eventName: string, handler: (...args: any[]) => void): void;

/**
 * Triggers a local event in every resource on the server, in Lua and on Node. The same as
 * `TriggerEvent`.
 * @param eventName Event name.
 * @param args Arguments for the handlers.
 */
declare function emit(eventName: string, ...args: any[]): void;

/**
 * Sends an event to one player, or to every player with -1. The same as `TriggerClientEvent`.
 * @param eventName Event name.
 * @param target Player id, or -1 for every player.
 * @param args Arguments for the handlers.
 */
declare function emitNet(eventName: string, target: number, ...args: any[]): void;

// Exports

/**
 * The exports that resources offer to server scripts, by resource name. Extend it to type the
 * exports of your resources. The `server/exports` entry adds the built-in resources. Pass your
 * exports through `AmericasmDefineExports`, so each function is checked.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- filled by declaration merging
interface AmericasmServerExports {}

/**
 * Checks the exports you add to `AmericasmServerExports`, by resource name, and gives them back:
 * every export must be a function, which may be async, or TypeScript reports the export. Extend the
 * interface with it:
 *
 * ```ts
 * interface AmericasmServerExports extends AmericasmDefineExports<{
 *   shop: { price(item: string): number };
 * }> {}
 * ```
 */
type AmericasmDefineExports<
  Exports extends {
    [Resource in keyof Exports]: {
      [Name in keyof Exports[Resource]]: (...args: never[]) => unknown;
    };
  }
> = Exports;

/** The `exports` global, called as a function. */
interface AmericasmExportsRegistrar {
  /**
   * Makes `fn` an export of this resource, which other resources call with
   * `exports['<this resource>'].<name>(...)`.
   * @param name Export name.
   * @param fn The function other resources call. May be async: the caller then gets what its
   * promise settles to, or nothing if it is still pending after a short wait.
   */
  (name: string, fn: (...args: any[]) => any): void;
}

/**
 * Registers an export of this resource with `exports('name', fn)`, or calls an export of another
 * resource, in Lua or on Node, with `exports.resource.name(...)`. An export belongs to one side, so
 * server scripts call server exports. Looking up an export never fails: when the resource isn't
 * running or has no such export, the call throws. A call gives `undefined` for no result, the value
 * for one, and an array for several.
 */
// eslint-disable-next-line no-var -- AmericasM sets it on globalThis, so it is a property of it
declare var exports: AmericasmExportsRegistrar & AmericasmServerExports;

// Scheduling

/**
 * Runs a function about every 16 ms until `clearTick` stops it. An async function runs again only
 * after its previous run has finished.
 * @param handler Runs each time. May be async.
 * @returns The id to pass to `clearTick`.
 */
declare function setTick(handler: () => void | Promise<void>): number;

/**
 * Stops a function that `setTick` started.
 * @param tick The id that `setTick` returned.
 */
declare function clearTick(tick: number): void;

/**
 * Returns a promise that resolves after at least `ms` milliseconds, to `await`. Unlike `Wait` in
 * Lua, it pauses nothing else. Node has no `CreateThread` or `SetTimeout`: use async functions,
 * `setTick` and Node's own timers.
 * @param ms Milliseconds, 0 by default.
 */
declare function Wait(ms?: number): Promise<void>;

/**
 * The same as `Wait`.
 * @param ms Milliseconds, 0 by default.
 */
declare function Delay(ms?: number): Promise<void>;

/** The members of `Citizen` on Node. */
interface AmericasmCitizen {
  /**
   * Prints a line.
   * @param text The line to print.
   */
  trace(text: string): void;
  /** The same as `Wait`. */
  wait: typeof Wait;
  /** The same as `setTick`. */
  setTick: typeof setTick;
  /** The same as `clearTick`. */
  clearTick: typeof clearTick;
}

/** The FiveM-style helper object: on Node, `trace`, `wait`, `setTick` and `clearTick`. */
declare const Citizen: AmericasmCitizen;

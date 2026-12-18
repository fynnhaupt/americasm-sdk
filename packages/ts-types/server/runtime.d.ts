/// <reference types="node" />
/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- event arguments are free-form */

// The globals AmericasM adds for scripts on Node. sdk.json has no entry that
// describes them on Node.

/**
 * The player who triggered the event or command whose handler is running, or 0 when it was not a
 * player. Read it before the first `await`: outside a handler it is `null` at runtime.
 */
declare const source: number;

// Events

/**
 * Registers a handler for a local or built-in event. The same as `AddEventHandler`.
 * @param eventName Name of the event to listen for.
 * @param handler Callback receiving event arguments.
 */
declare function on<Name extends keyof AmericasmBuiltinEvents | (string & {})>(
  eventName: Name,
  handler: AmericasmEventHandler<Name>
): void;

/**
 * Marks an event name as network-callable and registers a handler for it. The same as
 * `RegisterNetEvent` with a handler.
 * @param eventName Name of the network event.
 * @param handler Callback receiving event arguments. The player who sent the event is in `source`.
 */
declare function onNet(eventName: string, handler: (...args: any[]) => void): void;

/**
 * Triggers a local event across all loaded resources on the server. The same as `TriggerEvent`.
 * @param eventName Event identifier.
 * @param args Serializable arguments.
 */
declare function emit(eventName: string, ...args: any[]): void;

/**
 * Sends an event to one player, or to every player with -1. The same as `TriggerClientEvent`.
 * @param eventName Client event identifier.
 * @param target Target player id, or -1 to broadcast to all connected clients.
 * @param args Serializable arguments.
 */
declare function emitNet(eventName: string, target: number, ...args: any[]): void;

// Exports

/**
 * The exports that resources offer to server scripts, by resource name. Extend it to type the
 * exports of your resources. The `server/exports` entry adds the built-in resources.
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
  (exportName: string, handler: (...args: any[]) => any): void;
}

/**
 * Registers an export with `exports('name', fn)`, or calls the export of another resource with
 * `exports['resource'].name(...)`. Not in sdk.json: it follows AmericasM's modding guide.
 *
 * Replaces the `exports` of `@types/node`, so a project that loads both needs `skipLibCheck: true`.
 */
// eslint-disable-next-line no-var -- @types/node declares it with var, and the two must merge
declare var exports: AmericasmExportsRegistrar & AmericasmServerExports;

// Scheduling

/**
 * Runs a callback about every 16 ms until it is stopped with `clearTick`. An async callback is
 * awaited before it runs again.
 * @param handler Tick callback.
 * @returns The id to pass to `clearTick`.
 */
declare function setTick(handler: () => void | Promise<void>): number;

/**
 * Stops a callback started with `setTick`.
 * @param tickId Id returned by `setTick`.
 */
declare function clearTick(tickId: number): void;

/**
 * Resolves after `ms` milliseconds.
 * @param ms Delay in milliseconds, 0 by default.
 */
declare function Wait(ms?: number): Promise<void>;

/**
 * Resolves after `ms` milliseconds. The same as `Wait`.
 * @param ms Delay in milliseconds, 0 by default.
 */
declare function Delay(ms?: number): Promise<void>;

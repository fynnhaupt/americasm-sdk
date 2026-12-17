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

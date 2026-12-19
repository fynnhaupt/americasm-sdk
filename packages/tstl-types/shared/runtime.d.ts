/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- state bag values are free-form */

// The globals that every side gets without an import: the `lua` forms of `scriptGlobals` in
// sdk.json. `client/runtime` adds the client's members.

/**
 * The player behind the event or command being handled: the sender's server id for a net event,
 * 0 for a local one. AmericasM sets it before each handler runs, and it keeps its last value after
 * the handler returns. Nil before the first handler.
 */
declare const source: number | undefined;

/** Values by key, which AmericasM keeps in step between the server and the clients. */
interface AmericasmStateBag {
  [key: string]: any;
}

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
 * `SetStateBag('global', key, value, true)` does.
 */
declare const GlobalState: AmericasmGlobalState;

/** The members of `Citizen`. */
interface AmericasmCitizen {
  /** The same as the global `CreateThread`. */
  CreateThread: typeof CreateThread;
  /** The same as the global `Wait`. */
  Wait: typeof Wait;
  /** The same as the global `SetTimeout`. */
  SetTimeout: typeof SetTimeout;
}

/**
 * The scheduling functions under one name, as FiveM scripts call them, such as
 * `Citizen.CreateThread`. The client adds `InvokeNative`, and `shared/compat` adds `Await`,
 * `Trace` and `CreateThreadNow`.
 */
declare const Citizen: AmericasmCitizen;

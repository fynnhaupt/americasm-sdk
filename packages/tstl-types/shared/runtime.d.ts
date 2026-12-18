/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- state bag values are free-form */

// The globals that every side gets without an import. sdk.json has no entry for them: they
// follow the TypeScriptToLua types that sdk.json links for its version (see
// docs/decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md).

/**
 * The server id of the player whose event or command is being handled, or 0 when no player
 * triggered it.
 */
declare const source: number;

/** A state bag: each key holds a value that AmericasM replicates. */
interface AmericasmStateBag {
  [key: string]: any;
}

/** The state bag that the server and every client share. Assigning a key replicates it. */
declare const GlobalState: AmericasmStateBag;

/** The scheduling functions, grouped as in FiveM. */
interface AmericasmCitizen {
  CreateThread: typeof CreateThread;
  SetTimeout: typeof SetTimeout;
  Wait: typeof Wait;
}

/** `CreateThread`, `SetTimeout` and `Wait` under one name, for code written against FiveM. */
declare const Citizen: AmericasmCitizen;

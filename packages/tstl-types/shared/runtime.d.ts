/// <reference types="./functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- state bag values are free-form */

// The globals that every side gets without an import. sdk.json has no entry for them: they
// follow the TypeScriptToLua types that sdk.json links for its version (see
// docs/decisions/0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md).

/**
 * Inside an event handler or command, the server id of the player who caused it; 0 if no player
 * did. Not in sdk.json: it follows AmericasM's TypeScriptToLua types.
 */
declare const source: number;

/** Values by key, which AmericasM keeps in step between the server and the clients. */
interface AmericasmStateBag {
  [key: string]: any;
}

/**
 * Values that the server and all clients see alike: write a key and AmericasM sends the new value
 * to everyone. Not in sdk.json: it follows AmericasM's TypeScriptToLua types.
 */
declare const GlobalState: AmericasmStateBag;

/** The scheduling functions, grouped as in FiveM. */
interface AmericasmCitizen {
  CreateThread: typeof CreateThread;
  SetTimeout: typeof SetTimeout;
  Wait: typeof Wait;
}

/**
 * `CreateThread`, `SetTimeout` and `Wait` under one name, for code written against FiveM. Not in
 * sdk.json: it follows AmericasM's TypeScriptToLua types.
 */
declare const Citizen: AmericasmCitizen;

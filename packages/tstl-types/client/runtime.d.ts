/// <reference types="./functions" />
/// <reference types="../shared/runtime" />

// The client members of the globals in `shared/runtime`: the client's `lua` forms of
// `scriptGlobals` in sdk.json.

interface AmericasmCitizen {
  /** The same as the global `InvokeNative`. */
  InvokeNative: typeof InvokeNative;
}

---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

Add define types that check the entries you declare: `AmericasmDefineNuiCallbacks` and `AmericasmDefineNuiMessages` in both packages, `AmericasmDefineEvents` and `AmericasmDefineExports` for events and exports, and `AmericasmDefineGlobalState` in `tstl-types`. Extend an interface with one, as in `interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{ … }> {}`, and TypeScript reports a wrong entry at your declaration instead of giving wrong types: a NUI callback key other than `payload` and `reply`, a `payload` that isn't an object, a message `data` or `GlobalState` value that is a function, a `GlobalState` key that isn't optional, and in `tstl-types` a handler or export without `this: void`. Extending the interfaces directly still works, unchecked.

---
'@americasm-sdk/tstl-types': major
---

Declare events by the side that handles them, as for exports: `AmericasmSharedEvents`, `AmericasmClientEvents` and `AmericasmServerEvents`. `AddEventHandler` in a client script knows the shared and the client events, in a server script the shared and the server events, and in a shared script only the shared ones. AmericasM's built-in events moved to their side, so `onClientResourceStart` no longer shows up on the server. `AmericasmBuiltinEvents` is removed.

To move an event that you added to `AmericasmBuiltinEvents`, declare it once in the interface of the side whose scripts handle it: `AmericasmSharedEvents` if both sides do. Until you do, its handlers take any arguments:

```ts
interface AmericasmClientEvents {
  'bank:paid': (this: void, amount: number) => void;
}
```

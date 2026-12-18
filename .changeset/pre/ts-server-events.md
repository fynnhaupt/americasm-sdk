---
'@americasm-sdk/ts-types': minor
---

Rename `AmericasmBuiltinEvents` to `AmericasmServerEvents`, to match `AmericasmServerExports` and the event interfaces of `tstl-types`. It still holds every built-in event, and `AddEventHandler` and `on` know them as before.

To move an event that you added to `AmericasmBuiltinEvents`, rename the interface you extend. Until you do, its handlers take any arguments:

```ts
interface AmericasmServerEvents {
  'bank:paid': (playerId: number, amount: number) => void;
}
```

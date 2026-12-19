---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

Type DUI and loading screen messages by type, like NUI messages, each with its own interface: `AmericasmDuiMessages` with `AmericasmDuiMessage`, and `AmericasmLoadingScreenMessages` with `AmericasmLoadingScreenMessage`. Any client resource can send to the loading screen, so declare the messages of every resource that does.

```ts
interface AmericasmLoadingScreenMessages {
  'tips:show': { text: string };
}
```

- `tstl-types`: `SendLoadingScreenMessage({ type: 'tips:show', data: { text: 'Hi' } })` is checked like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmDuiMessage` before you encode it.
- `ts-types`: a DUI page and a loading screen narrow `AmericasmDuiMessage` and `AmericasmLoadingScreenMessage` by `type`.

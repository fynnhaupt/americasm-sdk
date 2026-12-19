---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

Combine the message interfaces: `AmericasmNuiMessages` now types the messages of NUI pages, DUI pages and the loading screen. `AmericasmDuiMessages`, `AmericasmDuiMessage`, `AmericasmLoadingScreenMessages` and `AmericasmLoadingScreenMessage` are removed, so move their entries into `AmericasmNuiMessages` and use `AmericasmNuiMessage` instead.

```ts
interface AmericasmNuiMessages {
  'tips:show': { text: string };
}
```

- `tstl-types`: `SendLoadingScreenMessage` takes `AmericasmNuiMessage`, like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmNuiMessage` before you encode it.
- `ts-types`: a DUI page and a loading screen narrow `AmericasmNuiMessage` by `type`, like a NUI page.

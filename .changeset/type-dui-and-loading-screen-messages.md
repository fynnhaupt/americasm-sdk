---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

`AmericasmNuiMessages` now types the messages of DUI pages and the loading screen too, not only those of NUI pages. Any client resource can send to the loading screen, so declare the messages of every resource that does.

```ts
interface AmericasmNuiMessages {
  'tips:show': { text: string };
}
```

- `tstl-types`: `SendLoadingScreenMessage({ type: 'tips:show', data: { text: 'Hi' } })` is checked like `SendNUIMessage`. `SendDuiMessage` still takes only a JSON string, so type the message as `AmericasmNuiMessage` before you encode it.
- `ts-types`: a DUI page and a loading screen narrow `AmericasmNuiMessage` by `type`, like a NUI page.

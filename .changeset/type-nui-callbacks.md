---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

Type NUI callbacks by name. Breaking for pages that pass a type to `AmericasmNuiCallback` or `AmericasmNuiReply`. Declare your callbacks in `AmericasmNuiCallbacks`, in a `.d.ts` file that your client scripts and your page both include: `payload` is what the page sends, `reply` what the handler passes to `cb`.

```ts
interface AmericasmNuiCallbacks {
  'shop:buy': { payload: { item: string }; reply: { balance: number } };
}
```

- `tstl-types`: `RegisterNUICallback('shop:buy', (data, cb) => ...)` types `data` and `cb` from it. Other names keep `Record<string, unknown>` and any reply.
- `ts-types`: `AmericasmNuiCallback` and `AmericasmNuiReply` take a callback name instead of a payload or data type, such as `AmericasmNuiReply<'shop:buy'>`. A page that passed a type, such as `AmericasmNuiCallback<{ item: string }>`, must declare the callback and pass its name instead.

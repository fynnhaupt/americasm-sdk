---
'@americasm-sdk/ts-types': minor
'@americasm-sdk/tstl-types': minor
---

Type NUI messages by type. Declare your messages in `AmericasmNuiMessages`, in a `.d.ts` file that your client scripts and your page both include: each entry is the `data` of its message, and the message is `{ type, data }`. Use `undefined` for a message without `data`.

```ts
interface AmericasmNuiMessages {
  'hud:update': { speed: number };
  'hud:hide': undefined;
}
```

- `tstl-types`: `SendNUIMessage({ type: 'hud:update', data: { speed: 64 } })` is checked against it. Once you declare a message, it takes only declared ones as a table; a JSON string isn't checked.
- `ts-types`: `AmericasmNuiMessage` is the union of the declared messages, for `MessageEvent<AmericasmNuiMessage>`.

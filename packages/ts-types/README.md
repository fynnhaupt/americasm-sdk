# @americasm-sdk/ts-types

Type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) TypeScript that runs as JavaScript: server scripts on Node.js, and the pages of NUI, DUI and loading screens. Types only: the package contains no runtime code.

The types are made from AmericasM 3.5.0: the server functions from its [sdk.json](https://americasm.tech/api/v1/sdk.json), the rest from its guides and source code.

Server scripts run on Node only in resources that the server owner lists in `allow_node_resources`. AmericasM compiles all other TypeScript scripts to Lua, including every client and shared script. Use [`@americasm-sdk/tstl-types`](https://www.npmjs.com/package/@americasm-sdk/tstl-types) for those.

## Installation

For server scripts:

```sh
pnpm add -D @americasm-sdk/ts-types @types/node typescript
```

Pick the version of `@types/node` that matches the server's Node.js version. `.ts` scripts need Node.js 22.13 or newer, and 22.18 or newer when they use `import` or `export`.

Pages don't need `@types/node`:

```sh
pnpm add -D @americasm-sdk/ts-types typescript
```

## Server scripts

Add the `server` entry to `types` in the `tsconfig.json` of your server scripts:

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "erasableSyntaxOnly": true,
    "types": ["@americasm-sdk/ts-types/server"]
  }
}
```

AmericasM runs your `.ts` files directly, so there is nothing to build. `erasableSyntaxOnly` reports syntax that Node can't run, such as `enum`; it needs TypeScript 5.8 or newer.

The declarations are global, so your scripts use them without an import:

```ts
onNet('shop:buy', (item: string) => {
  const [balance, error] = GetPlayerMoney(source, 'cash');

  if (balance === null) {
    console.error(error);
    return;
  }

  emitNet('shop:bought', source, item, balance);
});
```

### Differences from Lua

The descriptions of the functions come from AmericasM and are written for Lua. On Node:

- `nil` is `null`, but a table field that is `nil` is missing, so it reads as `undefined`. This includes `NULL` columns in database rows.
- A function with several results returns an array. `GetPlayerCoords` returns `undefined` for an unknown player.
- A `null` at the end of an array is dropped, so `[1, null]` passes only one SQL parameter.
- `Wait` returns a promise, so use `await Wait(1000)`.
- `CreateThread` and `SetTimeout` don't exist. Use `setTick` and Node's `setTimeout`.

### Loose types

Some declarations use `any`, so TypeScript doesn't check these values. Annotate them yourself, for example `(item: string) => ...` in an event handler.

- `exports`, which `@types/node` already declares
- Arguments of custom events
- State bag values in `GetStateBag`, `SetStateBag` and `AddStateBagChangeHandler`
- Arguments and results in `RegisterServerCallback`
- SQL parameters in `DbQuery`, `DbExecute`, `MySqlExecute` and `MySqlTransaction`

Tables whose fields AmericasM doesn't describe, such as the `data` of `explosionEvent`, are `Record<string, unknown>`.

## Pages

Add the `web` entry to `types` in the `tsconfig.json` of your page. It covers NUI, DUI and loading screen pages, and includes TypeScript's DOM types:

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext", "DOM"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "types": ["@americasm-sdk/ts-types/web"]
  }
}
```

Keep pages and scripts in separate projects, each with its own `tsconfig.json`. AmericasM doesn't compile pages, so build them to JavaScript files yourself.

What a client script sends with `SendNUIMessage`, `SendDuiMessage` or `SendLoadingScreenMessage` arrives as a `message` event. You choose its shape, so you type it yourself.

### Callbacks

NUI pages and loading screens can call a handler that a client script registered with `RegisterNUICallback`. DUI pages can't: they only receive messages.

```ts
const message: AmericasmNuiCallback<{ item: string }> = {
  callback: 'buy',
  reqId: 1,
  payload: { item: 'water' }
};

window.addEventListener('message', (event) => {
  if (event.source !== window.parent || !event.data.__nuiReply) return;

  const reply: AmericasmNuiReply<{ balance: number }> = event.data;

  if (reply.reqId === 1 && reply.ok) {
    console.log(reply.data.balance);
  }
});

window.parent.postMessage(message, 'https://americasm-nui.local');
```

The payload must be an object or array. The handler has to call `cb` before it returns: AmericasM sends the reply right after, so a later call is lost and the page gets `{}`.

### Loading screens

A loading screen gets the progress of the join as `AmericasmLoadingMessage`, and again as `AmericasmLoadProgressMessage`, the shape many existing loading screens read.

### FiveM-style pages

Pages that load `https://americasm-nui.local/americasm-compat-fivem/nui/fivem-nui.js` as their first script can use `GetParentResourceName` and call callbacks with `fetch`. The script takes every reply for itself, so use `fetch` there instead of the `message` listener above. Add the entry for it:

```json
"types": ["@americasm-sdk/ts-types/web", "@americasm-sdk/ts-types/web/compat"]
```

## License

[MIT](LICENSE)

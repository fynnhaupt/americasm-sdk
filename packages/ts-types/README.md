# @americasm-sdk/ts-types

Type definitions for [AmericasM](https://github.com/Vonsek/AmericasM) TypeScript that runs as JavaScript: server scripts on Node.js, and the pages of NUI, DUI and loading screens. Types only: the package contains no runtime code.

The types are made from AmericasM 3.7.1, as described in its [sdk.json](https://americasm.tech/api/v1/sdk.json). The few helper types that `sdk.json` names but doesn't define yet follow AmericasM's own type files ([Vonsek/AmericasM#322](https://github.com/Vonsek/AmericasM/issues/322)).

Server scripts run on Node only in resources that the server owner lists in `allow_node_resources`. AmericasM compiles all other TypeScript scripts to Lua, including every client and shared script. Use [`@americasm-sdk/tstl-types`](https://www.npmjs.com/package/@americasm-sdk/tstl-types) for those.

## Entries

Add the entries you need to `types` in your `tsconfig.json`. Start with `server` or `ui`, then add the others next to it as your resource needs them:

| Entry                                    | Add it when                                                                                 | Details                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------- |
| `@americasm-sdk/ts-types/server`         | You write server scripts that run on Node.js                                                | [Server scripts](#server-scripts)       |
| `@americasm-sdk/ts-types/server/exports` | Your server scripts call exports of built-in resources, such as `americasm-admin`           | [Exports](#exports)                     |
| `@americasm-sdk/ts-types/server/mysql`   | Your resource imports `@americasm-mysql/lib/MySQL.lua`                                      | [MySQL](#mysql)                         |
| `@americasm-sdk/ts-types/ui`             | You write NUI, DUI or loading screen pages                                                  | [Pages](#pages)                         |
| `@americasm-sdk/ts-types/ui/compat`      | Your page loads `fivem-nui.js` of `americasm-compat-fivem` to use `fetch` for its callbacks | [FiveM-style pages](#fivem-style-pages) |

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
    "skipLibCheck": true,
    "types": ["@americasm-sdk/ts-types/server"]
  }
}
```

AmericasM runs your `.ts` files directly, so there is nothing to build. `erasableSyntaxOnly` reports syntax that Node can't run, such as `enum`; it needs TypeScript 5.8 or newer.

`skipLibCheck` is required. The package replaces the `exports` of `@types/node` with its own type (see [Exports](#exports)), and TypeScript reports that clash as an error inside `@types/node`.

The declarations are global, so your scripts use them without an import:

```ts
onNet('shop:buy', (item: string) => {
  if (source === null) return;

  const [balance, error] = GetPlayerMoney(source, 'cash');

  if (balance === null) {
    console.error(error);
    return;
  }

  emitNet('shop:bought', source, item, balance);
});
```

### Event types

`AddEventHandler` and `on` know the arguments of AmericasM's built-in events, such as `playerDropped`. Add your own to `AmericasmServerEvents` in a `.d.ts` file:

```ts
interface AmericasmServerEvents {
  'bank:paid': (playerId: number, amount: number) => void;
}
```

### Exports

Register an export with `exports('price', (item: string) => 100)`. Call another resource's export with `exports['shop'].price('apple')`.

`exports` only knows the resources you tell it about. Add your own to `AmericasmServerExports` in a `.d.ts` file:

```ts
interface AmericasmServerExports {
  shop: {
    price(item: string): number;
  };
}
```

The exports of AmericasM's built-in resources, such as `americasm-admin` and `asx-core`, have their own entry. Each one only exists while the server runs that resource, so add the entry only if you use them:

```json
"types": ["@americasm-sdk/ts-types/server", "@americasm-sdk/ts-types/server/exports"]
```

They are typed as the values reach Node, like the functions below.

### MySQL

A server script whose resource imports `@americasm-mysql/lib/MySQL.lua` can call the exports `oxmysql`, `mysql-async` and `ghmattimysql`, which run on the server's database. Without the import they don't exist, so they have their own entry. If your resource imports it, add the entry:

```json
"types": ["@americasm-sdk/ts-types/server", "@americasm-sdk/ts-types/server/mysql"]
```

```ts
exports.oxmysql.query('SELECT * FROM users WHERE id = ?', [id], (rows) => console.log(rows));
const row = exports.oxmysql.singleSync('SELECT * FROM users WHERE id = ?', [id]);
const [state, message] = exports.oxmysql.getState();
```

Each export answers with a callback on a later tick. Its result form, such as `querySync`, returns the result at once instead; on Node, a statement that hits the tick's database budget then fails rather than waits. Call them in an event handler, export or timer of your resource: they are on its own `exports`, so other resources can't call them through its name.

### Differences from Lua

The descriptions of the functions come from AmericasM and are written for Lua. On Node:

- `nil` is `null`, but a table field that is `nil` is missing, so it reads as `undefined`. This includes `NULL` columns in database rows.
- A function with several results returns an array. `GetPlayerCoords` returns `undefined` for an unknown player.
- A `null` at the end of an array is dropped, so `[1, null]` passes only one SQL parameter.
- `source` is `null` outside an event handler or command. Read it before the first `await`.
- `Wait` returns a promise, so use `await Wait(1000)`.
- `Citizen` has only `trace`, `wait`, `setTick` and `clearTick`.
- `CreateThread` and `SetTimeout` don't exist. Use `setTick` and Node's `setTimeout`.

### Loose types

Some declarations use `any`, so TypeScript doesn't check these values. Annotate them yourself, for example `(item: string) => ...` in an event handler.

- Arguments and results of exports: in `exports('name', fn)`, and in some built-in exports, such as `SafeExport` of `americasm-compat-fivem`
- Arguments of custom events
- State bag values in `GetStateBag`, `SetStateBag` and `AddStateBagChangeHandler`
- Arguments and results in `RegisterServerCallback`
- SQL parameters in `DbQuery`, `DbExecute`, `MySqlExecute` and `MySqlTransaction`, and SQL parameters and most query results in the `server/mysql` entry

Tables whose fields AmericasM doesn't describe, such as database rows, are `Record<string, unknown>`.

## Pages

Add the `ui` entry to `types` in the `tsconfig.json` of your page. It covers NUI, DUI and loading screen pages, and includes TypeScript's DOM types:

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["ESNext", "DOM"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "types": ["@americasm-sdk/ts-types/ui"]
  }
}
```

Keep pages and scripts in separate projects, each with its own `tsconfig.json`. AmericasM doesn't compile pages, so build them to JavaScript files yourself.

What a client script sends with `SendNUIMessage`, `SendDuiMessage` or `SendLoadingScreenMessage` arrives unchanged as a `message` event's `data`. You choose its shape, so you type it yourself, or declare it as below.

### Messages

Declare the messages your client scripts send with `SendNUIMessage` in `AmericasmNuiMessages`, in a `.d.ts` file, by type: each entry is the `data` of its message, and the message is `{ type, data }`. Use `undefined` for a message without `data`. Include the same file in the `tsconfig.json` of your client scripts, which use [`@americasm-sdk/tstl-types`](https://www.npmjs.com/package/@americasm-sdk/tstl-types), so both ends share the types:

```ts
interface AmericasmNuiMessages {
  'hud:update': { speed: number };
  'hud:hide': undefined;
}
```

`AmericasmNuiMessage` is then the union of the declared messages, which you narrow by `type`:

```ts
window.addEventListener('message', (event: MessageEvent<AmericasmNuiMessage>) => {
  if (event.source !== window.parent) return;

  if (event.data.type === 'hud:update') {
    console.log(event.data.data.speed);
  }
});
```

The same `message` events also carry the replies to your callbacks and, on a loading screen, the progress of the join, so check for those first if your page gets them. While `AmericasmNuiMessages` is empty, `AmericasmNuiMessage` is any object.

A DUI page and a loading screen work the same way, each with its own interface:

| Sent with                  | Declare in                       | The page gets                   |
| -------------------------- | -------------------------------- | ------------------------------- |
| `SendNUIMessage`           | `AmericasmNuiMessages`           | `AmericasmNuiMessage`           |
| `SendDuiMessage`           | `AmericasmDuiMessages`           | `AmericasmDuiMessage`           |
| `SendLoadingScreenMessage` | `AmericasmLoadingScreenMessages` | `AmericasmLoadingScreenMessage` |

Any client resource can send to the loading screen, so declare the messages of every resource that does. `SendDuiMessage` takes only a JSON string, so on the Lua side the types are checked only where you type the message before you encode it.

### Callbacks

NUI pages, DUI pages and loading screens can call a handler that a client script registered with `RegisterNUICallback`.

Declare your callbacks in `AmericasmNuiCallbacks`, in a `.d.ts` file: `payload` is what the page sends, `reply` what the handler passes to `cb`. Include the same file in the `tsconfig.json` of your client scripts, which use [`@americasm-sdk/tstl-types`](https://www.npmjs.com/package/@americasm-sdk/tstl-types), so both ends of each callback share its types. Callbacks of other resources can have the same names, so prefix yours:

```ts
interface AmericasmNuiCallbacks {
  'shop:buy': { payload: { item: string }; reply: { balance: number } };
}
```

Then pass the name to `AmericasmNuiCallback` and `AmericasmNuiReply`:

```ts
const message: AmericasmNuiCallback<'shop:buy'> = {
  callback: 'shop:buy',
  reqId: 1,
  payload: { item: 'water' }
};

window.addEventListener('message', (event) => {
  if (event.source !== window.parent || !event.data.__nuiReply) return;

  const reply: AmericasmNuiReply<'shop:buy'> = event.data;

  if (reply.reqId === 1 && reply.ok) {
    console.log(reply.data.balance);
  }
});

window.parent.postMessage(message, 'https://americasm-nui.local');
```

The payload must be an object or array. It is `{}` by default, so you can leave it out when the callback declares no `payload`, or one whose fields are all optional. The name doesn't come from `callback`: pass it to `AmericasmNuiCallback` yourself, or the payload isn't checked. A `reply` that isn't a table reaches the page wrapped: a string, number or boolean as `{ result: value }`, and `nil` as `{}`. Without a name, or with a name that `AmericasmNuiCallbacks` doesn't have, the payload is any object and the reply data any object. The handler may call `cb` later, for example after a server reply: the page gets its reply then. If the handler never calls `cb`, the page gets `{}` once `cb` is collected.

AmericasM refuses a call that can't reach a handler. The reply then has `ok: false`, `empty: true` and a `status`:

| Status | Reason                                                          |
| ------ | --------------------------------------------------------------- |
| 403    | The other resource only lets its own page call its callbacks    |
| 404    | The callback doesn't exist, or the other resource isn't running |
| 503    | Too many calls are waiting for a reply                          |

To call a callback of another resource, put its name in `target`. That resource has to allow it with `callback_strict_mode = false` under `[nui]` in its `resource.toml`.

### Loading screens

A loading screen gets the progress of the join as `AmericasmLoadingMessage`, and again as `AmericasmLoadProgressMessage`, the shape many existing loading screens read.

### FiveM-style pages

Pages that load `https://americasm-nui.local/americasm-compat-fivem/nui/fivem-nui.js` as their first script can use `GetParentResourceName` and call callbacks with `fetch`. The script takes every reply for itself, so use `fetch` there instead of the `message` listener above. Add the entry for it:

```json
"types": ["@americasm-sdk/ts-types/ui", "@americasm-sdk/ts-types/ui/compat"]
```

## License

[MIT](LICENSE)

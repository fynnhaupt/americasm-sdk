# Type NUI messages by type

Both packages declare an empty `AmericasmNuiMessages` interface that projects fill in, keyed by message type, with each entry the message's `data`, and `AmericasmNuiMessage`, which turns it into a union of `{ type, data }`: `tstl-types` in `client`, where `SendNUIMessage` takes it, and `ts-types` in `ui`, for the page's `message` events. DUI pages and the loading screen get the same pair each, `AmericasmDuiMessages` and `AmericasmLoadingScreenMessages`, all built with `AmericasmMessageUnion`. As with callbacks in [0009](0009-type-nui-callbacks-by-name.md), one `.d.ts` file that the client scripts and the page both include types both ends. Before, `SendNUIMessage` took any table and the page typed what it got on its own.

## Considered options

- Entries as the whole message, keyed by a free label: any shape fits, such as `action` instead of `type`, but every entry repeats its key, and nothing makes the messages a union the page can narrow.
- Keep any table allowed once messages are declared: a union with `Record<string, unknown>` accepts every table, so the Lua side checks nothing.
- One interface for all three: every page would see messages it never gets, and the loading screen belongs to the server, not the resource, so any resource may send to it.
- Let `SendDuiMessage` take a table: `sdk.json` gives it only a JSON string, so it stays a string, and only the page and a message typed before encoding are checked.

## Consequences

- The interfaces, their unions and `AmericasmMessageUnion` exist twice, once per package, and are kept the same by hand. Only the doc comments of the unions differ, in naming their fallback a table or an object.
- Once a project declares a message, `SendNUIMessage` and `SendLoadingScreenMessage` take only declared ones as a table. A JSON string stays unchecked, as the way out for other shapes.
- Loading screen messages from every resource that sends them must be declared in files the loading screen includes.
- Like callback names, message types are global, not per resource: a project whose resources share one `.d.ts` file lets each send the others' messages.
- The rule in [0002](0002-use-sdk-json-as-the-source-of-truth.md) that nothing is declared without an entry doesn't cover them, by the same reasoning as in 0009.

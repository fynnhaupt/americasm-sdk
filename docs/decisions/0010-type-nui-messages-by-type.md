# Type NUI messages by type

Both packages declare an empty `AmericasmNuiMessages` interface that projects fill in, keyed by message type, with each entry the message's `data`, and `AmericasmNuiMessage`, which turns it into a union of `{ type, data }`: `tstl-types` in `client`, where `SendNUIMessage` takes it, and `ts-types` in `ui`, for the page's `message` events. The pair also covers DUI pages and the loading screen, so `SendLoadingScreenMessage` takes it too: the three differ only in how the client script sends, and one interface keeps the API small. As with callbacks in [0009](0009-type-nui-callbacks-by-name.md), one `.d.ts` file that the client scripts and the page both include types both ends. Before, `SendNUIMessage` took any table and the page typed what it got on its own.

## Considered options

- Entries as the whole message, keyed by a free label: any shape fits, such as `action` instead of `type`, but every entry repeats its key, and nothing makes the messages a union the page can narrow.
- Keep any table allowed once messages are declared: a union with `Record<string, unknown>` accepts every table, so the Lua side checks nothing.
- One interface each for NUI, DUI and loading screen messages: it would catch a message sent the wrong way and give each page only the messages it can get, but it triples the types kept by hand in both packages, and message types are already global across resources. A project that wants the split can still keep its message files apart per page.
- Let `SendDuiMessage` take a table: `sdk.json` gave it only a JSON string at the time. Since 5.5.5 it takes any table, and the generated type accepts one without checking it against `AmericasmNuiMessages`, so only the page and a message typed before sending are checked.

## Consequences

- The interface, its doc comment and `AmericasmNuiMessage` exist twice, once per package, and are kept the same by hand. Only the doc comment of `AmericasmNuiMessage` differs, in naming its fallback a table or an object.
- Once a project declares a message, `SendNUIMessage` and `SendLoadingScreenMessage` take only declared ones as a table. A JSON string stays unchecked, as the way out for other shapes.
- Nothing stops a client script from sending a message meant for one page to another, and a page that includes the files of several resources narrows by types it never gets.
- Loading screen messages from every resource that sends them must be declared in files the loading screen includes.
- Like callback names, message types are global, not per resource: a project whose resources share one `.d.ts` file lets each send the others' messages.
- The rule in [0002](0002-use-sdk-json-as-the-source-of-truth.md) that nothing is declared without an entry doesn't cover them, by the same reasoning as in 0009.

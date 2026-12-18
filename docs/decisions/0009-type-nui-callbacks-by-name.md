# Type NUI callbacks by name

Both packages declare an empty `AmericasmNuiCallbacks` interface that projects fill in, keyed by callback name, with each entry's `payload` and `reply`: `tstl-types` in `client`, where `RegisterNUICallback` takes its types from it, and `ts-types` in `ui`, where `AmericasmNuiCallback` and `AmericasmNuiReply` take a callback name instead of a payload or data type. One `.d.ts` file that the client scripts and the page both include then types both ends of a callback, so they can't drift apart. Before, the Lua handler got `Record<string, unknown>` and replied with `any`, and the page typed its payload and reply on its own.

## Considered options

- Keep the generic `Payload` and `Data` parameters on the page side: nothing ties them to the Lua handler.
- Declare the interface in `tstl-types/shared`: server scripts never handle NUI callbacks.
- Let entries declare what the page receives: `cb` could then only pass tables, though AmericasM wraps a string, number or boolean as `{ result }` and `nil` as `{}`. Entries declare what the handler passes to `cb` instead, and `ts-types` works out the wrapped shape.
- Key entries by resource as well: a page reaches another resource's callbacks only through `target`, which is rare. Names stay global, and the docs say to prefix them.

## Consequences

- The interface, its doc comment, `AmericasmNuiCallbackName` and `AmericasmNuiPayload` exist twice, once per package, and are kept the same by hand. They never meet in one program, because one targets Lua and the other the browser. Only the fallback for an unknown name differs: a Lua table is `Record<string, unknown>`, a page's payload any `object`. The reply has a helper per side, because the sides see different values: `AmericasmNuiReplyValue` in `tstl-types` is what the handler passes to `cb`, `AmericasmNuiReplyData` in `ts-types` what the page receives.
- The rule in [0002](0002-use-sdk-json-as-the-source-of-truth.md) that nothing is declared without an entry covers declarations that describe AmericasM's API. Interfaces that projects fill in, and the types that read them, describe none, so it doesn't cover them.
- A page that passed a payload or data type to `AmericasmNuiCallback` or `AmericasmNuiReply` must declare the callback in `AmericasmNuiCallbacks` and pass its name instead.

# Declare events by side

`tstl-types` declares events in three interfaces by the side that handles them, as for exports: `AmericasmSharedEvents`, `AmericasmClientEvents` and `AmericasmServerEvents`, each built-in event under its `side` in `sdk.json`. `AddEventHandler` stays one declaration, as `sdk.json` lists it once, and reads the shared events merged with `AmericasmSideEvents`, an empty interface that the client and server declarations extend with their side's events. Before, one interface, `AmericasmBuiltinEvents`, held every event, so which side saw an event that a project declared depended only on which `tsconfig.json` included its file.

## Considered options

- Keep `AmericasmBuiltinEvents` as a deprecated alias merged into every side: it would bring back events on the wrong side, and no stable release has it.
- Declare `AddEventHandler` once per side, like the `exports` global: three copies of one `sdk.json` entry.

## Consequences

- `ts-types` has no shared side, so its `AmericasmServerEvents` keeps every event, the shared ones included, as its `AmericasmServerExports` keeps every server export (see [0006](0006-declare-shared-exports-in-their-own-interface.md)).
- A project that added events to `AmericasmBuiltinEvents` must move each to the interface of the side that handles it, or the event loses its types.
- An event declared in both `AmericasmSharedEvents` and a side's interface gets both handler types at once; the docs say to declare each event once.

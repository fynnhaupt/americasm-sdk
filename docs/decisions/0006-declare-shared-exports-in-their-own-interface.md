# Declare shared exports in their own interface

`tstl-types` declares each **shared export** once in `AmericasmSharedExports`. `AmericasmClientExports` and `AmericasmServerExports` hold only their own side's exports, and each side's `exports` global merges them with the shared ones per resource. Before, shared scripts got the intersection of the client and server interfaces, so a project had to declare a shared export twice.

## Considered options

- Let `AmericasmClientExports` and `AmericasmServerExports` extend `AmericasmSharedExports`: a resource with shared and side-only exports then fails to merge, because the side's property isn't assignable to the shared one.
- Keep computing the intersection besides the new interface: a shared script would see exports from two places.
- Compare only types when deciding what is shared: `GetVehicleNumberPlateText` of `americasm-compat-fivem` takes a vehicle handle on the client and a network ID on the server, both typed as `integer`.

## Consequences

- `sdk.json` lists the shared exports of a resource under `shared`, which is empty for every resource so far. So a built-in export also counts as shared when a resource lists it under `client` and `server` with the same name, the same parameter names and types, and the same results. The description doesn't count; the shared one takes the server's word for word.
- A project that declared a shared export in both side interfaces must move it to `AmericasmSharedExports`, or shared scripts no longer see it.
- `ts-types` has no shared side, so its `AmericasmServerExports` keeps every server export.

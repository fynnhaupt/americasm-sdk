# Use sdk.json as the source of truth

The types in every package follow [sdk.json](https://americasm.tech/api/v1/sdk.json) and declare nothing that has no entry there. Unlike the API page, it is one file that names the AmericasM version it describes, so the types can say which version they match. It is the only source: AmericasM's guides and source code are not, even where they show something that `sdk.json` lacks or describes differently.

## Consequences

- Every section counts: functions, natives and events, the exports of each built-in resource, the globals of scripts (`scriptGlobals`, `nodeGlobals`), pages (`pageGlobals`, `pageMessages`), `imports`, `importExports` and `compat`. No declaration is frozen: each follows the `sdk.json` of every update. Only helper types, the Lua standard library and the Node core come from elsewhere (see [0007](0007-follow-americasm-type-files-where-sdk-json-has-no-entry.md), [0011](0011-declare-the-lua-standard-library-after-the-sandbox.md) and [0012](0012-declare-node-after-the-americasm-host.md)).
- A gap or mistake in `sdk.json` is fixed in AmericasM, through an issue there. The types follow once `sdk.json` has changed. Until then, they follow AmericasM's code only where the user allows it for a named issue, so a known mistake doesn't have to ship.
- Functions that only a description mentions, such as the alias `SetBlipColor`, are not declared.
- A table's fields are typed only where an entry names them; other tables are `Record<string, unknown>`.
- Where a description or example contradicts its own signature, such as the settings rows of `AddSettingsTab`, whose fields depend on their `type`, the types follow the description or example. Where a description names the only values of a field, or the members of a table, the types use them too, such as `status: 403 | 404 | 503` of a refused NUI reply, or the members of `Citizen` on Node.

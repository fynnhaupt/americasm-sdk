# Use sdk.json as the source of truth

The types in every package follow [sdk.json](https://americasm.tech/api/v1/sdk.json) and declare no function, native or event that has no entry there. Unlike the API page, it is one file that names the AmericasM version it describes, so the types can say which version they match.

## Consequences

- Functions that only a description mentions, such as `PointerValueFloat` or the alias `SetBlipColor`, are not declared.
- A table's fields are typed only where an entry names them; other tables are `Record<string, unknown>`.
- Where a description or example contradicts its own signature, such as the missing arguments of `InvokeNativeFloat`, the types follow the description or example.
- `sdk.json` describes Lua. How values reach JavaScript, and which functions do, comes from [AmericasM's Node.js bridge](https://github.com/Vonsek/AmericasM/tree/v3.5.0/crates/americasm-script-node) at the same version.

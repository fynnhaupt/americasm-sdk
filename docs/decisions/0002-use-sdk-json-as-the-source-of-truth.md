# Use sdk.json as the source of truth

The types in every package follow [sdk.json](https://americasm.tech/api/v1/sdk.json) and declare no function, native or event that has no entry there. Unlike the API page, it is one file that names the AmericasM version it describes, so the types can say which version they match. It is the only source: AmericasM's guides and source code are not, even where they show something that `sdk.json` lacks or describes differently.

## Consequences

- A gap or mistake in `sdk.json` is fixed in AmericasM, through an issue there. The types follow once `sdk.json` has changed. Until then, they follow AmericasM's code only where the user allows it for a named issue, so a known mistake doesn't have to ship. For 3.6.0 those are [#254](https://github.com/Vonsek/AmericasM/issues/254) (page messages), [#256](https://github.com/Vonsek/AmericasM/issues/256) (wrong table fields) and [#259](https://github.com/Vonsek/AmericasM/issues/259) (the `patchTable` of `SubmitShopAppearance`).
- The declarations without an entry that [0004](0004-limit-ts-types-to-typescript-that-runs-as-javascript.md) lists stay, so that existing scripts keep working, but are frozen.
- Functions that only a description mentions, such as the alias `SetBlipColor`, are not declared.
- A table's fields are typed only where an entry names them; other tables are `Record<string, unknown>`.
- Where a description or example contradicts its own signature, such as the settings rows of `AddSettingsTab`, whose fields depend on their `type`, the types follow the description or example.

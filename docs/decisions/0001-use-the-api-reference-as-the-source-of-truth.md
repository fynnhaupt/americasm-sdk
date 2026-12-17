# Use the API reference as the source of truth

Superseded by [0002](0002-use-sdk-json-as-the-source-of-truth.md).

The types in every package follow [americasm.tech/api](https://americasm.tech/api), and where another source disagrees, the page wins. It lists the scripting functions and the named game natives in one place, with the side and the signatures of each function, so both packages describe the same API.

## Considered options

- The stubs in the AmericasM repository at a pinned tag: reproducible and tied to one version, but a second source to keep in line with the page.

## Consequences

- The page shows no version and changes without notice, so the types can't claim to match a specific AmericasM release.
- The page loads its content with JavaScript, so a plain fetch returns an empty shell. Its data is in [api-reference.json](https://americasm.tech/data/api-reference.json) (functions) and [game-natives.json](https://americasm.tech/data/game-natives.json) (natives).

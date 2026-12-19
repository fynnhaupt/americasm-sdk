# Check declared entries with opt-in define types

Each mergeable interface gets a define type, such as `AmericasmDefineNuiCallbacks`, whose constraint checks the entries a project passes to it, so a wrong entry gives `TS2344` in the project's own declaration instead of a wrong type and no error. TypeScript can't constrain what a file merges into a global interface, so the check sits on the type argument, and projects opt in by extending the interface with the define type. Plain merging stays allowed, so existing declarations keep compiling.

## Considered options

- Constrain the mergeable interfaces themselves: declaration merging takes any member, and the packages read entries only through conditional types, so there is no place for a constraint.
- Make plain merging an error, or deprecate it: nothing can detect it, and it would break every project that declares entries today.
- One generic define type for every interface: the rules differ per interface, and its error would not say which rule an entry breaks.

## Consequences

- The NUI define types exist twice, in `tstl-types/client` and `ts-types/ui`, with the same names and constraints, kept the same by hand like the interfaces they fill (see [0009](0009-type-nui-callbacks-by-name.md) and [0010](0010-type-nui-messages-by-type.md)). Each package has its own `AmericasmExact` and `AmericasmNotFunction`, which they are built from, as the two never meet in one program.
- In `tstl-types` the define types for events and exports require `this: void`; in `ts-types` they only require functions, as nothing passes `self` on Node.
- The check runs only where `skipLibCheck` is off, as it also skips a project's own `.d.ts` files, and TypeScript reports only the first bad entry of each declaration. The READMEs say so.
- The packages' own built-in events and exports stay plain declarations.
- The rule in [0002](0002-use-sdk-json-as-the-source-of-truth.md) that nothing is declared without an entry doesn't cover define types, by the same reasoning as in 0009.

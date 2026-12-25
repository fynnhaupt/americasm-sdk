/// <reference types="./types" />

/*
 * Written by hand: sdk.json describes `AmericasmSwizzles` as a table with any string key, which
 * TypeScript refuses to combine with the number fields of the vectors that extend it.
 * `scripts/generate/exceptions.mts` records what sdk.json says.
 */

/** The swizzles of a vector: two to four of its components in any order, such as `xy` or `zyx`. */
type AmericasmSwizzles<Component extends string> = Readonly<
  Record<`${Component}${Component}`, AmericasmVector2> &
    Record<`${Component}${Component}${Component}`, AmericasmVector3> &
    Record<`${Component}${Component}${Component}${Component}`, AmericasmVector4>
>;

// A small SDK object for the tests, with the parts that a test doesn't give left empty.

import type { ApiEntry, EngineFunction, Sdk, TypeExpr } from '../generate/sdk.mts';

export const primitive = (name: string): TypeExpr => ({ kind: 'primitive', name });
export const literal = (value: string | number | boolean): TypeExpr => ({ kind: 'literal', value });
export const union = (...of: TypeExpr[]): TypeExpr => ({ kind: 'union', of });
export const array = (of: TypeExpr): TypeExpr => ({ kind: 'array', of });
export const ref = (name: string, ...args: TypeExpr[]): TypeExpr => ({
  kind: 'ref',
  name,
  ...(args.length > 0 ? { args } : {})
});

export const parameter = (name: string, typeExpr: TypeExpr, facts = {}) => ({
  name,
  typeExpr,
  description: '',
  optional: false,
  ...facts
});

export const result = (typeExpr: TypeExpr, facts = {}) => ({
  name: '',
  type: '',
  typeExpr,
  optional: false,
  ...facts
});

export const field = (name: string, typeExpr: TypeExpr, facts = {}) => ({
  name,
  typeExpr,
  description: '',
  optional: false,
  ...facts
});

export const engineFunction = (
  name: string,
  rest: Partial<EngineFunction> = {}
): EngineFunction => ({
  name,
  side: 'shared',
  runtimes: ['lua'],
  summary: '',
  overloads: [],
  params: [],
  returnValues: [],
  ...rest
});

/** An SDK object with these parts. As in sdk.json, `api` lists the functions that Lua has. */
export function smallSdk(parts: Partial<Sdk> = {}): Sdk {
  const functions = parts.functions ?? [];
  const listed = (side: string): ApiEntry[] =>
    functions.flatMap((one, index) =>
      one.side === side && one.runtimes.includes('lua')
        ? [
            {
              name: one.name,
              kind: 'function' as const,
              origin: 'engine',
              definition: `/functions/${index}`
            }
          ]
        : []
    );
  return {
    schemaVersion: 1,
    version: '1.2.3',
    types: [],
    events: [],
    resourceExports: [],
    importExports: [],
    imports: [],
    scriptGlobals: [],
    luaRuntime: { libraries: [], removedGlobals: [] },
    ...parts,
    functions,
    api: parts.api ?? {
      shared: listed('shared'),
      server: listed('server'),
      client: listed('client')
    }
  };
}

// What the package declares by hand although sdk.json describes it, because a signature of sdk.json
// can't read the interfaces that projects fill in. Each exception records what sdk.json said when
// it was written, so a change stops the generator until somebody has looked at it.

import type { Entry } from './entries.mts';
import type { TypeExpr } from './sdk.mts';
import { any } from './sdk.mts';

export interface RecordedValue {
  name?: string;
  type: TypeExpr;
  optional?: true;
  variadic?: true;
}

export interface RecordedSignature {
  /** `register`, `call`, `read` or `write`, for the ways to use a script global. */
  role?: string;
  params: RecordedValue[];
  results: RecordedValue[];
}

export interface Exception {
  name: string;
  entry: Entry;
  /** The file that declares it. */
  file: string;
  signatures: RecordedSignature[];
  /** The type of the global itself. */
  type?: TypeExpr;
  /** The handwritten interface that takes the members that sdk.json gives the global. */
  interfaceName?: string;
}

export interface TypeException {
  name: string;
  file: string;
  parameters: { name: string; constraint?: TypeExpr }[];
  /** What an alias stands for. */
  type?: TypeExpr;
  /** The names of the fields and methods of a table. */
  members: string[];
}

const boolean: TypeExpr = { kind: 'primitive', name: 'boolean' };
const string: TypeExpr = { kind: 'primitive', name: 'string' };
const table: TypeExpr = { kind: 'map', key: string, value: any };
const ref = (name: string): TypeExpr => ({ kind: 'ref', name });

const required = (name: string, type: TypeExpr) => ({
  name,
  type,
  optional: false,
  variadic: false
});
const anyArguments = { name: '...', type: any, optional: true, variadic: true };

const message: RecordedValue = { name: 'message', type: { kind: 'union', of: [table, string] } };

export const exceptions: Exception[] = [
  {
    // Reads the handler from the events that a project declares.
    name: 'AddEventHandler',
    entry: 'shared',
    file: 'shared/mergeable.d.ts',
    signatures: [
      {
        params: [
          { name: 'eventName', type: string },
          { name: 'handler', type: { kind: 'function', params: [anyArguments], returns: [] } }
        ],
        results: []
      }
    ]
  },
  {
    // Reads the exports that a project declares.
    name: 'exports',
    entry: 'shared',
    file: 'shared/globals.d.ts, client/mergeable.d.ts and server/mergeable.d.ts',
    signatures: [
      {
        role: 'register',
        params: [
          { name: 'name', type: string },
          {
            name: 'fn',
            type: {
              kind: 'function',
              params: [anyArguments],
              returns: [{ type: any, variadic: true }]
            }
          }
        ],
        results: []
      },
      {
        role: 'call',
        params: [{ name: '...', type: any, optional: true, variadic: true }],
        results: [{ name: '...', type: any, optional: true, variadic: true }]
      }
    ]
  },
  {
    // Has the keys that a project declares.
    name: 'GlobalState',
    entry: 'shared',
    file: 'shared/mergeable.d.ts',
    type: ref('AmericasmStateBag'),
    interfaceName: 'AmericasmGlobalState',
    signatures: [
      { role: 'read', params: [], results: [{ type: any }] },
      { role: 'write', params: [], results: [] }
    ]
  },
  {
    // Reads the payload and the reply from the callbacks that a project declares.
    name: 'RegisterNUICallback',
    entry: 'client',
    file: 'client/mergeable.d.ts',
    signatures: [
      {
        params: [
          { name: 'name', type: string },
          {
            name: 'handler',
            type: {
              kind: 'function',
              params: [
                required('data', table),
                required('cb', {
                  kind: 'function',
                  params: [required('reply', any)],
                  returns: []
                })
              ],
              returns: []
            }
          }
        ],
        results: [{ type: boolean }]
      }
    ]
  },
  {
    // Takes the messages that a project declares.
    name: 'SendNUIMessage',
    entry: 'client',
    file: 'client/mergeable.d.ts',
    signatures: [{ params: [message], results: [{ type: boolean }] }]
  },
  {
    // Takes the messages that a project declares.
    name: 'SendLoadingScreenMessage',
    entry: 'client',
    file: 'client/mergeable.d.ts',
    signatures: [{ params: [message], results: [{ type: boolean }] }]
  }
];

export const typeExceptions: TypeException[] = [
  {
    // As a `table<string, ...>`, it would forbid the number fields of the vectors that extend it.
    name: 'AmericasmSwizzles',
    file: 'shared/vectors.d.ts',
    parameters: [{ name: 'Component', constraint: string }],
    type: {
      kind: 'map',
      key: string,
      value: {
        kind: 'union',
        of: [ref('AmericasmVector2'), ref('AmericasmVector3'), ref('AmericasmVector4')]
      }
    },
    members: []
  },
  {
    // The same handle as `AmericasmEntityHandle`: as two types, what a named native returns couldn't
    // go into the engine's own functions, nor the other way round.
    name: 'NativeHandle',
    file: 'shared/handles.d.ts',
    parameters: [],
    members: []
  }
];

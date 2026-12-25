import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { TypeExpr } from '../generate/sdk.mts';
import type { Names } from '../generate/typescript.mts';
import { printSignature, printType } from '../generate/typescript.mts';
import { array, literal, parameter, primitive, ref, result, union } from './small-sdk.mts';

const names: Names = {
  type: (name) => `Americasm${name}`,
  typeOf: (name) => `typeof ${name}`,
  isParameter: () => false
};
const any = primitive('any');
const string = primitive('string');
const number = primitive('number');

test('primitives become the types of TypeScript', () => {
  const printed = ['nil', 'boolean', 'number', 'integer', 'string', 'never'].map((name) =>
    printType(primitive(name), 'out', names)
  );
  assert.deepEqual(printed, ['undefined', 'boolean', 'number', 'number', 'string', 'never']);
});

test('any is unknown where a script passes a value, and stays any where it gets one', () => {
  assert.equal(printType(any, 'in', names), 'unknown');
  assert.equal(printType(any, 'out', names), 'any');
  assert.equal(printType(any, 'both', names), 'any');
});

test('a callback turns the direction around: the script gets its arguments', () => {
  const callback: TypeExpr = {
    kind: 'function',
    params: [{ name: 'value', type: any, optional: false, variadic: false }],
    returns: [{ type: any, variadic: false }]
  };
  assert.equal(printType(callback, 'in', names), '(this: void, value: any) => unknown');
});

test('a free-form table is a record of unknown values', () => {
  assert.equal(printType({ kind: 'table' }, 'in', names), 'Record<string, unknown>');
  assert.equal(
    printType({ kind: 'map', key: string, value: any }, 'out', names),
    'Record<string, unknown>'
  );
});

test('a table with keys that no object has is a LuaTable', () => {
  const byVector: TypeExpr = { kind: 'map', key: ref('Vector3'), value: string };
  assert.equal(printType(byVector, 'out', names), 'LuaTable<AmericasmVector3, string>');
});

test('any table that a script passes is an object, so lists and interfaces fit', () => {
  assert.equal(printType({ kind: 'map', key: any, value: any }, 'in', names), 'object');
});

test('a union of literals keeps every literal', () => {
  const type = union(literal('north'), literal("o'clock"), literal(3), literal(true));
  assert.equal(printType(type, 'in', names), "'north' | 'o\\'clock' | 3 | true");
});

test('an array of a union has parentheses', () => {
  assert.equal(printType(array(union(string, number)), 'out', names), '(string | number)[]');
});

test('records, tuples, intersections and references are written out', () => {
  const record: TypeExpr = {
    kind: 'record',
    fields: [
      { name: 'x', type: number, optional: false },
      { name: 'player-id', type: union(string, primitive('nil')), optional: true }
    ]
  };
  assert.equal(printType(record, 'out', names), "{ x: number; 'player-id'?: string }");
  assert.equal(
    printType({ kind: 'tuple', of: [string, number] }, 'out', names),
    '[string, number]'
  );
  assert.equal(
    printType({ kind: 'intersection', of: [ref('A'), ref('List', string)] }, 'out', names),
    'AmericasmA & (AmericasmList<string>)'
  );
  assert.equal(printType({ kind: 'typeof', name: 'Wait' }, 'out', names), 'typeof Wait');
});

test('several results are a LuaMultiReturn, and nil is undefined', () => {
  const signature = printSignature(
    {
      params: [],
      returnValues: [
        result(primitive('boolean'), { name: 'ok' }),
        result(string, { name: 'reason', optional: true })
      ]
    },
    ': ',
    names
  );
  assert.equal(
    signature,
    '(this: void): LuaMultiReturn<[ok: boolean, reason: string | undefined]>'
  );
});

test('an optional parameter before a required one takes undefined instead of a question mark', () => {
  const signature = printSignature(
    {
      params: [
        parameter('title', string, { optional: true }),
        parameter('text', string),
        parameter('time', number, { optional: true })
      ],
      returnValues: []
    },
    ': ',
    names
  );
  assert.equal(
    signature,
    '(this: void, title: string | undefined, text: string, time?: number): void'
  );
});

test('a parameter named like a reserved word gets an underscore', () => {
  const signature = printSignature(
    { params: [parameter('function', string), parameter('...', any)], returnValues: [] },
    ': ',
    names
  );
  assert.equal(signature, '(this: void, function_: string, ...args: unknown[]): void');
});

test('type parameters and packs carry the results of a function through', () => {
  const pack: TypeExpr = { kind: 'pack', name: 'R' };
  const signature = printSignature(
    {
      typeParameters: [{ name: 'R', variadic: true }],
      params: [
        parameter('fn', { kind: 'function', params: [], returns: [{ type: pack, variadic: true }] })
      ],
      returnValues: [result(pack, { variadic: true })]
    },
    ': ',
    names
  );
  assert.equal(
    signature,
    '<R extends unknown[]>(this: void, fn: (this: void) => LuaMultiReturn<R>): LuaMultiReturn<R>'
  );
});

test('a function that is called with a colon has no this parameter', () => {
  const shape = { params: [], returnValues: [], self: true };
  assert.equal(printSignature(shape, ': ', names), '(): void');
});

test('a type form that the generator does not know is an error that names it', () => {
  const type = { kind: 'conditional' } as unknown as TypeExpr;
  assert.throws(() => printType(type, 'out', names), /Unknown type form "conditional"/);
});

test('trailing parameters that may be nil can be left out', () => {
  const nil = primitive('nil');
  const callback: TypeExpr = {
    kind: 'function',
    params: [
      { name: 'first', type: union(string, nil), optional: false, variadic: false },
      { name: 'status', type: number, optional: false, variadic: false },
      { name: 'headers', type: union(string, nil), optional: false, variadic: false }
    ],
    returns: []
  };
  assert.equal(
    printType(callback, 'out', names),
    '(this: void, first: string | undefined, status: number, headers?: string) => void'
  );
});

test('trailing members of a tuple that may be nil can be left out', () => {
  const nil = primitive('nil');
  const tuple: TypeExpr = {
    kind: 'tuple',
    of: [union(string, nil), string, union(string, number, nil)]
  };
  assert.equal(printType(tuple, 'in', names), '[string | undefined, string, (string | number)?]');
});

test('a function that a script passes may return any number of results', () => {
  const type: TypeExpr = {
    kind: 'function',
    params: [],
    returns: [{ type: any, variadic: true }]
  };
  assert.equal(printType(type, 'in', names), '(this: void) => any');
  assert.equal(printType(type, 'out', names), '(this: void) => LuaMultiReturn<any[]>');
});

// The parts of sdk.json that the generator reads, by the layout in sdk.schema.json.

export type Side = 'shared' | 'server' | 'client';
export type ScriptSide = 'client' | 'server';

export type TypeExpr =
  | { kind: 'primitive'; name: string }
  | { kind: 'table' }
  | {
      kind: 'function';
      params?: FunctionParameter[];
      returns?: FunctionResult[];
      typeParameters?: TypeParameter[];
    }
  | { kind: 'ref'; name: string; args?: TypeExpr[] }
  | { kind: 'array'; of: TypeExpr }
  | { kind: 'map'; key: TypeExpr; value: TypeExpr }
  | { kind: 'union' | 'intersection' | 'tuple'; of: TypeExpr[] }
  | { kind: 'pack'; name: string }
  | { kind: 'literal'; value: string | number | boolean }
  | {
      kind: 'record';
      fields: { name: string; type: TypeExpr; optional: boolean }[];
      index?: { key: TypeExpr; value: TypeExpr };
    }
  | { kind: 'typeof'; name: string };

/** What sdk.json leaves open. */
export const any: TypeExpr = { kind: 'primitive', name: 'any' };

/** Whether a type says nothing about the value. */
export const isAny = (type: TypeExpr) =>
  type.kind === 'primitive' && (type.name === 'any' || type.name === 'unknown');

export const isNil = (type: TypeExpr) => type.kind === 'primitive' && type.name === 'nil';

export const acceptsNil = (type: TypeExpr) =>
  isNil(type) || (type.kind === 'union' && type.of.some(isNil));

export const isVariadic = (value: { name?: string; variadic?: boolean }) =>
  value.variadic || value.name === '...';

export interface FunctionParameter {
  name: string;
  type: TypeExpr;
  optional: boolean;
  variadic: boolean;
}

export interface FunctionResult {
  name?: string;
  type: TypeExpr;
  variadic: boolean;
}

export interface TypeParameter {
  name: string;
  constraint?: { typeExpr: TypeExpr };
  default?: { typeExpr: TypeExpr };
  variadic?: boolean;
}

/** What a parameter, result or field says next to its type. */
export interface Facts {
  description?: string;
  default?: unknown;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  minItems?: number;
  maxItems?: number;
  unit?: string;
}

export interface Parameter extends Facts {
  name: string;
  typeExpr: TypeExpr;
  optional?: boolean;
  variadic?: boolean;
}

export interface Result extends Facts {
  name?: string;
  type: string;
  typeExpr: TypeExpr;
  optional?: boolean;
  variadic?: boolean;
}

/** What a function, method or export says next to its signature. */
export interface Notes {
  yields?: boolean;
  /** Called with a colon. */
  self?: boolean;
  raises?: { when: string; message?: string }[];
  deprecated?: { note: string; replacement?: string };
  maturity?: string;
  maturityNote?: string;
}

export interface Signature extends Notes {
  description?: string;
  params: Parameter[];
  returnValues: Result[];
  typeParameters?: TypeParameter[];
  sides?: ScriptSide[];
}

export interface Field extends Facts {
  name: string;
  typeExpr: TypeExpr;
  optional: boolean;
  description: string;
  readonly?: boolean;
  sides?: ScriptSide[];
  visibility?: string;
}

export interface Method {
  name: string;
  description: string;
  sides: ScriptSide[];
  overloads: Signature[];
  visibility?: string;
}

export interface Operator {
  metamethod: string;
  params: Parameter[];
  returnValues: Result[];
}

export interface Type {
  name: string;
  description: string;
  kind: 'table' | 'interface' | 'builtin' | 'alias' | 'enum';
  fields?: Field[];
  variantKey?: string;
  variants?: { value: string | number | boolean; description: string; fields: Field[] }[];
  sides?: ScriptSide[];
  methods?: Method[];
  callSignatures?: Signature[];
  indexSignatures?: {
    keyName: string;
    keyType: string;
    readonly: boolean;
    description: string;
    typeExpr: TypeExpr;
  }[];
  typeParameters?: TypeParameter[];
  extendsExpr?: TypeExpr[];
  operators?: Operator[];
  aliasExpr?: TypeExpr;
  values?: { name: string; value: string | number | boolean; description?: string }[];
}

export interface ScriptGlobalForm {
  runtime: string;
  sides: ScriptSide[];
  role: string;
  returnValues: Result[];
  params?: Parameter[];
}

export interface ScriptGlobal {
  name: string;
  summary: string;
  typeExpr?: TypeExpr;
  forms: ScriptGlobalForm[];
}

export interface EngineFunction extends Signature {
  name: string;
  side: Side;
  runtimes: string[];
  summary: string;
  overloads: Signature[];
}

export interface Native extends Notes {
  name: string;
  description?: string;
  hash: string;
  side: 'client';
  params: Parameter[];
  returnValues: Result[];
  shadowedByFunction: boolean;
}

export interface Event extends Notes {
  name: string;
  side: Side;
  cancellable: boolean;
  params: Parameter[];
  description: string;
}

export interface Export extends Notes {
  name: string;
  parameters: Parameter[];
  returnValues: Result[];
  callerReceives: {
    lua: {
      kind: string;
      type?: string;
      types?: string[];
      typeExpr?: TypeExpr;
      optional?: boolean;
      optionalSlots?: boolean[];
    };
  };
  description: string;
}

export type ResourceExports = { resource: string; description: string } & Record<Side, Export[]>;

export interface ImportExports {
  name: string;
  summary: string;
  notes: string[];
  functions: (Signature & { name: string; description: string })[];
}

export interface ApiEntry {
  name: string;
  kind: 'function' | 'value';
  origin: string;
  definition: string;
  aliasOf?: string;
  yields?: boolean;
}

export interface RuntimeLibrary {
  library: string;
  members: { name: string; available: boolean }[];
}

export interface Sdk {
  schemaVersion: number;
  version: string;
  api: Record<Side, ApiEntry[]>;
  types: Type[];
  functions: EngineFunction[];
  natives?: Native[];
  events: Event[];
  resourceExports: ResourceExports[];
  importExports: ImportExports[];
  imports: { name: string; global: string; summary: string }[];
  scriptGlobals: ScriptGlobal[];
  luaRuntime: { libraries: RuntimeLibrary[] };
}

export const sides: readonly Side[] = ['shared', 'server', 'client'];

/** The value that a JSON pointer names, or undefined. */
export function resolvePointer(sdk: Sdk, pointer: string): unknown {
  let value: unknown = sdk;
  for (const part of pointer.split('/').slice(1)) {
    if (typeof value !== 'object' || value === null) return undefined;
    value = (value as Record<string, unknown>)[part.replaceAll('~1', '/').replaceAll('~0', '~')];
  }
  return value;
}

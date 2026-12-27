// Brings what the `api` index points to into one shape, whichever section of sdk.json it is in.

import { isDeepStrictEqual } from 'node:util';
import type {
  ApiEntry,
  EngineFunction,
  Facts,
  Field,
  Method,
  Native,
  Notes,
  Parameter,
  ScriptGlobal,
  Sdk,
  Signature,
  Type,
  TypeExpr
} from './sdk.mts';
import { any, resolvePointer } from './sdk.mts';
import { describeValue, sentences } from './docs.mts';
import { combineSignatures, orderSignatures } from './overloads.mts';

export interface FunctionDefinition {
  kind: 'function';
  description?: string;
  /** Every way to call it. */
  signatures: Signature[];
  notes: Notes;
}

export interface ValueDefinition {
  kind: 'value';
  description?: string;
  type: TypeExpr;
  isReadonly: boolean;
  isOptional: boolean;
}

export type Definition = FunctionDefinition | ValueDefinition;

/** Whether sdk.json marks the entry as internal, so no file declares it. */
export const isInternal = (sdk: Sdk, entry: ApiEntry) =>
  (resolvePointer(sdk, entry.definition) as { internal?: boolean } | undefined)?.internal === true;

/** The first type that a pointer into `types` goes through, by its position. */
export function typeOfPointer(sdk: Sdk, pointer: string): string | undefined {
  const index = /^\/types\/(\d+)\/(?:fields|methods)\/\d+$/.exec(pointer)?.[1];
  return index === undefined ? undefined : sdk.types[Number(index)]?.name;
}

/** The fields of a type, each once: sdk.json can list the same field twice, as it does in `Notice`. */
export function fieldsOf(type: Type): Field[] {
  const fields = new Map<string, Field>();
  for (const field of type.fields ?? []) {
    const first = fields.get(field.name);
    if (!first) fields.set(field.name, field);
    else if (
      first.optional !== field.optional ||
      !isDeepStrictEqual(first.typeExpr, field.typeExpr)
    ) {
      throw new Error(`The type ${type.name} has two different fields named "${field.name}"`);
    }
  }
  return [...fields.values()];
}

export const defineNative = (native: Native): FunctionDefinition => ({
  kind: 'function',
  description: `Native \`${native.hash}\`.`,
  signatures: [native],
  notes: native
});

export const defineEngineFunction = (definition: EngineFunction): FunctionDefinition => ({
  kind: 'function',
  description: definition.summary,
  signatures: combineSignatures(definition, definition.overloads),
  notes: definition
});

export const defineField = (field: Field): ValueDefinition => ({
  kind: 'value',
  description: describeValue(field),
  type: field.typeExpr,
  isReadonly: field.readonly === true,
  isOptional: field.optional
});

export const defineMethod = (method: Method): FunctionDefinition => ({
  kind: 'function',
  description: method.description,
  signatures: orderSignatures(method.overloads),
  notes: {}
});

const defineValue = (type: TypeExpr, facts: Facts, isOptional = false): ValueDefinition => ({
  kind: 'value',
  description: describeValue(facts),
  type,
  isReadonly: false,
  isOptional
});

/** What Lua scripts read when they use a script global. */
function defineScriptGlobal(global: ScriptGlobal): Definition {
  const forms = global.forms.filter((form) => form.runtime === 'lua');
  const read = forms.find((form) => form.role === 'read')?.returnValues[0];
  if (read) return defineValue(read.typeExpr, { description: global.summary }, read.optional);
  return {
    kind: 'function',
    description: global.summary,
    signatures: forms.map((form) => ({
      params: form.params ?? [],
      returnValues: form.returnValues
    })),
    notes: {}
  };
}

/** A function of which sdk.json only gives the name and a description. */
const defineUndescribed = (description: string): FunctionDefinition => ({
  kind: 'function',
  description,
  signatures: [
    {
      params: [{ name: '...', typeExpr: any, variadic: true }],
      returnValues: [{ type: 'any', typeExpr: any }]
    }
  ],
  notes: {}
});

/** Any other entry: a function with its signature or with `overloads`, or a value with its type. */
interface PlainEntry extends Notes, Facts {
  params?: Parameter[];
  returnValues?: Signature['returnValues'];
  typeParameters?: Signature['typeParameters'];
  overloads?: (Signature | { typeExpr: TypeExpr })[];
  typeExpr?: TypeExpr;
  readonly?: boolean;
}

function definePlain(entry: PlainEntry): Definition {
  const value = entry.typeExpr ?? entry.overloads?.find((form) => 'typeExpr' in form)?.typeExpr;
  if (value) return { ...defineValue(value, entry), isReadonly: entry.readonly === true };
  const overloads = (entry.overloads ?? []) as Signature[];
  const signatures =
    entry.params && entry.returnValues
      ? // The description is the one of the whole function.
        combineSignatures({ ...(entry as Signature), description: undefined }, overloads)
      : orderSignatures(overloads);
  if (signatures.length === 0) return defineUndescribed(entry.description ?? '');
  return { kind: 'function', description: entry.description, signatures, notes: entry };
}

/** The definition that a pointer of the index names. */
export function resolveDefinition(sdk: Sdk, entry: ApiEntry): Definition {
  const target = resolvePointer(sdk, entry.definition);
  if (typeof target !== 'object' || target === null) {
    throw new Error(
      `The api index of sdk.json gives ${entry.name} the definition ${entry.definition}, which doesn't exist`
    );
  }
  const section = entry.definition.split('/')[1];
  let definition: Definition;
  if (section === 'natives') definition = defineNative(target as Native);
  else if (section === 'functions') definition = defineEngineFunction(target as EngineFunction);
  else if (section === 'scriptGlobals') definition = defineScriptGlobal(target as ScriptGlobal);
  else if (section === 'types' && entry.definition.includes('/fields/')) {
    definition = defineField(target as Field);
  } else if (section === 'types') definition = defineMethod(target as Method);
  else definition = definePlain(target as PlainEntry);

  if (entry.yields && definition.kind === 'function') {
    definition = { ...definition, notes: { ...definition.notes, yields: true } };
  }
  if (entry.aliasOf !== undefined) {
    const description = sentences(definition.description, `The same as \`${entry.aliasOf}\`.`);
    definition = { ...definition, description };
  }
  return definition;
}

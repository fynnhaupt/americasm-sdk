// Stops the generator when sdk.json has changed something that is declared by hand.

import { isDeepStrictEqual } from 'node:util';
import type { Handwritten } from './declarations.mts';
import type { Exception, RecordedSignature, RecordedValue, TypeException } from './exceptions.mts';
import type { Parameter, Result, ScriptGlobal, Sdk, Signature, Side } from './sdk.mts';
import { sides } from './sdk.mts';
import { resolveDefinition } from './definitions.mts';
import { entryOf } from './entries.mts';

/** Leaves out what doesn't change the signature, such as descriptions. */
function recordValue(value: Parameter | Result): RecordedValue {
  return {
    ...(value.name ? { name: value.name } : {}),
    type: value.typeExpr,
    ...(value.optional ? { optional: true } : {}),
    ...(value.variadic || value.name === '...' ? { variadic: true } : {})
  };
}

const recordSignature = (signature: Signature): RecordedSignature => ({
  params: signature.params.map(recordValue),
  results: signature.returnValues.map(recordValue)
});

function fail(name: string, file: string, expected: unknown, found: unknown): never {
  throw new Error(
    [
      `${name} is declared by hand in ${file}, but its signature in sdk.json has changed.`,
      `  recorded: ${JSON.stringify(expected)}`,
      `  sdk.json: ${JSON.stringify(found)}`,
      '  Fit the declaration to it, then the record in scripts/generate/exceptions.mts.'
    ].join('\n')
  );
}

function checkGlobal(sdk: Sdk, exception: Exception, side: Side): void {
  const { name, file } = exception;
  const entry = sdk.api[side].find(
    (one) => one.name === name && entryOf(one.origin, side) === exception.entry
  );
  if (!entry) {
    throw new Error(
      `${name} is declared by hand in ${file}, but the api index of sdk.json has no ${name} for the ${exception.entry} entry any more. Remove the declaration and its record in scripts/generate/exceptions.mts.`
    );
  }
  const recorded = { type: exception.type, signatures: exception.signatures };
  let found: { type?: unknown; signatures: RecordedSignature[] };
  if (entry.definition.startsWith('/scriptGlobals/')) {
    const global = sdk.scriptGlobals.find((one) => one.name === name) as ScriptGlobal;
    found = {
      type: global.typeExpr,
      signatures: global.forms
        .filter(({ runtime }) => runtime === 'lua')
        .map(({ role, params = [], returnValues }) => ({
          role,
          ...recordSignature({ params, returnValues })
        }))
    };
  } else {
    const definition = resolveDefinition(sdk, entry);
    found =
      definition.kind === 'function'
        ? {
            type: undefined,
            signatures: definition.signatures.map((signature) => ({
              ...recordSignature(signature),
              ...(signature.typeParameters ? { typeParameters: signature.typeParameters } : {})
            }))
          }
        : { type: definition.type, signatures: [] };
  }
  if (!isDeepStrictEqual(recorded, found)) fail(name, file, recorded, found);
}

function checkType(sdk: Sdk, { name, file, parameters, type, members }: TypeException): void {
  const current = sdk.types.find((one) => one.name === name);
  if (!current) {
    throw new Error(
      `${name} is declared by hand in ${file}, but the types of sdk.json have no ${name} any more. Remove the declaration and its record in scripts/generate/exceptions.mts.`
    );
  }
  const recorded = { parameters, type, members };
  const found = {
    parameters: (current.typeParameters ?? []).map((parameter) => ({
      name: parameter.name,
      ...(parameter.constraint ? { constraint: parameter.constraint.typeExpr } : {})
    })),
    type: current.aliasExpr,
    members: [...(current.fields ?? []), ...(current.methods ?? [])].map((member) => member.name)
  };
  if (!isDeepStrictEqual(recorded, found)) fail(name, file, recorded, found);
}

export function checkExceptions(sdk: Sdk, { exceptions, typeExceptions }: Handwritten): void {
  for (const exception of exceptions) {
    const side = sides.find((one) => exception.entry.startsWith(one))!;
    checkGlobal(sdk, exception, side);
  }
  for (const exception of typeExceptions) checkType(sdk, exception);
}

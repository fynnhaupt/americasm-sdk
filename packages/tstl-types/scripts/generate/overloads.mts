// Puts the ways to call a function in an order in which TypeScript finds each of them: it takes the
// first one that fits, so a general one in front would hide the precise ones behind it.

import { isDeepStrictEqual } from 'node:util';
import type { Parameter, Result, Signature, TypeExpr } from './sdk.mts';
import { acceptsNil, isAny, isVariadic } from './sdk.mts';

/** Whether every value of `narrow` is one of `wide`, as far as the two forms tell. */
function covers(wide: TypeExpr, narrow: TypeExpr): boolean {
  if (isAny(wide) || isDeepStrictEqual(wide, narrow)) return true;
  if (narrow.kind === 'union') return narrow.of.every((member) => covers(wide, member));
  if (wide.kind === 'union') return wide.of.some((member) => covers(member, narrow));
  if (wide.kind === 'primitive') {
    if (narrow.kind === 'literal') return typeof narrow.value === wide.name;
    return wide.name === 'number' && narrow.kind === 'primitive' && narrow.name === 'integer';
  }
  const isFreeTable =
    wide.kind === 'table' ||
    (wide.kind === 'map' && covers(wide.key, { kind: 'primitive', name: 'string' }));
  if (isFreeTable && narrow.kind === 'record') {
    const value = wide.kind === 'map' ? wide.value : undefined;
    return narrow.fields.every((field) => !value || covers(value, field.type));
  }
  if (wide.kind === 'table') return narrow.kind === 'map' || narrow.kind === 'table';
  return wide.kind === 'function' && !wide.params && !wide.returns && narrow.kind === 'function';
}

/** The number of arguments that a call needs at least. */
const minimum = (params: Parameter[]) =>
  params.findLastIndex(
    (param) => !param.optional && !isVariadic(param) && !acceptsNil(param.typeExpr)
  ) + 1;

function parameterAt(params: Parameter[], index: number): Parameter | undefined {
  const last = params.at(-1);
  return params[index] ?? (last && isVariadic(last) ? last : undefined);
}

/** Whether every call that fits `precise` also fits `general`. */
function hides(general: Signature, precise: Signature): boolean {
  if (minimum(general.params) > minimum(precise.params)) return false;
  return precise.params.every((param, index) => {
    const other = parameterAt(general.params, index);
    return (
      other !== undefined &&
      (!isVariadic(param) || isVariadic(other)) &&
      covers(other.typeExpr, param.typeExpr)
    );
  });
}

/** Moves each signature in front of the ones that would hide it. */
export function orderSignatures(signatures: Signature[]): Signature[] {
  const ordered: Signature[] = [];
  for (const signature of signatures) {
    const index = ordered.findIndex((other) => hides(other, signature) && !hides(signature, other));
    ordered.splice(index === -1 ? ordered.length : index, 0, signature);
  }
  return ordered;
}

/** Whether two of the types have nothing to do with each other, so only `any` sums them up. */
const areUnlike = (types: TypeExpr[]) =>
  types.some((one) => types.some((other) => !covers(one, other) && !covers(other, one)));

/**
 * Whether a signature only sums up the others: it fits all their calls, and says nothing of its own
 * but `any` where they differ.
 */
function isSummary(general: Signature, precise: Signature[]): boolean {
  return (
    precise.every((signature) => hides(general, signature)) &&
    precise.some((signature) => minimum(signature.params) <= minimum(general.params)) &&
    general.params.every((param, index) => {
      const members = param.typeExpr.kind === 'union' ? param.typeExpr.of : [param.typeExpr];
      const others = precise.flatMap(({ params }) => parameterAt(params, index) ?? []);
      const types = others.map(({ typeExpr }) => typeExpr);
      return (
        others.length > 0 &&
        (!isVariadic(param) || others.some(isVariadic)) &&
        members.every((member) =>
          isAny(member) ? areUnlike(types) : types.some((other) => covers(other, member))
        )
      );
    })
  );
}

/** Fills in the descriptions that `precise` lacks from the ones at the same position of `general`. */
function describeAs(precise: Signature, general: Signature): Signature {
  const describe = <Value extends Parameter | Result>(value: Value, other?: Parameter | Result) =>
    value.description || !other?.description
      ? value
      : { ...value, name: value.name || other.name, description: other.description };
  return {
    ...precise,
    params: precise.params.map((param, index) => describe(param, general.params[index])),
    returnValues: precise.returnValues.map((result, index) =>
      describe(result, general.returnValues[index])
    )
  };
}

/**
 * The ways to call something that has a signature of its own and overloads. Its own goes when it only
 * sums up the overloads, and leaves them its descriptions.
 */
export function combineSignatures(own: Signature, overloads: Signature[]): Signature[] {
  if (overloads.length > 0 && isSummary(own, overloads)) {
    return orderSignatures(overloads.map((overload) => describeAs(overload, own)));
  }
  return orderSignatures([own, ...overloads]);
}

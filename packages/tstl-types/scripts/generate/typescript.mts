// Turns the type expressions of sdk.json into TypeScript.

import type { Parameter, Result, TypeExpr, TypeParameter } from './sdk.mts';
import { acceptsNil, any, isAny, isNil, isVariadic } from './sdk.mts';

/**
 * Where a type stands, which decides what `any` becomes. What a script passes in is `unknown`, so
 * any value fits and nothing leaks; what a script gets out stays `any`, so it can use the value.
 * A named table can be both.
 */
export type Position = 'in' | 'out' | 'both';

const opposite = { in: 'out', out: 'in', both: 'both' } as const;

export interface Names {
  /** The TypeScript name of an entry in `types`, or of a type parameter in scope. */
  type(name: string): string;
  /** The type of the global function `name`. */
  typeOf(name: string): string;
  /** Whether the name is a type parameter in scope. */
  isParameter(name: string): boolean;
}

export interface FunctionShape {
  params: Parameter[];
  returnValues: Result[];
  typeParameters?: TypeParameter[];
  /** Called with a colon, so TypeScriptToLua has to pass the object along; or that object's type. */
  self?: boolean | TypeExpr;
  /** Takes the place of the printed results. */
  result?: string;
}

// The words that can't name a parameter in a declaration file.
const reservedWords = new Set(
  'arguments await break case catch class const continue debugger default delete do else enum eval export extends false finally for function if implements import in instanceof interface let new null package private protected public return static super switch this throw true try typeof var void while with yield'.split(
    ' '
  )
);

const primitives: Record<string, string> = {
  nil: 'undefined',
  boolean: 'boolean',
  number: 'number',
  integer: 'number',
  string: 'string',
  unknown: 'unknown',
  never: 'never',
  thread: 'LuaThread',
  userdata: 'LuaUserdata'
};

/** What can be a key of a JavaScript object, and of a Lua table. */
const propertyKey: TypeExpr = {
  kind: 'union',
  of: [
    { kind: 'primitive', name: 'string' },
    { kind: 'primitive', name: 'number' }
  ]
};

export const isIdentifier = (name: string) => /^[A-Za-z_$][\w$]*$/.test(name);

export function quote(text: string): string {
  return `'${JSON.stringify(text).slice(1, -1).replaceAll('\\"', '"').replaceAll("'", "\\'")}'`;
}

export const propertyName = (name: string) => (isIdentifier(name) ? name : quote(name));

export const literal = (value: string | number | boolean) =>
  typeof value === 'string' ? quote(value) : String(value);

/** The names of the parameters, made valid and unique. */
export function parameterNames(params: { name: string }[]): string[] {
  const used = new Set<string>();
  return params.map(({ name }) => {
    let valid = name === '...' ? 'args' : name;
    while (reservedWords.has(valid) || used.has(valid)) valid += '_';
    used.add(valid);
    return valid;
  });
}

/** Puts a type in parentheses where a union, `[]` or a union member would tear it apart. */
const group = (type: string) => (/^(?:[\w.]+|'(?:[^'\\]|\\.)*')$/.test(type) ? type : `(${type})`);

/** `T extends string = 'x'`, in angle brackets, or nothing without type parameters. */
export function printTypeParameters(parameters: TypeParameter[] | undefined, names: Names): string {
  if (!parameters?.length) return '';
  const printed = parameters.map((parameter) => {
    const constraint = parameter.constraint
      ? printType(parameter.constraint.typeExpr, 'both', names)
      : parameter.variadic && 'unknown[]';
    const fallback =
      parameter.default && ` = ${printType(parameter.default.typeExpr, 'both', names)}`;
    return `${parameter.name}${constraint ? ` extends ${constraint}` : ''}${fallback ?? ''}`;
  });
  return `<${printed.join(', ')}>`;
}

function printUnion(members: TypeExpr[], position: Position, names: Names): string {
  const printed = [...new Set(members.map((member) => printType(member, position, names)))];
  // `any` and `unknown` swallow every other member.
  const wide = printed.find((type) => type === 'any' || type === 'unknown');
  if (wide) return wide;
  return printed.length === 1 ? printed[0] : printed.map(group).join(' | ');
}

/** A type that can also be nil. */
export function printOptional(type: TypeExpr, position: Position, names: Names): string {
  const nil: TypeExpr = { kind: 'primitive', name: 'nil' };
  const members = type.kind === 'union' ? type.of.filter((member) => !isNil(member)) : [type];
  return printUnion([...members, nil], position, names);
}

/** The type of a value that may be left out: `?` says that it can be nil. */
export function printWithoutNil(type: TypeExpr, position: Position, names: Names): string {
  if (type.kind !== 'union') return printType(type, position, names);
  const members = type.of.filter((member) => !isNil(member));
  return printUnion(members.length > 0 ? members : type.of, position, names);
}

/** An element type as a list, or the list that a pack of types already is. */
const printRest = (type: TypeExpr, position: Position, names: Names) =>
  type.kind === 'pack' ? type.name : `${group(printType(type, position, names))}[]`;

export function printParameters(shape: FunctionShape, position: Position, names: Names): string {
  const { params, self } = shape;
  const printedNames = parameterNames(params);
  // In Lua, leaving out the last arguments is the same as passing nil.
  const lastRequired = params.findLastIndex(
    (param) => !param.optional && !isVariadic(param) && !acceptsNil(param.typeExpr)
  );

  const printed = params.map((param, index) => {
    if (isVariadic(param)) {
      if (index < params.length - 1) {
        throw new Error(`The variadic parameter "${param.name}" isn't the last one`);
      }
      return `...${printedNames[index]}: ${printRest(param.typeExpr, position, names)}`;
    }
    if (!param.optional && !(acceptsNil(param.typeExpr) && index > lastRequired))
      return `${printedNames[index]}: ${printType(param.typeExpr, position, names)}`;
    // TypeScript allows `?` only behind the last required parameter.
    return index < lastRequired
      ? `${printedNames[index]}: ${printOptional(param.typeExpr, position, names)}`
      : `${printedNames[index]}?: ${printWithoutNil(param.typeExpr, position, names)}`;
  });
  if (typeof self === 'object') printed.unshift(`this: ${printType(self, position, names)}`);
  // Without `this: void`, TypeScriptToLua calls with a colon.
  else if (!self) printed.unshift('this: void');
  return printed.join(', ');
}

export function printResults(results: Result[], position: Position, names: Names): string {
  const print = (result: Result) =>
    result.optional
      ? printOptional(result.typeExpr, position, names)
      : printType(result.typeExpr, position, names);

  if (results.length === 0) return 'void';
  if (results.length === 1 && !isVariadic(results[0])) {
    return isNil(results[0].typeExpr) ? 'void' : print(results[0]);
  }
  if (results.length === 1) {
    return `LuaMultiReturn<${printRest(results[0].typeExpr, position, names)}>`;
  }
  const slots = results.map((result, index) => {
    const label = isIdentifier(result.name ?? '') ? `${result.name}: ` : '';
    if (!isVariadic(result)) return label + print(result);
    if (index < results.length - 1) throw new Error("The variadic result isn't the last one");
    return `...${label}${printRest(result.typeExpr, position, names)}`;
  });
  return `LuaMultiReturn<[${slots.join(', ')}]>`;
}

/** Calls `visit` for every type expression inside `value`, and for itself. */
export function forEachExpression(value: unknown, visit: (type: TypeExpr) => void): void {
  if (Array.isArray(value)) value.forEach((member) => forEachExpression(member, visit));
  else if (typeof value === 'object' && value !== null) {
    if ('kind' in value) visit(value as TypeExpr);
    Object.values(value).forEach((member) => forEachExpression(member, visit));
  }
}

/** The type parameters that a signature uses, with the constraint that TypeScript asks of a key. */
function usedParameters(shape: FunctionShape): TypeParameter[] {
  const used = new Set<string>();
  const keys = new Set<string>();
  forEachExpression([shape.params, shape.returnValues, shape.typeParameters], (type) => {
    if (type.kind === 'ref' || type.kind === 'pack') used.add(type.name);
    if (type.kind === 'map' && type.key.kind === 'ref') keys.add(type.key.name);
  });
  return (shape.typeParameters ?? [])
    .filter(({ name }) => used.has(name))
    .map((parameter) =>
      keys.has(parameter.name) && !parameter.constraint
        ? { ...parameter, constraint: { typeExpr: propertyKey } }
        : parameter
    );
}

/** `<T>(this: void, value: T)` and the results, joined by `: ` in a member and ` => ` in a type. */
export function printSignature(
  shape: FunctionShape,
  separator: ': ' | ' => ',
  names: Names,
  position: Position = 'out'
): string {
  const inner = withTypeParameters(names, shape.typeParameters);
  return `${printTypeParameters(usedParameters(shape), inner)}(${printParameters(
    shape,
    opposite[position],
    inner
  )})${separator}${shape.result ?? printResults(shape.returnValues, position, inner)}`;
}

/** The names, with type parameters that hide entries of `types`. */
export function withTypeParameters(names: Names, parameters: TypeParameter[] = []): Names {
  if (parameters.length === 0) return names;
  const own = new Set(parameters.map(({ name }) => name));
  return {
    ...names,
    type: (name) => (own.has(name) ? name : names.type(name)),
    isParameter: (name) => own.has(name) || names.isParameter(name)
  };
}

function printFunction(
  type: Extract<TypeExpr, { kind: 'function' }>,
  position: Position,
  names: Names
): string {
  if (!type.params && !type.returns) {
    return printSignature(
      {
        params: [{ name: '...', typeExpr: any, variadic: true }],
        returnValues: [{ type: 'any', typeExpr: any }]
      },
      ' => ',
      names,
      position
    );
  }
  const params: Parameter[] = (type.params ?? []).map((param) => ({
    ...param,
    typeExpr: param.type
  }));
  const returnValues: Result[] = (type.returns ?? []).map((result) => ({
    ...result,
    type: '',
    typeExpr: result.type
  }));
  // A script may pass a function with any number of results here. `LuaMultiReturn` would refuse none
  // and a single one, and for `unknown` TypeScriptToLua refuses `$multi`.
  const hasFreeResults =
    position === 'in' &&
    returnValues.length === 1 &&
    isVariadic(returnValues[0]) &&
    isAny(returnValues[0].typeExpr);
  // A function that names its object `self` is called with a colon.
  const self = params[0]?.name === 'self' ? params.shift()?.typeExpr : undefined;
  return printSignature(
    {
      params,
      returnValues,
      typeParameters: type.typeParameters,
      self,
      ...(hasFreeResults ? { result: 'any' } : {})
    },
    ' => ',
    names,
    position
  );
}

/** The TypeScript type of a type expression. Throws for a form it doesn't know. */
export function printType(type: TypeExpr, position: Position, names: Names): string {
  switch (type.kind) {
    case 'primitive':
      if (type.name === 'any') return position === 'in' ? 'unknown' : 'any';
      if (!(type.name in primitives)) throw new Error(`Unknown primitive type "${type.name}"`);
      return primitives[type.name];
    case 'table':
      return 'Record<string, unknown>';
    case 'function':
      return printFunction(type, position, names);
    case 'ref':
      return (
        names.type(type.name) +
        (type.args?.length
          ? `<${type.args.map((argument) => printType(argument, 'both', names)).join(', ')}>`
          : '')
      );
    case 'array':
      return `${group(printType(type.of, position, names))}[]`;
    case 'map':
      return printMap(type.key, type.value, position, names);
    case 'union':
      return printUnion(type.of, position, names);
    case 'intersection':
      return type.of.map((member) => group(printType(member, position, names))).join(' & ');
    case 'tuple':
      return printTuple(type.of, position, names);
    case 'pack':
      return type.name;
    case 'literal':
      return literal(type.value);
    case 'record':
      return printRecord(type, position, names);
    case 'typeof':
      return names.typeOf(type.name);
    default:
      throw new Error(`Unknown type form "${(type as { kind: string }).kind}"`);
  }
}

function printTuple(members: TypeExpr[], position: Position, names: Names): string {
  const lastRequired = members.findLastIndex((member) => !acceptsNil(member));
  const printed = members.map((member, index) =>
    index > lastRequired
      ? `${group(printWithoutNil(member, position, names))}?`
      : printType(member, position, names)
  );
  return `[${printed.join(', ')}]`;
}

function printMap(key: TypeExpr, value: TypeExpr, position: Position, names: Names): string {
  // The values of a table are never described when they are `any`.
  const hasAnyValue = value.kind === 'primitive' && value.name === 'any';
  const printedValue = hasAnyValue ? 'unknown' : printType(value, position, names);
  const keys = key.kind === 'union' ? key.of : [key];
  const isPropertyKey = keys.every(
    (member) =>
      (member.kind === 'primitive' && ['string', 'number', 'integer'].includes(member.name)) ||
      (member.kind === 'ref' && names.isParameter(member.name)) ||
      member.kind === 'literal'
  );
  if (!isPropertyKey) {
    const isAnyKey = isAny(key);
    // A script may pass lists and objects alike.
    if (isAnyKey && hasAnyValue && position === 'in') return 'object';
    // Only `LuaTable` can have keys that no JavaScript object has.
    return `LuaTable<${isAnyKey ? 'AnyNotNil' : printType(key, 'both', names)}, ${printedValue}>`;
  }
  const record = `Record<${printType(key, 'both', names)}, ${printedValue}>`;
  return keys.every((member) => member.kind === 'literal') ? `Partial<${record}>` : record;
}

function printRecord(
  type: Extract<TypeExpr, { kind: 'record' }>,
  position: Position,
  names: Names
): string {
  const fields = type.fields.map((field) =>
    field.optional
      ? `${propertyName(field.name)}?: ${printWithoutNil(field.type, position, names)}`
      : `${propertyName(field.name)}: ${printType(field.type, position, names)}`
  );
  const record = `{ ${fields.join('; ')} }`;
  if (!type.index) return record;
  return `${record} & ${printMap(type.index.key, type.index.value, position, names)}`;
}

const PRIMITIVES = {
  any: 'any',
  boolean: 'boolean',
  integer: 'number',
  nil: 'undefined',
  number: 'number',
  string: 'string',
  table: 'Record<string, unknown>',
  vector3: 'vector3'
};

/** Splits at a separator that is not inside brackets. */
export function splitTopLevel(text, separator) {
  const parts = [''];
  let depth = 0;
  for (const character of text) {
    if ('(<'.includes(character)) depth++;
    if (')>'.includes(character)) depth--;
    if (character === separator && depth === 0) parts.push('');
    else parts[parts.length - 1] += character;
  }
  return parts.map((part) => part.trim());
}

/** Removes the type at the start of a text, e.g. `integer | nil Some words` -> `integer | nil`. */
export function takeLuaType(text) {
  let depth = 0;
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if ('(<'.includes(character)) depth++;
    if (')>'.includes(character)) depth--;
    if (character !== ' ' || depth > 0) continue;

    const isInsideType = /[|,:]$/.test(text.slice(0, index)) || /^ [|]/.test(text.slice(index));
    if (!isInsideType) return text.slice(0, index);
  }
  return text;
}

/** Turns a LuaLS type into a TypeScript type; throws on a type it does not know. */
export function toTypeScript(luaType) {
  const union = splitTopLevel(luaType, '|');
  if (union.length > 1) return [...new Set(union.map(toTypeScript))].join(' | ');

  if (luaType.endsWith('?')) return `${toTypeScript(luaType.slice(0, -1))} | undefined`;

  if (luaType.endsWith('[]')) {
    const item = toTypeScript(luaType.slice(0, -2));
    return /[ ]/.test(item) && !item.endsWith('>') ? `(${item})[]` : `${item}[]`;
  }

  const record = luaType.match(/^table<(.+)>$/);
  if (record) return `Record<${splitTopLevel(record[1], ',').map(toTypeScript).join(', ')}>`;

  if (luaType.startsWith('fun(')) {
    const callback = splitCallback(luaType);
    const parameters = callback.parameters.map(toCallbackParameter);
    const returns = callback.returns ? toTypeScript(callback.returns) : 'void';
    return `(this: void${parameters.map((parameter) => `, ${parameter}`).join('')}) => ${returns}`;
  }

  if (Object.hasOwn(PRIMITIVES, luaType)) return PRIMITIVES[luaType];
  throw new Error(`Unknown Lua type: ${luaType}`);
}

/** Turns the types after `---@return` into one TypeScript return type. */
export function toReturnType(luaTypes) {
  const types = splitTopLevel(luaTypes, ',');
  if (types.length === 1) return toTypeScript(types[0]);
  const items = types.map((type) => (type === '...' ? '...any[]' : toTypeScript(type)));
  return `LuaMultiReturn<[${items.join(', ')}]>`;
}

function splitCallback(luaType) {
  let depth = 0;
  for (let index = 3; index < luaType.length; index++) {
    if (luaType[index] === '(') depth++;
    if (luaType[index] === ')') depth--;
    if (depth > 0) continue;
    const parameters = luaType.slice(4, index);
    return {
      parameters: parameters ? splitTopLevel(parameters, ',') : [],
      returns: luaType.slice(index + 1).replace(/^: /, '')
    };
  }
}

function toCallbackParameter(parameter) {
  const separator = parameter.indexOf(':');
  const name = parameter.slice(0, separator);
  const type = toTypeScript(parameter.slice(separator + 1).trim());
  return name === '...' ? `...args: ${type}[]` : `${name}: ${type}`;
}

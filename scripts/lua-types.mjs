const PRIMITIVES = {
  AmericasmEntity: 'AmericasmEntity',
  AmericasmVector3: 'AmericasmVector3',
  any: 'any',
  boolean: 'boolean',
  integer: 'number',
  nil: 'undefined',
  number: 'number',
  string: 'string',
  table: 'Record<string, unknown>',
  vector3: 'vector3'
};

/** Removes the type at the start of a text, e.g. `integer | nil Some words` -> `integer | nil`. */
export function takeLuaType(text) {
  const depths = toBracketDepths(text);
  for (let index = 0; index < text.length; index++) {
    if (text[index] !== ' ' || depths[index] > 0) continue;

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

/** Splits at a separator that is not inside brackets. */
function splitTopLevel(text, separator) {
  const depths = toBracketDepths(text);
  const parts = [''];
  for (let index = 0; index < text.length; index++) {
    if (text[index] === separator && depths[index] === 0) parts.push('');
    else parts[parts.length - 1] += text[index];
  }
  return parts.map((part) => part.trim());
}

function splitCallback(luaType) {
  const start = 'fun('.length;
  const end = toBracketDepths(luaType).indexOf(0, start);
  const parameters = luaType.slice(start, end);
  return {
    parameters: parameters ? splitTopLevel(parameters, ',') : [],
    returns: luaType.slice(end + 1).replace(/^: /, '')
  };
}

/** Counts the brackets that are open after each character. */
function toBracketDepths(text) {
  let depth = 0;
  return text.split('').map((character) => {
    if ('(<'.includes(character)) depth++;
    if (')>'.includes(character)) depth--;
    return depth;
  });
}

function toCallbackParameter(parameter) {
  const separator = parameter.indexOf(':');
  const name = parameter.slice(0, separator);
  const type = toTypeScript(parameter.slice(separator + 1).trim());
  return name === '...' ? `...args: ${type}[]` : `${name}: ${type}`;
}

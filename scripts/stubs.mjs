import { takeLuaType } from './lua-types.mjs';

/**
 * Parses the functions of an AmericasM LuaLS stub file.
 * Each function follows its comment lines: `--- [side] Description`, `---@param`, `---@return`.
 */
export function parseStubs(content) {
  const functions = [];
  let comments = [];

  for (const line of content.split(/\r?\n/)) {
    if (line.startsWith('---')) {
      comments.push(line.slice(3));
      continue;
    }
    const name = line.match(/^function (\w+)\(/)?.[1];
    if (name) functions.push(parseFunction(name, comments));
    comments = [];
  }

  return functions;
}

function parseFunction(name, comments) {
  const [, side, description] =
    comments.map((comment) => comment.match(/^ \[(\w+)\] (.*)$/)).find(Boolean) ?? [];
  if (!side) throw new Error(`No side for ${name}`);

  const parameters = comments
    .filter((comment) => comment.startsWith('@param '))
    .map((comment) => {
      const [, parameterName, optional, rest] = comment.match(/^@param (\w+|\.\.\.)(\??) (.*)$/);
      const luaType = takeLuaType(rest);
      return {
        name: parameterName,
        isRest: parameterName === '...',
        isOptional: optional === '?' || luaType.endsWith('?'),
        luaType: luaType.replace(/\?$/, ''),
        description: rest.slice(luaType.length).trim()
      };
    });
  // Several return values share one line or have a line each.
  const returns = comments
    .filter((comment) => comment.startsWith('@return '))
    .map((comment) => comment.slice('@return '.length))
    .join(', ');

  return { name, side, description, parameters, returns };
}

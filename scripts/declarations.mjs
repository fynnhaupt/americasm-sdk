import { toReturnType, toTypeScript } from './lua-types.mjs';

/** Writes the declaration of a parsed function, with the types of its override if it has one. */
export function toDeclaration(luaFunction, override = {}) {
  const signatures = override.signatures ?? [toSignature(luaFunction, override)];
  const documentation = toDocumentation(luaFunction);
  return signatures
    .map((signature) => `${documentation}\ndeclare function ${luaFunction.name}${signature};`)
    .join('\n');
}

function toSignature({ name, parameters, returns }, override) {
  const unknown = Object.keys(override.parameters ?? {}).filter(
    (key) => !parameters.some((parameter) => parameter.name === key)
  );
  if (unknown.length > 0) throw new Error(`${name} has no parameter ${unknown.join(', ')}`);

  const items = parameters.map((parameter, index) => {
    const type = override.parameters?.[parameter.name] ?? toTypeScript(parameter.luaType);
    if (parameter.name === '...') return `...args: ${type}[]`;

    // TypeScript allows `?` only when every later parameter can be left out too.
    const canBeLeftOut = parameters
      .slice(index)
      .every((later) => later.isOptional || later.name === '...');
    if (canBeLeftOut) return `${parameter.name}?: ${type}`;
    return `${parameter.name}: ${type}${parameter.isOptional ? ' | undefined' : ''}`;
  });
  const returnType = override.returns ?? (returns ? toReturnType(returns) : 'void');

  return `(${['this: void', ...items].join(', ')}): ${returnType}`;
}

function toDocumentation({ description, parameters }) {
  const lines = [
    description,
    ...parameters
      .filter((parameter) => parameter.description)
      .map(
        (parameter) =>
          `@param ${parameter.name === '...' ? 'args' : parameter.name} - ${parameter.description}`
      )
  ];
  return ['/**', ...lines.map((line) => ` * ${line.replaceAll('*/', '*\\/')}`), ' */'].join('\n');
}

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
  const unmatchedNames = Object.keys(override.parameters ?? {}).filter(
    (key) => !parameters.some((parameter) => parameter.name === key)
  );
  if (unmatchedNames.length > 0)
    throw new Error(`${name} has no parameter ${unmatchedNames.join(', ')}`);

  const items = parameters.map((parameter, index) => {
    const type = override.parameters?.[parameter.name] ?? toTypeScript(parameter.luaType);
    if (parameter.isRest) return `...args: ${type}[]`;

    // TypeScript allows `?` only when every later parameter can be left out too.
    const isOmittable = parameters.slice(index).every((later) => later.isOptional || later.isRest);
    if (isOmittable) return `${parameter.name}?: ${type}`;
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
          `@param ${parameter.isRest ? 'args' : parameter.name} - ${parameter.description}`
      )
  ];
  return ['/**', ...lines.map((line) => ` * ${line.replaceAll('*/', '*\\/')}`), ' */'].join('\n');
}

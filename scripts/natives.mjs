/**
 * Lists every way to call a native. The stubs spell a vector parameter as three numbers (`x`, `y`,
 * `z`, then `x2`, `y2`, `z2`), but each one can also be a single vector.
 */
export function toVectorForms(native) {
  const returns = native.returns.replaceAll('vector3', 'AmericasmVector3');
  return toParameterForms(native.parameters).map((parameters) => ({
    ...native,
    parameters,
    returns
  }));
}

function toParameterForms(parameters) {
  if (parameters.length === 0) return [[]];

  const [first, ...rest] = parameters;
  const forms = toParameterForms(rest).map((form) => [first, ...form]);
  const suffix = first.name.match(/^x(\d*)$/)?.[1];
  if (suffix === undefined) return forms;

  const names = parameters.slice(0, 3).map(({ name }) => name);
  if (names.join() !== `x${suffix},y${suffix},z${suffix}`) {
    throw new Error(`Not a vector: ${names.join(', ')}`);
  }

  const position = { ...first, name: `position${suffix}`, luaType: 'vector3' };
  return [...forms, ...toParameterForms(parameters.slice(3)).map((form) => [position, ...form])];
}

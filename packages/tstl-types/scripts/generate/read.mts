// Reads sdk.json and sdk.schema.json, and checks the one against the other.

import { Ajv2020 } from 'ajv/dist/2020.js';
import type { ErrorObject } from 'ajv/dist/2020.js';
import type { Sdk } from './sdk.mts';

/** The `schemaVersion` this generator was written for. */
const knownSchemaVersion = 1;

/** The number of schema errors that a message lists. */
const shownErrors = 5;

function parse(text: string, name: string): unknown {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`${name} is not valid JSON: ${(error as Error).message}`, { cause: error });
  }
}

const isAtOrIn = (path: string, folder: string) => path === folder || path.startsWith(`${folder}/`);

/** The value at a JSON pointer, and the name of the closest thing around it that has one. */
function locate(sdk: unknown, pointer: string): { value: unknown; owner?: string } {
  let value = sdk;
  let owner: string | undefined;
  for (const part of pointer.split('/').slice(1)) {
    const { name } = value as { name?: unknown };
    if (typeof name === 'string' && name !== '') owner = name;
    value = (value as Record<string, unknown>)[part.replaceAll('~1', '/').replaceAll('~0', '~')];
  }
  return { value, owner };
}

/**
 * One line for each cause. For a value that has none of several forms, the validator lists what each
 * form lacks, for every value around it as well; only the innermost value says what is wrong.
 */
function describeErrors(sdk: unknown, errors: ErrorObject[]): string[] {
  const formless = [
    ...new Set(errors.filter(({ keyword }) => keyword === 'oneOf').map((one) => one.instancePath))
  ];
  const innermost = formless.filter(
    (path) => !formless.some((other) => other !== path && isAtOrIn(other, path))
  );
  const within = (owner: string | undefined) => (owner === undefined ? '' : ` in ${owner}`);
  return [
    ...innermost.map((path) => {
      const { value, owner } = locate(sdk, path);
      const { kind, name } = (value ?? {}) as { kind?: unknown; name?: unknown };
      const shown = kind === undefined ? value : { kind, ...(name === undefined ? {} : { name }) };
      return `${path}${within(owner)} has no form that the schema knows: ${JSON.stringify(shown)}`;
    }),
    ...errors
      .filter(
        ({ instancePath }) =>
          !innermost.some((path) => isAtOrIn(instancePath, path) || isAtOrIn(path, instancePath))
      )
      .map(
        ({ instancePath, message }) =>
          `${instancePath || '/'}${within(locate(sdk, instancePath).owner)} ${message}`
      )
  ];
}

/** The text of the two files as an SDK object. Throws when it isn't one this generator knows. */
export function readSdk(sdkText: string, schemaText: string): Sdk {
  const sdk = parse(sdkText, 'sdk.json') as Partial<Sdk> | null;
  const schema = parse(schemaText, 'sdk.schema.json') as object;

  if (sdk?.schemaVersion !== knownSchemaVersion) {
    throw new Error(
      `sdk.json has schemaVersion ${JSON.stringify(sdk?.schemaVersion)}, but the generator only knows ${knownSchemaVersion}. Adapt the generator to the new layout first.`
    );
  }

  // `strict` rejects schemas for their style, which is AmericasM's business.
  const validate = new Ajv2020({ strict: false, validateFormats: false }).compile(schema);
  if (!validate(sdk)) {
    const lines = describeErrors(sdk, validate.errors ?? []).slice(0, shownErrors);
    throw new Error(
      `sdk.json breaks its schema, sdk.schema.json:\n${lines.map((line) => `  ${line}\n`).join('')}`.trimEnd()
    );
  }
  return sdk as Sdk;
}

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

/** The number of characters of a value that a message shows. */
const shownCharacters = 200;

function shorten(value: unknown): string {
  const text = JSON.stringify(value) ?? 'undefined';
  return text.length > shownCharacters ? `${text.slice(0, shownCharacters)}…` : text;
}

/**
 * What keeps the value at `path` from the form that is closest to it. Undefined when the schema
 * knows no form of its kind.
 */
function findClosestForm(errors: ErrorObject[], path: string): ErrorObject[] | undefined {
  const byForm = Map.groupBy(
    errors.filter(
      ({ keyword, instancePath }) => keyword !== 'oneOf' && isAtOrIn(instancePath, path)
    ),
    ({ schemaPath }) => /^.*\/oneOf\/\d+/.exec(schemaPath)?.[0]
  );
  byForm.delete(undefined);
  const countOwn = (form: ErrorObject[]) =>
    form.filter(({ instancePath }) => instancePath === path).length;
  return [...byForm.values()]
    .filter((form) => !form.some(({ instancePath }) => instancePath === `${path}/kind`))
    .sort((a, b) => countOwn(a) - countOwn(b))[0];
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
  const describeError = ({ instancePath, message, params }: ErrorObject) => {
    const property = params.additionalProperty as string | undefined;
    const named = property === undefined ? '' : ` such as "${property}"`;
    return `${instancePath || '/'}${within(locate(sdk, instancePath).owner)} ${message}${named}`;
  };
  return [
    ...innermost.flatMap((path) => {
      const { value, owner } = locate(sdk, path);
      const { kind } = (value ?? {}) as { kind?: unknown };
      const closest = kind === undefined ? undefined : findClosestForm(errors, path);
      return (
        closest?.map(describeError) ??
        `${path}${within(owner)} has no form that the schema knows: ${shorten(value)}`
      );
    }),
    ...errors
      .filter(
        ({ instancePath }) =>
          !innermost.some((path) => isAtOrIn(instancePath, path) || isAtOrIn(path, instancePath))
      )
      .map(describeError)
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
  const validate = new Ajv2020({ strict: false, validateFormats: false, allErrors: true }).compile(
    schema
  );
  if (!validate(sdk)) {
    const lines = describeErrors(sdk, validate.errors ?? []).slice(0, shownErrors);
    throw new Error(
      `sdk.json breaks its schema, sdk.schema.json:\n${lines.map((line) => `  ${line}\n`).join('')}`.trimEnd()
    );
  }
  return sdk as Sdk;
}

// Reads sdk.json and sdk.schema.json, and checks the one against the other.

import { Ajv2020 } from 'ajv/dist/2020.js';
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
    const errors = (validate.errors ?? [])
      .slice(0, shownErrors)
      .map((error) => `  ${error.instancePath || '/'} ${error.message}`);
    throw new Error(`sdk.json breaks its schema, sdk.schema.json:\n${errors.join('\n')}`);
  }
  return sdk as Sdk;
}

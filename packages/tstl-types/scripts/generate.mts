/*
 * Writes the declarations of this package from sdk.json and sdk.schema.json at the root of the
 * repository (see docs/decisions/0014-generate-tstl-types-from-sdk-json.md).
 *
 *   pnpm generate            write the files
 *   pnpm generate --check    fail when a file differs from what would be written
 */

import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { run } from './generate/run.mts';

const packageFolder = join(import.meta.dirname, '..');

try {
  const { values } = parseArgs({ options: { check: { type: 'boolean', default: false } } });
  const isCheck = values.check;
  const differences = await run({
    sdkFolder: join(packageFolder, '../..'),
    packageFolder,
    isCheck
  });
  for (const { path, kind } of differences) console.log(`${kind}: ${path}`);
  if (differences.length === 0) console.log('The generated files are up to date.');
  else if (isCheck) {
    console.error(
      'The generated files are out of date. Run `pnpm generate` and commit the result.'
    );
    process.exitCode = 1;
  }
} catch (error) {
  console.error(`Nothing was generated: ${(error as Error).message}`);
  process.exitCode = 1;
}

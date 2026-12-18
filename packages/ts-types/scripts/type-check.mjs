// Checks the package with tsc and ignores one error: `exports` in server/runtime.d.ts clashes
// with its declaration in @types/node, and TypeScript reports that inside @types/node (see
// docs/decisions/0005-type-the-exports-global.md). `skipLibCheck` would hide it too, but it would
// skip every file of this package, because they are all declaration files.

import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const tsc = require.resolve('typescript/bin/tsc');

const isExportsClash = (error) =>
  /[\\/]@types[\\/]node[\\/]/.test(error) &&
  error.includes('error TS2403') &&
  error.includes("Variable 'exports' must be of type");

const result = spawnSync(process.execPath, [tsc, '--noEmit', '--pretty', 'false'], {
  encoding: 'utf8'
});

if (result.error) throw result.error;

// An error starts at the beginning of a line; its further lines are indented.
const errors = result.stdout.split(/\r?\n(?=\S)/).filter((error) => error.trim() !== '');
const otherErrors = errors.filter((error) => !isExportsClash(error));

process.stderr.write(result.stderr);
for (const error of otherErrors) console.error(error.trimEnd());

const hasFailed = result.status !== 0 && (otherErrors.length > 0 || errors.length === 0);
process.exit(hasFailed ? 1 : 0);

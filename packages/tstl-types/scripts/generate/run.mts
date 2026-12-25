// One run of the generator, from the files it reads to the files it writes.

import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { resolveConfig } from 'prettier';
import { checkCore } from './check-core.mts';
import type { Handwritten } from './declarations.mts';
import { exceptions, typeExceptions } from './exceptions.mts';
import type { Difference } from './files.mts';
import { compareFiles, createFiles, writeFiles } from './files.mts';
import { readSdk } from './read.mts';

export interface RunOptions {
  /** The folder with sdk.json and sdk.schema.json. */
  sdkFolder: string;
  packageFolder: string;
  /** Compares the files instead of writing them. */
  isCheck?: boolean;
  handwritten?: Handwritten;
}

async function readCore(packageFolder: string): Promise<Map<string, string>> {
  const folder = join(packageFolder, 'core');
  const names = (await readdir(folder)).filter((name) => name.endsWith('.d.ts')).sort();
  const files = new Map<string, string>();
  for (const name of names) files.set(name, await readFile(join(folder, name), 'utf8'));
  return files;
}

/** Runs the generator, and returns how the files differed. Writes only when nothing threw. */
export async function run({
  sdkFolder,
  packageFolder,
  isCheck = false,
  handwritten = { exceptions, typeExceptions }
}: RunOptions): Promise<Difference[]> {
  const sdk = readSdk(
    await readFile(join(sdkFolder, 'sdk.json'), 'utf8'),
    await readFile(join(sdkFolder, 'sdk.schema.json'), 'utf8')
  );
  checkCore(sdk, await readCore(packageFolder));
  const prettierOptions = (await resolveConfig(join(packageFolder, 'client/index.d.ts'))) ?? {};
  const files = await createFiles(sdk, handwritten, prettierOptions);
  const differences = await compareFiles(packageFolder, files);
  if (!isCheck) await writeFiles(packageFolder, files, differences);
  return differences;
}

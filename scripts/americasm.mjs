import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

/** The AmericasM release the generated types describe. */
export const AMERICASM_TAG = 'v3.2.1-exp.24';

const cacheDirectory = path.resolve(
  import.meta.dirname,
  '../node_modules/.cache/americasm',
  AMERICASM_TAG
);

/** Reads a file of the pinned AmericasM release, downloading it on first use. */
export async function readAmericasmFile(filePath) {
  const cachePath = path.join(cacheDirectory, filePath);
  const cached = await readFile(cachePath, 'utf8').catch(() => undefined);
  if (cached !== undefined) return cached;

  const url = `https://raw.githubusercontent.com/Vonsek/AmericasM/${AMERICASM_TAG}/${filePath}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not download ${url}: HTTP ${response.status}`);

  const content = await response.text();
  await mkdir(path.dirname(cachePath), { recursive: true });
  await writeFile(cachePath, content);
  return content;
}

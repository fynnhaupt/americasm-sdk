import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import { readAmericasmFile } from '../scripts/americasm.mjs';
import { generateFiles } from '../scripts/generate.mjs';

const root = path.resolve(import.meta.dirname, '..');
const readSource = (filePath) => readFile(path.join(root, filePath), 'utf8');

const stubs = await readAmericasmFile('sdk/americasm_natives.lua');

describe('the pinned AmericasM release', () => {
  test.each([
    ['client', 120],
    ['server', 70],
    ['shared', 45]
  ])('declares every scripting function of %s', async (side, count) => {
    // Every function of the stubs follows the comment block that names its side.
    const expected = stubs
      .split(/\r?\n\r?\n/)
      .filter((block) => block.includes(`--- [${side}] `))
      .flatMap((block) => block.match(/(?<=^function )\w+/m) ?? []);
    const source = await readSource(`src/${side}/lua/functions.ts`);
    const declared = source.match(/(?<=^declare function )\w+/gm);

    expect(expected).toHaveLength(count);
    // A function can have several signatures, and AmericasM documents one twice.
    expect(new Set(declared)).toEqual(new Set(expected));
  });

  test('types every built-in event on its side', async () => {
    const declarations = await readAmericasmFile('sdk/americasm.d.ts');
    const events = [...declarations.matchAll(/\/\*\* \[(\w+)\] .*\*\/\r?\n {2}"?([\w:]+)"?: \(/g)];

    expect(events).toHaveLength(26);
    for (const [, side, name] of events) {
      expect(await readSource(`src/${side}/lua/events.ts`)).toMatch(
        new RegExp(`^  '?${name}'?: \\(`, 'm')
      );
    }
  });

  test('matches the committed files', async () => {
    for (const [filePath, content] of Object.entries(await generateFiles())) {
      expect((await readSource(filePath)).replaceAll('\r\n', '\n')).toBe(content);
    }
  });
});

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import { AMERICASM_TAG, readAmericasmFile } from '../scripts/americasm.mjs';
import { generateFiles } from '../scripts/generate.mjs';
import { compile } from './compile.mjs';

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

    for (const entrySide of ['client', 'server', 'shared']) {
      const names = events.filter(([, side]) => side === entrySide).map(([, , name]) => name);
      const script = `const names: (keyof AmericasmBuiltinEvents)[] = ${JSON.stringify(names)};`;
      expect(compile(`${entrySide}/lua`, script).errors).toEqual([]);
    }
  });

  test.each([
    ['server', 61],
    ['shared', 36]
  ])('declares every global that compat installs on %s', async (side, count) => {
    const compat = await readAmericasmFile(`resources/americasm-compat-fivem/${side}/compat.lua`);
    const installed = [...compat.matchAll(/(?:^\s*\{ |installIfMissing\()"(\w+)",/gm)];
    const names = new Set(installed.map(([, name]) => name));
    expect(names.size).toBe(count);

    const script = [...names].map((name) => `print(${name});`).join('\n');
    expect(compile(`${side}/lua/compat`, script).errors).toEqual([]);
  });

  test('is the one the README names', async () => {
    expect(await readSource('README.md')).toContain(`AmericasM \`${AMERICASM_TAG}\``);
  });

  test('matches the committed files', async () => {
    for (const [filePath, content] of Object.entries(await generateFiles())) {
      expect((await readSource(filePath)).replaceAll('\r\n', '\n')).toBe(content);
    }
  });
});

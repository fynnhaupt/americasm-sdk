import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import { AMERICASM_TAG, readAmericasmFile } from '../scripts/americasm.mjs';
import { generateFiles } from '../scripts/generate.mjs';
import { compile } from './compile.mjs';

const root = path.resolve(import.meta.dirname, '..');
const readSource = (filePath) => readFile(path.join(root, filePath), 'utf8');

const readDeclaredNames = async (filePath) =>
  (await readSource(filePath)).match(/(?<=^declare (?:function|const) )\w+/gm);

const findDuplicates = (names) => names.filter((name, index) => names.indexOf(name) !== index);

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
    ['client', 149],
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

  test('declares every named native on client', async () => {
    const natives = await readAmericasmFile('sdk/americasm_named_natives.lua');
    const names = natives.match(/(?<=^function )\w+/gm);
    expect(names).toHaveLength(2114);

    const script = names.map((name) => `print(${name});`).join('\n');
    expect(compile('client/lua/compat', script).errors).toEqual([]);
  });

  test.each([
    ['client', ['functions', 'compat', 'natives']],
    ['server', ['functions', 'compat']]
  ])('declares no global of %s in two files', async (side, files) => {
    const filePaths = [
      'src/shared/lua/functions.ts',
      'src/shared/lua/compat.ts',
      ...files.map((file) => `src/${side}/lua/${file}.ts`)
    ];
    const names = await Promise.all(
      filePaths.map(async (filePath) => [...new Set(await readDeclaredNames(filePath))])
    );

    expect(findDuplicates(names.flat())).toEqual([]);
  });

  test('is the one the README names', async () => {
    expect(await readSource('README.md')).toContain(`AmericasM \`${AMERICASM_TAG}\``);
  });

  // Formatting the natives takes longer than the default limit of 5 seconds in CI.
  test('matches the committed files', { timeout: 60_000 }, async () => {
    for (const [filePath, content] of Object.entries(await generateFiles())) {
      expect((await readSource(filePath)).replaceAll('\r\n', '\n')).toBe(content);
    }
  });
});

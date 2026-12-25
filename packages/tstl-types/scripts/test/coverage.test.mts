import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import ts from 'typescript';
import type { ApiEntry, Sdk, Side } from '../generate/sdk.mts';
import { resolvePointer, sides } from '../generate/sdk.mts';
import { createProject, findErrors, packageEntries } from './project.mts';

const sdk = JSON.parse(
  await readFile(join(import.meta.dirname, '../../../../sdk.json'), 'utf8')
) as Sdk;

/** The entry that users add for what the `api` index lists with this origin. */
const entryOf: Record<string, (side: Side) => string> = {
  lua: (side) => side,
  engine: (side) => side,
  native: (side) => `${side}/compat`,
  compat: (side) => `${side}/compat`,
  export: (side) => `${side}/exports`,
  lib: () => 'lib',
  mysql: () => 'server/mysql'
};

const homeOf = ({ origin, definition }: ApiEntry, side: Side) =>
  // The exports that the MySQL import puts on the resource's own `exports`.
  definition.startsWith('/importExports/') ? 'server/mysql' : entryOf[origin](side);

/** The entry of the side's own globals, which users have next to the other entries. */
const baseOf = (entry: string) => (entry === 'lib' ? 'shared' : entry.split('/')[0]);

// sdk.json lists only the native for these, although the engine's function of the name stays.
const unlisted = ['GetPedMaxStamina', 'GetPedStamina', 'GetStreetNameAtCoord'];

// What `Citizen` is in the JavaScript runtimes, which sdk.json names next to the Lua one.
const typesOfOtherRuntimes = ['NodeCitizen', 'ClientJsCitizen'];

const isInternal = (entry: ApiEntry) =>
  (resolvePointer(sdk, entry.definition) as { internal?: boolean }).internal === true;

const listed = new Map<string, Set<string>>(packageEntries.map((entry) => [entry, new Set()]));
for (const side of sides) {
  for (const entry of sdk.api[side]) {
    if (!isInternal(entry)) listed.get(homeOf(entry, side))!.add(entry.name);
  }
}

/** `exports["shop"]:Buy` as TypeScript writes it. */
const expression = (name: string) => name.replace(/^(exports\["[^"]+"\]):(.+)$/, '$1["$2"]');

for (const entry of packageEntries) {
  test(`${entry} declares every name that the index lists for it`, () => {
    const names = [...listed.get(entry)!].map(expression);
    // The index can have every export by its side, also the ones that both sides share.
    assert.ok(names.length > 0 || entry === 'shared/exports');
    const code = names.map((name) => `void ${name};\n`).join('');
    assert.deepEqual(findErrors([baseOf(entry), entry], { 'main.ts': code }), []);
  });

  test(`${entry} declares no name that the index does not list for scripts that see it`, () => {
    const base = baseOf(entry);
    const visible = new Set([...unlisted, 'exports', '_ENV']);
    const seen = [entry, base, 'shared', `shared/${entry.split('/')[1]}`];
    for (const one of seen) {
      for (const name of listed.get(one) ?? []) visible.add(name.split(/[.:[]/)[0]);
    }
    const program = createProject([entry], { 'main.ts': '' });
    const file = program.getSourceFiles().find(({ fileName }) => fileName.endsWith('main.ts'))!;
    const declared = program
      .getTypeChecker()
      .getSymbolsInScope(file, ts.SymbolFlags.Value)
      .filter((symbol) =>
        symbol.declarations?.some((declaration) => {
          const { fileName } = declaration.getSourceFile();
          return fileName.includes('packages/tstl-types/') && !fileName.includes('node_modules');
        })
      )
      .map(({ name }) => name);
    assert.deepEqual(
      declared.filter((name) => !visible.has(name)),
      []
    );
  });
}

for (const side of sides) {
  test(`AddEventHandler of ${side} scripts knows every event of the side`, () => {
    const events = sdk.events.filter((event) => event.side === side || event.side === 'shared');
    const code = events.map(({ name }) => `'${name}' satisfies keyof AmericasmEvents;\n`).join('');
    assert.deepEqual(findErrors([side], { 'main.ts': code }), []);
  });
}

test('every type that a listed name mentions is declared where the name is', () => {
  const types = new Map(sdk.types.map((type) => [type.name, type]));
  const mentioned = (value: unknown, own: ReadonlySet<string>, found: Set<string>) => {
    if (Array.isArray(value)) value.forEach((one) => mentioned(one, own, found));
    else if (typeof value === 'object' && value !== null) {
      const { kind, name, typeParameters } = value as {
        kind?: string;
        name?: string;
        typeParameters?: { name: string }[];
      };
      const inner = typeParameters
        ? new Set([...own, ...typeParameters.map((parameter) => parameter.name)])
        : own;
      if (kind === 'ref' && name && !inner.has(name) && !found.has(name)) {
        found.add(name);
      }
      Object.values(value).forEach((one) => mentioned(one, inner, found));
    }
  };
  for (const side of sides) {
    const byEntry = new Map<string, Set<string>>();
    for (const entry of sdk.api[side]) {
      if (isInternal(entry)) continue;
      const file = homeOf(entry, side);
      if (!byEntry.has(file)) byEntry.set(file, new Set());
      mentioned(resolvePointer(sdk, entry.definition), new Set(), byEntry.get(file)!);
    }
    for (const [file, names] of byEntry) {
      const generic = (name: string) =>
        types.get(name)?.typeParameters?.some((one) => !one.default);
      const code = [...names]
        .filter((name) => types.has(name) && !generic(name))
        .filter((name) => !typesOfOtherRuntimes.includes(name))
        .map((name) =>
          // `vector3` keeps the name that it has at runtime.
          types.get(name)!.kind === 'builtin' ? name : `Americasm${name.replace(/^Americasm/, '')}`
        )
        .map((name, index) => `type T${index} = ${name};\n`)
        .join('');
      assert.deepEqual(findErrors([baseOf(file), file], { 'main.ts': code }), []);
    }
  }
});

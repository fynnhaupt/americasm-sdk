import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('lists the same entries in exports and typesVersions', () => {
  const exported = Object.entries(packageJson.exports).map(([entry, { types }]) => [
    entry.slice(2),
    [types]
  ]);

  expect(packageJson.typesVersions['*']).toEqual(Object.fromEntries(exported));
});

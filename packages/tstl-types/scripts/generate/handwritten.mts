// Finds the types that the package declares by hand, so no generated one takes their name.

import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import ts from 'typescript';
import { isGenerated } from './files.mts';

const folders = ['client', 'server', 'shared', 'core'];

/** The interfaces and type aliases of the handwritten files, by name, with the file. */
export async function readTypeNames(packageFolder: string): Promise<Map<string, string>> {
  const names = new Map<string, string>();
  for (const folder of folders) {
    const files = await readdir(join(packageFolder, folder)).catch((): string[] => []);
    for (const file of files.filter((name) => name.endsWith('.d.ts')).sort()) {
      const path = `${folder}/${file}`;
      const content = await readFile(join(packageFolder, path), 'utf8');
      if (isGenerated(content)) continue;
      for (const statement of ts.createSourceFile(path, content, ts.ScriptTarget.Latest)
        .statements) {
        if (ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) {
          names.set(statement.name.text, path);
        }
      }
    }
  }
  return names;
}

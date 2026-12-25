// Compares the names that `core/` declares by hand with the ones that the sandbox has.

import ts from 'typescript';
import type { Sdk } from './sdk.mts';
import { sides } from './sdk.mts';

// Lua's name for the table of globals; the sandbox can't leave it out, so sdk.json doesn't list it.
const languageNames = new Set(['_ENV']);

/** The functions and values that the files declare, with the members of namespaces by their path. */
function declaredNames(files: Map<string, string>): Set<string> {
  const names = new Set<string>();
  const visit = (statements: readonly ts.Statement[], prefix: string) => {
    for (const statement of statements) {
      if (ts.isFunctionDeclaration(statement) && statement.name) {
        names.add(prefix + statement.name.text);
      } else if (ts.isVariableStatement(statement)) {
        for (const { name } of statement.declarationList.declarations) {
          if (ts.isIdentifier(name)) names.add(prefix + name.text);
        }
      } else if (ts.isModuleDeclaration(statement) && statement.body) {
        if (ts.isModuleBlock(statement.body)) {
          visit(statement.body.statements, `${prefix}${statement.name.text}.`);
        }
      }
    }
  };
  for (const [path, content] of files) {
    visit(ts.createSourceFile(path, content, ts.ScriptTarget.Latest).statements, '');
  }
  return names;
}

/** The names of the standard library that the sandbox has, the ones AmericasM adds included. */
function sandboxNames(sdk: Sdk): Set<string> {
  const names = new Set<string>();
  const libraries = new Set<string>();
  for (const { library, members } of sdk.luaRuntime.libraries) {
    libraries.add(library);
    for (const { name, available } of members) {
      if (available) names.add(library === 'base' ? name : `${library}.${name}`);
    }
  }
  for (const side of sides) {
    for (const { name, origin } of sdk.api[side]) {
      // What a resource adds to a library, such as compat, is declared in the entry of that resource.
      const isOfLibrary = name.includes('.') && libraries.has(name.split('.')[0]);
      if (origin === 'lua' || (origin === 'engine' && isOfLibrary)) {
        names.add(name);
      }
    }
  }
  return names;
}

/** Throws when `core/` lacks a name of the sandbox or declares one that it doesn't have. */
export function checkCore(sdk: Sdk, files: Map<string, string>): void {
  const declared = declaredNames(files);
  const available = sandboxNames(sdk);
  const missing = [...available].filter((name) => !declared.has(name)).sort();
  const extra = [...declared].filter((name) => !available.has(name) && !languageNames.has(name));
  if (missing.length === 0 && extra.length === 0) return;
  throw new Error(
    [
      "core/ doesn't declare the standard library as the sandbox in sdk.json has it. Change it by hand:",
      ...(missing.length > 0 ? [`  missing: ${missing.join(', ')}`] : []),
      ...(extra.length > 0 ? [`  not in the sandbox: ${extra.sort().join(', ')}`] : [])
    ].join('\n')
  );
}

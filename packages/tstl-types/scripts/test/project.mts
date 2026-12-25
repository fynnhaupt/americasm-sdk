// Compiles a small project against the entries of the package, as a user's project would.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as tstl from 'typescript-to-lua';
import ts from 'typescript';

const packageFolder = join(import.meta.dirname, '../..').replaceAll('\\', '/');
const manifest = JSON.parse(readFileSync(join(packageFolder, 'package.json'), 'utf8')) as {
  exports: Record<string, { types: string }>;
};

/** The entries that users add to `types`, such as `client/compat`. */
export const packageEntries = Object.keys(manifest.exports).map((name) => name.slice('./'.length));

const options: tstl.CompilerOptions = {
  target: ts.ScriptTarget.ESNext,
  lib: ['lib.esnext.d.ts'],
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  types: [],
  skipLibCheck: false,
  luaTarget: tstl.LuaTarget.Lua54,
  luaLibImport: tstl.LuaLibImportKind.Inline,
  noHeader: true
};

const sourceFiles = new Map<string, ts.SourceFile | undefined>();

/** A program of these files, by name, and the entries; the files exist only in memory. */
export function createProject(entries: string[], files: Record<string, string>): ts.Program {
  const own = new Map(
    Object.entries(files).map(([name, text]) => [`${packageFolder}/${name}`, text])
  );
  const host = ts.createCompilerHost(options);
  const readSource = host.getSourceFile.bind(host);
  host.getSourceFile = (path, languageVersion) => {
    const text = own.get(path);
    if (text !== undefined) return ts.createSourceFile(path, text, languageVersion, true);
    if (!sourceFiles.has(path)) sourceFiles.set(path, readSource(path, languageVersion));
    return sourceFiles.get(path);
  };
  const exists = host.fileExists.bind(host);
  host.fileExists = (path) => own.has(path) || exists(path);
  const roots = entries.map((name) => {
    const path = manifest.exports[`./${name}`]?.types;
    if (!path) throw new Error(`The package has no entry ${name}`);
    return join(packageFolder, path).replaceAll('\\', '/');
  });
  return ts.createProgram([...roots, ...own.keys()], options, host);
}

/** What TypeScript reports for the project, each with the line it is about. */
export function findErrors(entries: string[], files: Record<string, string>): string[] {
  return ts.getPreEmitDiagnostics(createProject(entries, files)).map((diagnostic) => {
    const { file, start = 0 } = diagnostic;
    const text = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    if (!file) return text;
    const line = file.text.slice(0, start).split('\n').length - 1;
    return `${file.fileName.split('/').pop()}: ${file.text.split('\n')[line].trim()}: ${text}`;
  });
}

/** The Lua that TypeScriptToLua makes of `code`, a script that TypeScript has nothing against. */
export function compileToLua(entries: string[], code: string): string {
  const program = createProject(entries, { 'main.ts': code });
  let lua = '';
  const { diagnostics } = new tstl.Transpiler().emit({
    program,
    writeFile: (path, text) => {
      if (path.endsWith('.lua')) lua += text;
    }
  });
  const errors = [...ts.getPreEmitDiagnostics(program), ...diagnostics];
  if (errors.length > 0) {
    throw new Error(
      errors.map((one) => ts.flattenDiagnosticMessageText(one.messageText, '\n')).join('\n')
    );
  }
  return lua.trim();
}

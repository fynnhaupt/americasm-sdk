import { readFileSync } from 'node:fs';
import path from 'node:path';
import * as tstl from 'typescript-to-lua';
import ts from 'typescript';

const root = path.resolve(import.meta.dirname, '..');
const packageJson = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));

/** Compiles a script the way a consumer does, with one entry of the built package in `types`. */
export function compile(entry, script) {
  const fileName = path.join(root, 'script.ts').replaceAll('\\', '/');
  const options = {
    target: ts.ScriptTarget.ESNext,
    lib: ['lib.esnext.d.ts'],
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true,
    types: [path.join(root, packageJson.exports[`./${entry}`].types)],
    luaTarget: tstl.LuaTarget.Lua54,
    luaLibImport: tstl.LuaLibImportKind.Inline,
    noHeader: true
  };

  const host = ts.createCompilerHost(options);
  const { fileExists, getSourceFile } = host;
  host.fileExists = (name) => name === fileName || fileExists(name);
  host.getSourceFile = (name, ...rest) =>
    name === fileName
      ? ts.createSourceFile(name, script, ts.ScriptTarget.ESNext, true)
      : getSourceFile(name, ...rest);

  const program = ts.createProgram([fileName], options, host);
  let lua = '';
  const { diagnostics } = new tstl.Transpiler().emit({
    program,
    writeFile: (_name, content) => (lua = content)
  });

  return {
    errors: [...ts.getPreEmitDiagnostics(program), ...diagnostics].map(({ messageText }) =>
      ts.flattenDiagnosticMessageText(messageText, '\n')
    ),
    lua: lua.trim()
  };
}

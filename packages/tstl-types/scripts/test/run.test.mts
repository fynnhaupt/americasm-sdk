import assert from 'node:assert/strict';
import { chmod, cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { TestContext } from 'node:test';
import { test } from 'node:test';
import { run } from '../generate/run.mts';
import type { Sdk, TypeExpr } from '../generate/sdk.mts';

const packageFolder = join(import.meta.dirname, '../..');
const sdkText = await readFile(join(packageFolder, '../../sdk.json'), 'utf8');
const schemaText = await readFile(join(packageFolder, '../../sdk.schema.json'), 'utf8');

/** A copy of the SDK files and the package in a folder of its own, with changes for the test. */
async function prepare(
  context: TestContext,
  { change, schema = schemaText }: { change?: (sdk: Sdk) => void; schema?: string } = {}
) {
  const folder = await mkdtemp(join(tmpdir(), 'tstl-types-'));
  context.after(() => rm(folder, { recursive: true }));
  let text = sdkText;
  if (change) {
    const sdk = JSON.parse(sdkText) as Sdk;
    change(sdk);
    text = JSON.stringify(sdk);
  }
  await writeFile(join(folder, 'sdk.json'), text);
  await writeFile(join(folder, 'sdk.schema.json'), schema);
  const copy = join(folder, 'package');
  await cp(join(packageFolder, 'core'), join(copy, 'core'), { recursive: true });
  await mkdir(join(copy, 'shared'));
  await writeFile(join(copy, 'shared/functions.d.ts'), 'from the last run');
  return { sdkFolder: folder, packageFolder: copy };
}

/** The content of every file in the folder. */
async function snapshot(folder: string): Promise<Record<string, string>> {
  const files: Record<string, string> = {};
  for (const entry of await readdir(folder, { recursive: true, withFileTypes: true })) {
    const path = join(entry.parentPath, entry.name);
    if (entry.isFile()) files[path] = await readFile(path, 'utf8');
  }
  return files;
}

/** Runs the generator, which has to fail with this message and leave every file as it was. */
async function assertStops(
  folders: { sdkFolder: string; packageFolder: string },
  message: RegExp
): Promise<void> {
  const before = await snapshot(folders.packageFolder);
  await assert.rejects(run(folders), message);
  assert.deepEqual(await snapshot(folders.packageFolder), before);
}

const functionNamed = (sdk: Sdk, name: string) => sdk.functions.find((one) => one.name === name)!;

test('a run writes the files, and the next one finds nothing to change', async (context) => {
  const folders = await prepare(context);
  const first = await run(folders);
  assert.deepEqual(
    first.find(({ path }) => path === 'shared/functions.d.ts'),
    { path: 'shared/functions.d.ts', kind: 'changed' }
  );
  const written = await snapshot(folders.packageFolder);
  assert.deepEqual(await run(folders), []);
  assert.deepEqual(await snapshot(folders.packageFolder), written);
});

test('the check reports the files that differ and leaves them', async (context) => {
  const folders = await prepare(context);
  await run(folders);
  await writeFile(join(folders.packageFolder, 'client/events.d.ts'), 'edited by hand');
  await rm(join(folders.packageFolder, 'client/types.d.ts'));
  const before = await snapshot(folders.packageFolder);
  assert.deepEqual(await run({ ...folders, isCheck: true }), [
    { path: 'client/types.d.ts', kind: 'missing' },
    { path: 'client/events.d.ts', kind: 'changed' }
  ]);
  assert.deepEqual(await snapshot(folders.packageFolder), before);
});

test('a generated file that nothing writes any more is reported and removed', async (context) => {
  const folders = await prepare(context);
  await run(folders);
  const generated = await readFile(join(folders.packageFolder, 'client/types.d.ts'), 'utf8');
  await writeFile(join(folders.packageFolder, 'client/old.d.ts'), generated);
  await writeFile(join(folders.packageFolder, 'client/mine.d.ts'), '// Written by hand.\n');
  const stale = [{ path: 'client/old.d.ts', kind: 'stale' }];
  assert.deepEqual(await run({ ...folders, isCheck: true }), stale);
  assert.deepEqual(await run(folders), stale);
  const names = await readdir(join(folders.packageFolder, 'client'));
  assert.ok(!names.includes('old.d.ts'));
  assert.ok(names.includes('mine.d.ts'));
});

test('an sdk.json that breaks its schema stops the run', async (context) => {
  const change = (sdk: Sdk) => {
    (sdk.functions[0] as { name: unknown }).name = 5;
  };
  await assertStops(
    await prepare(context, { change }),
    /sdk\.json breaks its schema[^]*\/functions\/0\/name must be string/
  );
});

test('an unknown schemaVersion stops the run', async (context) => {
  const change = (sdk: Sdk) => {
    sdk.schemaVersion = 2;
  };
  await assertStops(await prepare(context, { change }), /schemaVersion 2, but .* only knows 1/);
});

test('an unknown type form stops the run, with the name of what has it', async (context) => {
  const change = (sdk: Sdk) => {
    const type = { kind: 'conditional' } as unknown as TypeExpr;
    functionNamed(sdk, 'GetPlayerName').returnValues[0].typeExpr = type;
  };
  await assertStops(
    // A newer schema could allow the form.
    await prepare(context, { change, schema: '{}' }),
    /GetPlayerName: Unknown type form "conditional"/
  );
});

test('an unknown type form that the schema refuses is named, with what has it', async (context) => {
  const change = (sdk: Sdk) => {
    const type = { kind: 'conditional' } as unknown as TypeExpr;
    functionNamed(sdk, 'GetPlayerName').returnValues[0].typeExpr = type;
  };
  await assertStops(
    await prepare(context, { change }),
    /typeExpr in GetPlayerName has no form that the schema knows: \{"kind":"conditional"\}$/
  );
});

test('a known type form with an extra property names the property', async (context) => {
  const change = (sdk: Sdk) => {
    const type = { kind: 'ref', name: 'Notice', nullable: true } as TypeExpr;
    functionNamed(sdk, 'GetPlayerName').returnValues[0].typeExpr = type;
  };
  await assertStops(
    await prepare(context, { change }),
    /schema\.json:\n {2}\S+\/typeExpr in GetPlayerName must NOT have additional properties such as "nullable"$/
  );
});

test('a known type form that lacks something inside says what and where', async (context) => {
  const change = (sdk: Sdk) => {
    const type = {
      kind: 'function',
      params: [{ name: 'value', optional: false, variadic: false }],
      returns: []
    } as unknown as TypeExpr;
    functionNamed(sdk, 'GetPlayerName').returnValues[0].typeExpr = type;
  };
  await assertStops(
    await prepare(context, { change }),
    /schema\.json:\n {2}\S+\/typeExpr\/params\/0 in GetPlayerName must have required property 'type'$/
  );
});

test('an unknown kind of a type stops the run', async (context) => {
  const change = (sdk: Sdk) => {
    const notice = sdk.types.find(({ name }) => name === 'Notice')!;
    (notice as { kind: string }).kind = 'class';
  };
  await assertStops(
    await prepare(context, { change, schema: '{}' }),
    /The type Notice has the unknown kind "class"/
  );
});

test('a new type with the name of a handwritten one stops the run', async (context) => {
  const change = (sdk: Sdk) => {
    const notice = sdk.types.find(({ name }) => name === 'Notice')!;
    sdk.types.push({ ...notice, name: 'SharedEvents' });
  };
  const folders = await prepare(context, { change });
  await cp(
    join(packageFolder, 'shared/mergeable.d.ts'),
    join(folders.packageFolder, 'shared/mergeable.d.ts')
  );
  await assertStops(
    folders,
    /type SharedEvents is named AmericasmSharedEvents, which shared\/mergeable\.d\.ts declares by hand/
  );
});

test('a file that cannot be written is not reported as if nothing was', async (context) => {
  const folders = await prepare(context);
  // A folder in the place of the file fails on every system.
  await mkdir(join(folders.packageFolder, 'client'));
  await run(folders);
  const path = join(folders.packageFolder, 'client/compat.d.ts');
  await writeFile(join(folders.packageFolder, 'shared/types.d.ts'), 'old');
  await writeFile(path, 'old');
  await chmod(path, 0o444);
  await assert.rejects(run(folders), /^Error: Only 1 of 2 files were written: .*\nFix the cause/);
  await chmod(path, 0o644);
});

test('a function declared by hand that sdk.json no longer has stops the run', async (context) => {
  const change = (sdk: Sdk) => {
    sdk.api.client = sdk.api.client.filter(({ name }) => name !== 'SendNUIMessage');
  };
  await assertStops(
    await prepare(context, { change }),
    /SendNUIMessage is declared by hand in client\/mergeable\.d\.ts, but the api index/
  );
});

test('a changed signature of a function declared by hand stops the run', async (context) => {
  const change = (sdk: Sdk) => {
    functionNamed(sdk, 'RegisterNUICallback').params[0].optional = true;
  };
  await assertStops(
    await prepare(context, { change }),
    /RegisterNUICallback is declared by hand .* signature in sdk\.json has changed/
  );
});

test('members of a global declared by hand that no interface takes stop the run', async (context) => {
  const change = (sdk: Sdk) => {
    const listed = sdk.api.shared.find(({ name }) => name === 'GlobalState.set')!;
    sdk.api.shared.push({ ...listed, name: 'AddEventHandler.set' });
  };
  await assertStops(
    await prepare(context, { change }),
    /AddEventHandler is declared by hand .* gives it members/
  );
});

test('a new description of a function declared by hand does not stop the run', async (context) => {
  const change = (sdk: Sdk) => {
    functionNamed(sdk, 'RegisterNUICallback').params[0].description = 'Another text.';
  };
  await run(await prepare(context, { change }));
});

test('a changed type that is declared by hand stops the run', async (context) => {
  const change = (sdk: Sdk) => {
    const handle = sdk.types.find(({ name }) => name === 'NativeHandle')!;
    handle.fields = [
      {
        name: 'id',
        description: '',
        optional: false,
        typeExpr: { kind: 'primitive', name: 'integer' },
        ...{ type: 'integer' }
      }
    ];
  };
  await assertStops(
    await prepare(context, { change }),
    /NativeHandle is declared by hand in shared\/handles\.d\.ts/
  );
});

test('a name of the sandbox that core lacks stops the run', async (context) => {
  const folders = await prepare(context);
  const path = join(folders.packageFolder, 'core/utf8.d.ts');
  await writeFile(
    path,
    (await readFile(path, 'utf8')).replace('function codepoint(', 'function x(')
  );
  await assertStops(folders, /missing: utf8\.codepoint\n {2}not in the sandbox: utf8\.x/);
});

test('what a resource adds to a library is not asked of core', async (context) => {
  const change = (sdk: Sdk) => {
    const find = sdk.api.shared.find(({ name }) => name === 'json.encode')!;
    sdk.api.shared.push({ ...find, name: 'string.encode', origin: 'compat' });
  };
  const folders = await prepare(context, { change });
  await run(folders);
  const compat = await readFile(join(folders.packageFolder, 'shared/compat.d.ts'), 'utf8');
  assert.match(compat, /declare namespace string \{[^]*function encode\(/);
});

test('a name of core that the sandbox lacks stops the run', async (context) => {
  const change = (sdk: Sdk) => {
    const math = sdk.luaRuntime.libraries.find(({ library }) => library === 'math')!;
    math.members = math.members.filter(({ name }) => name !== 'floor');
    sdk.api.shared = sdk.api.shared.filter(({ name }) => name !== 'math.floor');
  };
  await assertStops(await prepare(context, { change }), /not in the sandbox: math\.floor/);
});

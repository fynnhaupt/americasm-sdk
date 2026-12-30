import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compileToLua, findErrors, packageEntries } from './project.mts';

/** The declarations that the README shows, which a project keeps in a `.d.ts` file. */
const declarations = `
interface AmericasmGlobalState extends AmericasmDefineGlobalState<{ weather?: string }> {}

interface AmericasmSharedEvents extends AmericasmDefineEvents<{
  'bank:ready': (this: void) => void;
}> {}
interface AmericasmClientEvents extends AmericasmDefineEvents<{
  'bank:paid': (this: void, amount: number) => void;
}> {}

interface AmericasmSharedExports extends AmericasmDefineExports<{
  shop: { price(this: void, item: string): number };
}> {}
interface AmericasmClientExports extends AmericasmDefineExports<{
  shop: { open(this: void): void };
}> {}
`;
const pageDeclarations = `
interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{
  'shop:buy': { payload: { item: string }; reply: { balance: number } };
}> {}
interface AmericasmNuiMessages extends AmericasmDefineNuiMessages<{
  'hud:update': { speed: number };
  'hud:hide': undefined;
  'tips:show': { text: string };
}> {}
`;

for (const entry of packageEntries) {
  test(`${entry} compiles on its own, checked as a library`, () => {
    assert.deepEqual(findErrors([entry], { 'main.ts': '' }), []);
  });
}

test('every entry of a side compiles next to the others', () => {
  const ofSide = (side: string) =>
    packageEntries.filter((entry) => entry.startsWith(side) || entry === 'lib');
  assert.deepEqual(findErrors(ofSide('client'), {}), []);
  assert.deepEqual(findErrors(ofSide('server'), {}), []);
  assert.deepEqual(findErrors(ofSide('shared'), {}), []);
});

test('a client project with its own events, exports, callbacks and messages compiles', () => {
  const errors = findErrors(['client', 'client/exports', 'client/compat', 'lib'], {
    'project.d.ts': declarations + pageDeclarations,
    'main.ts': `
AddEventHandler('bank:ready', () => {});
AddEventHandler('bank:paid', (amount) => { amount satisfies number; });
AddEventHandler('other:event', (...args: unknown[]) => { print(...args); });

exports('price', (item: string) => item.length);
exports['shop'].price('apple') satisfies number;
exports['shop'].open();
exports['americasm-compat-fivem'].SafeExport('shop', 'open');
exports['americasm-admin'].isPlayerFrozen() satisfies boolean;

RegisterNUICallback('shop:buy', (data, cb) => { cb({ balance: 100 - data.item.length }); });
RegisterNUICallback('shop:other', (data, cb) => { print(data.anything); cb(); });
SendNUIMessage({ type: 'hud:update', data: { speed: 64 } });
SendNUIMessage({ type: 'hud:hide' });
SendLoadingScreenMessage({ type: 'tips:show', data: { text: 'Press F8.' } });
const message: AmericasmNuiMessage = { type: 'hud:update', data: { speed: 64 } };
SendDuiMessage(1, json.encode(message));

GlobalState.weather satisfies string | undefined;
const ped = GetPlayerPedNativeHandle(PlayerId());
if (ped) SetVehicleGear(GetVehiclePedIsUsing(ped, false), 2);
`
  });
  assert.deepEqual(errors, []);
});

test('a server project with compat, vectors and MySQL compiles', () => {
  const errors = findErrors(['server', 'server/exports', 'server/compat', 'server/mysql', 'lib'], {
    'project.d.ts': declarations,
    'main.ts': `
interface Row { name: string }
const id = 1;
const position = vector3(1, 2, 3).add(vec3(0, 0, 1)).multiply(2);
print(json.encode({ x: position.x, flat: position.xy }));
Player(source!).state.set('job', 'police');
MySQL.query('SELECT * FROM users WHERE id = ?', [id], (rows) => print(rows));
exports.oxmysql.query('SELECT * FROM users', [], (rows) => print(rows));
CreateThread(() => {
  const row = MySQL.single.await('SELECT * FROM users WHERE id = ?', [id]);
  print(row);
});
const row: Row = { name: 'Ada' };
TriggerClientEvent('bank:row', -1, row);
SetStateBag('global', 'row', row);
GlobalState.weather = 'rain';
exports['shop'].price('apple') satisfies number;
`
  });
  assert.deepEqual(errors, []);
});

test('a declaration of the wrong shape is reported where it stands', () => {
  const wrong = {
    events: `interface AmericasmClientEvents extends AmericasmDefineEvents<{
  'bank:paid': (amount: number) => void;
}> {}`,
    exports: `interface AmericasmClientExports extends AmericasmDefineExports<{
  shop: { open(): void };
}> {}`,
    callbacks: `interface AmericasmNuiCallbacks extends AmericasmDefineNuiCallbacks<{
  'shop:buy': { paylod: { item: string } };
}> {}`,
    messages: `interface AmericasmNuiMessages extends AmericasmDefineNuiMessages<{
  'hud:update': () => void;
}> {}`,
    state: `interface AmericasmGlobalState extends AmericasmDefineGlobalState<{
  weather: string;
}> {}`
  };
  for (const [name, text] of Object.entries(wrong)) {
    const errors = findErrors(['client'], { 'project.d.ts': text });
    assert.equal(errors.length, 1, name);
    assert.match(errors[0], /^project\.d\.ts/);
  }
});

test('a side does not see what only the other side has', () => {
  const [error, ...rest] = findErrors(['server'], { 'main.ts': 'SendNUIMessage("{}");' });
  assert.match(error, /Cannot find name 'SendNUIMessage'/);
  assert.deepEqual(rest, []);
});

test('functions are called without a self argument, and members of tables with a dot', () => {
  const lua = compileToLua(
    ['client', 'lib'],
    `
Citizen.CreateThread(() => {
  Wait(500);
  lib.notify('Hello');
});
AddEventHandler('chat:x', (text: string) => print(text));
`
  );
  assert.equal(
    lua,
    `Citizen.CreateThread(function()
    Wait(500)
    lib.notify("Hello")
end)
AddEventHandler(
    "chat:x",
    function(text) return print(text) end
)`
  );
});

test('several results are destructured, and tables are read with pairs', () => {
  const lua = compileToLua(
    ['server'],
    `
const [ok, result] = pcall(() => 5);
for (const [key, value] of pairs({ a: 1 })) print(key, value, ok, result);
`
  );
  assert.equal(
    lua,
    `ok, result = pcall(function() return 5 end)
for key, value in pairs({a = 1}) do
    print(key, value, ok, result)
end`
  );
});

test('load gives a function or a message, and the function several results', () => {
  const files = {
    'main.ts': `
const [chunk, message] = load('return 1, 2', 'prices', 't', { print });
if (chunk) {
  const [first, second] = chunk('apple');
  print(first, second);
} else {
  message satisfies string;
}
`
  };
  assert.deepEqual(findErrors(['shared'], files), []);
  assert.match(compileToLua(['shared'], files['main.ts']), /first, second = chunk\("apple"\)/);
});

test('operators of vectors compile to the operators of Lua', () => {
  const lua = compileToLua(
    ['server', 'server/compat'],
    `
const moved = vector3(1, 2, 3).add(vector3(0, 0, 1)).multiply(2);
print(moved.x, moved.negate());
`
  );
  assert.equal(
    lua,
    `moved = (vector3(1, 2, 3) + vector3(0, 0, 1)) * 2
print(moved.x, -moved)`
  );
});

test('methods of an object are called with a colon', () => {
  const lua = compileToLua(['client', 'lib'], 'lib.zones.sphere({ radius: 2 }).remove();');
  assert.equal(lua, 'lib.zones.sphere({radius = 2}):remove()');
});

test('GlobalState.set is there with compat only, next to the keys of the project', () => {
  const files = {
    'project.d.ts': declarations,
    'main.ts': `
GlobalState.set('weather', 'rain', false) satisfies boolean;
GlobalState.weather satisfies string | undefined;
`
  };
  for (const side of ['shared', 'client', 'server']) {
    assert.deepEqual(findErrors([side, `${side}/compat`], files), []);
  }
  // Without compat, it is a key like any other, so its result has no type.
  const code = "const isSet: 'any' = GlobalState.set('weather', 'rain');";
  assert.deepEqual(findErrors(['shared'], { 'main.ts': code }), []);
  assert.equal(findErrors(['shared', 'shared/compat'], { 'main.ts': code }).length, 1);
  assert.equal(
    compileToLua(['shared', 'shared/compat'], "GlobalState.set('weather', 'rain', false);"),
    'GlobalState:set("weather", "rain", false)'
  );
});

test('an export of another resource is called with a dot', () => {
  const lua = compileToLua(
    ['client'],
    `
interface AmericasmSharedExports extends AmericasmDefineExports<{
  shop: { price(this: void, item: string): number };
}> {}
exports['shop'].price('apple');
`
  );
  assert.equal(lua, 'exports.shop.price("apple")');
});

test('the callback of a function with several forms gets its arguments in their places', () => {
  const lua = compileToLua(
    ['server'],
    `
const [id, message] = PerformHttpRequest('u', (status, body, headers, err) => {
  print(status + 1, body, err);
}, 'POST', '{}', { a: 'b' });
const [ok] = PerformHttpRequest('u', 'POST', '{}');
print(id, message, ok);
`
  );
  assert.equal(
    lua,
    `id, message = PerformHttpRequest(
    "u",
    function(status, body, headers, err)
        print(status + 1, body, err)
    end,
    "POST",
    "{}",
    {a = "b"}
)
ok = PerformHttpRequest("u", "POST", "{}")
print(id, message, ok)`
  );
});

test('a function that may return anything takes ones with no, one and several results', () => {
  const lua = compileToLua(
    ['server', 'server/mysql'],
    `
MySQLProtectedRun(() => { print(1); });
MySQLProtectedRun(() => 5);
MySQLProtectedRun(() => $multi(1, 2));
`
  );
  assert.equal(
    lua,
    `MySQLProtectedRun(function()
    print(1)
end)
MySQLProtectedRun(function() return 5 end)
MySQLProtectedRun(function() return 1, 2 end)`
  );
});

test('trailing arguments and values that may be nil can be left out', () => {
  const errors = findErrors(['server', 'server/mysql'], {
    'main.ts': `
SetHttpHandler((request, response) => {
  response.writeHead(200);
  response.send();
});
MySQL.transaction.await([['DELETE FROM a'], ['UPDATE b SET x = ?', [1]]]);
`
  });
  assert.deepEqual(errors, []);
});

test('a function in a free-form table gets its arguments in their places without self', () => {
  const lua = compileToLua(
    ['client', 'lib'],
    `/** @noSelfInFile */
lib.progressBar({ onComplete: (result: unknown) => print(result) });`
  );
  assert.equal(lua, `lib.progressBar({onComplete = function(result) return print(result) end})`);
});

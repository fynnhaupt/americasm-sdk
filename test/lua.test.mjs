import { describe, expect, test } from 'vitest';
import { compile } from './compile.mjs';

describe('shared/lua', () => {
  test('calls functions and callbacks without a self argument', () => {
    const { errors, lua } = compile(
      'shared/lua',
      `
      CreateThread(() => { Wait(500); });
      RegisterCommand('hi', (player, args) => { print(player, args[0]); }, false);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toBe(
      `CreateThread(function()
    Wait(500)
end)
RegisterCommand(
    "hi",
    function(player, args)
        print(player, args[1])
    end,
    false
)`
    );
  });

  test('destructures several return values natively', () => {
    const { errors, lua } = compile(
      'shared/lua',
      `const [x, y, z] = GetPlayerCoords(1);
      print(x, y, z);`
    );

    expect(errors).toEqual([]);
    expect(lua).toBe(`x, y, z = GetPlayerCoords(1)\nprint(x, y, z)`);
  });

  test('registers exports and calls exports of other resources', () => {
    const { errors, lua } = compile(
      'shared/lua',
      `
      interface BankExports { balance(player: number): number }
      interface AmericasmExports { bank: BankExports }
      exports('double', (value: number) => value * 2);
      const balance: number = exports.bank.balance(1);
      exports['my-shop'].open(balance);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toBe(
      `exports(
    "double",
    function(value) return value * 2 end
)
balance = exports.bank:balance(1)
exports["my-shop"]:open(balance)`
    );
  });

  test('reads and writes the global state, source and Citizen', () => {
    const { errors, lua } = compile(
      'shared/lua',
      `GlobalState.round = 2;
      Citizen.Wait(source);`
    );

    expect(errors).toEqual([]);
    expect(lua).toBe(`GlobalState.round = 2\nCitizen.Wait(source)`);
  });

  test('types the handler of a built-in event', () => {
    const script = (type) => `AddEventHandler('onResourceStart', (name: ${type}) => print(name));`;

    expect(compile('shared/lua', script('string')).errors).toEqual([]);
    expect(compile('shared/lua', script('number')).errors).toHaveLength(1);
  });

  test('infers the arguments of a built-in event and accepts any other event', () => {
    const { errors } = compile(
      'shared/lua',
      `
      AddEventHandler('onResourceStart', (name) => print(name.length));
      AddEventHandler('shop:bought', (item: string, count: number) => print(item, count));
      RegisterNetEvent('shop:sold', (item: string) => print(item));
      TriggerEvent('shop:bought', 'cola', 2);
      `
    );

    expect(errors).toEqual([]);
  });

  test.each(["TriggerServerEvent('x');", "TriggerClientEvent('x', 1);"])(
    'rejects the one-sided function in %s',
    (call) => {
      expect(compile('shared/lua', call).errors).toHaveLength(1);
    }
  );
});

describe('client/lua', () => {
  test('includes shared and types client functions', () => {
    const { errors, lua } = compile(
      'client/lua',
      `
      const [isVisible, x, y] = World3dToScreen2d(1, 2, 3);
      const { x: blipX } = GetBlipCoords(AddBlipForCoord(1, 2, 3));
      for (const weapon of GetOwnedWeapons()) print(weapon.label, weapon.held);
      AddEventHandler('onClientResourceStart', (name) => print(name.length));
      print(isVisible, x, y, blipX);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('isVisible, x, y = World3dToScreen2d(1, 2, 3)');
  });

  test('passes out-arguments to a native and reads them back', () => {
    const { errors, lua } = compile(
      'client/lua',
      `const [isFound, height] = InvokeNativeBool('0x1', 1, 2, PointerValueFloat());
      print(isFound, height);`
    );

    expect(errors).toEqual([]);
    expect(lua).toBe(`isFound, height = InvokeNativeBool(
    "0x1",
    1,
    2,
    PointerValueFloat()
)
print(isFound, height)`);
  });

  test('takes a world point as a vector', () => {
    const { errors } = compile(
      'client/lua',
      `const point = { x: 1, y: 2, z: 3 };
      const [isVisible] = World3dToScreen2d(point);
      SetDrawOrigin(point);
      print(isVisible);`
    );

    expect(errors).toEqual([]);
  });

  test('types the handler of photo mode', () => {
    const script = (type) =>
      `AddEventHandler('americasm:photoMode', (isActive: ${type}) => print(isActive));`;

    expect(compile('client/lua', script('boolean')).errors).toEqual([]);
    expect(compile('client/lua', script('string')).errors).toHaveLength(1);
  });

  test('sends a table or a string to NUI, but no function', () => {
    expect(
      compile('client/lua', `SendNUIMessage({ action: 'open' }); SendNUIMessage('{}');`).errors
    ).toEqual([]);
    expect(compile('client/lua', 'SendNUIMessage(() => 1);').errors).toHaveLength(1);
  });

  test('rejects server functions', () => {
    expect(compile('client/lua', `DropPlayer(1, 'bye');`).errors).toEqual([
      "Cannot find name 'DropPlayer'."
    ]);
  });

  test('rejects natives that need compat', () => {
    expect(compile('client/lua', `AddExplosion();`).errors).toEqual([
      "Cannot find name 'AddExplosion'."
    ]);
  });
});

describe('server/lua', () => {
  test('includes shared and types server functions', () => {
    const { errors, lua } = compile(
      'server/lua',
      `
      const id = SpawnServerVehicle('sultan', 1, 2, 3, 0, { plate: 'ABC', locked: true });
      const [balance, problem] = GetPlayerMoney(1, 'cash');
      Wait(0);
      print(id, balance, problem);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('balance, problem = GetPlayerMoney(1, "cash")');
  });

  test('types both forms of PerformHttpRequest', () => {
    const { errors, lua } = compile(
      'server/lua',
      `
      const [id] = PerformHttpRequest('https://a.b', (status, body) => print(status + 1, body), 'GET');
      const [isQueued, message] = PerformHttpRequest('https://a.b', 'POST', '{}');
      print(id, isQueued, message);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('function(status, body) return print(status + 1, body) end');
  });

  test('types the deferrals and the weapon data of server events', () => {
    const { errors, lua } = compile(
      'server/lua',
      `
      AddEventHandler('playerConnecting', (name, setKickReason, deferrals, identity) => {
        deferrals.defer();
        deferrals.update(name.length + identity);
        setKickReason('full');
      });
      AddEventHandler('OnWeaponDrop', (player, data) => print(player, data.ammo + 1));
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('deferrals.defer()');
  });

  test('rejects client functions', () => {
    expect(compile('server/lua', `ShowNotification('hi');`).errors).toEqual([
      "Cannot find name 'ShowNotification'."
    ]);
  });

  test('rejects an unknown option', () => {
    expect(
      compile('server/lua', `SpawnServerVehicle('sultan', 1, 2, 3, 0, { plat: 'ABC' });`).errors
    ).toHaveLength(1);
  });
});

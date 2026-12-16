import { describe, expect, test } from 'vitest';
import { compile } from './compile.mjs';

describe('shared/lua/compat', () => {
  test('includes shared/lua', () => {
    const { errors, lua } = compile('shared/lua/compat', 'Wait(GetGameTimer());');

    expect(errors).toEqual([]);
    expect(lua).toBe('Wait(GetGameTimer())');
  });

  test('turns vector methods into Lua operators', () => {
    const { errors, lua } = compile(
      'shared/lua/compat',
      `
      const start = vector3(1, 2, 3);
      const middle = start.add(vec3(0)).subtract(start).multiply(2).divide(start);
      const distance: number = start.subtract(middle).length();
      print(distance, start.negate(), start === middle, \`\${start}\`);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toBe(
      `start = vector3(1, 2, 3)
middle = (start + vec3(0) - start) * 2 / start
distance = #(start - middle)
print(
    distance,
    -start,
    start == middle,
    tostring(start)
)`
    );
  });

  test('reads vector components by name, index and swizzle', () => {
    const { errors, lua } = compile(
      'shared/lua/compat',
      `
      const position = vector4(1, 2, 3, 90);
      position.x = 5;
      const flat: number = position.xy.yx.x + position[4];
      const point: vector3 = norm(position.xyz);
      print(flat, point);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('flat = position.xy.yx.x + position[4]');
    expect(compile('shared/lua/compat', 'print(vector2(1, 2).z);').errors).toHaveLength(1);
    expect(compile('shared/lua/compat', 'print(vector2(1, 2).xz);').errors).toHaveLength(1);
  });

  test('builds the vector that matches the argument count', () => {
    const { errors } = compile(
      'shared/lua/compat',
      `
      const two: AmericasmVector2 = vec(1, 2);
      const three: AmericasmVector3 = vec(1, 2, 3);
      const four: AmericasmVector4 = vec(1, 2, 3, 4);
      const copy: AmericasmVector3 = vector3({ x: 1, y: 2, z: 3 });
      const pair: AmericasmVector2 = vec({ x: 1, y: 2 });
      print(two, three, four, copy, pair);
      `
    );

    expect(errors).toEqual([]);
    expect(compile('shared/lua/compat', 'print(vec(1, 2).zw);').errors).toHaveLength(1);
  });

  test('calls promises as Lua expects and infers their values', () => {
    const { errors, lua } = compile(
      'shared/lua/compat',
      `
      const pending = promise.new<number>();
      pending.resolve(2);
      const text: string = Citizen.Await(pending.next((value) => \`\${value}\`));
      const [first]: number[] = Citizen.Await(promise.all([pending, 3]));
      print(text, first);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('pending = promise.new()\npending:resolve(2)');
    expect(lua).toContain('Citizen.Await(pending:next(function(value)');
    expect(lua).toContain('promise.all({pending, 3})');
  });

  test('infers the value of a promise from its executor', () => {
    const { errors, lua } = compile(
      'shared/lua/compat',
      `const ready = promise.new<string>((resolve, reject) => {
        resolve('done');
        reject('failed');
      });
      print(ready.state, ready.value);`
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('function(resolve, reject)\n    resolve("done")');
  });

  test('settles a promise without a value', () => {
    const { errors } = compile(
      'shared/lua/compat',
      `const ready = promise.new((resolve) => resolve());
      const other = promise.new();
      other.resolve();
      print(ready, other);`
    );

    expect(errors).toEqual([]);
  });

  test('keeps the type of each promise in a list', () => {
    const { errors } = compile(
      'shared/lua/compat',
      `const all = promise.all([promise.new<number>(), promise.new<string>(), true]);
      const [count, name, isReady] = Citizen.Await(all);
      const texts: [number, string, boolean] = [count + 1, name.trim(), isReady];
      print(texts);`
    );

    expect(errors).toEqual([]);
  });

  test('reads and writes state bags', () => {
    const { errors, lua } = compile(
      'shared/lua/compat',
      `
      const { state } = Player(source);
      state.job = 'medic';
      const isSet: boolean = state.set('rank', 2, false);
      print(isSet, state.get('rank'), state.bagName, Entity(4).state.fuel);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('state.job = "medic"');
    expect(lua).toContain('state:set("rank", 2, false)');
    expect(lua).toContain('Entity(4).state.fuel');
  });

  test('encodes and decodes JSON', () => {
    const { errors, lua } = compile(
      'shared/lua/compat',
      `const saved = json.decode(json.encode({ items: [1] }, { indent: true }));
      print(saved.items);`
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('json.decode(json.encode({items = {1}}, {indent = true}))');
  });

  test('installs the globals', () => {
    const { errors, lua } = compile(
      'shared/lua/compat',
      'for (const name of Compat.InstallGlobals()) print(name);'
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('Compat.InstallGlobals()');
  });

  test('calls the documented members of Compat', () => {
    const { errors, lua } = compile(
      'shared/lua/compat',
      `const [isCalled, result] = Compat.SafeExport('bank', 'balance', 1);
      Compat.CreateThread(() => Compat.Wait(0));
      print(isCalled, result, Compat.PlayerState(1).state.job, Compat.GlobalState.round);`
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('isCalled, result = Compat.SafeExport("bank", "balance", 1)');
  });

  test('rejects the one-sided shims', () => {
    expect(compile('shared/lua/compat', 'print(GetAllVehicles());').errors).toHaveLength(1);
  });
});

describe('client/lua/compat', () => {
  test('includes client/lua and shared/lua/compat', () => {
    const { errors } = compile('client/lua/compat', 'ShowNotification(json.encode({ a: 1 }));');

    expect(errors).toEqual([]);
  });

  test('types the player and entity shims', () => {
    const { errors, lua } = compile(
      'client/lua/compat',
      `
      const ped = PlayerPedId();
      const vehicle = GetVehiclePedIsIn(ped, false);
      const [isFound, ground] = GetGroundZFor_3dCoord(1, 2, 3, false);
      const distance = GetEntityCoords(ped).subtract(GetEntityCoords(vehicle)).length();
      LocalPlayer.state.set('distance', distance, true);
      print(isFound, ground, GetClosestVehicle(GetEntityCoords(ped), 5, 0, 0));
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('isFound, ground = GetGroundZFor_3dCoord(1, 2, 3, false)');
    expect(lua).toContain('distance = #(GetEntityCoords(ped) - GetEntityCoords(vehicle))');
    expect(lua).toContain('LocalPlayer.state:set("distance", distance, true)');
  });

  test('passes positions to natives as numbers or as a vector', () => {
    const { errors, lua } = compile(
      'client/lua/compat',
      `
      AddExplosion(1, 2, 3, 4, 5, true, false, 6);
      AddExplosion(vector3(1, 2, 3), 4, 5, true, false, 6);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('AddExplosion(\n    vector3(1, 2, 3),');
    expect(compile('client/lua/compat', 'AddExplosion(1, 2);').errors).toHaveLength(1);
  });

  test('returns the out parameters of natives after their result', () => {
    const { errors, lua } = compile(
      'client/lua/compat',
      `const [isFound, node, heading] = GetClosestVehicleNodeWithHeading(1, 2, 3, 0, 1, false);
      print(isFound, node.add(1), heading + 1);`
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('isFound, node, heading = GetClosestVehicleNodeWithHeading(');
  });

  test('passes the handles of natives to natives, but not to shims', () => {
    const script = (call) => `declare const handle: AmericasmEntity; ${call}`;

    expect(
      compile(
        'client/lua/compat',
        script(
          `ActivatePhysics(handle);
          ActivatePhysics(PlayerPedId());
          InvokeNative('0x1', handle);`
        )
      ).errors
    ).toEqual([]);
    expect(
      compile('client/lua/compat', script('print(GetEntityHeading(handle));')).errors
    ).toHaveLength(1);
  });

  test('calls server callbacks through Compat', () => {
    const { errors, lua } = compile(
      'client/lua/compat',
      `Compat.Callback.trigger('add', (isAnswered, sum) => print(isAnswered, sum), 1);
      Compat.Callback.trigger('add', (isAnswered: boolean) => print(isAnswered), 1);
      const [isAnswered, sum] = Compat.Callback.await('add', 5000, 1);
      print(isAnswered, sum);`
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('isAnswered, sum = Compat.Callback.await("add", 5000, 1)');
  });

  test('rejects server functions', () => {
    expect(compile('client/lua/compat', `DropPlayer(1, 'bye');`).errors).toHaveLength(1);
  });
});

describe('server/lua/compat', () => {
  test('includes server/lua and shared/lua/compat', () => {
    const { errors } = compile(
      'server/lua/compat',
      `DropPlayer(1, json.encode({ reason: 'bye' }));`
    );

    expect(errors).toEqual([]);
  });

  test('types the player and entity shims', () => {
    const { errors, lua } = compile(
      'server/lua/compat',
      `
      for (const player of GetPlayers()) print(GetPlayerName(player), GetPlayerPed(player));
      const vehicle = CreateVehicle('sultan', 1, 2, 3, 0, true, false);
      const { x } = GetEntityCoords(vehicle);
      const height: number = GetEntityCoords(vehicle).subtract(vector3(x, 0, 0)).z;
      SetVehicleNumberPlateText(vehicle, 'ABC');
      for (const seated of GetAllVehicles()) print(GetPedInVehicleSeat(seated, -1), height);
      `
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('vehicle = CreateVehicle(');
    expect(lua).toContain('GetEntityCoords(vehicle) - vector3(x, 0, 0)');
  });

  test('registers callbacks through Compat', () => {
    const { errors, lua } = compile(
      'server/lua/compat',
      `Compat.Callback.register('add', (player, value: number) => value + player);
      const players: number[] = Compat.GetPlayers();
      print(players);`
    );

    expect(errors).toEqual([]);
    expect(lua).toContain('Compat.Callback.register(');
  });

  test('packs event arguments once for several players', () => {
    const { errors, lua } = compile(
      'server/lua/compat',
      `const payload = msgpack.pack_args('hi', 2);
      TriggerClientEventInternal('chat', -1, payload, payload.len());
      const [text] = msgpack.unpack_args(payload);
      print(text);`
    );

    expect(errors).toEqual([]);
    expect(lua).toContain(
      'TriggerClientEventInternal(\n    "chat",\n    -1,\n    payload,\n    payload:len()\n)'
    );
  });

  test.each(['client/lua', 'server/lua', 'shared/lua'])(
    'leaves compat globals out of %s',
    (entry) => {
      expect(compile(entry, "joaat('a');").errors).toEqual(["Cannot find name 'joaat'."]);
    }
  );

  test('rejects client functions', () => {
    expect(compile('server/lua/compat', `ShowNotification('hi');`).errors).toHaveLength(1);
  });
});

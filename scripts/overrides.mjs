/**
 * Types that are more precise than the AmericasM stubs, by function name.
 * `parameters` and `returns` replace single types, `signatures` replaces the whole signature.
 * The interfaces are handwritten in `src/<side>/lua/`.
 */
const httpParameters = 'this: void, url: string';
const screenPoint = 'LuaMultiReturn<[isVisible: boolean, x: number, y: number]>';

export const overrides = {
  // Shared
  AddEventHandler: {
    signatures: [
      '<Name extends keyof AmericasmBuiltinEvents | (string & {})>(this: void, eventName: Name, handler: AmericasmEventHandler<Name>): void'
    ]
  },
  GetShopZones: { returns: 'AmericasmShopZone[]' },

  // Client
  AddSettingsTab: { parameters: { sections: 'AmericasmSettingsSection[]' } },
  GetCurrentShopZone: { returns: 'AmericasmShopZone | undefined' },
  GetOwnedWeapons: { returns: 'AmericasmOwnedWeapon[]' },
  GetScreenEffects: { returns: 'AmericasmScreenEffect[] | undefined' },
  InvokeNative: {
    parameters: { '...': 'AmericasmNativeArgument' },
    returns: 'LuaMultiReturn<[number, ...any[]]>'
  },
  InvokeNativeBool: { signatures: [invokeNative('boolean')] },
  InvokeNativeFloat: { signatures: [invokeNative('number')] },
  InvokeNativeString: { signatures: [invokeNative('string | undefined')] },
  InvokeNativeVector: { signatures: [invokeNative('vector3')] },
  IsControlJustPressed: {
    signatures: [
      '(this: void, group: number, control: number): boolean',
      '(this: void, keyName: string): boolean'
    ]
  },
  Notify: { parameters: { notice: 'string | AmericasmNotice' } },
  PlayEmote: { parameters: { propSpec: 'number | string | AmericasmEmoteProp' } },
  PointerValueInt: { returns: 'AmericasmPointerValue' },
  RegisterNUICallback: {
    parameters: { handler: '(this: void, data: any, cb: (this: void, reply: any) => void) => void' }
  },
  RegisterWorldMarker: { parameters: { opts: 'AmericasmWorldMarkerOptions' } },
  SetDrawOrigin: {
    signatures: [
      '(this: void, x: number, y: number, z: number): void',
      '(this: void, position: vector3): void'
    ]
  },
  SubmitShopAppearance: {
    parameters: { kind: "'clothing' | 'barber' | 0 | 1", patchTable: 'AmericasmShopAppearance' }
  },
  World3dToScreen2d: {
    signatures: [
      `(this: void, x: number, y: number, z: number): ${screenPoint}`,
      `(this: void, position: vector3): ${screenPoint}`
    ]
  },

  // Server
  DbQuery: { returns: 'AmericasmDbRow[]' },
  MySqlExecute: {
    returns:
      'LuaMultiReturn<[rows: AmericasmDbRow[], columns: string[]] | [result: AmericasmMySqlResult, columns: undefined]>'
  },
  MySqlTransaction: {
    parameters: { list: '[sql: string, params?: any[] | Record<string, any>][]' }
  },
  NotifyPlayer: { parameters: { notice: 'string | AmericasmNotice' } },
  PerformHttpRequest: {
    signatures: [
      `(${httpParameters}, callback: AmericasmHttpCallback, method?: string, body?: string, headers?: Record<string, string>): LuaMultiReturn<[requestId: number, error: undefined] | [requestId: undefined, error: string]>`,
      `(${httpParameters}, method?: string, body?: string, headers?: Record<string, string>): LuaMultiReturn<[isQueued: boolean, message: string]>`
    ]
  },
  PlayPlayerSound: { parameters: { opts: 'AmericasmSoundOptions' } },
  SetPlayerAppearance: { parameters: { patch: 'AmericasmAppearance' } },
  SpawnServerPed: { parameters: { opts: 'AmericasmPedOptions' } },
  SpawnServerVehicle: { parameters: { opts: 'AmericasmVehicleOptions' } },
  SpawnWorldProp: { parameters: { opts: 'AmericasmPropOptions' } }
};

// The stubs of these variants leave out the native's arguments.
function invokeNative(result) {
  return `(this: void, hash: number | string, ...args: AmericasmNativeArgument[]): LuaMultiReturn<[${result}, ...any[]]>`;
}

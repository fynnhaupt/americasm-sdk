/// <reference types="../shared/compat" />

/* eslint-disable @typescript-eslint/no-explicit-any -- event and callback values are free-form */

/*
 * The server globals that the americasm-compat-fivem resource installs: the `server` entries of
 * `compat.functions` in https://americasm.tech/api/v1/3.7.1.json. The helper types they name
 * follow the type file that `compat.typesFiles` links for 3.7.1, until sdk.json defines them
 * (https://github.com/Vonsek/AmericasM/issues/322; see decision 0007). Builds on `shared/compat`.
 *
 * The resource also installs server globals that sdk.json lists only as client natives, such as
 * `GetPlayerPed` and `GetEntityCoords`. Until https://github.com/Vonsek/AmericasM/issues/323 adds
 * them to `compat.functions`, they follow `resources/americasm-compat-fivem/server/compat.lua` at
 * AmericasM 3.7.1's tag.
 *
 * Without the resource, all of them are nil at runtime. On the server, a player's ped is the
 * player's id, and any other entity is its network id.
 */

interface AmericasmCompat {
  /** Server callbacks of compat. */
  readonly Callback: AmericasmCompatCallback;
  /** Ids of the connected players, in ascending order. */
  GetPlayers(this: void): number[];
  /** First identifier of the player, or nil if it has none. */
  GetPlayerIdentifier(this: void, playerId: number | string): string | undefined;
  /** Every identifier of the player. */
  GetPlayerIdentifiers(this: void, playerId: number | string): string[];
  /** The same as the global `IsAceAllowed`. */
  IsAceAllowed: typeof IsAceAllowed;
  /** The same as the global `TriggerLatentClientEvent`. */
  TriggerLatentClientEvent: typeof TriggerLatentClientEvent;
}

/** Server callbacks, as `Compat.Callback`. */
interface AmericasmCompatCallback {
  /** Answers the callback `name` that clients trigger with what `handler` returns. */
  register(
    this: void,
    name: string,
    handler: (this: void, playerId: number, ...args: any[]) => any
  ): boolean;
}

/** Event arguments packed once by `msgpack.pack_args`, to send them to many players. */
interface AmericasmPackedArguments {
  /** The packed arguments. */
  readonly args: Record<string, unknown>;
  /** Always 0, because nothing is serialized to bytes. */
  len(): number;
}

/** Packs event arguments, as `msgpack`. */
interface AmericasmMsgpack {
  /** Packs `args` for `TriggerClientEventInternal`. */
  pack_args(this: void, ...args: any[]): AmericasmPackedArguments;
  /** Returns the arguments that `pack_args` packed. */
  unpack_args(this: void, payload: AmericasmPackedArguments): LuaMultiReturn<any[]>;
}

/** Packs and unpacks event arguments. */
declare const msgpack: AmericasmMsgpack;

/** Triggers the client event `eventName` for `target` with arguments that `msgpack` packed. */
declare function TriggerClientEventInternal(
  this: void,
  eventName: string,
  target: number | string,
  payload: AmericasmPackedArguments,
  length?: number
): void;

/** Triggers the client event `eventName` for `target` right away, ignoring `bytesPerSecond`. */
declare function TriggerLatentClientEvent(
  this: void,
  eventName: string,
  target: number | string,
  bytesPerSecond: number,
  ...args: any[]
): boolean;

/** No-op: voice channels don't have to be created. */
declare function MumbleCreateChannel(this: void, channel: number): void;

/** Sets the model of a player and stores it on the character. Returns whether it could. */
declare function SetPlayerModel(
  this: void,
  playerId: number | string,
  model: number | string
): boolean;

/** Sets a clothing component of a player's ped and stores it on the character. */
declare function SetPedComponentVariation(
  this: void,
  ped: number,
  componentId: number,
  drawableId: number,
  textureId?: number,
  paletteId?: number
): boolean;

/** Sets a head overlay of a player's ped and stores it on the character. */
declare function SetPedHeadOverlay(
  this: void,
  ped: number,
  overlayId: number,
  index: number,
  opacity?: number
): boolean;

/** Sets the hair colors of a player's ped and stores them on the character. */
declare function SetPedHairColor(
  this: void,
  ped: number,
  colorId: number,
  highlightColorId?: number
): boolean;

/** How many players are connected. */
declare function GetNumPlayerIndices(this: void): number;

/** Id of the player at `index` in the player list, counted from 0, or nil. */
declare function GetPlayerFromIndex(this: void, index: number): string | undefined;

/** Name of the player: from their state bag, else their character's, else `Player <id>`. */
declare function GetPlayerName(this: void, playerId: number | string): string | undefined;

/** Ped of the player, which is the player's id, or 0 for an unknown player. */
declare function GetPlayerPed(this: void, playerId: number | string): number;

/** IP address of the player; nil unless the server sets `script_player_ips = true`. */
declare function GetPlayerEndpoint(this: void, playerId: number | string): string | undefined;

/** Returns 0. */
declare function GetPlayerPing(this: void, playerId: number | string): number;

/** Unsupported: warns once and returns nil. */
declare function GetPlayerToken(this: void, playerId: number | string, index: number): undefined;

/** Returns 0. */
declare function GetNumPlayerTokens(this: void, playerId: number | string): number;

/** Whether the player has the ACE permission `object`. */
declare function IsAceAllowed(this: void, playerId: number | string, object: string): boolean;

/**
 * Runs `command` in the console. Supports only `add_ace`, `remove_ace`, `add_principal`,
 * `remove_principal`, `set`, `setr` and `sets`.
 */
declare function ExecuteCommand(this: void, command: string): boolean;

/**
 * Position of a player or a vehicle. Other entities give where they were spawned, unknown ones
 * the origin.
 */
declare function GetEntityCoords(this: void, entity: number): AmericasmVector3;

/** Moves a player to a position. Gives nil for any other entity. */
declare function SetEntityCoords(
  this: void,
  entity: number,
  x: number,
  y: number,
  z: number,
  isAlive?: boolean,
  isDead?: boolean,
  hasRagdoll?: boolean,
  isAreaCleared?: boolean
): boolean | undefined;

/** Heading of the entity in degrees, from 0 to 360. */
declare function GetEntityHeading(this: void, entity: number): number;

/** Turns a player to `heading` degrees. Gives nil for any other entity. */
declare function SetEntityHeading(this: void, entity: number, heading: number): boolean | undefined;

/** Rotation of the entity in degrees. Only `z` is filled in, from -180 to 180. */
declare function GetEntityRotation(
  this: void,
  entity: number,
  rotationOrder?: number
): AmericasmVector3;

/** Health of a player, or of a ped this resource spawned. */
declare function GetEntityHealth(this: void, entity: number): number;

/** Sets the health of a player, or of a ped this resource spawned. Gives nil for others. */
declare function SetEntityHealth(this: void, entity: number, health: number): boolean | undefined;

/**
 * Spawns a vehicle and returns it, or 0. Needs the `entity_spawn` capability.
 * @param heading - In radians, like `SpawnServerVehicle`.
 */
declare function CreateVehicle(
  this: void,
  model: number | string,
  x: number,
  y: number,
  z: number,
  heading?: number,
  isNetworked?: boolean,
  isMissionEntity?: boolean
): number;

/**
 * Spawns a vehicle and returns it, or 0. Needs the `entity_spawn` capability.
 * @param heading - In radians, like `SpawnServerVehicle`.
 */
declare function CreateVehicleServerSetter(
  this: void,
  model: number | string,
  type: string,
  x: number,
  y: number,
  z: number,
  heading?: number
): number;

/**
 * Spawns a ped and returns it, or 0. Needs the `entity_spawn` capability.
 * @param heading - In radians, like `SpawnServerPed`.
 */
declare function CreatePed(
  this: void,
  pedType: number,
  model: number | string,
  x: number,
  y: number,
  z: number,
  heading?: number,
  isNetworked?: boolean,
  isScriptHostPed?: boolean
): number;

/** Spawns an object and returns it, or 0. Needs the `entity_spawn` capability. */
declare function CreateObject(
  this: void,
  model: number | string,
  x: number,
  y: number,
  z: number,
  isNetworked?: boolean,
  isMissionEntity?: boolean,
  isDoor?: boolean
): number;

/** Another name for `CreateObject`. */
declare const CreateObjectNoOffset: typeof CreateObject;

/** Deletes an entity this resource spawned. */
declare function DeleteEntity(this: void, entity: number): boolean;

/** Whether the entity is a connected player or was spawned by this resource. */
declare function DoesEntityExist(this: void, entity: number): boolean;

/** Kind of the entity: 1 for a ped, 2 for a vehicle, 3 for an object, 0 if unknown. */
declare function GetEntityType(this: void, entity: number): number;

/** Model the entity was spawned with, or 0. */
declare function GetEntityModel(this: void, entity: number): number | string;

/** Entity of a network id, which is the same number. */
declare function NetworkGetEntityFromNetworkId(this: void, netId: number): number;

/** Network id of an entity, which is the same number. */
declare function NetworkGetNetworkIdFromEntity(this: void, entity: number): number;

/** Routing bucket of a player, or the one this resource gave an entity. */
declare function GetEntityRoutingBucket(this: void, entity: number): number;

/** No-op: every entity already has a state bag. */
declare function EnsureEntityStateBag(this: void, entity: number): void;

/** Plate text of the vehicle, or an empty string. */
declare function GetVehicleNumberPlateText(this: void, vehicle: number): string;

/** Sets the plate text of the vehicle for all clients. */
declare function SetVehicleNumberPlateText(this: void, vehicle: number, text: string): boolean;

/** Sets how dirty the vehicle is for all clients, from 0 to 15. */
declare function SetVehicleDirtLevel(this: void, vehicle: number, level: number): boolean;

/** Vehicles the server knows of, together with those this resource spawned. */
declare function GetAllVehicles(this: void): number[];

/** Peds of all players, together with those this resource spawned. */
declare function GetAllPeds(this: void): number[];

/** Objects this resource spawned. */
declare function GetAllObjects(this: void): number[];

/** Vehicle the player sits in, or 0. The server doesn't know the last vehicle. */
declare function GetVehiclePedIsIn(this: void, ped: number, isLastVehicle?: boolean): number;

/** Player in `seat` of the vehicle, or 0. -1 is the driver's seat, 0 the front passenger's. */
declare function GetPedInVehicleSeat(this: void, vehicle: number, seat: number): number;

/** Whether the ped is a connected player's. */
declare function IsPedAPlayer(this: void, ped: number): boolean;

/** Unsupported: warns once. */
declare function SetRoutingBucketPopulationEnabled(
  this: void,
  bucket: number,
  isEnabled: boolean
): void;

/** Unsupported: warns once. */
declare function SetRoutingBucketEntityLockdownMode(this: void, bucket: number, mode: string): void;

/** Unsupported: warns once and returns nil. */
declare function LoadResourceFile(this: void, resourceName: string, fileName: string): undefined;

/** Unsupported: warns once and returns false. */
declare function SaveResourceFile(
  this: void,
  resourceName: string,
  fileName: string,
  content: string,
  length?: number
): boolean;

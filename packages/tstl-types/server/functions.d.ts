/// <reference types="@typescript-to-lua/language-extensions" />
/// <reference types="../shared/lua" />
/// <reference types="../shared/functions" />

/* eslint-disable @typescript-eslint/no-explicit-any -- event, callback and SQL values are free-form */

// Types

/**
 * Receives the answer of an HTTP request. `status` is 0 and `errorData` says why when no answer
 * arrived; `errorData` is `HTTP <code>` for 4xx and 5xx.
 */
type AmericasmHttpCallback = (
  this: void,
  status: number,
  body: string | undefined,
  headers: Record<string, string> | undefined,
  errorData: string | undefined
) => void;

/** Options of PlayPlayerSound. */
interface AmericasmPlayerSoundOptions {
  /** 0.0 to 1.0, default 1.0. */
  volume?: number;
  /** Play in a loop. */
  loop?: boolean;
  /** Fade-in in seconds (up to 30). */
  fadeIn?: number;
}

/** Appearance fields for SetPlayerAppearance; give any of them. */
interface AmericasmAppearancePatch {
  /** Ped model. */
  model?: number | string;
  /** Hair style. */
  hair?: number;
  /** Hair colour. */
  hairColor?: number;
  /** Beard style. */
  beard?: number;
  /** Eyebrow style. */
  eyebrows?: number;
  /** Top. */
  top?: number;
  /** Trousers. */
  pants?: number;
  /** Shoes. */
  shoes?: number;
  /** Accessories. */
  accessories?: number;
}

/** Options of SpawnServerVehicle. */
interface AmericasmServerVehicleOptions {
  /** Number plate text. */
  plate?: string;
  /** Primary colour as RGB, 0 to 0xFFFFFF. */
  color_primary?: number;
  /** Secondary colour as RGB, 0 to 0xFFFFFF. */
  color_secondary?: number;
  /** Body health. */
  body_health?: number;
  /** Engine health. */
  engine_health?: number;
  /** Doors locked. */
  locked?: boolean;
  /** Identity that owns the car. */
  owner_identity?: string;
  /** Routing bucket. */
  routing_bucket?: number;
  /** Keep the car across restarts. */
  persist?: boolean;
}

/** Options of SpawnWorldProp. */
interface AmericasmWorldPropOptions {
  /** Keep the prop in place. */
  frozen?: boolean;
  /** Routing bucket. */
  routing_bucket?: number;
  /** Keep the prop across restarts. */
  persist?: boolean;
  /** Data of your own, as JSON. */
  meta_json?: string;
}

/** Options of SpawnServerPed. The health options need the ped_damage capability. */
interface AmericasmServerPedOptions {
  /** Routing bucket. */
  routing_bucket?: number;
  /** Keep the ped in place. */
  frozen?: boolean;
  /** Takes no damage. */
  invincible?: boolean;
  /** Scenario the ped plays. */
  scenario?: string;
  /** Data of your own, as JSON. */
  meta_json?: string;
  /** Maximum health. */
  max_health?: number;
  /** Starting health. */
  health?: number;
  /** Seconds a dead ped stays. */
  death_seconds?: number;
}

/**
 * The `deferrals` of `playerConnecting`. Call `defer()` first to hold the player, `update(text)` to
 * show progress and `done()` (or `done(reason)` to refuse).
 */
interface AmericasmDeferrals {
  /** Holds the connection until done is called. */
  defer(this: void): void;
  /** Shows a message on the player's loading screen. */
  update(this: void, message: string): void;
  /** Lets the player in, or refuses them with a reason. */
  done(this: void, reason?: string): void;
}

/**
 * The `data` of `americasm:shotFired(source, data)`, coalesced to about 10 per second per player.
 */
interface AmericasmShotFiredData {
  /** Server id of the shooter. */
  source: number;
  /** Weapon hash. */
  weaponHash: number;
  /** World X of the shot. */
  x: number;
  /** World Y of the shot. */
  y: number;
  /** World Z of the shot. */
  z: number;
  /** True when the shot hit a player. */
  hit: boolean;
  /** Server id of the player hit; nil on a miss. */
  victimId?: number;
  /** Shots folded into this event. */
  count: number;
}

/** The `data` of `explosionEvent(sender, data)` (FiveM layout). */
interface AmericasmExplosionEventData {
  /** World X of the explosion. */
  posX: number;
  /** World Y of the explosion. */
  posY: number;
  /** World Z of the explosion. */
  posZ: number;
  /** The game's explosion type. */
  explosionType: number;
  /** Always 0.0 (damage is handled by the server). */
  damageScale: number;
  /** Always 1.0. */
  cameraShake: number;
  /** Always true. */
  isAudible: boolean;
  /** Always false. */
  isInvisible: boolean;
}

/** The `data` of `weaponDamageEvent(sender, data)` (FiveM layout). The hit is on a player. */
interface AmericasmWeaponDamageEventData {
  /** Server id of the player who was hit. */
  hitGlobalId: number;
  /** The same id as a list. */
  hitGlobalIds: number[];
  /** Weapon hash. */
  weaponType: number;
  /** Damage the server applies. */
  weaponDamage: number;
  /** The bone that was hit. */
  hitComponent: number;
  /** Always 3 (bullet). */
  damageType: number;
  /** Always false; use playerDied for deaths. */
  willKill: boolean;
}

/** The `data` of `OnWeaponDrop`, `weaponDropped`, `OnWeaponPickup` and `weaponPickedUp`. */
interface AmericasmWeaponDropData {
  /** Id of the weapon on the ground (not set in OnWeaponDrop, before it exists). */
  dropId?: number;
  /** Weapon hash. */
  weaponHash: number;
  /** Ammunition in the weapon. */
  ammo: number;
  /** Attachment hashes. */
  attachments: number[];
  /** World X. */
  x: number;
  /** World Y. */
  y: number;
  /** World Z. */
  z: number;
  /** Server id of the player who dropped it. */
  ownerId: number;
  /** Why it was dropped (drop events only). */
  reason?: string;
  /** When it disappears, in server milliseconds (not set in OnWeaponDrop). */
  expiresAtMs?: number;
}

/** What MySqlExecute returns for a write. A SELECT returns a list of row tables instead. */
interface AmericasmMySqlWriteResult {
  /** Rows written. */
  affectedRows: number;
  /** Id of the inserted row (0 when nothing was inserted). */
  insertId: number;
  /** Rows changed (0 for an insert). */
  changedRows: number;
}

/** A request that the handler of SetHttpHandler answers. */
interface AmericasmHttpRequest {
  /** HTTP method, such as GET. */
  method: string;
  /** The path after the resource name, with the query string. */
  path: string;
  /** Request headers. */
  headers: Record<string, string>;
  /** Address of the client that sent it. */
  address: string;
  /** Request body, at most 64 KiB. */
  body: string;
  /** Sets a callback that receives the request body. */
  setDataHandler: (this: void, cb: (this: void, data: string) => void) => void;
}

/** The answer to a request that the handler of SetHttpHandler gets. */
interface AmericasmHttpResponse {
  /** Sets the status code and the headers of the answer. */
  writeHead: (this: void, status: number, headers?: Record<string, string>) => void;
  /** Adds data to the body of the answer. */
  write: (this: void, data: string) => void;
  /** Sends the answer, with data at the end of its body. It may come later, as from a timer. */
  send: (this: void, data: string) => void;
}

// Events

// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- gives server scripts their side's events
interface AmericasmSideEvents extends AmericasmServerEvents {}

interface AmericasmServerEvents {
  /**
   * A player is connecting. Use deferrals (defer, update, done) to hold or refuse them; `source` is
   * their id. Cancellable.
   */
  playerConnecting: (
    this: void,
    name: string,
    setKickReason: (this: void, reason: string) => void,
    deferrals: AmericasmDeferrals
  ) => void;
  /** A player has fully joined. */
  playerJoining: (this: void, source: number, name: string) => void;
  /**
   * The player is in the world, on the server's spawn, as their saved character with no swap left.
   * Once per connection; release a SetPlayerSpawnHold here.
   */
  'americasm:playerReady': (this: void, source: number) => void;
  /** A player left or was kicked. */
  playerDropped: (this: void, source: number, reason: string) => void;
  /** The server confirmed a player death. */
  playerDied: (
    this: void,
    victimId: number,
    killerId: number,
    weaponHash: number,
    x: number,
    y: number,
    z: number
  ) => void;
  /** A player hit another player. Cancel to block the damage. Cancellable. */
  OnWeaponDamage: (
    this: void,
    attacker: number,
    victim: number,
    weaponHash: number,
    damage: number,
    hitBone: number
  ) => void;
  /** `OnWeaponDamage` with its details in a table. Cancellable. */
  weaponDamageEvent: (this: void, sender: number, data: AmericasmWeaponDamageEventData) => void;
  /** A client wants to create an entity. Cancel to refuse it. Cancellable. */
  OnEntityCreating: (
    this: void,
    source: number,
    entityType: string,
    modelHash: number,
    x: number,
    y: number,
    z: number
  ) => void;
  /** A client caused an explosion. Cancel to stop it. Cancellable. */
  explosionEvent: (this: void, sender: number, data: AmericasmExplosionEventData) => void;
  /** Anti-cheat flagged a player. */
  OnSuspiciousAction: (
    this: void,
    source: number,
    category: string,
    details: string,
    strikes: number
  ) => void;
  /** A player is about to drop a weapon. Cancel to keep it in their hands. Cancellable. */
  OnWeaponDrop: (this: void, source: number, data: AmericasmWeaponDropData) => void;
  /** A weapon was dropped on the ground. */
  weaponDropped: (this: void, source: number, data: AmericasmWeaponDropData) => void;
  /** A player is about to pick up a weapon. Cancel to refuse it. Cancellable. */
  OnWeaponPickup: (this: void, source: number, data: AmericasmWeaponDropData) => void;
  /** A weapon was picked up. */
  weaponPickedUp: (this: void, source: number, data: AmericasmWeaponDropData) => void;
  /**
   * A player fired. `data` is { source, weaponHash, x, y, z, hit, victimId, count }, coalesced to
   * about 10 per second per player.
   */
  'americasm:shotFired': (this: void, source: number, data: AmericasmShotFiredData) => void;
  /**
   * A player went over a SetNetEventRateLimit limit; the extra events were dropped. Raised at most
   * once per window (and once a second) for each player and event.
   */
  onNetEventRateLimited: (this: void, player: number, eventName: string) => void;
  /** A resource's settings were changed in the panel. */
  onResourceConfigChanged: (
    this: void,
    resourceName: string,
    values: Record<string, unknown>
  ) => void;
  /** A player hit a server ped of this resource (needs the ped_damage capability). */
  pedDamaged: (
    this: void,
    netId: number,
    attacker: number,
    weaponHash: number,
    damage: number,
    remaining: number,
    lethal: boolean
  ) => void;
  /** A server ped of this resource died. */
  pedDied: (this: void, netId: number, killer: number, weaponHash: number) => void;
  /** A WebSocket opened by this resource connected. */
  onWebSocketOpen: (this: void, id: number) => void;
  /** A message arrived on one of this resource's WebSockets. */
  onWebSocketMessage: (this: void, id: number, data: string, isBinary: boolean) => void;
  /** A WebSocket of this resource failed. */
  onWebSocketError: (this: void, id: number, message: string) => void;
  /** A WebSocket of this resource closed (1006 when the link dropped). */
  onWebSocketClose: (this: void, id: number, code: number, reason: string) => void;
}

// Audio

/**
 * Sets the volume of one player's game sound (world, radio, weapons), from 0.0 (silent) to 1.0
 * (normal) (`audio` capability required on `api_version >= 2`). Voice chat and PlayPlayerSound
 * sounds are not affected. The player's own volume comes back when the resource stops or the player
 * leaves the server.
 * @param source Player server id.
 * @param volume 0.0 to 1.0.
 */
declare function SetPlayerGameVolume(this: void, source: number, volume: number): boolean;

/**
 * Mutes or unmutes one player's game sound (`audio` capability required on `api_version >= 2`).
 * Voice chat and PlayPlayerSound sounds keep playing. The mute is lifted when the resource stops or
 * the player leaves the server.
 * @param source Player server id.
 * @param muted `true` to mute the game.
 */
declare function SetPlayerAudioMuted(this: void, source: number, muted: boolean): boolean;

/**
 * Returns the game volume last set for a player with SetPlayerGameVolume (1.0 when never set), or
 * nil when the player is not connected (`audio` capability required on `api_version >= 2`).
 * @param source Player server id.
 */
declare function GetPlayerGameVolume(this: void, source: number): number | undefined;

/**
 * Returns `true` when the player's game sound was muted with SetPlayerAudioMuted (`audio`
 * capability required on `api_version >= 2`).
 * @param source Player server id.
 */
declare function IsPlayerAudioMuted(this: void, source: number): boolean;

/**
 * Plays a sound file to one player only and returns its sound id, or nil when refused (`audio`
 * capability required on `api_version >= 2`). The file must be an `.ogg` or `.wav` that this
 * resource ships to clients in its `[nui] files` or `[stream] assets`, given as a relative path
 * inside the resource. Sounds are capped at 3 minutes and 10 a second per player. They play over
 * the game mute and stop when the resource stops.
 * @param source Player server id.
 * @param file Relative path of an `.ogg` or `.wav` file this resource ships, such as
 * `sounds/door.ogg`.
 * @param opts Optional `{ volume = 0.0-1.0 (default 1.0), loop = boolean, fadeIn = seconds (up to
 * 30) }`.
 */
declare function PlayPlayerSound(
  this: void,
  source: number,
  file: string,
  opts?: AmericasmPlayerSoundOptions
): number | undefined;

/**
 * Stops a sound started with PlayPlayerSound for that player, with a short fade (`audio` capability
 * required on `api_version >= 2`).
 * @param source Player server id.
 * @param soundId Sound id returned by PlayPlayerSound.
 */
declare function StopPlayerSound(this: void, source: number, soundId: number): boolean;

/**
 * Stops every sound this resource is playing to a player (`audio` capability required on
 * `api_version >= 2`).
 * @param source Player server id.
 */
declare function StopAllPlayerSounds(this: void, source: number): void;

// Combat

/**
 * Resets server-authoritative health, clears the player:downed state bag, and sends an in-place
 * ServerRespawn at the player's current coordinates.
 * @param targetId Connected target PlayerId (> 0).
 * @param health Optional restored health (default 100.0, clamped 1..=200).
 */
declare function RevivePlayer(this: void, targetId: number, health?: number): boolean;

/**
 * Sets a player's server-authoritative health (clamped 0..=200) and notifies interested clients.
 * @param targetId Connected target PlayerId (> 0).
 * @param health Target health in [0, 200].
 */
declare function SetPlayerHealth(this: void, targetId: number, health: number): boolean;

/**
 * Grants a weapon hash into the player's authoritative loadout and instructs the client to equip
 * it.
 * @param targetId Connected target PlayerId (> 0).
 * @param weaponHash Weapon hash or name.
 * @param ammo Initial ammunition count (clamped 0..=9999).
 */
declare function GivePlayerWeapon(
  this: void,
  targetId: number,
  weaponHash: number | string,
  ammo: number
): boolean;

/**
 * Revokes a weapon hash from the player's authoritative loadout and strips it on the client.
 * @param targetId Connected target PlayerId (> 0).
 * @param weaponHash Weapon hash or name.
 */
declare function RemovePlayerWeapon(
  this: void,
  targetId: number,
  weaponHash: number | string
): boolean;

// ConVars

/**
 * Sets a server-only ConVar (max 128 B key, 4096 B value, no NUL/CRLF, 512 ConVars total). Never
 * replicated to clients; nil on client VMs.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param value ConVar string value (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetConvar(this: void, name: string, value: string): void;

/**
 * Sets a server-authoritative ConVar replicated to clients via GlobalState['__convar:<key>'] (max
 * 128 B key, 4096 B value). Nil on client VMs.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param value Replicated string value (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetConvarReplicated(this: void, name: string, value: string): void;

/**
 * Sets a server-info metadata ConVar (`sets`, max 128 B key, 4096 B value). Nil on client VMs.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param value Server info string value (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetConvarServerInfo(this: void, name: string, value: string): void;

/**
 * Sets the server `gametype` ServerInfo ConVar reflected in server info and masterlist heartbeats.
 * Nil on client VMs.
 * @param name Game mode / gametype label (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetGameType(this: void, name: string): void;

/**
 * Sets the server `mapname` ServerInfo ConVar reflected in server info and masterlist heartbeats.
 * Nil on client VMs.
 * @param name Map name label (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetMapName(this: void, name: string): void;

// Database

/**
 * Executes a read-only parameterized SQL SELECT confined to this resource's `res_<name>__*` table
 * namespace (positional `?` params, max 256 rows).
 * @param sql Parameterized SELECT statement targeting `res_<resource>__*` tables.
 * @param params Optional array of positional `?` parameter values.
 */
declare function DbQuery(this: void, sql: string, params?: any[]): Record<string, unknown>[];

/**
 * Executes a parameterized SQL write (`CREATE TABLE`/`INSERT`/`UPDATE`/`DELETE`/`DROP TABLE`)
 * confined to this resource's `res_<name>__*` namespace.
 * @param sql Parameterized DDL/DML statement targeting `res_<resource>__*` tables.
 * @param params Optional array of positional `?` parameter values.
 */
declare function DbExecute(this: void, sql: string, params?: any[]): number;

/**
 * Runs one MySQL-dialect statement on the server database in the shared `res_mysql__*` tables. Used
 * by `@americasm-mysql/lib/MySQL.lua`, which gives converted resources `MySQL.query` /
 * `MySQL.Async` / `exports.oxmysql`. Needs the `db` capability.
 * @param sql SELECT, INSERT (IGNORE, ... SET, ON DUPLICATE KEY UPDATE), REPLACE, UPDATE, DELETE,
 * TRUNCATE, CREATE TABLE or DROP TABLE; backtick names and MySQL table options are accepted.
 * @param params A list for `?`, or named values for `@name` / `:name` (keys with or without the
 * sigil).
 * @returns Row tables for a SELECT, or the write result otherwise, then the column names in order
 * (SELECT only).
 */
declare function MySqlExecute(
  this: void,
  sql: string,
  params?: any[] | Record<string, unknown>
): LuaMultiReturn<
  [result: Record<string, unknown>[] | AmericasmMySqlWriteResult, columns: string[] | undefined]
>;

/**
 * Runs a list of MySQL-dialect statements as one transaction on the server database: every
 * statement commits or, at the first failure, none does. Used by `MySQL.transaction` in
 * `@americasm-mysql/lib/MySQL.lua`. Needs the `db` capability; counts as one DB call.
 * @param list Up to 64 entries, each `{ sql, params }` with params as for `MySqlExecute`.
 */
declare function MySqlTransaction(
  this: void,
  list: [sql: string, params?: any[] | Record<string, unknown>][]
): boolean;

// Economy

/**
 * Reads a player's server-authoritative balance for `'cash'`, `'bank'`, or a custom
 * `^[a-z0-9_]{1,24}$` account persisted in SQLite WAL.
 * @param src Connected player ID (`1..=65535`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 */
declare function GetPlayerMoney(
  this: void,
  src: number,
  account: string
): LuaMultiReturn<[balance: number | undefined, error: string | undefined]>;

/**
 * Sets a player's balance for `'cash'`, `'bank'`, or a custom account to a non-negative integer and
 * persists off-tick in SQLite WAL.
 * @param src Connected player ID (`1..=65535`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 * @param amount New non-negative integer balance (`0..=1000000000`).
 */
declare function SetPlayerMoney(
  this: void,
  src: number,
  account: string,
  amount: number
): LuaMultiReturn<[ok: boolean, balanceOrError: number | string]>;

/**
 * Credits a non-negative integer amount to a player's account with overflow checks and off-tick
 * SQLite WAL persistence.
 * @param src Connected player ID (`1..=65535`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 * @param delta Non-negative integer amount to add.
 */
declare function AddPlayerMoney(
  this: void,
  src: number,
  account: string,
  delta: number
): LuaMultiReturn<[ok: boolean, balanceOrError: number | string]>;

/**
 * Debits a non-negative integer amount from a player's account (rejecting overdrafts) and persists
 * off-tick in SQLite WAL.
 * @param src Connected player ID (`1..=65535`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 * @param delta Non-negative integer amount to deduct.
 */
declare function RemovePlayerMoney(
  this: void,
  src: number,
  account: string,
  delta: number
): LuaMultiReturn<[ok: boolean, balanceOrError: number | string]>;

/**
 * Atomically transfers a positive integer amount between two connected players on the same account
 * and persists both accounts off-tick in SQLite WAL.
 * @param from Sender player ID (`1..=65535`).
 * @param to Recipient player ID (`1..=65535`, distinct from `from`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 * @param amount Positive integer amount to transfer.
 */
declare function TransferPlayerMoney(
  this: void,
  from: number,
  to: number,
  account: string,
  amount: number
): LuaMultiReturn<
  [ok: boolean, senderBalanceOrError: number | string, recipientBalance: number | undefined]
>;

// Entities

/**
 * Player id that simulates a networked entity (a player's own ped returns that player), or -1 when
 * the server owns it or the entity is unknown.
 * @param entity Network entity id or player ped handle.
 */
declare function NetworkGetEntityOwner(this: void, entity: number): number;

// EntityAuthority

/**
 * Configures the server-authoritative orphan retention policy for a replicated entity (`0` =
 * DeleteWhenNotRelevant, `1` = DeleteOnOwnerDisconnect, `2` = KeepEntity). Nil on client VMs.
 * @param netId Network entity ID (`NetEntityId`).
 * @param mode Orphan mode (`0` = DeleteWhenNotRelevant, `1` = DeleteOnOwnerDisconnect, `2` =
 * KeepEntity).
 */
declare function SetEntityOrphanMode(this: void, netId: number, mode: number): void;

// Events

/**
 * Lets each player send a network event to the server at most `count` times in any `windowMs`
 * milliseconds. Extra events are dropped before any handler runs, in every resource. The server
 * logs it and raises `onNetEventRateLimited(player, eventName)`, at most once per window (and once
 * a second) for each player and event. The limit ends when the resource that set it stops. Events
 * the server sends itself are not counted.
 * @param eventName Name of the network event.
 * @param count Events allowed per window, 1 to 1000.
 * @param windowMs Window length in milliseconds, 1 to 3600000 (one hour).
 */
declare function SetNetEventRateLimit(
  this: void,
  eventName: string,
  count: number,
  windowMs: number
): void;

/**
 * Sends a bounded reliable NetEvent from the server to one player ID or -1 (broadcast).
 * @param eventName Client event identifier.
 * @param target Target PlayerId (> 0) or -1 to broadcast to all connected clients.
 * @param args Serializable arguments (<= 64 KiB encoded). An event over 900 bytes travels in
 * pieces and arrives whole, on 4.0 clients.
 */
declare function TriggerClientEvent(
  this: void,
  eventName: string,
  target: number,
  ...args: any[]
): void;

// Exports

/**
 * Registers an export with `exports('name', fn)`, or calls the export of another resource with
 * `exports['resource'].name(...)`. A call raises a Lua error when the resource is not running,
 * has no export of that name, or the export fails.
 */
declare const exports: AmericasmExportsRegistrar & AmericasmSideExports<AmericasmServerExports>;

// HUD

/**
 * Shows a notification on one player's screen, or every player's with -1, as `Notify` does on the
 * client; no client script is needed. Returns false when the target or the notice is not valid.
 * @param playerId Connected player ID, or -1 for every player.
 * @param notice As `Notify` takes it.
 */
declare function NotifyPlayer(
  this: void,
  playerId: number,
  notice: string | AmericasmNotice
): boolean;

// Permissions

/**
 * True when an ACE principal (such as `group.admin` or `identifier.cta:abc`) is allowed an ace,
 * following inherited principals.
 * @param principal Principal name.
 * @param ace Ace to check, such as `command.kick`.
 */
declare function IsPrincipalAceAllowed(this: void, principal: string, ace: string): boolean;

/**
 * Evaluates whether a connected player's verified Ed25519 identity is permitted for an ACE object
 * (supports principal DAG inheritance, wildcards, and explicit-deny precedence).
 * @param playerId Connected player ID (`0` for server console, or `1..=65535`).
 * @param object ACE permission object (e.g. `'command.kick'`, `'admin.menu'`).
 */
declare function IsPlayerAceAllowed(this: void, playerId: number, object: string): boolean;

/**
 * Adds a resource-owned ephemeral ACE rule (`allow` or `deny`); requires `ace_mutate = true`
 * capability on `api_version = 2` resources and auto-revokes on resource stop/restart.
 * @param principal Principal name (e.g. `'group.ems'`, `'identifier.cta:<hex>'`).
 * @param object ACE object or wildcard pattern (e.g. `'medical.revive'`, `'command.*'`).
 * @param allow True to allow, false for explicit deny (deny always takes precedence).
 */
declare function AddAce(this: void, principal: string, object: string, allow: boolean): boolean;

/**
 * Removes an ephemeral ACE rule previously added by this resource; requires `ace_mutate = true`
 * capability on `api_version = 2`.
 * @param principal Principal name.
 * @param object ACE object pattern.
 */
declare function RemoveAce(this: void, principal: string, object: string): boolean;

/**
 * Adds a resource-owned ephemeral principal inheritance link (`child` inherits from `parent`);
 * requires `ace_mutate = true` capability on `api_version = 2`.
 * @param child Child principal (e.g. `'identifier.cta:<hex>'` or `'group.admin'`).
 * @param parent Parent principal (e.g. `'group.mod'`).
 */
declare function AddPrincipal(this: void, child: string, parent: string): boolean;

/**
 * Removes an ephemeral principal inheritance link previously added by this resource; requires
 * `ace_mutate = true` capability on `api_version = 2`.
 * @param child Child principal.
 * @param parent Parent principal.
 */
declare function RemovePrincipal(this: void, child: string, parent: string): boolean;

// Players

/**
 * Holds a player at the spawn until you release them: their character stays frozen, takes and deals
 * no damage (also after a character model swap), and the server's loading page stays up. Use it
 * from `playerJoining` to keep a player out of the world while your scripts load their character,
 * then release them after `americasm:playerReady`. Writes the server-only player State Bag
 * `player:spawnHold`; a reconnect starts unheld, and the hold is released when the resource that set
 * it stops or crashes.
 * @param playerId The player's server id.
 * @param held true holds the player, false lets them go.
 */
declare function SetPlayerSpawnHold(this: void, playerId: number, held: boolean): void;

/**
 * Makes a player take no damage (from other players and from the game), or take damage again. It
 * stays on the player's character after a model swap. Writes the server-only player State Bag
 * `player:invincible`; a reconnect starts with it off, and it is switched off when the resource that
 * set it stops or crashes.
 * @param playerId The player's server id.
 * @param invincible true for no damage.
 */
declare function SetPlayerInvincible(this: void, playerId: number, invincible: boolean): void;

/**
 * Returns true once the player is fully in the world on this connection (they sent
 * `americasm:playerReady`). The `americasm:playerReady` event fires only once; use this to ask
 * later, for example after a resource restart. False for an unknown id; a reconnect starts false.
 * @param playerId The player's server id.
 */
declare function IsPlayerReady(this: void, playerId: number): boolean;

/**
 * Returns one identifier of a connected player, or nil. Without `index` it is the verified
 * persistent Ed25519 `cta:<hex>` identity; with it, entry `index` (from 0) of
 * `GetPlayerIdentifiers`.
 * @param playerId Connected player ID (`1..=65535`); a numeric string is accepted.
 * @param index Optional 0-based index into the player's identifiers.
 */
declare function GetPlayerIdentifier(
  this: void,
  playerId: number,
  index?: number
): string | undefined;

/**
 * Returns an array of every identifier of a connected player, each `type:value`, always in this
 * order: the `cta:<hex>` Ed25519 identity; `steam:<hex SteamID64>`, when the server has a
 * `steam_webApiKey` and checked the player's Steam login; `discord:<user id>`, the account signed
 * in to the player's running Discord app; other verified types (`github:`, `sso:`); and
 * `ip:<address>` last, when the server sets `script_player_ips = true`. Missing ones are left out,
 * and none comes twice. `cta:` and `ip:` are there from `playerJoining` on; `steam:` and `discord:`
 * follow a few seconds later, once checked, and go with the session. In `playerConnecting` the
 * `cta:` identity is the handler's second argument. Lua and JavaScript get the same list.
 * @param playerId Connected player ID (`1..=65535`); a numeric string is accepted.
 */
declare function GetPlayerIdentifiers(this: void, playerId: number): string[];

/**
 * Returns how many identifiers `GetPlayerIdentifiers` lists for a connected player (0 when
 * unknown).
 * @param playerId Connected player ID (`1..=65535`); a numeric string is accepted.
 */
declare function GetNumPlayerIdentifiers(this: void, playerId: number): number;

/**
 * Returns a connected player's first identifier of one type, whole (`steam:1100001...`), or nil
 * when the player has none of that type. Types: `cta`, `steam`, `discord`, `github`, `sso` and
 * `ip`, with or without the colon. `license` and `license2` give the `cta:` identity under that
 * name, so `GetPlayerIdentifierByType(source, 'license')` works in `playerJoining`.
 * @param playerId Connected player ID (`1..=65535`); a numeric string is accepted.
 * @param type Identifier type, without the colon (case ignored).
 */
declare function GetPlayerIdentifierByType(
  this: void,
  playerId: number,
  type: string
): string | undefined;

/**
 * Changes a player's model and wardrobe slots, saves them to the character and syncs them to
 * everyone. Slot values count from 1 (0 removes the item). Returns false, and changes nothing, for a
 * model that is not one of the playable characters (a misspelt name).
 * @param src Player id.
 * @param patch Any of model, hair, hairColor, beard, eyebrows, top, pants, shoes, accessories.
 */
declare function SetPlayerAppearance(
  this: void,
  src: number,
  patch: AmericasmAppearancePatch
): boolean;

/**
 * Server-authoritative teleport: moves the player to the given world coordinates (anticheat grace
 * included).
 * @param targetId Connected target PlayerId (> 0).
 * @param x World X (|x| <= 50000).
 * @param y World Y (|y| <= 50000).
 * @param z World Z (-2000..=10000).
 * @param heading Optional heading in degrees; keeps the current heading when omitted.
 */
declare function SetPlayerCoords(
  this: void,
  targetId: number,
  x: number,
  y: number,
  z: number,
  heading?: number
): boolean;

/**
 * Authoritatively disconnects a connected player from the server with a kick reason.
 * @param targetId Connected target PlayerId (> 0).
 * @param reason Optional human-readable kick reason (max 160 chars).
 */
declare function DropPlayer(this: void, targetId: number, reason?: string): boolean;

/**
 * Authoritatively bans (persisted to ban list) and disconnects a connected player with a reason.
 * @param targetId Connected target PlayerId (> 0).
 * @param reason Optional human-readable ban reason (max 160 chars).
 */
declare function BanPlayer(this: void, targetId: number, reason?: string): boolean;

// RoutingBuckets

/**
 * Assigns a player to an instanced routing bucket (dimension ID; default 0). Players only sync
 * snapshots, vehicles, proximity voice, and entity ownership with peers in the same bucket.
 * @param playerId Target PlayerId.
 * @param bucket Routing bucket / dimension ID (0 = default shared world).
 */
declare function SetPlayerRoutingBucket(this: void, playerId: number, bucket: number): void;

/**
 * Returns the current routing bucket (dimension ID) assigned to a player (0 by default).
 * @param playerId Target PlayerId.
 */
declare function GetPlayerRoutingBucket(this: void, playerId: number): number;

/**
 * Moves a networked vehicle/entity (`NetEntityId`) into a specific routing bucket (dimension ID).
 * @param netId Network entity ID (`NetEntityId`).
 * @param bucket Routing bucket / dimension ID (0 = default shared world).
 */
declare function SetEntityRoutingBucket(this: void, netId: number, bucket: number): void;

// RPC

/**
 * Registers a named server-side RPC handler callable from clients via TriggerServerCallback /
 * AwaitServerCallback (auto-disposed on stop/restart).
 * @param name Unique RPC callback name (e.g. `'coffee:buy'`).
 * @param handler Server handler receiving caller PlayerId and request arguments.
 */
declare function RegisterServerCallback(
  this: void,
  name: string,
  handler: (this: void, source: number, ...args: any[]) => any
): boolean;

// StateBags

/**
 * Makes a key of a player's State Bag private: replicated writes to it reach that player only,
 * other clients lose the value they had, and server scripts still read it. Lasts until it is turned
 * off or the player leaves. Call it before the first write of the key (the same tick is enough).
 * @param playerId The player who owns the State Bag.
 * @param key State Bag key name (1 to 128 bytes).
 * @param isPrivate Defaults to true; false sends the key to every client again.
 */
declare function SetPlayerStatePrivate(
  this: void,
  playerId: number,
  key: string,
  isPrivate?: boolean
): void;

// Vehicles

/**
 * Spawns an authoritative server vehicle with optional plate, RGB colors, health, lock state, and
 * persistence; auto-disposed on resource stop unless opts.persist == true.
 * @param modelHash Vehicle model hash.
 * @param x World X coordinate.
 * @param y World Y coordinate.
 * @param z World Z coordinate.
 * @param heading Yaw heading in radians.
 * @param opts Optional { plate, color_primary, color_secondary, body_health, engine_health, locked,
 * owner_identity, routing_bucket, persist }.
 */
declare function SpawnServerVehicle(
  this: void,
  modelHash: number | string,
  x: number,
  y: number,
  z: number,
  heading: number,
  opts?: AmericasmServerVehicleOptions
): number;

/**
 * Deletes a server-authoritative vehicle by NetEntityId and clears its entity state bags.
 * @param netId Authoritative vehicle NetEntityId (> 0).
 */
declare function DeleteServerVehicle(this: void, netId: number): boolean;

/**
 * Sets a server vehicle's dirt level (0 clean to 15 filthy, clamped) and syncs it to every client,
 * including late joiners.
 * @param netId Authoritative vehicle NetEntityId (> 0).
 * @param level Dirt level, clamped to [0.0, 15.0].
 */
declare function SetVehicleDirt(this: void, netId: number, level: number): boolean;

// Webhooks

/**
 * Two forms. With a callback (`PerformHttpRequest(url, cb, method, data, headers)`) it sends one
 * request off the tick and later calls `cb(status, body, headers, errorData)` with the status code,
 * the response body (max 1 MiB) and the response headers; it returns a request id, or nil and an
 * error. `status` is 0 and `errorData` says why when no answer arrived; `errorData` is `'HTTP
 * <code>'` for 4xx/5xx. Without a callback (`PerformHttpRequest(url, method, body, headers)`) it
 * queues a reliable webhook with retries and returns `ok, message`. Both need the http capability
 * (`allow_http_resources`) and a host in `webhook_allowed_hosts` (ports 80/443, or a `host:port`
 * entry); private, loopback and metadata addresses are blocked after DNS. The callback form may
 * also reach an exact `host:port` in `private_backend_hosts` (e.g. `127.0.0.1:3000`); metadata and
 * link-local addresses stay blocked. Max 16 KiB request body, 16 headers, 8 requests in flight per
 * resource, 15 s timeout, no redirects.
 * @param url Target http:// or https:// URL (allowlisted host, or a listed private backend for the
 * callback form).
 * @param cb Selects the callback form.
 * @param method HTTP method, by default 'GET' in the callback form and 'POST' in the queued form.
 * @param data Request body of the callback form (max 16 KiB; Content-Type defaults to
 * application/json).
 * @param body Request body of the queued form (max 16 KiB).
 * @param headers Flat header map sent with the request (e.g. Authorization).
 */
declare function PerformHttpRequest(
  this: void,
  url: string,
  cb: AmericasmHttpCallback,
  method?: string,
  data?: string,
  headers?: Record<string, string>
): LuaMultiReturn<[requestId: number | undefined, error: string | undefined]>;
declare function PerformHttpRequest(
  this: void,
  url: string,
  method?: string,
  body?: string,
  headers?: Record<string, string>
): LuaMultiReturn<[ok: boolean, message: string | undefined]>;

/**
 * Opens a WebSocket client connection to a backend off the tick thread and returns its id at once
 * (or nil and an error). Events go to this resource only: `onWebSocketOpen(id)`,
 * `onWebSocketMessage(id, data, isBinary)`, `onWebSocketError(id, message)` and always a final
 * `onWebSocketClose(id, code, reason)` (1006 when the link dropped). Needs the http capability
 * (`allow_http_resources`) and the host in `websocket_allowed_hosts` (ports 80/443, or a
 * `host:port` entry) or an exact `host:port` in `private_backend_hosts`. Private, loopback and
 * metadata addresses are blocked after DNS unless the target is a listed private backend; metadata
 * and link-local are always blocked. Prefer wss://. Max 4 sockets per resource, 64 KiB per message,
 * 50 sends/s per socket; a backend that sends more than 200 messages/s is closed with 1008. Pings
 * are answered and sent automatically. Reconnecting is up to the script. Stopping the resource
 * closes its sockets (1001). These events cannot be raised with TriggerEvent.
 * @param url wss:// (or ws://) URL.
 * @param headers Extra handshake headers such as Authorization or Sec-WebSocket-Protocol (max 16).
 */
declare function WebSocketConnect(
  this: void,
  url: string,
  headers?: Record<string, string>
): LuaMultiReturn<[id: number | undefined, error: string | undefined]>;

/**
 * Queues one message on an open WebSocket (after onWebSocketOpen). Text by default (must be UTF-8);
 * pass isBinary = true for raw bytes. Returns true, or false and an error (unknown id, not open
 * yet, over 64 KiB, rate limit or full queue).
 * @param id Id from WebSocketConnect.
 * @param data Message payload (max 64 KiB).
 * @param isBinary Send as a binary frame (default false).
 */
declare function WebSocketSend(
  this: void,
  id: number,
  data: string,
  isBinary?: boolean
): LuaMultiReturn<[ok: boolean, error: string | undefined]>;

/**
 * Starts a clean close of a WebSocket; onWebSocketClose follows. Returns true, or false and an
 * error.
 * @param id Id from WebSocketConnect.
 * @param code 1000 (default) or an application code 3000-4999.
 * @param reason Short reason (max 123 bytes).
 */
declare function WebSocketClose(
  this: void,
  id: number,
  code?: number,
  reason?: string
): LuaMultiReturn<[ok: boolean, error: string | undefined]>;
/**
 * Answers the HTTP requests to `http://<server>:<game port>/<resource>/...` (and to the asset port)
 * with `handler(req, res)`. A request body may have 64 KiB and an answer 1 MiB. A request without
 * an answer after 10 s gets 504, and one whose handler errors gets 500. Calling it again replaces
 * the handler; the handler goes when the resource stops. Works in Lua and on Node.
 * @param handler Called once for each request.
 */
declare function SetHttpHandler(
  this: void,
  handler: (this: void, req: AmericasmHttpRequest, res: AmericasmHttpResponse) => void
): void;

// World

/**
 * Sets the world clock for every player. Returns false for a time out of range.
 * @param hour Hour, 0-23.
 * @param minute Minute, 0-59 (default 0).
 */
declare function SetWorldTime(this: void, hour: number, minute?: number): boolean;

/**
 * Sets the weather for every player: CLEAR, EXTRASUNNY, CLOUDS, OVERCAST, RAIN, THUNDER, FOGGY, ...
 * (the server's preset list; another name is ignored).
 * @param weather Weather preset name (any case).
 */
declare function SetWorldWeather(this: void, weather: string): boolean;

/**
 * Stops (true) or restarts (false) the world clock for every player.
 * @param frozen true to stop the clock.
 */
declare function FreezeWorldTime(this: void, frozen: boolean): boolean;

/**
 * Sets a world door's authoritative lock state and open ratio (0..=1) and broadcasts it to all
 * clients.
 * @param doorHash World door hash.
 * @param locked True to lock the door.
 * @param openRatio Door open ratio clamped to [0.0, 1.0].
 */
declare function SetDoorState(
  this: void,
  doorHash: number | string,
  locked: boolean,
  openRatio: number
): boolean;

/**
 * Spawns a server-authoritative replicated WorldProp (`entity_spawn` capability required on
 * `api_version >= 2`; auto-disposed on resource stop unless `opts.persist == true`).
 * @param modelHash Prop model hash or name.
 * @param x World X coordinate.
 * @param y World Y coordinate.
 * @param z World Z coordinate.
 * @param heading Yaw heading in radians.
 * @param opts Optional `{ frozen, routing_bucket, persist, meta_json }`.
 */
declare function SpawnWorldProp(
  this: void,
  modelHash: number | string,
  x: number,
  y: number,
  z: number,
  heading: number,
  opts?: AmericasmWorldPropOptions
): number;

/**
 * Deletes a server-authoritative WorldProp by NetEntityId (`entity_spawn` capability required on
 * `api_version >= 2`).
 * @param netId Authoritative WorldProp NetEntityId (> 0).
 */
declare function DeleteWorldProp(this: void, netId: number): boolean;

/**
 * Spawns a server-authoritative replicated NPC ped (`entity_spawn` capability required on
 * `api_version >= 2`; auto-disposed on resource stop, routing-bucket isolated, and subject to
 * OneSync global/zone caps).
 * @param modelHash Ped model hash or name.
 * @param x World X coordinate.
 * @param y World Y coordinate.
 * @param z World Z coordinate.
 * @param heading Yaw heading in radians.
 * @param opts Optional `{ routing_bucket, frozen, invincible, scenario, meta_json, max_health,
 * health, death_seconds }`. The health options need the `ped_damage` capability to matter (see
 * SetPedHealth).
 */
declare function SpawnServerPed(
  this: void,
  modelHash: number | string,
  x: number,
  y: number,
  z: number,
  heading: number,
  opts?: AmericasmServerPedOptions
): number;

/**
 * Deletes a server-authoritative replicated NPC ped by NetEntityId (`entity_spawn` capability
 * required on `api_version >= 2`).
 * @param netId Authoritative ServerPed NetEntityId (> 0).
 */
declare function DeleteServerPed(this: void, netId: number): boolean;

/**
 * Sets the health of a ped this resource spawned with SpawnServerPed (`ped_damage` capability
 * required on `api_version >= 2`). 0 kills the ped and fires `pedDied(netId, 0, 0)`; above 0 heals
 * it, or revives a dead ped. Health is capped at the ped's max health and every player sees the
 * change. Peds spawned by a resource with `ped_damage` can be shot by players: the server checks
 * each hit (attacker alive, same routing bucket, in range of the held weapon, at most the weapon's
 * damage, at most 16 hits a second) and tells only the owning resource through `pedDamaged(netId,
 * attacker, weaponHash, damage, healthLeft, lethal)` and, on a kill, `pedDied(netId, killer,
 * weaponHash)`. A dead ped's body is removed after the spawn option `death_seconds` (default 30, 0
 * keeps it).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 * @param health New health, 0 up to the ped's max health.
 */
declare function SetPedHealth(this: void, netId: number, health: number): boolean;

/**
 * Returns the health of a ped this resource spawned with SpawnServerPed, or nil for any other ped
 * (`ped_damage` capability required on `api_version >= 2`).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 */
declare function GetPedHealth(this: void, netId: number): number | undefined;

/**
 * Sets the max health (1 to 10000, default 100) of a ped this resource spawned with SpawnServerPed.
 * Health above the new max drops to it (`ped_damage` capability required on `api_version >= 2`).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 * @param maxHealth New max health, 1 to 10000.
 */
declare function SetPedMaxHealth(this: void, netId: number, maxHealth: number): boolean;

/**
 * Returns the max health of a ped this resource spawned with SpawnServerPed, or nil for any other
 * ped (`ped_damage` capability required on `api_version >= 2`).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 */
declare function GetPedMaxHealth(this: void, netId: number): number | undefined;

/**
 * Makes a ped this resource spawned with SpawnServerPed take no damage from players, or lets it
 * take damage again (`ped_damage` capability required on `api_version >= 2`). SetPedHealth still
 * works on an invincible ped.
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 * @param invincible `true` to ignore player hits.
 */
declare function SetPedInvincible(this: void, netId: number, invincible: boolean): boolean;

/**
 * Returns `true` when a ped this resource spawned with SpawnServerPed is dead (`ped_damage`
 * capability required on `api_version >= 2`).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 */
declare function IsPedDead(this: void, netId: number): boolean;

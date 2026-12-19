/* eslint-disable @typescript-eslint/no-explicit-any -- event, callback and SQL values are free-form */

// Types

/** A clothing or barber shop zone registered by the server. */
interface AmericasmShopZone {
  /** Zone id. */
  id: string;
  /** Display name. */
  name: string;
  /** Shop kind, for example clothing or barber. */
  kind: string;
  /** World X of the centre. */
  x: number;
  /** World Y of the centre. */
  y: number;
  /** World Z of the centre. */
  z: number;
  /** Radius in metres. */
  radius: number;
}

/** A notification for Notify and NotifyPlayer. */
interface AmericasmNotice {
  /** Title line. */
  title?: string;
  /** Text. */
  description?: string;
  /** Used in place of `description`. */
  text?: string;
  /** Used in place of `description`. */
  message?: string;
  /** info (or inform), success, warning or error. */
  type?: 'info' | 'inform' | 'success' | 'warning' | 'error';
  /** How long it shows, in milliseconds. */
  duration?: number;
}

/** A car's tracked state (GetVehicleState). */
interface AmericasmVehicleState {
  /** Model hash. */
  model: number;
  /** World X. */
  x: number;
  /** World Y. */
  y: number;
  /** World Z. */
  z: number;
  /** Heading. */
  heading: number;
  /** Speed. */
  speed: number;
  /**
   * Seat (0 is the driver) to player id. When seat 0 is empty and the seats from 1 on are taken
   * without a gap, this arrives as an array that starts with seat 1.
   */
  occupants: Record<number, number>;
  /**
   * 0 off or game-controlled, 1 low beam, 2 high beam. Missing for a car known only from a player's
   * report.
   */
  lights?: 0 | 1 | 2;
  /** Indicator state. Missing for a car known only from a player's report. */
  indicators?: { left: boolean; right: boolean };
  /** False after SetVehicleEngineOn(false). Missing for a car known only from a player's report. */
  engine_on?: boolean;
}

/**
 * Receives the answer of an HTTP request. `status` is 0 and `errorData` says why when no answer
 * arrived; `errorData` is `HTTP <code>` for 4xx and 5xx.
 */
type AmericasmHttpCallback = (
  status: number,
  body: string | null,
  headers: Record<string, string> | null,
  errorData: string | null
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
  defer(): void;
  /** Shows a message on the player's loading screen. */
  update(message: string): void;
  /** Lets the player in, or refuses them with a reason. */
  done(reason?: string): void;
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
  /** Server id of the player hit; missing on a miss. */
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

/** A manifest key that GetResourceMetadata and GetNumResourceMetadata read. */
type AmericasmResourceMetadataKey =
  'name' | 'version' | 'author' | 'description' | 'dependency' | 'provide' | 'fx_version' | 'lua54';

/** A command that a loaded resource registered (GetRegisteredCommands). */
interface AmericasmRegisteredCommand {
  /** The resource that registered it. */
  resource: string;
  /** Command name, without the slash. */
  name: string;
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
  setDataHandler: (cb: (data: string) => void) => void;
}

/** The answer to a request that the handler of SetHttpHandler gets. */
interface AmericasmHttpResponse {
  /** Sets the status code and the headers of the answer. */
  writeHead: (status: number, headers?: Record<string, string>) => void;
  /** Adds data to the body of the answer. */
  write: (data: string) => void;
  /** Sends the answer, with data at the end of its body. It may come later, as from a timer. */
  send: (data: string) => void;
}

// Events

/**
 * The events that server scripts handle, by name, with their handlers: AmericasM's server and
 * shared events. Extend it to type an event that your server scripts handle. Pass your events
 * through `AmericasmDefineEvents`, so each handler is checked.
 */
interface AmericasmServerEvents {
  /** A resource started (this one included). */
  onResourceStart: (resourceName: string) => void;
  /** A resource is stopping. Clean up here. */
  onResourceStop: (resourceName: string) => void;
  /**
   * A player is connecting. Use deferrals (defer, update, done) to hold or refuse them; `source` is
   * their id. Cancellable.
   */
  playerConnecting: (
    name: string,
    setKickReason: (reason: string) => void,
    deferrals: AmericasmDeferrals
  ) => void;
  /** A player has fully joined. */
  playerJoining: (source: number, name: string) => void;
  /**
   * The player is in the world, on the server's spawn, as their saved character with no swap left.
   * Once per connection; release a SetPlayerSpawnHold here.
   */
  'americasm:playerReady': (source: number) => void;
  /** A player left or was kicked. */
  playerDropped: (source: number, reason: string) => void;
  /** The server confirmed a player death. */
  playerDied: (
    victimId: number,
    killerId: number,
    weaponHash: number,
    x: number,
    y: number,
    z: number
  ) => void;
  /** A player hit another player. Cancel to block the damage. Cancellable. */
  OnWeaponDamage: (
    attacker: number,
    victim: number,
    weaponHash: number,
    damage: number,
    hitBone: number
  ) => void;
  /** `OnWeaponDamage` with its details in a table. Cancellable. */
  weaponDamageEvent: (sender: number, data: AmericasmWeaponDamageEventData) => void;
  /** A client wants to create an entity. Cancel to refuse it. Cancellable. */
  OnEntityCreating: (
    source: number,
    entityType: string,
    modelHash: number,
    x: number,
    y: number,
    z: number
  ) => void;
  /** A client caused an explosion. Cancel to stop it. Cancellable. */
  explosionEvent: (sender: number, data: AmericasmExplosionEventData) => void;
  /** Anti-cheat flagged a player. */
  OnSuspiciousAction: (source: number, category: string, details: string, strikes: number) => void;
  /** A player is about to drop a weapon. Cancel to keep it in their hands. Cancellable. */
  OnWeaponDrop: (source: number, data: AmericasmWeaponDropData) => void;
  /** A weapon was dropped on the ground. */
  weaponDropped: (source: number, data: AmericasmWeaponDropData) => void;
  /** A player is about to pick up a weapon. Cancel to refuse it. Cancellable. */
  OnWeaponPickup: (source: number, data: AmericasmWeaponDropData) => void;
  /** A weapon was picked up. */
  weaponPickedUp: (source: number, data: AmericasmWeaponDropData) => void;
  /**
   * A player fired. `data` is { source, weaponHash, x, y, z, hit, victimId, count }, coalesced to
   * about 10 per second per player.
   */
  'americasm:shotFired': (source: number, data: AmericasmShotFiredData) => void;
  /**
   * A player went over a SetNetEventRateLimit limit; the extra events were dropped. Raised at most
   * once per window (and once a second) for each player and event.
   */
  onNetEventRateLimited: (player: number, eventName: string) => void;
  /** A resource's settings were changed in the panel. */
  onResourceConfigChanged: (resourceName: string, values: Record<string, unknown>) => void;
  /** A player hit a server ped of this resource (needs the ped_damage capability). */
  pedDamaged: (
    netId: number,
    attacker: number,
    weaponHash: number,
    damage: number,
    remaining: number,
    lethal: boolean
  ) => void;
  /** A server ped of this resource died. */
  pedDied: (netId: number, killer: number, weaponHash: number) => void;
  /** A WebSocket opened by this resource connected. */
  onWebSocketOpen: (id: number) => void;
  /** A message arrived on one of this resource's WebSockets. */
  onWebSocketMessage: (id: number, data: string, isBinary: boolean) => void;
  /** A WebSocket of this resource failed. */
  onWebSocketError: (id: number, message: string) => void;
  /** A WebSocket of this resource closed (1006 when the link dropped). */
  onWebSocketClose: (id: number, code: number, reason: string) => void;
}

/** The handler of a known event, or any handler for another event name. */
type AmericasmEventHandler<Name extends string> = Name extends keyof AmericasmServerEvents
  ? AmericasmServerEvents[Name]
  : (...args: any[]) => void;

/**
 * Checks the events you add to `AmericasmServerEvents`, and gives them back: every handler must be
 * a function, which may be async, or TypeScript reports the event. Extend the interface with it:
 *
 * ```ts
 * interface AmericasmServerEvents extends AmericasmDefineEvents<{
 *   'bank:paid': (playerId: number, amount: number) => void;
 * }> {}
 * ```
 */
type AmericasmDefineEvents<
  Events extends { [Name in keyof Events]: (...args: never[]) => unknown }
> = Events;

// Audio

/**
 * Sets the volume of one player's game sound (world, radio, weapons), from 0.0 (silent) to 1.0
 * (normal) (`audio` capability required on `api_version >= 2`). Voice chat and PlayPlayerSound
 * sounds are not affected. The player's own volume comes back when the resource stops or the player
 * leaves the server.
 * @param source Player server id.
 * @param volume 0.0 to 1.0.
 */
declare function SetPlayerGameVolume(source: number, volume: number): boolean;

/**
 * Mutes or unmutes one player's game sound (`audio` capability required on `api_version >= 2`).
 * Voice chat and PlayPlayerSound sounds keep playing. The mute is lifted when the resource stops or
 * the player leaves the server.
 * @param source Player server id.
 * @param muted `true` to mute the game.
 */
declare function SetPlayerAudioMuted(source: number, muted: boolean): boolean;

/**
 * Returns the game volume last set for a player with SetPlayerGameVolume (1.0 when never set), or
 * nil when the player is not connected (`audio` capability required on `api_version >= 2`).
 * @param source Player server id.
 */
declare function GetPlayerGameVolume(source: number): number | null;

/**
 * Returns `true` when the player's game sound was muted with SetPlayerAudioMuted (`audio`
 * capability required on `api_version >= 2`).
 * @param source Player server id.
 */
declare function IsPlayerAudioMuted(source: number): boolean;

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
  source: number,
  file: string,
  opts?: AmericasmPlayerSoundOptions
): number | null;

/**
 * Stops a sound started with PlayPlayerSound for that player, with a short fade (`audio` capability
 * required on `api_version >= 2`).
 * @param source Player server id.
 * @param soundId Sound id returned by PlayPlayerSound.
 */
declare function StopPlayerSound(source: number, soundId: number): boolean;

/**
 * Stops every sound this resource is playing to a player (`audio` capability required on
 * `api_version >= 2`).
 * @param source Player server id.
 */
declare function StopAllPlayerSounds(source: number): void;

// Combat

/**
 * Resets server-authoritative health, clears the player:downed state bag, and sends an in-place
 * ServerRespawn at the player's current coordinates.
 * @param targetId Connected target PlayerId (> 0).
 * @param health Optional restored health (default 100.0, clamped 1..=200).
 */
declare function RevivePlayer(targetId: number, health?: number): boolean;

/**
 * Sets a player's server-authoritative health (clamped 0..=200) and notifies interested clients.
 * @param targetId Connected target PlayerId (> 0).
 * @param health Target health in [0, 200].
 */
declare function SetPlayerHealth(targetId: number, health: number): boolean;

/**
 * Grants a weapon hash into the player's authoritative loadout and instructs the client to equip
 * it.
 * @param targetId Connected target PlayerId (> 0).
 * @param weaponHash Weapon hash or name.
 * @param ammo Initial ammunition count (clamped 0..=9999).
 */
declare function GivePlayerWeapon(
  targetId: number,
  weaponHash: number | string,
  ammo: number
): boolean;

/**
 * Revokes a weapon hash from the player's authoritative loadout and strips it on the client.
 * @param targetId Connected target PlayerId (> 0).
 * @param weaponHash Weapon hash or name.
 */
declare function RemovePlayerWeapon(targetId: number, weaponHash: number | string): boolean;

// Commands

/**
 * Registers a chat or console command with an optional restricted admin flag.
 * @param commandName Command name without leading slash.
 * @param handler Callback executed when the command is invoked.
 * @param restricted If true, requires Ed25519 admin privileges.
 */
declare function RegisterCommand(
  commandName: string,
  handler: (source: number, args: string[], raw: string) => void,
  restricted?: boolean
): void;

// ConVars

/**
 * Reads a string ConVar value by name, returning defaultValue if unset.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param defaultValue Fallback string returned when the ConVar is not set.
 */
declare function GetConvar(name: string, defaultValue: string): string;

/**
 * Reads one of the server's [story] switches by name, or nil for an unknown name.
 * @param name Switch name, for example 'disable_native_weapon_wheel'.
 */
declare function GetStorySwitch(name: string): boolean | null;

/**
 * Reads an integer ConVar value by name, returning defaultValue if unset or non-numeric.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param defaultValue Fallback integer returned when the ConVar is unset or unparseable.
 */
declare function GetConvarInt(name: string, defaultValue: number): number;

/**
 * Sets a server-only ConVar (max 128 B key, 4096 B value, no NUL/CRLF, 512 ConVars total). Never
 * replicated to clients; nil on client VMs.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param value ConVar string value (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetConvar(name: string, value: string): void;

/**
 * Sets a server-authoritative ConVar replicated to clients via GlobalState['__convar:<key>'] (max
 * 128 B key, 4096 B value). Nil on client VMs.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param value Replicated string value (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetConvarReplicated(name: string, value: string): void;

/**
 * Sets a server-info metadata ConVar (`sets`, max 128 B key, 4096 B value). Nil on client VMs.
 * @param name ConVar key (1..=128 ASCII [A-Za-z0-9_.:-]).
 * @param value Server info string value (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetConvarServerInfo(name: string, value: string): void;

/**
 * Sets the server `gametype` ServerInfo ConVar reflected in server info and masterlist heartbeats.
 * Nil on client VMs.
 * @param name Game mode / gametype label (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetGameType(name: string): void;

/**
 * Sets the server `mapname` ServerInfo ConVar reflected in server info and masterlist heartbeats.
 * Nil on client VMs.
 * @param name Map name label (<= 4096 bytes, no NUL/CRLF).
 */
declare function SetMapName(name: string): void;

// Database

/**
 * Executes a read-only parameterized SQL SELECT confined to this resource's `res_<name>__*` table
 * namespace (positional `?` params, max 256 rows).
 * @param sql Parameterized SELECT statement targeting `res_<resource>__*` tables.
 * @param params Optional array of positional `?` parameter values.
 */
declare function DbQuery(sql: string, params?: any[]): Record<string, unknown>[];

/**
 * Executes a parameterized SQL write (`CREATE TABLE`/`INSERT`/`UPDATE`/`DELETE`/`DROP TABLE`)
 * confined to this resource's `res_<name>__*` namespace.
 * @param sql Parameterized DDL/DML statement targeting `res_<resource>__*` tables.
 * @param params Optional array of positional `?` parameter values.
 */
declare function DbExecute(sql: string, params?: any[]): number;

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
  sql: string,
  params?: any[] | Record<string, unknown>
): [result: Record<string, unknown>[] | AmericasmMySqlWriteResult, columns: string[] | null];

/**
 * Runs a list of MySQL-dialect statements as one transaction on the server database: every
 * statement commits or, at the first failure, none does. Used by `MySQL.transaction` in
 * `@americasm-mysql/lib/MySQL.lua`. Needs the `db` capability; counts as one DB call.
 * @param list Up to 64 entries, each `{ sql, params }` with params as for `MySqlExecute`.
 */
declare function MySqlTransaction(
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
  src: number,
  account: string
): [balance: number | null, error: string | null];

/**
 * Sets a player's balance for `'cash'`, `'bank'`, or a custom account to a non-negative integer and
 * persists off-tick in SQLite WAL.
 * @param src Connected player ID (`1..=65535`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 * @param amount New non-negative integer balance (`0..=1000000000`).
 */
declare function SetPlayerMoney(
  src: number,
  account: string,
  amount: number
): [ok: boolean, balanceOrError: number | string];

/**
 * Credits a non-negative integer amount to a player's account with overflow checks and off-tick
 * SQLite WAL persistence.
 * @param src Connected player ID (`1..=65535`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 * @param delta Non-negative integer amount to add.
 */
declare function AddPlayerMoney(
  src: number,
  account: string,
  delta: number
): [ok: boolean, balanceOrError: number | string];

/**
 * Debits a non-negative integer amount from a player's account (rejecting overdrafts) and persists
 * off-tick in SQLite WAL.
 * @param src Connected player ID (`1..=65535`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 * @param delta Non-negative integer amount to deduct.
 */
declare function RemovePlayerMoney(
  src: number,
  account: string,
  delta: number
): [ok: boolean, balanceOrError: number | string];

/**
 * Atomically transfers a positive integer amount between two connected players on the same account
 * and persists both accounts off-tick in SQLite WAL.
 * @param from Sender player ID (`1..=65535`).
 * @param to Recipient player ID (`1..=65535`, distinct from `from`).
 * @param account Account name (`'cash'`, `'bank'`, or custom `^[a-z0-9_]{1,24}$`).
 * @param amount Positive integer amount to transfer.
 */
declare function TransferPlayerMoney(
  from: number,
  to: number,
  account: string,
  amount: number
): [ok: boolean, senderBalanceOrError: number | string, recipientBalance: number | null];

// Entities

/**
 * Player id that simulates a networked entity (a player's own ped returns that player), or -1 when
 * the server owns it or the entity is unknown.
 * @param entity Network entity id or player ped handle.
 */
declare function NetworkGetEntityOwner(entity: number): number;

// EntityAuthority

/**
 * Configures the server-authoritative orphan retention policy for a replicated entity (`0` =
 * DeleteWhenNotRelevant, `1` = DeleteOnOwnerDisconnect, `2` = KeepEntity). Nil on client VMs.
 * @param netId Network entity ID (`NetEntityId`).
 * @param mode Orphan mode (`0` = DeleteWhenNotRelevant, `1` = DeleteOnOwnerDisconnect, `2` =
 * KeepEntity).
 */
declare function SetEntityOrphanMode(netId: number, mode: number): void;

// Debugging

/**
 * Opens a named span in the trace that `profiler record` (console or F8) saves; close it with
 * ProfilerExitScope. Free while nothing records.
 * @param name What the span measures, as the saved trace shows it.
 */
declare function ProfilerEnterScope(name: string): void;

/** Closes the span that the last ProfilerEnterScope opened. */
declare function ProfilerExitScope(): void;

/** True while `profiler record` runs, so a script can add detail only then. */
declare function ProfilerIsRecording(): boolean;

// Events

/**
 * Marks an event name as network-callable and optionally attaches a handler function.
 * @param eventName Name of the network event.
 * @param handler Optional Lua callback invoked when the event fires.
 */
declare function RegisterNetEvent(eventName: string, handler?: (...args: any[]) => void): void;

/**
 * Registers a handler function for a local, engine-originated, or registered network event.
 * Built-in server events include `playerConnecting`, `playerJoining`, `playerDropped`,
 * `playerDied`, `OnWeaponDamage`, `americasm:playerReady` (once per connection, with `source`,
 * when the player is in the world on the server's spawn as their saved character; clients get it
 * too, with `x, y, z, heading`), `onNetEventRateLimited(player, eventName)` (see
 * `SetNetEventRateLimit`), and `americasm:shotFired(source, data)` where `data` is `{ source,
 * weaponHash, x, y, z, hit, victimId, count }` (coalesced to <= ~10 events/s per player via
 * `count`).
 * @param eventName Name of the event to listen for (e.g. `onResourceStart`, `americasm:shotFired`).
 * @param handler Callback receiving event arguments.
 */
declare function AddEventHandler<Name extends keyof AmericasmServerEvents | (string & {})>(
  eventName: Name,
  handler: AmericasmEventHandler<Name>
): void;

/**
 * Triggers a local event across all loaded resources on the current side.
 * @param eventName Event identifier.
 * @param args Bounded serializable arguments (<= 64 KiB).
 */
declare function TriggerEvent(eventName: string, ...args: any[]): void;

/**
 * Cancels the currently dispatching cancellable hook (such as OnEntityCreating, OnWeaponDamage,
 * OnWeaponDrop, or OnWeaponPickup).
 * On Node, call it before the first `await` of the handler.
 */
declare function CancelEvent(): void;

/** Returns true if CancelEvent() was invoked during the current event dispatch. */
declare function WasEventCanceled(): boolean;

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
declare function SetNetEventRateLimit(eventName: string, count: number, windowMs: number): void;

/**
 * Sends a bounded reliable NetEvent from the server to one player ID or -1 (broadcast).
 * @param eventName Client event identifier.
 * @param target Target PlayerId (> 0) or -1 to broadcast to all connected clients.
 * @param args Serializable arguments (<= 64 KiB encoded). An event over 900 bytes travels in
 * pieces and arrives whole, on 4.0 clients.
 */
declare function TriggerClientEvent(eventName: string, target: number, ...args: any[]): void;

// HUD

/**
 * Shows a notification on one player's screen, or every player's with -1, as `Notify` does on the
 * client; no client script is needed. Returns false when the target or the notice is not valid.
 * @param playerId Connected player ID, or -1 for every player.
 * @param notice As `Notify` takes it.
 */
declare function NotifyPlayer(playerId: number, notice: string | AmericasmNotice): boolean;

// KVP

/**
 * Reads a persistent string KVP value owned strictly by the calling resource, or nil if unset.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetResourceKvpString(key: string): string | null;

/**
 * Reads a persistent integer KVP value owned strictly by the calling resource (returns 0 if unset).
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetResourceKvpInt(key: string): number;

/**
 * Reads a persistent floating-point KVP value owned strictly by the calling resource (returns 0.0
 * if unset).
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetResourceKvpFloat(key: string): number;

/**
 * Stores a persistent string KVP entry strictly namespaced to the calling resource (max 128 B key,
 * 64 KiB value; server SQLite WAL / client isolated <data-mp>\kvp\).
 * @param key KVP key (1..=128 bytes, no NUL).
 * @param value String value (<= 64 KiB, no NUL).
 */
declare function SetResourceKvp(key: string, value: string): void;

/**
 * Stores a persistent 64-bit integer KVP entry strictly namespaced to the calling resource.
 * @param key KVP key (1..=128 bytes, no NUL).
 * @param value Signed 64-bit integer value.
 */
declare function SetResourceKvpInt(key: string, value: number): void;

/**
 * Stores a persistent finite floating-point KVP entry strictly namespaced to the calling resource.
 * @param key KVP key (1..=128 bytes, no NUL).
 * @param value Finite floating-point number.
 */
declare function SetResourceKvpFloat(key: string, value: number): void;

/**
 * Deletes a persistent KVP entry owned by the calling resource. Returns true if the key existed.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function DeleteResourceKvp(key: string): boolean;

/**
 * Starts a per-resource KVP prefix scan and returns a handle (>= 1). Capped at 32 active handles
 * per resource.
 * @param prefix Key prefix filter (empty string matches all keys in the calling resource).
 */
declare function StartFindKvp(prefix: string): number;

/**
 * Advances a per-resource KVP find handle and returns the next matching key, or nil when exhausted.
 * @param handle Iterator handle returned by StartFindKvp.
 */
declare function FindKvp(handle: number): string | null;

/**
 * Closes a per-resource KVP find handle and releases its slot.
 * @param handle Iterator handle returned by StartFindKvp.
 */
declare function EndFindKvp(handle: number): boolean;
/**
 * Reads a string KVP value of another resource, without writing. Only works when that resource
 * sets `kvp_shared = true` under `[capabilities]` (`kvp_shared 'yes'` in its fxmanifest); otherwise
 * the value reads as unset (nil).
 * @param resource The resource that owns the value.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetExternalKvpString(resource: string, key: string): string | null;

/**
 * Reads an integer KVP value of another resource, without writing. 0 when unset, or when that
 * resource doesn't set `kvp_shared`.
 * @param resource The resource that owns the value.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetExternalKvpInt(resource: string, key: string): number;

/**
 * Reads a float KVP value of another resource, without writing. 0.0 when unset, or when that
 * resource doesn't set `kvp_shared`.
 * @param resource The resource that owns the value.
 * @param key KVP key (1..=128 bytes, no NUL).
 */
declare function GetExternalKvpFloat(resource: string, key: string): number;

/**
 * Starts a search over the KVP keys of another resource, without writing; go on with FindKvp and
 * EndFindKvp. Finds nothing unless that resource sets `kvp_shared`.
 * @param resource The resource that owns the values.
 * @param prefix Only keys that start with it.
 */
declare function StartFindExternalKvp(resource: string, prefix?: string): number;

// Math

/**
 * Distance between two points; with `useZ == false` (or nil) height is ignored.
 * @param x1 First point (x1, y1, z1).
 * @param x2 Second point (x2, y2, z2).
 * @param useZ Count height.
 */
declare function GetDistanceBetweenCoords(
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number,
  useZ: boolean
): number;

/**
 * 3D distance between two points.
 * @param x1 First point (x1, y1, z1).
 * @param x2 Second point (x2, y2, z2).
 */
declare function Vdist(
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number
): number;

/**
 * Squared 3D distance (no square root: compare with a squared range).
 * @param x1 First point (x1, y1, z1).
 * @param x2 Second point (x2, y2, z2).
 */
declare function Vdist2(
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number
): number;

/**
 * Heading in degrees (0..360, 0 = north/+Y, counter-clockwise like entity headings) of the
 * direction `(dx, dy)`.
 * @param dx X delta.
 * @param dy Y delta.
 */
declare function GetHeadingFromVector_2d(dx: number, dy: number): number;

/**
 * Monotonic milliseconds (integer) since the scripting layer started; use differences for timeouts.
 */
declare function GetGameTimer(): number;

// Permissions

/**
 * True when an ACE principal (such as `group.admin` or `identifier.cta:abc`) is allowed an ace,
 * following inherited principals.
 * @param principal Principal name.
 * @param ace Ace to check, such as `command.kick`.
 */
declare function IsPrincipalAceAllowed(principal: string, ace: string): boolean;

/**
 * Evaluates whether a connected player's verified Ed25519 identity is permitted for an ACE object
 * (supports principal DAG inheritance, wildcards, and explicit-deny precedence).
 * @param playerId Connected player ID (`0` for server console, or `1..=65535`).
 * @param object ACE permission object (e.g. `'command.kick'`, `'admin.menu'`).
 */
declare function IsPlayerAceAllowed(playerId: number, object: string): boolean;

/**
 * Adds a resource-owned ephemeral ACE rule (`allow` or `deny`); requires `ace_mutate = true`
 * capability on `api_version = 2` resources and auto-revokes on resource stop/restart.
 * @param principal Principal name (e.g. `'group.ems'`, `'identifier.cta:<hex>'`).
 * @param object ACE object or wildcard pattern (e.g. `'medical.revive'`, `'command.*'`).
 * @param allow True to allow, false for explicit deny (deny always takes precedence).
 */
declare function AddAce(principal: string, object: string, allow: boolean): boolean;

/**
 * Removes an ephemeral ACE rule previously added by this resource; requires `ace_mutate = true`
 * capability on `api_version = 2`.
 * @param principal Principal name.
 * @param object ACE object pattern.
 */
declare function RemoveAce(principal: string, object: string): boolean;

/**
 * Adds a resource-owned ephemeral principal inheritance link (`child` inherits from `parent`);
 * requires `ace_mutate = true` capability on `api_version = 2`.
 * @param child Child principal (e.g. `'identifier.cta:<hex>'` or `'group.admin'`).
 * @param parent Parent principal (e.g. `'group.mod'`).
 */
declare function AddPrincipal(child: string, parent: string): boolean;

/**
 * Removes an ephemeral principal inheritance link previously added by this resource; requires
 * `ace_mutate = true` capability on `api_version = 2`.
 * @param child Child principal.
 * @param parent Parent principal.
 */
declare function RemovePrincipal(child: string, parent: string): boolean;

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
declare function SetPlayerSpawnHold(playerId: number, held: boolean): void;

/**
 * Makes a player take no damage (from other players and from the game), or take damage again. It
 * stays on the player's character after a model swap. Writes the server-only player State Bag
 * `player:invincible`; a reconnect starts with it off, and it is switched off when the resource that
 * set it stops or crashes.
 * @param playerId The player's server id.
 * @param invincible true for no damage.
 */
declare function SetPlayerInvincible(playerId: number, invincible: boolean): void;

/**
 * Returns true once the player is fully in the world on this connection (they sent
 * `americasm:playerReady`). The `americasm:playerReady` event fires only once; use this to ask
 * later, for example after a resource restart. False for an unknown id; a reconnect starts false.
 * @param playerId The player's server id.
 */
declare function IsPlayerReady(playerId: number): boolean;

/**
 * Returns true while a server script holds the player at the spawn (SetPlayerSpawnHold). On a
 * client, no id means the local player.
 * @param playerId The player's server id (client: defaults to the local player).
 */
declare function IsPlayerSpawnHeld(playerId?: number): boolean;

/**
 * Returns true while a server script made the player invincible (SetPlayerInvincible). On a client,
 * no id means the local player.
 * @param playerId The player's server id (client: defaults to the local player).
 */
declare function IsPlayerInvincible(playerId?: number): boolean;

/** Returns the number of currently connected players in the session. */
declare function GetPlayersCount(): number;

/** Returns the connected player IDs as an ascending array of strings (use tonumber on each). */
declare function GetPlayers(): string[];

/**
 * Returns a character's display name, or nil until the appearance is available.
 * @param playerId Connected player ID (`1..=65535`).
 */
declare function GetPlayerCharacterName(playerId: number): string | null;

/**
 * Returns a player's latest world position as (x, y, z), or the local player's coords when playerId
 * is omitted on client.
 * On Node, the result is `undefined` when the player is unknown.
 * @param playerId Optional PlayerId (defaults to the local player on client).
 */
declare function GetPlayerCoords(playerId?: number): [x: number, y: number, z: number] | undefined;

/**
 * Returns a player's heading in radians (or local player heading when omitted on client).
 * @param playerId Optional PlayerId (defaults to the local player on client).
 */
declare function GetPlayerHeading(playerId?: number): number | null;

/**
 * Returns a player's current health value (or local player health when omitted on client).
 * @param playerId Optional PlayerId (defaults to the local player on client).
 */
declare function GetPlayerHealth(playerId?: number): number | null;

/**
 * Returns true if the specified player (or local player when omitted on client) is seated in a
 * vehicle.
 * @param playerId Optional PlayerId (defaults to the local player on client).
 */
declare function IsPlayerInVehicle(playerId?: number): boolean;

/**
 * The seatbelt flag set with SetPlayerSeatbelt; false when never set.
 * @param playerId The player; the local player when left out.
 */
declare function GetPlayerSeatbelt(playerId?: number): boolean;

/**
 * Returns one identifier of a connected player, or nil. Without `index` it is the verified
 * persistent Ed25519 `cta:<hex>` identity; with it, entry `index` (from 0) of
 * `GetPlayerIdentifiers`.
 * @param playerId Connected player ID (`1..=65535`); a numeric string is accepted.
 * @param index Optional 0-based index into the player's identifiers.
 */
declare function GetPlayerIdentifier(playerId: number, index?: number): string | null;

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
declare function GetPlayerIdentifiers(playerId: number): string[];

/**
 * Returns how many identifiers `GetPlayerIdentifiers` lists for a connected player (0 when
 * unknown).
 * @param playerId Connected player ID (`1..=65535`); a numeric string is accepted.
 */
declare function GetNumPlayerIdentifiers(playerId: number): number;

/**
 * Returns a connected player's first identifier of one type, whole (`steam:1100001...`), or nil
 * when the player has none of that type. Types: `cta`, `steam`, `discord`, `github`, `sso` and
 * `ip`, with or without the colon. `license` and `license2` give the `cta:` identity under that
 * name, so `GetPlayerIdentifierByType(source, 'license')` works in `playerJoining`.
 * @param playerId Connected player ID (`1..=65535`); a numeric string is accepted.
 * @param type Identifier type, without the colon (case ignored).
 */
declare function GetPlayerIdentifierByType(playerId: number, type: string): string | null;

/**
 * Changes a player's model and wardrobe slots, saves them to the character and syncs them to
 * everyone. Slot values count from 1 (0 removes the item). Returns false, and changes nothing, for a
 * model that is not one of the playable characters (a misspelt name).
 * @param src Player id.
 * @param patch Any of model, hair, hairColor, beard, eyebrows, top, pants, shoes, accessories.
 */
declare function SetPlayerAppearance(src: number, patch: AmericasmAppearancePatch): boolean;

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
declare function DropPlayer(targetId: number, reason?: string): boolean;

/**
 * Authoritatively bans (persisted to ban list) and disconnects a connected player with a reason.
 * @param targetId Connected target PlayerId (> 0).
 * @param reason Optional human-readable ban reason (max 160 chars).
 */
declare function BanPlayer(targetId: number, reason?: string): boolean;

// Resources

/**
 * Returns "started" when the named resource is loaded on this side, otherwise "missing".
 * @param resourceName Resource folder name.
 */
declare function GetResourceState(resourceName: string): string;

/** Returns the canonical name of the currently executing resource VM. */
declare function GetCurrentResourceName(): string;

/**
 * Returns the name of the resource that called the currently running export, or nil when no other
 * resource invoked it (engine/host calls, events, ticks).
 */
declare function GetInvokingResource(): string | null;
/**
 * Runs a `.lua` file of this resource (one its manifest lists in its scripts or files) and returns
 * what the file returns. `lib.require` and `require` use it.
 * @param path Path inside the resource, such as "modules/utils.lua".
 * @param resource This resource's name, if given.
 */
declare function LoadResourceModule(path: string, resource?: string): any;

/**
 * Reads a value from a resource's manifest, as FiveM does: name, version, author, description,
 * dependency, provide, fx_version and lua54. Nil when the resource or the value is unknown.
 * @param resource Resource name (or a name that another resource provides).
 * @param key Manifest key, such as "version".
 * @param index Which value, from 0, for a key with several values (dependency). 0 by default.
 */
declare function GetResourceMetadata(
  resource: string,
  key: AmericasmResourceMetadataKey,
  index?: number
): string | null;

/**
 * How many values a resource's manifest has for a key (0 for none).
 * @param resource Resource name.
 * @param key Manifest key, such as "dependency".
 */
declare function GetNumResourceMetadata(
  resource: string,
  key: AmericasmResourceMetadataKey
): number;

/** Every command that loaded resources registered with `RegisterCommand`. */
declare function GetRegisteredCommands(): AmericasmRegisteredCommand[];

/**
 * The names of the commands one resource registered with `RegisterCommand` (an empty list for
 * none).
 * @param resource Resource name.
 */
declare function GetResourceCommands(resource: string): string[];

/** How many resources this side has loaded, the calling one included. */
declare function GetNumResources(): number;

/**
 * The name of the loaded resource at `index` (from 0, by name), or nil past the last one.
 * @param index From 0 to `GetNumResources() - 1`.
 */
declare function GetResourceByFindIndex(index: number): string | null;

/**
 * The value of a script limit by name (such as `event_payload`, `runaway_server` or `memory_hard`),
 * or nil for an unknown name. AmericasM's docs/LIMITS.md lists them all.
 * @param name Limit name, from docs/LIMITS.md.
 */
declare function GetLimit(name: string): number | null;

// RoutingBuckets

/**
 * Assigns a player to an instanced routing bucket (dimension ID; default 0). Players only sync
 * snapshots, vehicles, proximity voice, and entity ownership with peers in the same bucket.
 * @param playerId Target PlayerId.
 * @param bucket Routing bucket / dimension ID (0 = default shared world).
 */
declare function SetPlayerRoutingBucket(playerId: number, bucket: number): void;

/**
 * Returns the current routing bucket (dimension ID) assigned to a player (0 by default).
 * @param playerId Target PlayerId.
 */
declare function GetPlayerRoutingBucket(playerId: number): number;

/**
 * Moves a networked vehicle/entity (`NetEntityId`) into a specific routing bucket (dimension ID).
 * @param netId Network entity ID (`NetEntityId`).
 * @param bucket Routing bucket / dimension ID (0 = default shared world).
 */
declare function SetEntityRoutingBucket(netId: number, bucket: number): void;

// RPC

/**
 * Registers a named server-side RPC handler callable from clients via TriggerServerCallback /
 * AwaitServerCallback (auto-disposed on stop/restart).
 * On Node, the handler must return its answer directly: a promise is not awaited.
 * @param name Unique RPC callback name (e.g. `'coffee:buy'`).
 * @param handler Server handler receiving caller PlayerId and request arguments.
 */
declare function RegisterServerCallback(
  name: string,
  handler: (source: number, ...args: any[]) => any
): boolean;

// Scheduling

/**
 * Registers a per-tick callback guarded by the Lua 5.4 CPU watchdog (0.5 ms warn / 2 ms abort).
 * @param handler Tick callback receiving elapsed milliseconds.
 */
declare function OnTick(handler: (dtMs: number) => void): void;

// StateBags

/**
 * Reads a State Bag key for 'global', 'player:<id>', or 'entity:<net_id>'.
 * @param bagName Target bag ('global', 'player:1', or 'entity:42').
 * @param key State Bag key name.
 */
declare function GetStateBag(bagName: string, key: string): any;

/**
 * Sets a State Bag key (coalesced 1x/tick with equality deduplication).
 * @param bagName Target bag ('global', 'player:1', or 'entity:42').
 * @param key State Bag key name.
 * @param value Primitive value (nil, boolean, integer, number, string).
 * @param replicated Defaults to true; replicate to interested peers.
 */
declare function SetStateBag(bagName: string, key: string, value: any, replicated?: boolean): void;

/**
 * Registers a reactive listener fired whenever matching State Bag keys change (auto-disposed on
 * resource stop/restart).
 * @param keyFilter Exact key name to watch, or nil to watch all keys.
 * @param bagFilter Target bag filter (`'global'`, `'player:1'`, `'player:'`, `'entity:'`), or nil
 * for all bags.
 * @param handler Callback invoked when a matching State Bag entry changes.
 */
declare function AddStateBagChangeHandler(
  keyFilter: string | null,
  bagFilter: string | null,
  handler: (bagName: string, key: string, value: any, reserved: number, replicated: boolean) => void
): number;

/**
 * Unregisters a State Bag change handler previously returned by AddStateBagChangeHandler.
 * @param cookie Numeric watcher cookie returned by AddStateBagChangeHandler.
 */
declare function RemoveStateBagChangeHandler(cookie: number): boolean;

/**
 * Makes a key of a player's State Bag private: replicated writes to it reach that player only,
 * other clients lose the value they had, and server scripts still read it. Lasts until it is turned
 * off or the player leaves. Call it before the first write of the key (the same tick is enough).
 * @param playerId The player who owns the State Bag.
 * @param key State Bag key name (1 to 128 bytes).
 * @param isPrivate Defaults to true; false sends the key to every client again.
 */
declare function SetPlayerStatePrivate(playerId: number, key: string, isPrivate?: boolean): void;
/**
 * The keys that a state bag holds now, sorted. Takes the bag names that `GetStateBag` takes:
 * `global`, `player:<id>` or `entity:<netId>`.
 * @param bagName State bag name.
 */
declare function GetStateBagKeys(bagName: string): string[];

// Vehicles

/**
 * The car a player sits in and the seat: (netId, seat), or (0, -1) when the player is on foot. Seat
 * 0 is the driver.
 * @param playerId The player; the local player when left out.
 */
declare function GetPlayerVehicle(playerId?: number): [netId: number, seat: number];

/**
 * The network ids of every car the script side knows about: on a client the cars in its snapshot,
 * on the server every world car.
 */
declare function GetKnownVehicles(): number[];

/**
 * A car's tracked state by network id, or nil for an unknown car. Fields: model, x, y, z, heading,
 * speed, occupants (seat to player id). From the flags the driver's client sends: lights (0 off or
 * game-controlled normal, 1 low beam, 2 high beam: the game's real light state cannot be read, so
 * the H key and script light calls are what is tracked), indicators ({left, right}, set by script
 * calls and the three indicator keys) and engine_on (true unless a script called
 * SetVehicleEngineOn(false)). A car known only from a player's report has no lights, indicators or
 * engine_on (nil). gear (0 is reverse, 1 first, same as GetVehicleGear) is set on a client only,
 * and only while the game has the car's gearbox awake. No rpm, no exact light state and no true
 * neutral yet.
 * @param netId The car's network id.
 */
declare function GetVehicleState(netId: number): AmericasmVehicleState | null;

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
declare function DeleteServerVehicle(netId: number): boolean;

/**
 * Sets a server vehicle's dirt level (0 clean to 15 filthy, clamped) and syncs it to every client,
 * including late joiners.
 * @param netId Authoritative vehicle NetEntityId (> 0).
 * @param level Dirt level, clamped to [0.0, 15.0].
 */
declare function SetVehicleDirt(netId: number, level: number): boolean;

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
  url: string,
  cb: AmericasmHttpCallback,
  method?: string,
  data?: string,
  headers?: Record<string, string>
): [requestId: number | null, error: string | null];
declare function PerformHttpRequest(
  url: string,
  method?: string,
  body?: string,
  headers?: Record<string, string>
): [ok: boolean, message: string | null];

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
  url: string,
  headers?: Record<string, string>
): [id: number | null, error: string | null];

/**
 * Queues one message on an open WebSocket (after onWebSocketOpen). Text by default (must be UTF-8);
 * pass isBinary = true for raw bytes. Returns true, or false and an error (unknown id, not open
 * yet, over 64 KiB, rate limit or full queue).
 * @param id Id from WebSocketConnect.
 * @param data Message payload (max 64 KiB).
 * @param isBinary Send as a binary frame (default false).
 */
declare function WebSocketSend(
  id: number,
  data: string,
  isBinary?: boolean
): [ok: boolean, error: string | null];

/**
 * Starts a clean close of a WebSocket; onWebSocketClose follows. Returns true, or false and an
 * error.
 * @param id Id from WebSocketConnect.
 * @param code 1000 (default) or an application code 3000-4999.
 * @param reason Short reason (max 123 bytes).
 */
declare function WebSocketClose(
  id: number,
  code?: number,
  reason?: string
): [ok: boolean, error: string | null];
/**
 * Answers the HTTP requests to `http://<server>:<game port>/<resource>/...` (and to the asset port)
 * with `handler(req, res)`. A request body may have 64 KiB and an answer 1 MiB. A request without
 * an answer after 10 s gets 504, and one whose handler errors gets 500. Calling it again replaces
 * the handler; the handler goes when the resource stops. Works in Lua and on Node.
 * @param handler Called once for each request.
 */
declare function SetHttpHandler(
  handler: (req: AmericasmHttpRequest, res: AmericasmHttpResponse) => void
): void;

// World

/** Returns all server-registered RP Clothing and Barber shop zones. */
declare function GetShopZones(): AmericasmShopZone[];

/**
 * The server's world clock: hour, minute, second, and whether it is frozen. On a client, nothing
 * while the server does not control the clock.
 */
declare function GetWorldTime(): [hour: number, minute: number, second: number, frozen: boolean];

/**
 * The server's weather preset name (on a client, nil while the server does not control the
 * weather).
 */
declare function GetWorldWeather(): string | null;

/**
 * Sets the world clock for every player. Returns false for a time out of range.
 * @param hour Hour, 0-23.
 * @param minute Minute, 0-59 (default 0).
 */
declare function SetWorldTime(hour: number, minute?: number): boolean;

/**
 * Sets the weather for every player: CLEAR, EXTRASUNNY, CLOUDS, OVERCAST, RAIN, THUNDER, FOGGY, ...
 * (the server's preset list; another name is ignored).
 * @param weather Weather preset name (any case).
 */
declare function SetWorldWeather(weather: string): boolean;

/**
 * Stops (true) or restarts (false) the world clock for every player.
 * @param frozen true to stop the clock.
 */
declare function FreezeWorldTime(frozen: boolean): boolean;

/**
 * Sets a world door's authoritative lock state and open ratio (0..=1) and broadcasts it to all
 * clients.
 * @param doorHash World door hash.
 * @param locked True to lock the door.
 * @param openRatio Door open ratio clamped to [0.0, 1.0].
 */
declare function SetDoorState(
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
declare function DeleteWorldProp(netId: number): boolean;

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
declare function DeleteServerPed(netId: number): boolean;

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
declare function SetPedHealth(netId: number, health: number): boolean;

/**
 * Returns the health of a ped this resource spawned with SpawnServerPed, or nil for any other ped
 * (`ped_damage` capability required on `api_version >= 2`).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 */
declare function GetPedHealth(netId: number): number | null;

/**
 * Sets the max health (1 to 10000, default 100) of a ped this resource spawned with SpawnServerPed.
 * Health above the new max drops to it (`ped_damage` capability required on `api_version >= 2`).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 * @param maxHealth New max health, 1 to 10000.
 */
declare function SetPedMaxHealth(netId: number, maxHealth: number): boolean;

/**
 * Returns the max health of a ped this resource spawned with SpawnServerPed, or nil for any other
 * ped (`ped_damage` capability required on `api_version >= 2`).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 */
declare function GetPedMaxHealth(netId: number): number | null;

/**
 * Makes a ped this resource spawned with SpawnServerPed take no damage from players, or lets it
 * take damage again (`ped_damage` capability required on `api_version >= 2`). SetPedHealth still
 * works on an invincible ped.
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 * @param invincible `true` to ignore player hits.
 */
declare function SetPedInvincible(netId: number, invincible: boolean): boolean;

/**
 * Returns `true` when a ped this resource spawned with SpawnServerPed is dead (`ped_damage`
 * capability required on `api_version >= 2`).
 * @param netId ServerPed NetEntityId returned by SpawnServerPed.
 */
declare function IsPedDead(netId: number): boolean;

/// <reference types="../shared/exports" />

/* eslint-disable @typescript-eslint/no-explicit-any -- export arguments and results are free-form */

/*
 * The client exports of AmericasM 3.6.3's built-in resources, from https://americasm.tech/api/v1/sdk.json.
 *
 * Only the client's own: the shared ones are in `shared/exports.d.ts`, which this entry references,
 * so a client script with it calls both. Each resource's exports exist only while the server runs
 * that resource.
 */

interface AmericasmClientExports {
  /** ACE-protected server administration commands (/tp, /bring, /freeze, /kick, /ban, /givecash, /time, /weather, /announce) */
  'americasm-admin': {
    /** Returns true if local player is currently admin-frozen. */
    isPlayerFrozen(this: void): boolean;
    /** Returns the most recent server announcement text. */
    getLastAnnouncement(this: void): string;
  };
  /** Flat Industrial NUI Admin Panel & staff actions (/noclip, /spectate, /tpwp, /heal, /admindv, /car) gated by ACE */
  'americasm-admin-menu': {
    /** Returns local staff UI state (menuOpen, noclip, spectateTarget). */
    GetAdminClientState(this: void): Record<string, unknown>;
  };
  /** First-join character creator (name, ped, appearance) in a private routing bucket, with one-time starter grants and an appearance lock after creation */
  'americasm-character-creator': {
    /** Returns true while the client character creator session is open. */
    IsCreatorOpen(this: void): boolean;
    /** Returns true once the local character is permanently RP-locked. */
    IsCharacterLocked(this: void): boolean;
  };
  /** Chat with local (proximity) and global messages, optional roleplay commands (/me, /do, /ooc), /players, /id, /pos and synced emotes (/e, /stopemote) */
  'americasm-chat': {
    /** Returns number of cached client chat/RP messages. */
    getChatHistoryCount(this: void): number;
  };
  /** Opt-in clean-room FiveM-style compatibility layer: json, vector3, promise, Citizen.Await, player/entity natives, OneSync-style entity shims, ExecuteCommand ACE/convars, and a NUI fetch() bridge. Converted fxmanifest.lua resources import it automatically. */
  'americasm-compat-fivem': {
    /** Returns a clean-room ped handle for the local player (-1 or omitted) or specified player ID. */
    GetPlayerPed(this: void, playerId?: number): number;
    /** Returns true if the specified entity handle is dead. */
    IsEntityDead(this: void, entity: number): boolean;
    /** Returns true if the specified ped handle is dead or dying. */
    IsPedDeadOrDying(this: void, ped: number, checkMelee?: boolean): boolean;
    /** Returns true if the specified player (-1 or omitted for local player) is dead. */
    IsPlayerDead(this: void, playerId?: number): boolean;
    /** FiveM-style per-frame DrawMarker: shows a world marker while it keeps being drawn. */
    DrawMarker(
      this: void,
      markerType: number,
      x: number,
      y: number,
      z: number,
      ...args: any[]
    ): void;
    /** Plate text the server set for this vehicle handle, or an empty string. */
    GetVehicleNumberPlateText(this: void, vehicle: number): string;
    /** Number of markers DrawMarker is currently showing for this resource. */
    DrawnMarkerCount(this: void): number;
    /** Calls the client compat function `name` (for tests). */
    CallCompat(this: void, name: string, ...args: any[]): any;
  };
  /** Opt-in ESX-style and QBCore-style bridge for converted FiveM resources: getSharedObject / GetCoreObject, xPlayer / Player money, accounts, jobs, items, metadata, server callbacks, usable items, commands, notifications, player events and locales. Uses americasm-economy and americasm-inventory when they run; works on its own otherwise. Converted resources that depend on es_extended or qb-core import it automatically. */
  'americasm-compat-framework': {
    /** The local player's plain data as last sent by the server. */
    GetPlayerData(this: void): Record<string, unknown> | undefined;
    /** True once the local player's data arrived. */
    IsPlayerLoaded(this: void): boolean;
  };
  /** Server-authoritative death handling: hospital respawn for any game mode, plus an optional roleplay downed state (bleedout HUD, EMS pings, CPR revive) that follows the gameplay preset */
  'americasm-death-respawn': {
    /** Returns true while the local player is incapacitated. */
    IsLocalDowned(this: void): boolean;
    /** Returns true while authoritative recovery/respawn is pending in any mode. */
    IsRespawnPending(this: void): boolean;
    /** Returns the latest authoritative recovery generation received by the client. */
    GetRecoveryGeneration(this: void): number;
    /** Returns the most recent hospital respawn location. */
    GetLastHospital(this: void): Record<string, unknown> | undefined;
  };
  /** Server-authoritative multi-account economy (SQLite WAL EconomyBridge, Bank/ATM lib.target zones, transfer logs) */
  'americasm-economy': {
    /** Returns locally synced client balance for cash, bank, or custom account. */
    GetClientBalance(this: void, account?: string): number;
  };
  /** Emote wheel for any game mode: press F5 (or /emotes), pick an emote with the mouse, everyone nearby sees it. Centre button stops the emote. */
  'americasm-emotes': {
    /** Opens the emote wheel. */
    OpenWheel(this: void): boolean;
    /** Closes the emote wheel. */
    CloseWheel(this: void): boolean;
    /** The emotes on the wheel: { id, label, dict, clip, flags }. */
    GetEmotes(this: void): Record<string, unknown>[];
    /** Plays a wheel emote by id (synced to nearby players). */
    PlayEmoteById(this: void, id: string): boolean;
  };
  /** Persistent SQLite personal vehicle garages with map blips, 3D markers, [E] lib.target NUI garage menu & SpawnServerVehicle */
  'americasm-garage': {
    /** Returns locally cached list of the player's garage vehicles. */
    GetCachedGarageVehicles(this: void): Record<string, unknown>[];
  };
  /** Weight & slot SQLite inventory with [I] Flat Industrial NUI menu and synced WorldProp ground drops & [E] pickups */
  'americasm-inventory': {
    /** Returns locally mirrored inventory state. */
    GetLocalInventory(this: void): Record<string, unknown>;
  };
  /** Optional roleplay pack: starter jobs (Delivery, Police, EMS) with Job Center blip/marker, Flat Industrial NUI selector, GPS route blips, lib.progressBar & economy payouts */
  'americasm-jobs-starter': {
    /** Returns locally synced job, duty status, and active route checkpoint. */
    GetClientJobState(this: void): Record<string, unknown>;
  };
  /** Standard AmericasM V2 framework developer kit (lib.callback, lib.zones, lib.math, lib.table, lib.cache, lib.notify, lib.showTextUI, lib.registerContext, lib.progressBar, lib.skillCheck, lib.inputDialog, lib.blips, lib.markers) */
  'americasm-lib': {
    /** Legacy V1 client callback trigger (use lib.callback.await in V2). */
    TriggerCallback(this: void, name: string, ...args: any[]): number;
    /** Reads and consumes a completed V1 callback response. */
    GetCallbackResult(this: void, reqId: number): Record<string, unknown> | undefined;
    /** Returns current pending and completed V1 callback counts. */
    GetCallbackStats(this: void): Record<string, unknown>;
    /** Registers a legacy V1 [E] interact zone. */
    RegisterInteractZone(
      this: void,
      id: string,
      x: number,
      y: number,
      z: number,
      radius?: number,
      prompt?: string,
      eventName?: string
    ): boolean;
    /** Removes a legacy V1 interact zone. */
    RemoveInteractZone(this: void, id: string): boolean;
    /** Finds the nearest legacy V1 interact zone. */
    FindNearestZone(
      this: void,
      px: number,
      py: number,
      pz: number
    ): Record<string, unknown> | undefined;
    /** Shows a client toast notification. */
    Notify(this: void, text: string): boolean;
    /** Shows a client contextual help prompt. */
    HelpText(this: void, text: string): boolean;
    /** Runs the lib.points, lib.timer, lib.addKeybind, radial and alert dialog checks and returns { ok, checks, failures }. */
    SelfTest(this: void): Record<string, unknown>;
  };
  /** Configurable and persistent custom map markers (blips, radius zones, and proximity 3D ground markers) with ACE-gated admin commands and server exports. */
  'americasm-map-markers': {
    /** Returns the number of markers currently rendered for the local player. */
    getActiveMarkerCount(this: void): number;
    /** Returns a sorted list of marker ids currently rendered for the local player. */
    getActiveMarkerIds(this: void): string[];
    /** Returns live blip, radius blip, and 3D proximity state for a rendered marker id. */
    getRenderedMarker(this: void, id: string): Record<string, unknown> | undefined;
    /** Returns all currently active blip handles owned by this resource. */
    getActiveBlipHandles(this: void): number[];
  };
  /** Permission groups (user, mod, admin, owner) with SQLite persistence and the native ACE engine bridge (/setgroup, /mygroup) */
  'americasm-permissions': {
    /** Returns the local player's synced permission group. */
    GetMyGroup(this: void): string;
  };
  /** Priority connection queue (owner/admin/vip/default tiers, reconnect grace, ACE-gated /setprio) */
  'americasm-queue': {
    /** Returns the most recent server queue status snapshot. */
    GetLastQueueStatus(this: void): Record<string, unknown>;
  };
  /** Live server and client resource performance monitor (/resmon) wired to runtime telemetry & Flat Industrial HUD */
  'americasm-resmon': {
    /** Returns true when the client resmon HUD strip is visible. */
    IsResmonVisible(this: void): boolean;
    /** Returns client peak tick duration, sample count, and latest server snapshot. */
    GetClientTelemetry(this: void): Record<string, unknown>;
  };
  /** Clothing, Barber, Convenience & Weapon ShopZones with minimap blips, 3D markers, lib.target, SubmitShopAppearance & EconomyBridge */
  'americasm-shops': {
    /** Returns the currently opened client shop zone metadata. */
    getActiveShopZone(this: void): Record<string, unknown> | undefined;
  };
  /** Authoritative Harbor/Westside spawn point & ServerRespawn coordinator with RPC spawn listing */
  'americasm-spawnmanager': {
    /** Returns the most recent ServerRespawn directive received by the client. */
    getLastSpawn(this: void): Record<string, unknown> | undefined;
    /** FiveM spawnmanager compatibility. Remembered only: the server (and americasm-death-respawn) always decides when a dead player respawns. */
    setAutoSpawn(this: void, enabled: boolean): void;
    /** FiveM spawnmanager compatibility. Accepted and ignored: the callback is never called, the server owns respawns. */
    setAutoSpawnCallback(this: void, cb: (this: void, ...args: any[]) => any): void;
    /** FiveM spawnmanager compatibility. A dead player is respawned by the server at a configured spawn point (a spawn id string or a table with an id picks one; coordinates from the client are never used). A living player stays where the server placed them. `cb(spawn)` runs and `playerSpawned` fires once the server answers. */
    spawnPlayer(
      this: void,
      spawn?: number | string | Record<string, unknown>,
      cb?: (this: void, ...args: any[]) => any
    ): void;
    /** The last value given to setAutoSpawn (true by default). */
    isAutoSpawnEnabled(this: void): boolean;
    /** FiveM spawnmanager compatibility. Asks the server to respawn the dead local player at a configured spawn point (same rules as cta:spawn:requestRespawn). */
    forceRespawn(this: void): void;
  };
  /** Server-authoritative vehicle spawning, seat locking, headlights/engine state, and owner cleanup (/veh, /dv, /vlock, /seat) */
  'americasm-vehicles': {
    /** Returns number of tracked vehicles known to the client. */
    getKnownVehicleCount(this: void): number;
  };
  /** Proximity (Whisper/Normal/Shout) & Radio Frequency Voice HUD synchronized via State Bags and Flat Industrial NUI */
  'americasm-voice-ui': {
    /** Returns local proximity range, confirmation/lock state, radio frequency, and actual TX state. */
    GetVoiceHudState(this: void): Record<string, unknown>;
    /** Routes a voice range change through the single server-acknowledged request path. */
    RequestVoiceRange(this: void, rangeId: string): boolean;
    /** Updates the HUD TX indicator from actual transmitted audio rather than raw key state. */
    SetVoiceTxState(this: void, active: boolean): boolean;
  };
  /** Weapon wheel for any game mode: hold Tab, point at a weapon or gadget, let go to draw it (or tap Tab and click). The centre puts your hands away. Lists only what you own, each with an icon. */
  'americasm-weaponwheel': {
    /** Opens the weapon wheel. */
    OpenWheel(this: void): boolean;
    /** Closes the weapon wheel. */
    CloseWheel(this: void): boolean;
    /** What the wheel shows now: { id, hash, label, group, held }. */
    GetEntries(this: void): Record<string, unknown>[];
    /** Draws a wheel entry by id ('holster' puts the hands away). */
    SelectById(this: void, id: string): boolean;
  };
  /** First-join welcome card: server name, a short message, the keys that matter and optional rules. Shown once per player (again when amwelcome_version changes); /welcome reopens it. */
  'americasm-welcome': {
    /** True while the welcome card is on screen. */
    IsOpen(this: void): boolean;
  };
  /** ASX roleplay framework core: players, characters, accounts, jobs, groups, metadata, callbacks, commands, usable items and transactional persistence. */
  'asx-core': {
    /** The local character as last sent by the server. */
    GetPlayerData(this: void): Record<string, unknown> | undefined;
    /** True while a character is loaded. */
    IsPlayerLoaded(this: void): boolean;
  };
  /** Development checks across ASX resources. Not needed on a live server. */
  'asx-integration': {
    /** Sends every { name, args } server request at once, without waiting between them. */
    Burst(this: void, calls: Record<string, unknown>): boolean;
    /** Replies of the last burst, in order; nil where none arrived yet. */
    BurstResults(this: void): Record<string, unknown>;
    /** What the big reply and the big event delivered. */
    Received(this: void): Record<string, unknown>;
  };
  /** ASX slot and weight inventory: pockets, hotbar, stashes, trunks, gloveboxes and ground drops. Every change is one database transaction under container locks. */
  'asx-inventory': {
    /** True while the inventory screen is open. */
    IsOpen(this: void): boolean;
  };
}

/// <reference types="./runtime" />

/* eslint-disable @typescript-eslint/no-explicit-any -- export arguments and results are free-form */

/*
 * The server exports of AmericasM 3.7.0's built-in resources, from https://americasm.tech/api/v1/sdk.json.
 *
 * Each resource's exports exist only while the server runs that resource. Typed as the values reach
 * Node: nil as null, several results as a tuple, and no result as undefined.
 */

interface AmericasmServerExports {
  /** ACE-protected server administration commands (/tp, /bring, /freeze, /kick, /ban, /givecash, /time, /weather, /announce) */
  'americasm-admin': {
    /** Returns total admin actions executed since resource start. */
    getAdminActionCount(): number;
  };
  /** Flat Industrial NUI Admin Panel & staff actions (/noclip, /spectate, /tpwp, /heal, /admindv, /car) gated by ACE */
  'americasm-admin-menu': {
    /** Executes a server-verified admin action. */
    ExecuteAction(
      src: number,
      action: string,
      args?: Record<string, unknown>
    ): Record<string, unknown>;
    /** Returns true if staff player currently has noclip active. */
    IsNoclipActive(src: number): boolean;
    /** Returns target player ID being spectated (0 if none). */
    GetSpectateTarget(src: number): number;
    /** Returns recent bounded staff audit log entries. */
    GetAuditLog(): Record<string, unknown>[];
  };
  /** First-join character creator (name, ped, appearance) in a private routing bucket, with one-time starter grants and an appearance lock after creation */
  'americasm-character-creator': {
    /** Returns true if the character creator add-on is enabled. */
    IsEnabled(): boolean;
    /** Enables or disables the character creator add-on. */
    SetEnabled(enabled: boolean): boolean;
    /** Returns true if player has already permanently RP-locked their character. */
    IsCharacterLocked(src: number): boolean;
    /** Begins a solo-bucket character creation session for an unlocked player. */
    BeginCreator(src: number): Record<string, unknown>;
    /** Validates and permanently RP-locks a character with a one-time starter grant. */
    CompleteCreator(
      src: number,
      firstName: string,
      lastName: string,
      pedModel?: string
    ): Record<string, unknown>;
    /** Returns shared CreatorConfig parameters. */
    GetCreatorConfig(): Record<string, unknown>;
  };
  /** Chat with local (proximity) and global messages, optional roleplay commands (/me, /do, /ooc), /players, /id, /pos and synced emotes (/e, /stopemote) */
  'americasm-chat': {
    /** Sends a sanitized system chat message to a player or -1 (broadcast). */
    sendSystemMessage(target: number, message: string): boolean;
  };
  /** Opt-in clean-room FiveM-style compatibility layer: json, vector3, promise, Citizen.Await, player/entity natives, OneSync-style entity shims, ExecuteCommand ACE/convars, and a NUI fetch() bridge. Converted fxmanifest.lua resources import it automatically. */
  'americasm-compat-fivem': {
    /** Returns an ordered list of currently connected player IDs tracked by the compat adapter. */
    GetPlayers(): number[];
    /** Returns the verified Ed25519 cta:<hex> identity for a connected player. */
    GetPlayerIdentifier(src: number): string | null;
    /** Returns a list containing the player's verified cta:<hex> identity (empty if offline). */
    GetPlayerIdentifiers(src: number): string[];
    /** Evaluates native AmericasM ACE permission for a player ID and permission object. */
    IsAceAllowed(src: number, object: string): boolean;
    /** Sets the server-authoritative orphan mode (0/1/2) for a replicated entity. */
    SetEntityOrphanMode(netId: number, mode: 0 | 1 | 2): boolean;
    /** Returns true if the player may change their own look from client scripts (convar amcompat_client_appearance, ACE americasm.appearance). */
    ClientAppearanceAllowed(src: number): boolean;
    /** Records the vehicles a converted resource's vehicles.meta declares (called by its generated americasm_data_files.lua). */
    RegisterDataVehicles(resource: string, vehicles: Record<string, unknown>[]): number;
    /** Vehicles converted resources declared in vehicles.meta: { model, name, make, type, class, resource }, sorted by model. */
    GetDataVehicles(): {
      model: unknown;
      name: unknown;
      make: unknown;
      type: unknown;
      class: unknown;
      resource: unknown;
    }[];
    /** The declared vehicle with this model name, or nil. */
    FindDataVehicle(model: string): Record<string, unknown> | null;
    /** Sets the server gametype ServerInfo ConVar. */
    SetGameType(name: string): boolean;
    /** Sets the server mapname ServerInfo ConVar. */
    SetMapName(name: string): boolean;
    /** Registers a playerConnecting handler with normalized deferrals (defer/update/done). */
    OnPlayerConnecting(handler: (...args: any[]) => any): boolean;
    /** Invokes another resource's export inside pcall and returns (ok, resultOrError). */
    SafeExport(resourceName: string, exportName: string, ...args: any[]): [boolean, any];
    /** Runs the json/vector/promise/helper self-checks and returns { ok, checks, failures }. */
    SelfTest(): { ok: unknown; checks: unknown; failures: unknown };
    /** Calls the server compat function `name` with errors caught: { ok, value | err } (for tests). */
    TryCompat(name: string, ...args: any[]): { ok: unknown; value?: unknown; err?: unknown };
    /** Plate text in the vehicle's veh:plate state bag, or an empty string. */
    GetVehicleNumberPlateText(netId: number): string;
    /** Stores a cleaned plate (8 of A-Z, 0-9, space, '-') in the vehicle's replicated veh:plate state bag. */
    SetVehicleNumberPlateText(netId: number, text: string): boolean;
    /** Sets a server vehicle's dirt (0.0-15.0, clamped) and syncs it to all clients, including late joiners. */
    SetVehicleDirtLevel(netId: number, level: number): boolean;
    /** FiveM GetGamePool: CVehicle, CPed or CObject entities the server knows; other pools are empty. */
    GetGamePool(name: string): number[];
    /** Calls one of the FiveM state getters the compat layer adds (GetVehicleLightsState, GetHeliBodyHealth, ...); nil for an unknown name. */
    CallStateGetter(name: string, ...args: any[]): any;
    /** Name -> real (answered from tracked state) or default (not tracked: logs once, answers FiveM's nothing-set value). */
    StateGetterKinds(): Record<string, 'real' | 'default'>;
    /** True while the player is connected. */
    DoesPlayerExist(src: number): boolean;
    /** Seconds since the player joined (0 if this resource started after they joined). */
    GetPlayerTimeOnline(src: number): number;
    /** Puts a weapon into the player's loadout (GivePlayerWeapon). */
    GiveWeaponToPed(ped: number, weaponHash: number | string, ammo: number): boolean;
    /** Takes a weapon out of the player's loadout (RemovePlayerWeapon). */
    RemoveWeaponFromPed(ped: number, weaponHash: number | string): boolean;
  };
  /** Opt-in ESX-style and QBCore-style bridge for converted FiveM resources: getSharedObject / GetCoreObject, xPlayer / Player money, accounts, jobs, items, metadata, server callbacks, usable items, commands, notifications, player events and locales. Uses americasm-economy and americasm-inventory when they run; works on its own otherwise. Also answers exports.qbx_core (Qbox) with the qbx helpers. Converted resources that depend on es_extended, qb-core or qbx_core import it automatically. */
  'americasm-compat-framework': {
    /** True once the bridge holds data for the player. */
    IsPlayerLoaded(src: number): boolean;
    /** Plain player data: source, identifier, name, money {cash, bank, black_money}, job, items, metadata. */
    GetPlayerData(src: number): {
      source: unknown;
      identifier: unknown;
      name: unknown;
      money: { cash: unknown; bank: unknown; black_money: unknown };
      job: unknown;
      items: unknown;
      metadata: unknown;
    } | null;
    /** Sorted ids of players the bridge has loaded. */
    GetPlayers(): number[];
    /** Online player id for a persistent identifier. */
    GetPlayerByIdentifier(identifier: string): number | null;
    /** Balance of cash (alias money), bank, black_money or a custom account. */
    GetMoney(src: number, account?: string): number;
    /** Credits an account (through americasm-economy when it runs). */
    AddMoney(src: number, account: string, amount: number): boolean;
    /** Debits an account; refuses overdrafts. */
    RemoveMoney(src: number, account: string, amount: number): boolean;
    /** Sets an account balance. */
    SetMoney(src: number, account: string, amount: number): boolean;
    /** Sets the player's job and grade; raises esx:setJob / QBCore:Server:OnJobUpdate. */
    SetJob(src: number, name: string, grade?: number, label?: string, gradeLabel?: string): boolean;
    /** Sets the job duty flag. */
    SetDuty(src: number, onDuty: boolean): boolean;
    /** How many of an item the player has. */
    GetItemCount(src: number, item: string): number;
    /** Gives items (through americasm-inventory when it runs). */
    AddItem(src: number, item: string, count?: number): boolean;
    /** Takes items; refuses when the player has too few. */
    RemoveItem(src: number, item: string, count?: number): boolean;
    /** Stores a metadata value on the player. */
    SetMetadata(src: number, key: string, value: any): boolean;
    /** Reads a metadata value. */
    GetMetadata(src: number, key: string): any;
    /** Runs the usable-item handler a resource registered for the item. */
    UseItem(src: number, item: string): boolean;
    /** Shows a notification to the player. */
    Notify(src: number, message: string, kind?: string): boolean;
    /** Exercises the ESX-style and QBCore-style objects for a loaded player; returns { ok, checks, failures }. */
    SelfTest(src: number): { ok: unknown; checks: unknown; failures: unknown };
  };
  /** Server-authoritative death handling: hospital respawn for any game mode, plus an optional roleplay downed state (bleedout HUD, EMS pings, CPR revive) that follows the gameplay preset */
  'americasm-death-respawn': {
    /** Returns true if player is currently incapacitated. */
    IsDowned(src: number): boolean;
    /** Returns true while an authoritative hospital respawn or downed recovery is pending. */
    IsRecoveryPending(src: number): boolean;
    /** Returns the monotonic death/recovery generation for the player. */
    GetRecoveryGeneration(src: number): number;
    /** Places a player into server-authoritative downed state and notifies EMS. */
    MarkDowned(src: number, x?: number, y?: number, z?: number): Record<string, unknown>;
    /** Revives a downed player in place via native RevivePlayer. */
    RevivePlayer(medicSrc: number, targetSrc: number): Record<string, unknown>;
    /** Respawns a player at the nearest configured hospital. */
    RespawnPlayer(src: number, forceInstant?: boolean): Record<string, unknown>;
    /** Toggles RP downed state vs instant hospital respawn. */
    SetRpDownedEnabled(enabled: boolean): boolean;
    /** Enables or disables the death/respawn add-on. */
    SetEnabled(enabled: boolean): boolean;
  };
  /** Developer tools for script writers (ACE devtools): /coords prints vector3, vector4 and heading ready to paste, /devhud shows live position, heading, speed and the car you sit in (net id, model, plate, gear, engine, lights), /devtime and /devweather set the world clock and weather, /devbag reads a state bag, /devtools opens a menu with all of it. */
  'americasm-devtools': {
    /** True when the player has the ACE devtools (or is the server console). */
    IsAllowed(src: number): boolean;
    /** Sets the world clock if src has devtools; returns ok and a message. */
    SetTime(src: number, hour: number, minute?: number): [boolean, string];
    /** Sets the weather (CLEAR, EXTRASUNNY, CLOUDS, OVERCAST, RAIN, THUNDER, FOGGY, SMOG, CLEARING) if src has devtools; returns ok and a message. */
    SetWeather(
      src: number,
      weather:
        | 'CLEAR'
        | 'EXTRASUNNY'
        | 'CLOUDS'
        | 'OVERCAST'
        | 'RAIN'
        | 'THUNDER'
        | 'FOGGY'
        | 'SMOG'
        | 'CLEARING'
    ): [boolean, string];
  };
  /** Server-authoritative multi-account economy (SQLite WAL EconomyBridge, Bank/ATM lib.target zones, transfer logs) */
  'americasm-economy': {
    /** Reads a player's server-authoritative balance for cash, bank, or custom account. */
    GetMoney(src: number, account?: string): number;
    /** Sets a player's account balance with bounds checks. */
    SetMoney(src: number, account: string, amount: number): Record<string, unknown>;
    /** Credits a positive integer amount to a player's account. */
    AddMoney(src: number, account: string, amount: number): Record<string, unknown>;
    /** Debits a positive integer amount from a player's account (rejecting overdrafts). */
    RemoveMoney(src: number, account: string, amount: number): Record<string, unknown>;
    /** Atomically transfers funds between two online players. */
    TransferMoney(
      fromSrc: number,
      toSrc: number,
      account: string,
      amount: number
    ): Record<string, unknown>;
    /** Returns count of tracked active economy players. */
    GetActivePlayerCount(): number;
    /** Returns all account balances for a player. */
    GetAllAccounts(src: number): Record<string, unknown> | null;
    /** Distributes periodic paychecks to active players. */
    RunPaychecks(): number;
  };
  /** Reference AmericasM V2 freeroam template demonstrating @americasm-lib/init.lua callbacks, menus, and notifications */
  'americasm-freeroam-template': {
    /** Returns the configured freeroam welcome message. */
    getWelcomeMessage(): string;
  };
  /** Persistent SQLite personal vehicle garages with map blips, 3D markers, [E] lib.target NUI garage menu & SpawnServerVehicle */
  'americasm-garage': {
    /** Registers a new persistent personal vehicle for a player. */
    RegisterVehicle(
      src: number,
      model: string,
      plate: string,
      garageId?: string
    ): Record<string, unknown>;
    /** Stores a player-owned vehicle at a nearby garage and persists state. */
    StoreVehicle(src: number, plate: string, garageId?: string): Record<string, unknown>;
    /** Spawns a stored player-owned vehicle at a nearby garage. */
    SpawnVehicle(src: number, plate: string, garageId?: string): Record<string, unknown>;
    /** Toggles owner-only lock state for a registered plate. */
    ToggleLock(src: number, plate: string): Record<string, unknown>;
    /** Returns true if player owns the specified license plate. */
    IsOwner(src: number, plate: string): boolean;
    /** Returns all persisted vehicles owned by a player. */
    GetOwnedVehicles(src: number): Record<string, unknown>;
  };
  /** Weight & slot SQLite inventory with [I] Flat Industrial NUI menu and synced WorldProp ground drops & [E] pickups */
  'americasm-inventory': {
    /** Adds bounded stack/weight-checked items to a player's inventory. */
    AddItem(src: number, itemId: string, qty: number): Record<string, unknown>;
    /** Removes items from a player's inventory. */
    RemoveItem(src: number, itemId: string, qty: number): Record<string, unknown>;
    /** Returns player's inventory items, slot usage, and weight summary. */
    GetInventory(src: number): Record<string, unknown> | null;
    /** Returns true if player holds at least minQty of an item. */
    HasItem(src: number, itemId: string, minQty?: number): boolean;
    /** Atomically transfers items between two players. */
    TransferItem(
      fromSrc: number,
      toSrc: number,
      itemId: string,
      qty: number
    ): Record<string, unknown>;
    /** Drops items from inventory and spawns a synced WorldProp pickup. */
    DropItem(src: number, itemId: string, qty: number): Record<string, unknown>;
    /** Adds items at runtime: { [id] = { label, weight (grams), stack, maxStack, usable, description } }. Built-in items are kept; using a usable one raises cta:inventory:itemUsed. */
    RegisterItems(
      defs: Record<
        string,
        {
          label?: unknown;
          weight?: number;
          stack?: unknown;
          maxStack?: unknown;
          usable?: unknown;
          description?: unknown;
        }
      >
    ): Record<string, unknown>;
    /** Every known item: label, weightGrams, stackable, maxStack, usable, description. */
    GetItemDefs(): Record<string, unknown>;
    /** Food that goes bad: { [itemId] = { seconds left per unit, oldest first } }. Items get a shelf life with shelfLifeMinutes (or ox_inventory's degrade). */
    GetFreshness(src: number): Record<string, number[]>;
    /** Picks up a nearby synced WorldProp drop and deletes its prop entity. */
    PickupDrop(src: number, dropId: number): Record<string, unknown>;
  };
  /** Optional roleplay pack: starter jobs (Delivery, Police, EMS) with Job Center blip/marker, Flat Industrial NUI selector, GPS route blips, lib.progressBar & economy payouts */
  'americasm-jobs-starter': {
    /** Returns a player's current job ID, duty flag, route index, and completed count. */
    GetPlayerJob(src: number): Record<string, unknown> | null;
    /** Assigns a player to a configured RP job. */
    SetPlayerJob(src: number, jobId: string): Record<string, unknown>;
    /** Toggles on-duty state for a player's active job. */
    SetOnDuty(src: number, onDuty: boolean): Record<string, unknown>;
    /** Verifies 3D proximity & cooldown and awards the route checkpoint payout. */
    AdvanceCheckpoint(src: number): Record<string, unknown>;
    /** Dispatches the authorized on-duty service vehicle. */
    RequestJobVehicle(src: number): Record<string, unknown>;
    /** Distributes periodic job paychecks to eligible players. */
    PayJobPaychecks(): number;
  };
  /** Standard AmericasM V2 framework developer kit (lib.callback, lib.zones, lib.math, lib.table, lib.cache, lib.notify, lib.showTextUI, lib.registerContext, lib.progressBar, lib.skillCheck, lib.inputDialog, lib.blips, lib.markers) */
  'americasm-lib': {
    /** Legacy V1 callback registration (use lib.callback.register in V2). */
    RegisterCallback(name: string, handler: (source: number, ...args: any[]) => any): boolean;
    /** Invokes a registered V1 callback synchronously. */
    InvokeCallback(name: string, src: number, args: any[]): Record<string, unknown>;
    /** Returns true if a V1 callback name is registered. */
    HasCallback(name: string): boolean;
    /** Returns count of registered V1 callbacks. */
    GetCallbackCount(): number;
    /** Sends a client notification to target player or -1 (broadcast). */
    Notify(target: number, message: string): boolean;
    /** Runs the ox_lib-style helper checks (string, class, array, grid, cron, waitFor) and returns { ok, checks, failures }. */
    OxSelfTest(): { ok: unknown; checks: unknown; failures: unknown };
  };
  /** Configurable and persistent custom map markers (blips, radius zones, and proximity 3D ground markers) with ACE-gated admin commands and server exports. */
  'americasm-map-markers': {
    /** Validates, persists, and broadcasts a new runtime map marker; returns its id (or nil, err). */
    addMarker(def: Record<string, unknown>): [string | null, string | null];
    /** Removes a marker by id (and deletes its database row if runtime-created) and broadcasts the removal. */
    removeMarker(id: string): [boolean, string | null];
    /** Updates fields on an existing marker, persists runtime changes, and broadcasts the delta. */
    updateMarker(id: string, partial: Record<string, unknown>): [boolean, string | null];
    /** Returns a copy of all active authoritative markers (config + runtime). */
    getMarkers(): Record<string, unknown>[];
    /** Validates a config marker array and returns { valid = table[], errors = string[] }. */
    validateConfigList(entries: Record<string, unknown>): {
      valid: Record<string, unknown>[];
      errors: string[];
    };
    /** Reloads authoritative markers from config and database and resyncs connected clients. */
    reloadFromStorage(): number;
    /** Runs /marker subcommand logic for a connected player after enforcing ACE command.marker permission; returns { ok, value?, reason? }. */
    runMarkerCommand(
      src: number,
      args: string[]
    ): { ok: unknown; value?: unknown; reason?: unknown };
  };
  /** MySQL-style database API for converted FiveM resources: MySQL.query / single / scalar / insert / update / prepare / transaction (oxmysql style), MySQL.Async / MySQL.Sync (mysql-async style) and the oxmysql, mysql-async and ghmattimysql exports. MySQL-dialect statements run on the server's SQLite database in shared res_mysql__* tables. Converted resources that use MySQL import lib/MySQL.lua automatically. */
  'americasm-mysql': {
    /** Starts a round trip through a scratch table with every call shape; false while one is running. The console command mysqltest does the same. */
    SelfTest(): boolean;
    /** Result of the last self-test: { ok, checks, failures }. */
    SelfTestResult(): { ok: unknown; checks: unknown; failures: unknown } | null;
  };
  /** Stand-in for ox_inventory: answers exports.ox_inventory on both sides over americasm-inventory (player inventories) plus its own stashes. Items, AddItem, RemoveItem, Search, GetItemCount, CanCarryItem, GetInventory, RegisterStash, usable items through server.export / client.event. Add your items to data/items.lua. No metadata, durability, shops or weapons. */
  'americasm-oxinventory': {
    /** All item definitions, or one item by name. */
    Items(name?: string): Record<string, unknown> | null;
    /** Adds items to a player (id) or stash (name). */
    AddItem(
      inv: number | string,
      item: string,
      count?: number,
      metadata?: Record<string, unknown>,
      slot?: number,
      cb?: (...args: any[]) => any
    ): [boolean, any];
    /** Removes items from a player or stash. */
    RemoveItem(inv: number | string, item: string, count?: number): [boolean, any];
    /** Whether the items fit (weight and slots). */
    CanCarryItem(inv: number | string, item: string, count?: number): boolean;
    /** Whether this much extra weight fits. */
    CanCarryWeight(inv: number | string, weight: number): boolean;
    /** How many of an item the inventory holds. */
    GetItemCount(inv: number | string, item: string): number;
    /** Item definition with count, or the count alone. */
    GetItem(inv: number | string, item: string, metadata?: any, returnsCount?: boolean): any;
    /** 'count' or 'slots' search, like ox_inventory. */
    Search(inv: number | string, search: 'count' | 'slots', items: string | string[]): any;
    /** Inventory summary: id, label, type, slots, weight, maxWeight, items. */
    GetInventory(inv: number | string): Record<string, unknown> | null;
    /** Slot list of the inventory. */
    GetInventoryItems(inv: number | string): Record<string, unknown> | null;
    /** One slot. */
    GetSlot(inv: number | string, slot: number): Record<string, unknown> | null;
    /** Slots holding an item. */
    GetSlotsWithItem(inv: number | string, item: string): Record<string, unknown>;
    /** First slot holding an item. */
    GetSlotWithItem(inv: number | string, item: string): Record<string, unknown> | null;
    /** First slot id holding an item. */
    GetSlotIdWithItem(inv: number | string, item: string): number | null;
    /** Slot ids holding an item. */
    GetSlotIdsWithItem(inv: number | string, item: string): number[];
    /** First free slot id. */
    GetEmptySlot(inv: number | string): number | null;
    /** Registers a stash; contents are kept in resource KVP. */
    RegisterStash(
      id: string,
      label: string,
      slots?: number,
      maxWeight?: number,
      owner?: boolean | string,
      groups?: Record<string, unknown>
    ): undefined;
    /** Empties an inventory, keeping the named items. */
    ClearInventory(inv: number | string, keep?: string | string[]): undefined;
    /** Adds ox-format item definitions at runtime. */
    RegisterItems(items: Record<string, unknown>): Record<string, unknown>;
    /** Accepted and ignored: item metadata is not stored. */
    SetMetadata(inv: number | string, slot: number, metadata: Record<string, unknown>): undefined;
    /** Accepted and ignored. */
    SetDurability(inv: number | string, slot: number, durability: number): undefined;
    /** Hooks 'usingItem' (return false to cancel); other events are accepted and never fire. */
    registerHook(
      event: string,
      fn: (...args: any[]) => any,
      options?: Record<string, unknown>
    ): number;
    /** Removes one hook or all of this caller's hooks. */
    removeHooks(id?: number): undefined;
    /** Opens the player's inventory or a stash on their screen. */
    forceOpenInventory(src: number, type: string, data: any): undefined;
    /** Always nil: weapons are not inventory items here. */
    GetCurrentWeapon(src: number): undefined;
    /** Checks the stand-in against a connected player; returns { ok, checks, failures }. */
    SelfTest(src: number): { ok: unknown; checks: unknown; failures: unknown };
  };
  /** Permission groups (user, mod, admin, owner) with SQLite persistence and the native ACE engine bridge (/setgroup, /mygroup) */
  'americasm-permissions': {
    /** Evaluates whether player has an ACE permission via group hierarchy or native AceEngine. */
    IsAllowed(src: number, perm: string): boolean;
    /** Assigns player to an RP permission group, syncing native ACE principals and SQLite. */
    SetGroup(src: number, groupName: string): boolean;
    /** Returns the player's active primary permission group. */
    GetGroup(src: number): string;
    /** Adds an extra permission principal to a player. */
    AddPrincipal(src: number, principal: string): boolean;
    /** Removes an extra permission principal from a player. */
    RemovePrincipal(src: number, principal: string): boolean;
    /** Grants an ACE permission to a principal. */
    GrantPermission(principal: string, perm: string): boolean;
    /** Explicitly denies an ACE permission for a principal (overrides allow). */
    DenyPermission(principal: string, perm: string): boolean;
  };
  /** vMenu-style player menu (M key or /menu): online players (go to, bring, message, kick), vehicle spawner, time and weather, heal and teleport. Every action is an ACE permission (menu.<section>.<action>); see shared/config.lua. */
  'americasm-playermenu': {
    /** The menu actions the player may use: { ["players.goto"] = true, ... }. */
    GetAllowed(src: number): Record<string, boolean>;
    /** Runs a menu action for the player after its permission check: { ok, message, data }. */
    Act(
      src: number,
      action: string,
      args?: Record<string, unknown>
    ): { ok: unknown; message: unknown; data: unknown };
  };
  /** Priority connection queue (owner/admin/vip/default tiers, reconnect grace, ACE-gated /setprio) */
  'americasm-queue': {
    /** Enqueues a connecting player with priority sorting. */
    Enqueue(identifier: string, displayName: string, tier?: string): Record<string, unknown>;
    /** Removes a player identifier from the priority queue. */
    Dequeue(identifier: string): boolean;
    /** Returns 1-based queue position for an identifier. */
    GetQueuePosition(identifier: string): number | null;
    /** Returns ordered snapshot of queued players. */
    GetQueueSnapshot(): Record<string, unknown>[];
    /** Assigns a queue priority tier override. */
    SetPriorityTier(identifier: string, tier: string): boolean;
    /** Updates maximum queue depth. */
    SetMaxQueue(newMax: number): boolean;
    /** Returns configured maximum queue depth. */
    GetMaxQueue(): number;
    /** Admits up to availableSlots highest-priority players. */
    ProcessQueue(availableSlots: number): Record<string, unknown>[];
  };
  /** Live server and client resource performance monitor (/resmon) wired to runtime telemetry & Flat Industrial HUD */
  'americasm-resmon': {
    /** Returns live server tick & resource performance telemetry snapshot. */
    GetTelemetrySnapshot(): Record<string, unknown>;
    /** Records a bounded per-resource tick sample. */
    RecordResourceSample(resName: string, ms: number): Record<string, unknown>;
    /** Returns bounded telemetry history ring buffer. */
    GetSampleHistory(): Record<string, unknown>[];
    /** Returns each player's latest client Lua tick report (avgUs, peakUs, at). */
    GetClientSamples(): { avgUs: unknown; peakUs: unknown; at: unknown }[];
  };
  /** Clothing, Barber, Convenience & Weapon ShopZones with minimap blips, 3D markers, lib.target, SubmitShopAppearance & EconomyBridge */
  'americasm-shops': {
    /** Finds the closest verified ShopZone within radius of a player. */
    findNearbyShop(playerId: number, requiredKind?: string): Record<string, unknown> | null;
    /** Authoritatively verifies proximity, RP lock, and debits economy cash for a shop purchase. */
    purchaseItem(playerId: number, itemId: string, qty?: number): Record<string, unknown>;
    /** Returns number of purchases recorded in the bounded history ring buffer. */
    getPurchaseHistoryCount(): number;
    /** Returns the shared shop item catalog. */
    getShopCatalog(): Record<string, unknown>;
  };
  /** Authoritative Harbor/Westside spawn point & ServerRespawn coordinator with RPC spawn listing */
  'americasm-spawnmanager': {
    /** Returns all configured Harbor/Westside spawn point definitions. */
    getSpawnPoints(): Record<string, unknown>[];
    /** Selects a requested or round-robin spawn point. */
    pickSpawnPoint(requestedId?: string): Record<string, unknown>;
    /** Authoritatively respawns a player at the chosen spawn point. */
    requestRespawn(playerId: number, requestedSpawnId?: string): Record<string, unknown> | null;
  };
  /** Driver-only tuning shop with a model-specific parts catalogue and saved builds. */
  'americasm-tuning': {
    /** Registers a tested model-specific item using hexadecimal model and item hashes. */
    RegisterTuningPart(model: string, category: string, hash: string, label: string): boolean;
    /** Validates choices and returns removals and additions for a packed hex item list. */
    PlanTune(
      model: string,
      fitted: string,
      choices: Record<string, unknown>,
      previous?: string
    ): Record<string, unknown>;
  };
  /** Server-authoritative vehicle spawning, seat locking, headlights/engine state, and owner cleanup (/veh, /dv, /vlock, /seat) */
  'americasm-vehicles': {
    /** Spawns the player's personal vehicle as /veh does: { ok, id, label } or { ok = false, error }. */
    spawnPlayerVehicle(
      playerId: number,
      model: string
    ): { ok: true; id: unknown; label: unknown } | { ok: false; error: unknown };
    /** The curated vehicle catalog: { model, label, class, seats } sorted by label. */
    listModels(): { model: unknown; label: unknown; class: unknown; seats: unknown }[];
    /** Returns the player's currently spawned personal vehicle record. */
    getPlayerVehicle(playerId: number): Record<string, unknown> | null;
    /** Returns true if the specified vehicle is currently locked. */
    isVehicleLocked(netId: number): boolean;
    /** Returns total active personal vehicles tracked by this resource. */
    getActiveVehicleCount(): number;
    /** Requests a nearby seat for up to five seconds. ok means accepted. status is pending, occupied (server confirmed), or denied. Enter normally in game. */
    enterSeat(
      playerId: number,
      netId: number,
      seatIdx: number
    ): { ok: unknown; status: 'pending' | 'occupied' | 'denied' };
  };
  /** Proximity (Whisper/Normal/Shout) & Radio Frequency Voice HUD synchronized via State Bags and Flat Industrial NUI */
  'americasm-voice-ui': {
    /** Returns a player's server-authoritative voice range & radio frequency. */
    GetPlayerVoiceState(src: number): Record<string, unknown> | null;
    /** Sets a player's proximity voice range (whisper, normal, shout). */
    SetPlayerRange(src: number, rangeId: 'whisper' | 'normal' | 'shout'): Record<string, unknown>;
    /** Locks or unlocks a player's proximity voice range by server policy. */
    SetPlayerRangeLocked(
      src: number,
      locked: boolean,
      rangeId?: string,
      reason?: string
    ): Record<string, unknown>;
    /** Tunes a player to a radio channel (0 = off). */
    SetPlayerRadio(src: number, freq: number): Record<string, unknown>;
    /** Rings callee from caller (one-to-one phone call; no audio until answered). */
    StartCall(caller: number, callee: number): Record<string, unknown>;
    /** Answers the call ringing for src; both parties then hear each other at any distance. */
    AcceptCall(src: number): Record<string, unknown>;
    /** Hangs up or rejects src's call for both parties. */
    EndCall(src: number): Record<string, unknown>;
    /** Returns src's call: { state = idle | ringing | active, peer, outgoing }. See [BUILTIN_VOICE.md](BUILTIN_VOICE.md). */
    GetCall(src: number): {
      state: 'idle' | 'ringing' | 'active';
      peer: unknown;
      outgoing: unknown;
    };
  };
  /** First-join welcome card: server name, a short message, the keys that matter and optional rules. Shown once per player (again when amwelcome_version changes); /welcome reopens it. */
  'americasm-welcome': {
    /** Shows the welcome card to a player now. */
    ShowWelcome(src: number): boolean;
    /** Forgets that the player saw the card, so it shows on their next join. */
    ResetSeen(src: number): boolean;
    /** The card content: title, message, rules, link, keys. */
    GetContent(): {
      title: unknown;
      message: unknown;
      rules: unknown;
      link: unknown;
      keys: unknown;
    };
  };
  /** ASX bills: players and on-duty workers send bills, the recipient pays or declines. Company bills pay into the company account in the same transaction that marks them paid. */
  'asx-billing': {
    /** Bill a nearby player. With company set, the bill is from the sender's job and pays into its company account. Result { ok, value = bill id, error }. asx-* only. */
    SendBill(
      src: number,
      target: number,
      amount: number,
      label: string,
      company?: boolean
    ): { ok: unknown; value?: unknown; error?: unknown };
    /** A character's unpaid and recent bills, newest first: { toPay = {...}, sent = {...} }. */
    GetBills(citizenid: string): { toPay: unknown; sent: unknown };
  };
  /** es_extended API surface (getSharedObject, xPlayer, callbacks, commands, usable items, events) mapped onto asx-core, for community scripts written against it. */
  'asx-compat-esx': {
    /** Forwards one ESX-surface call to asx-core on behalf of the importing resource. */
    Call(name: string, ...args: any[]): any;
    /** Forwards one ESX-surface item call to asx-inventory on behalf of the importing resource. */
    Inv(name: string, ...args: any[]): any;
    /** Exercises the ESX object for a loaded player: { ok, checks, failures }. */
    SelfTest(src: number): { ok: unknown; checks: unknown; failures: unknown };
    /** Exercises extended ESX parity and edge cases for a player: { ok, checks, failures }. */
    ParityTest(src: number, mode: string): { ok: unknown; checks: unknown; failures: unknown };
  };
  /** ASX roleplay framework core: players, characters, accounts, jobs, groups, metadata, callbacks, commands, usable items and transactional persistence. */
  'asx-core': {
    /** Migration status: { status, version, latest, error }. */
    SchemaState(): { status: unknown; version: unknown; latest: unknown; error: unknown };
    /** Starts the schema constraint self-test once the schema is ready; false while one runs. */
    SchemaSelfTest(): boolean;
    /** Result of the last schema self-test: { ok, checks, failures }. */
    SchemaSelfTestResult(): { ok: unknown; checks: unknown; failures: unknown } | null;
    /** True once the schema is migrated and jobs are seeded. */
    IsReady(): boolean;
    /** The loaded character of a player as plain data. */
    GetPlayerData(src: number): Record<string, unknown> | null;
    /** Player data of an online character. */
    GetPlayerByCitizenId(citizenid: string): Record<string, unknown> | null;
    /** Player data of the online character of an identity. */
    GetPlayerByIdentifier(identifier: string): Record<string, unknown> | null;
    /** Loaded players, optionally filtered ("job", "police"). */
    GetPlayers(key?: string, value?: any): Record<string, unknown>[];
    /** True while the player has a character loaded. */
    IsPlayerLoaded(src: number): boolean;
    /** Balance of cash, bank or black_money. */
    GetMoney(src: number, account: 'cash' | 'bank' | 'black_money'): number | null;
    /** Credits an account in one transaction with ledger and audit. */
    AddMoney(
      src: number,
      account: string,
      amount: number,
      reason?: string
    ): [boolean, number | string];
    /** Debits an account; refuses overdrafts. */
    RemoveMoney(
      src: number,
      account: string,
      amount: number,
      reason?: string
    ): [boolean, number | string];
    /** Sets an account balance. */
    SetMoney(
      src: number,
      account: string,
      amount: number,
      reason?: string
    ): [boolean, number | string];
    /** Changes an account and writes asx_inventory/asx_stashes statements in the same transaction (asx-* only). */
    ChangeMoneyWith(
      src: number,
      account: string,
      delta: number,
      reason: string,
      steps: Record<string, unknown>
    ): Record<string, unknown>;
    /** Moves money between two of a player's accounts in one transaction (asx-* only). */
    MoveMoney(
      src: number,
      from: string,
      to: string,
      amount: number,
      reason?: string
    ): Record<string, unknown>;
    /** A company account's balance. */
    GetSocietyMoney(society: string): number | null;
    /** Player pays a company in one transaction (asx-* only). */
    SocietyDeposit(
      src: number,
      society: string,
      account: string,
      amount: number,
      reason?: string,
      steps?: Record<string, unknown>
    ): Record<string, unknown>;
    /** Company pays a player in one transaction (asx-* only). */
    SocietyWithdraw(
      src: number,
      society: string,
      account: string,
      amount: number,
      reason?: string,
      steps?: Record<string, unknown>
    ): Record<string, unknown>;
    /** Adds company money (asx-* only). */
    AddSocietyMoney(society: string, amount: number, reason?: string): Record<string, unknown>;
    /** Takes company money (asx-* only). */
    RemoveSocietyMoney(society: string, amount: number, reason?: string): Record<string, unknown>;
    /** Moves money to any character, online or offline, atomically. */
    TransferMoney(
      fromSrc: number,
      toCitizenId: string,
      account: string,
      amount: number,
      reason?: string
    ): [boolean, number | string];
    /** Sets job and grade (off duty). */
    SetJob(src: number, job: string, grade: number): [boolean, string | null];
    /** Sets the job of a loaded or offline character (asx-* only). */
    SetJobByCitizenId(citizenid: string, name: string, grade: number): Record<string, unknown>;
    /** Bank history of a character or company, newest first. */
    GetLedger(accountId: string, limit?: number, beforeId?: number): Record<string, unknown>[];
    /** Clocks in or out. */
    SetDuty(src: number, onDuty: boolean): [boolean, string | null];
    /** Every job with its grades. */
    GetJobs(): Record<string, unknown>;
    /** user, mod, admin or superadmin. */
    GetGroup(src: number): 'user' | 'mod' | 'admin' | 'superadmin' | null;
    /** True when the player's group ranks at or above group. */
    HasGroup(src: number, group: string): boolean;
    /** Platform permission check. */
    IsAllowed(src: number, perm: string): boolean;
    /** One metadata value, or all of them. */
    GetMetadata(src: number, key?: string): any;
    /** Stores a metadata value (saved on the next flush). */
    SetMetadata(src: number, key: string, value: any): [boolean, string | null];
    /** Routes uses of the item to the calling resource. */
    RegisterUsableItem(item: string): boolean;
    /** True when a resource registered the item. */
    IsItemUsable(item: string): boolean;
    /** Sends a use of the item to the resource that registered it. */
    UseItem(src: number, item: string, slotData?: Record<string, unknown>): boolean;
    /** Character cards of the player's identity: { maxSlots, characters }. */
    ListCharacters(src: number): { maxSlots: unknown; characters: unknown } | null;
    /** Creates a character in a free slot; returns its citizenid. */
    CreateCharacter(src: number, data: Record<string, unknown>): [boolean, string];
    /** Deletes one of the player's characters that is not loaded. */
    DeleteCharacter(src: number, citizenid: string): [boolean, string | null];
    /** Selects a character and places the player. */
    LoadCharacter(
      src: number,
      citizenid: string,
      spawn?: Record<string, unknown>
    ): [boolean, Record<string, unknown> | string];
    /** Saves and unloads the player's character. */
    UnloadCharacter(src: number, reason?: string): [boolean, string | null];
    /** Writes the player's character to the database now. */
    SavePlayer(src: number): [boolean, string | null];
    /** Writes every loaded character now; the count saved. */
    SavePlayers(): [boolean, number];
    /** Headless tests only: holds a lock as a stopped call would. */
    AsxTestLeakLock(key: string): boolean;
    /** Saves and applies the character's appearance. */
    SetSkin(src: number, skin: Record<string, unknown>): [boolean, string | null];
  };
  /** ASX EMS on top of the platform's downed state: medics on duty revive or heal the nearest patient and bill them, and anyone can check in at the hospital when no medic is on duty. */
  'asx-ems': {
    /** How many medics are on duty right now. */
    MedicsOnDuty(): number;
  };
  /** ASX homes: buy and sell apartments, private storage and shared keys. Payment and ownership change in one transaction. */
  'asx-housing': {
    /** The home id the player is inside, or nil. */
    InsideHome(src: number): string | null;
    /** Homes a character owns or holds a key for. */
    GetHomes(citizenid: string): Record<string, unknown>;
    /** True for the owner and key holders. */
    HasAccess(citizenid: string, home: string): boolean;
  };
  /** Development checks across ASX resources. Not needed on a live server. */
  'asx-integration': {
    /** Runs the ESX item methods for a loaded player and returns what each gave. */
    EsxItems(src: number): Record<string, unknown>;
    /** Runs the ESX weapon, place, name and save helpers and returns what each gave. */
    EsxMore(src: number): Record<string, unknown>;
    /** How many of an item the database holds in a container, read past the inventory's memory. */
    DbItemCount(invId: string, item: string): number;
    /** Raises the server's player-left event for that player, as a disconnect does. */
    Drop(src: number): boolean;
    /** Bytes the value takes in one engine event. */
    WireSize(value: any): number;
    /** Sends an asx: event with that many rows to the player. */
    PushBig(src: number, rows: number): boolean;
  };
  /** ASX slot and weight inventory: pockets, hotbar, stashes, trunks, gloveboxes and ground drops. Every change is one database transaction under container locks. */
  'asx-inventory': {
    /** Item definitions. */
    GetItems(): Record<string, unknown>;
    /** A container's slots, weight and limits. */
    GetInventory(invId: string): Record<string, unknown> | null;
    /** How many of an item a container holds. */
    GetItemCount(invId: string, item: string): number;
    /** True if the items fit by slots and weight. */
    CanCarry(invId: string, item: string, count: number): boolean;
    /** Result { ok, error }. asx-* and trusted resources only. */
    AddItem(
      invId: string,
      item: string,
      count: number,
      metadata?: Record<string, unknown>
    ): { ok: unknown; error: unknown };
    /** Result { ok, error }. asx-* and trusted resources only. */
    RemoveItem(invId: string, item: string, count: number): { ok: unknown; error: unknown };
    /** Charges the player and adds the items to their pockets in one transaction. */
    BuyItem(
      src: number,
      item: string,
      count: number,
      price: number,
      account: string,
      reason: string
    ): Record<string, unknown>;
    /** Takes the items from the player's pockets and pays them in one transaction. */
    SellItem(
      src: number,
      item: string,
      count: number,
      price: number,
      account: string,
      reason: string
    ): Record<string, unknown>;
    /** Creates a stash, trunk, glovebox, society or property container if it does not exist. */
    RegisterContainer(
      invId: string,
      kind: 'stash' | 'trunk' | 'glovebox' | 'society' | 'property',
      label: string,
      slots: number,
      weight: number,
      owner?: string
    ): Record<string, unknown>;
    /** Lets the player see and move items in the container until they close it. With at = { x, y, z, reach } it also closes once they walk away from that spot. */
    OpenContainer(
      src: number,
      invId: string,
      at?: { x: unknown; y: unknown; z: unknown; reach: unknown }
    ): Record<string, unknown>;
    /** Game weapon hashes this player holds because the item is in their pockets. */
    ArmedWeapons(playerId: number): number[];
    /** Opens a nearby player's pockets to src (a search); closes when they move apart. The caller decides whether the search is allowed. */
    OpenPockets(src: number, target: number, reach?: number): Record<string, unknown>;
    /** The loaded character's pockets id. */
    PlayerInventoryId(src: number): string | null;
    /** Props set down from the pockets (all, or one character's): id, owner, item, position, heading, bucket and prop. */
    GetPlaced(citizenid?: string): {
      id: unknown;
      owner: unknown;
      item: unknown;
      position: unknown;
      heading: unknown;
      bucket: unknown;
      prop: unknown;
    }[];
  };
  /** ASX jobs: on-duty permissions (EMS may /revive), paid route jobs, and the taxi meter. */
  'asx-jobs': {
    /** True when the player holds a permission, duty permissions included. */
    Can(src: number, permission: string): boolean;
    /** The player's current route shift of any kind: kind, next stop, what it pays, stops done, earned. */
    GetRoute(src: number): Record<string, unknown> | null;
    /** The player's current delivery shift: next stop, drops done, earned. */
    GetDelivery(src: number): Record<string, unknown> | null;
    /** Server taxi fare from distance (metres) and running time (seconds) using the taxi job's rates. */
    CalculateTaxiFare(distance: number, elapsed: number): number;
    /** Active taxi meter snapshot for a driver or attached passenger, or nil. */
    GetTaxiMeter(src: number): Record<string, unknown> | null;
  };
  /** ASX mechanics: repair, clean and inspect the car next to you, and a repair kit anyone can use. Needs the engine's vehicle health and dirt natives; says so while a server lacks them. */
  'asx-mechanic': {
    /** Which vehicle natives this server has: { inspect, repair, clean }. */
    Available(): { inspect: unknown; repair: unknown; clean: unknown };
  };
  /** ASX character selection: slot cards, play, delete with typed confirmation, and /logout back to selection in a private routing bucket. */
  'asx-multichar': {
    /** True while the player is on the character selection screen. */
    IsSelecting(src: number): boolean;
    /** Characters listed on the player's selection screen, nil when not selecting. */
    CharacterCount(src: number): number | null;
    /** The routing bucket the player is in now. */
    RoutingBucketOf(src: number): number;
    /** Ends selection state (asx-identity calls it once a new character spawned). */
    EndSelection(src: number): boolean;
  };
  /** ASX police: cuffs, escort, search, fines, jail, dispatch calls and the MDT (people, plates, warrants, reports). Only on-duty police may act; the server checks every step. */
  'asx-police': {
    /** The last ten dispatch calls, newest last: id, kind, text, x, y, z, at. */
    RecentCalls(): Record<string, unknown>;
    /** Sends a dispatch call to every on-duty officer (for example a shop robbery). Returns how many officers got it. */
    Alert(kind: string, x: number, y: number, z: number, text: string): number;
    /** True while the player is in cuffs. */
    IsCuffed(src: number): boolean;
    /** Unix time the player's jail time ends, or 0. */
    JailedUntil(src: number): number;
  };
  /** The server's own 24/7 station on the radio wheel, with its name and picture. With car radio sync on, everyone in and around the car hears it. */
  'asx-radiostation': {
    /** The station: { name, url }. */
    GetStation(): { name: unknown; url: unknown };
    /** Whether a car's radio plays the station. */
    IsVehiclePlayingStation(netId: number): boolean;
  };
  /** ASX stores: markets, hardware and licensed gun stores. Prices and distance are checked on the server; money and items change in one transaction. */
  'asx-shops': {
    /** Shop locations and their catalogs. */
    GetShops(): Record<string, unknown>;
  };
  /** ASX companies: boss menu with staff, ranks, wages and company storage, and payday from the company account. */
  'asx-society': {
    /** Starts a payday now (it also runs on its own timer). Workers are paid over the next ticks. asx-* only. */
    RunPayday(): boolean;
    /** Current wage of a rank, after any change by the boss. */
    GetWage(job: string, grade: number): number;
  };
  /** ASX owned vehicles: dealership, plates, keys and locks. The server spawns every owned car and checks keys by distance; payment and ownership are one transaction. */
  'asx-vehicles': {
    /** Vehicle models with label, class, seats and price. */
    GetCatalog(): Record<string, unknown>;
    /** Vehicles a character owns: plate, model, label, state, garage, impound fee. */
    GetOwned(citizenid: string): Record<string, unknown>;
    /** True for the owner and anyone given a key. */
    HasKey(citizenid: string, plate: string): boolean;
    /** Adds a vehicle to a character without payment. Result { ok, value = plate, error }. asx-* only. */
    CreateOwned(
      citizenid: string,
      model: string,
      garage: string,
      job?: string
    ): { ok: unknown; value?: unknown; error?: unknown };
    /** Spawns a stored owned vehicle and marks it out. Result { ok, value = net id, error }. asx-* only. */
    Spawn(
      src: number,
      plate: string,
      x: number,
      y: number,
      z: number,
      heading: number
    ): { ok: unknown; value?: unknown; error?: unknown };
    /** Removes a spawned vehicle and sets it stored or impounded. Result { ok, error }. asx-* only. */
    Despawn(
      plate: string,
      state: 'stored' | 'impounded',
      garage?: string,
      fee?: number
    ): { ok: unknown; error: unknown };
    /** Net id and position of a spawned owned vehicle. */
    GetSpawned(plate: string): Record<string, unknown> | null;
    /** The closest spawned owned vehicle to a player within the radius: plate, net id, owner, distance. */
    NearestSpawned(src: number, radius: number): Record<string, unknown> | null;
  };
}

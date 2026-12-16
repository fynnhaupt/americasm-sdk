/** Holds a connecting player back while the server decides. */
interface AmericasmDeferrals {
  defer(this: void): void;
  /** Shows the player a message while they wait. */
  update(this: void, message: string): void;
  /** Lets the player in, or refuses them when there is a reason. */
  done(this: void, reason?: string): void;
}

interface AmericasmWeaponDamage {
  hitGlobalId: number;
  hitGlobalIds: number[];
  weaponType: number;
  weaponDamage: number;
  hitComponent: number;
  damageType: number;
  willKill: boolean;
}

interface AmericasmExplosion {
  posX: number;
  posY: number;
  posZ: number;
  explosionType: number;
  damageScale: number;
  cameraShake: number;
  isAudible: boolean;
  isInvisible: boolean;
}

interface AmericasmWeaponDrop {
  weaponHash: number;
  ammo: number;
  attachments: number[];
  x: number;
  y: number;
  z: number;
  ownerId: number;
}

/** A weapon that lies on the ground. */
interface AmericasmGroundWeapon extends AmericasmWeaponDrop {
  dropId: number;
  expiresAtMs: number;
}

interface AmericasmShot {
  source: number;
  weaponHash: number;
  x: number;
  y: number;
  z: number;
  hit: boolean;
  victimId?: number;
  /** Shots since the last event. */
  count: number;
}

interface AmericasmBuiltinEvents {
  /**
   * A player is connecting. Use the deferrals to hold or refuse them; `source` is their id.
   * `identity` is their verified `cta:<hex>` identity. Cancellable.
   */
  playerConnecting: (
    this: void,
    name: string,
    setKickReason: (this: void, reason: string) => void,
    deferrals: AmericasmDeferrals,
    identity: string
  ) => void;
  /** A player has fully joined. */
  playerJoining: (this: void, source: number, name: string) => void;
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
  /** FiveM-shaped form of `OnWeaponDamage` for converted resources. Cancellable. */
  weaponDamageEvent: (this: void, sender: number, data: AmericasmWeaponDamage) => void;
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
  explosionEvent: (this: void, sender: number, data: AmericasmExplosion) => void;
  /** Anti-cheat flagged a player. */
  OnSuspiciousAction: (
    this: void,
    source: number,
    category: string,
    details: string,
    strikes: number
  ) => void;
  /** A player is about to drop a weapon. Cancel to keep it in their hands. Cancellable. */
  OnWeaponDrop: (
    this: void,
    source: number,
    data: AmericasmWeaponDrop & { reason: string }
  ) => void;
  /** A weapon was dropped on the ground. */
  weaponDropped: (
    this: void,
    source: number,
    data: AmericasmGroundWeapon & { reason: string }
  ) => void;
  /** A player is about to pick up a weapon. Cancel to refuse it. Cancellable. */
  OnWeaponPickup: (this: void, source: number, data: AmericasmGroundWeapon) => void;
  /** A weapon was picked up. */
  weaponPickedUp: (this: void, source: number, data: AmericasmGroundWeapon) => void;
  /** A player fired. Coalesced to about 10 per second per player. */
  'americasm:shotFired': (this: void, source: number, data: AmericasmShot) => void;
  /** A player sent an event more often than `SetNetEventRateLimit` allows. */
  onNetEventRateLimited: (this: void, player: number, eventName: string) => void;
  /** A resource's settings were changed in the panel. */
  onResourceConfigChanged: (
    this: void,
    resourceName: string,
    values: Record<string, unknown>
  ) => void;
  /** A player hit a server ped of this resource (needs the `ped_damage` capability). */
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

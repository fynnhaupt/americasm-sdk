/** A database row by column name. A column that is NULL is `undefined`. */
type AmericasmDbRow = Record<string, string | number | undefined>;

interface AmericasmMySqlResult {
  affectedRows: number;
  changedRows: number;
  insertId: number;
}

/**
 * Receives the answer of an HTTP request. `status` is 0 and `error` says why when there was no
 * answer; `error` is `HTTP <code>` for 4xx and 5xx.
 */
type AmericasmHttpCallback = (
  this: void,
  status: number,
  body: string | undefined,
  headers: Record<string, string> | undefined,
  error: string | undefined
) => void;

interface AmericasmSoundOptions {
  /** 0 to 1, 1 by default. */
  volume?: number;
  loop?: boolean;
  /** Seconds, up to 30. */
  fadeIn?: number;
}

/** Wardrobe slots count from 1; 0 removes the item. */
interface AmericasmAppearance {
  /** Ped model hash or name. */
  model?: number | string;
  hair?: number;
  hairColor?: number;
  beard?: number;
  eyebrows?: number;
  top?: number;
  pants?: number;
  shoes?: number;
  accessories?: number;
  hat?: number;
  glasses?: number;
  undershirt?: number;
}

interface AmericasmVehicleOptions {
  plate?: string;
  /** RGB as one number, for example `0xff0000`. */
  color_primary?: number;
  /** RGB as one number, for example `0xff0000`. */
  color_secondary?: number;
  /** 0 to 1000. */
  body_health?: number;
  /** 0 to 1000. */
  engine_health?: number;
  locked?: boolean;
  owner_identity?: string;
  routing_bucket?: number;
  /** Keeps the vehicle when the resource stops. */
  persist?: boolean;
}

interface AmericasmPropOptions {
  frozen?: boolean;
  routing_bucket?: number;
  /** Keeps the prop when the resource stops. */
  persist?: boolean;
  meta_json?: string;
}

/** The health options need the `ped_damage` capability. */
interface AmericasmPedOptions {
  routing_bucket?: number;
  frozen?: boolean;
  invincible?: boolean;
  scenario?: string;
  meta_json?: string;
  max_health?: number;
  health?: number;
  death_seconds?: number;
}

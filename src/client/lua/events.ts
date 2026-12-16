interface AmericasmBuiltinEvents {
  /** A resource started on this client. */
  onClientResourceStart: (this: void, resourceName: string) => void;
  /** A resource stopped on this client. */
  onClientResourceStop: (this: void, resourceName: string) => void;
  /** Photo mode started or stopped, for example to hide your own HUD. */
  'americasm:photoMode': (this: void, isActive: boolean) => void;
  /**
   * The player changed a row in one of this resource's settings tabs. `value` is a switch's
   * boolean, a list's option number (from 1), a slider's number, or `true` for a button.
   */
  'americasm:settingChanged': (
    this: void,
    tab: string,
    row: string,
    value: boolean | number
  ) => void;
}

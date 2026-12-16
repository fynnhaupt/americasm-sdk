/**
 * The events AmericasM raises itself, with their handlers. Each side adds its own.
 * Extend it to type the events of your resource.
 */
interface AmericasmBuiltinEvents {
  /** A resource started, this one included. */
  onResourceStart: (this: void, resourceName: string) => void;
  /** A resource is stopping. Clean up here. */
  onResourceStop: (this: void, resourceName: string) => void;
}

/** The handler of a built-in event, or any handler for another event name. */
type AmericasmEventHandler<Name extends string> = Name extends keyof AmericasmBuiltinEvents
  ? AmericasmBuiltinEvents[Name]
  : (this: void, ...args: any[]) => void;

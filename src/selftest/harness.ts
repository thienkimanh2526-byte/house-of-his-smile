export interface Scenario {
  name: string;
  run(): void;
}

export function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) {
    throw new Error(msg);
  }
}

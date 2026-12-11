export interface SeededRng {
  next(): number;
  state(): number;
}

export function createRng(seed: number): SeededRng {
  let s = seed >>> 0;
  if (s === 0) {
    s = 0x6d2b79f5;
  }
  return {
    next(): number {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    state(): number {
      return s >>> 0;
    },
  };
}

export function pickWeighted<T>(
  items: ReadonlyArray<{ item: T; weight: number }>,
  rng: SeededRng
): T | undefined {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    const w = items[i].weight;
    if (w > 0) total += w;
  }
  if (total <= 0 || items.length === 0) {
    return items.length > 0 ? items[0].item : undefined;
  }
  let roll = rng.next() * total;
  for (let i = 0; i < items.length; i++) {
    const w = items[i].weight;
    if (w <= 0) continue;
    roll -= w;
    if (roll <= 0) {
      return items[i].item;
    }
  }
  return items[items.length - 1].item;
}

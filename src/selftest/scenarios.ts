import { createRng, pickWeighted } from '../core/rng';
import { assert, type Scenario } from './harness';

export const scenarios: Scenario[] = [
  {
    name: 'rng determinism: same seed yields identical sequence',
    run() {
      const a = createRng(123456);
      const b = createRng(123456);
      for (let i = 0; i < 25; i++) {
        const va = a.next();
        const vb = b.next();
        assert(va === vb, `Mismatch at index ${i}: ${va} vs ${vb}`);
        assert(va >= 0 && va < 1, `Out of [0, 1) range: ${va}`);
      }
      assert(a.state() === b.state(), 'Final RNG state must match');
    },
  },
  {
    name: 'rng pickWeighted: selects valid item deterministically',
    run() {
      const items = [
        { item: 'alpha', weight: 1 },
        { item: 'beta', weight: 5 },
        { item: 'gamma', weight: 0 },
      ];
      const r1 = createRng(999);
      const r2 = createRng(999);
      for (let i = 0; i < 15; i++) {
        const p1 = pickWeighted(items, r1);
        const p2 = pickWeighted(items, r2);
        assert(p1 === p2, `Weighted pick diverged at ${i}`);
        assert(p1 === 'alpha' || p1 === 'beta', `Unexpected pick: ${String(p1)}`);
      }
    },
  },
];

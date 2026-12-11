import { describe, it } from 'vitest';
import { scenarios } from '../src/selftest/scenarios';

describe('The House of His Smile — core scenarios', () => {
  for (let i = 0; i < scenarios.length; i++) {
    const scenario = scenarios[i];
    it(scenario.name, () => {
      scenario.run();
    });
  }
});

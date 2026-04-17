import { describe, expect, it } from 'vitest';
import { calculateDiscount } from './calculate-discount.js';

describe('calculateDiscount', () => {
  it('applies premium discount', () => {
    expect(calculateDiscount(100, 'premium')).toBe(80);
  });

  it('applies vip discount', () => {
    expect(calculateDiscount(100, 'vip')).toBe(70);
  });

  it('returns original price for other tiers', () => {
    expect(calculateDiscount(100, 'standard')).toBe(100);
  });
});

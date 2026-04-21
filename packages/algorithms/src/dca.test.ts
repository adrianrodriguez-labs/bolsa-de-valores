import { describe, it, expect } from 'vitest';
import { computeDcaOrders, PRESET_ALLOCATIONS } from './dca.js';

describe('computeDcaOrders', () => {
  it('distributes notional according to allocation weights', () => {
    const orders = computeDcaOrders({
      amountCents: 10_000n, // $100
      allocation: { VOO: 0.6, QQQ: 0.3, GLD: 0.1 },
      pricesCents: {
        VOO: 50_000n, // $500
        QQQ: 40_000n, // $400
        GLD: 20_000n, // $200
      },
    });

    expect(orders).toHaveLength(3);
    const voo = orders.find((o) => o.symbol === 'VOO')!;
    expect(voo.notionalCents).toBe(6_000n);
    expect(voo.quantityMilli).toBe(120n); // 6000 * 1000 / 50000 = 120 milli = 0.12 shares
  });

  it('rejects allocation not summing to 1', () => {
    expect(() =>
      computeDcaOrders({
        amountCents: 10_000n,
        allocation: { VOO: 0.5, QQQ: 0.3 },
        pricesCents: { VOO: 50_000n, QQQ: 40_000n },
      }),
    ).toThrow(/sum to 1/);
  });

  it('throws when price is missing', () => {
    expect(() =>
      computeDcaOrders({
        amountCents: 10_000n,
        allocation: { VOO: 1.0 },
        pricesCents: {},
      }),
    ).toThrow(/missing or invalid price/);
  });

  it('has valid preset allocations', () => {
    for (const [profile, alloc] of Object.entries(PRESET_ALLOCATIONS)) {
      const sum = Object.values(alloc).reduce((s, w) => s + w, 0);
      expect(sum, `${profile} sums to 1`).toBeCloseTo(1.0, 2);
    }
  });
});

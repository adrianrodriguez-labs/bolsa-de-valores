import type { Allocation } from '@bolsabo/shared';

export interface DcaOrder {
  symbol: string;
  notionalCents: bigint;
  quantityMilli: bigint;
}

export interface DcaInput {
  /** Monto total del aporte en cents USD */
  amountCents: bigint;
  /** Asignacion objetivo, pesos deben sumar ~1.0 */
  allocation: Allocation;
  /** Precios actuales por simbolo, en cents USD */
  pricesCents: Record<string, bigint>;
}

/**
 * Calcula las ordenes de compra para un aporte DCA.
 * Usa fraccionamiento milli (1 unidad = 1000 milli) para permitir
 * comprar fracciones de ETFs como hacen DriveWealth/Alpaca.
 */
export function computeDcaOrders(input: DcaInput): DcaOrder[] {
  assertAllocationValid(input.allocation);
  const orders: DcaOrder[] = [];

  for (const [symbol, weight] of Object.entries(input.allocation)) {
    const priceCents = input.pricesCents[symbol];
    if (priceCents === undefined || priceCents <= 0n) {
      throw new Error(`missing or invalid price for ${symbol}`);
    }

    // notional = monto * peso (usando escalado 1e9 para decimales)
    const SCALE = 1_000_000_000n;
    const scaledWeight = BigInt(Math.round(weight * Number(SCALE)));
    const notionalCents = (input.amountCents * scaledWeight) / SCALE;

    // quantity en milli = (notional * 1000) / priceCents
    const quantityMilli = (notionalCents * 1000n) / priceCents;

    if (quantityMilli > 0n) {
      orders.push({ symbol, notionalCents, quantityMilli });
    }
  }

  return orders;
}

function assertAllocationValid(allocation: Allocation): void {
  const total = Object.values(allocation).reduce((s, w) => s + w, 0);
  if (Math.abs(total - 1) > 0.001) {
    throw new Error(`allocation must sum to 1.0, got ${total}`);
  }
  for (const [symbol, weight] of Object.entries(allocation)) {
    if (weight < 0 || weight > 1) {
      throw new Error(`invalid weight ${weight} for ${symbol}`);
    }
  }
}

/** Portafolios preset por perfil de riesgo */
export const PRESET_ALLOCATIONS: Record<string, Allocation> = {
  conservador: { VOO: 0.3, BND: 0.5, GLD: 0.2 },
  moderado: { VOO: 0.5, QQQ: 0.2, BND: 0.2, GLD: 0.1 },
  agresivo: { VOO: 0.4, QQQ: 0.4, VT: 0.15, GLD: 0.05 },
};

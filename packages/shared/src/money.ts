// Aritmetica de dinero segura — NUNCA usar floats para montos.
// Representamos montos como bigint en la unidad minima (cents para USD, centavos para BOB).

export type CurrencyCode = 'USD' | 'BOB';

export interface Money {
  amount: bigint; // en unidades minimas (cents / centavos)
  currency: CurrencyCode;
}

const SCALE: Record<CurrencyCode, bigint> = {
  USD: 100n,
  BOB: 100n,
};

export function money(amount: bigint | number, currency: CurrencyCode): Money {
  return { amount: typeof amount === 'bigint' ? amount : BigInt(amount), currency };
}

export function fromMajor(majorAmount: number, currency: CurrencyCode): Money {
  const scale = SCALE[currency];
  return { amount: BigInt(Math.round(majorAmount * Number(scale))), currency };
}

export function toMajor(m: Money): number {
  return Number(m.amount) / Number(SCALE[m.currency]);
}

export function add(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  return { amount: a.amount + b.amount, currency: a.currency };
}

export function sub(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  return { amount: a.amount - b.amount, currency: a.currency };
}

export function mul(m: Money, factor: number): Money {
  // factor permite decimales; multiplicamos por 1e9 para preservar precision.
  const SCALE_FACTOR = 1_000_000_000n;
  const scaledFactor = BigInt(Math.round(factor * Number(SCALE_FACTOR)));
  return { amount: (m.amount * scaledFactor) / SCALE_FACTOR, currency: m.currency };
}

function assertSameCurrency(a: Money, b: Money): void {
  if (a.currency !== b.currency) {
    throw new Error(`currency mismatch: ${a.currency} vs ${b.currency}`);
  }
}

export function formatMoney(m: Money, locale = 'es-BO'): string {
  const major = toMajor(m);
  return new Intl.NumberFormat(locale, { style: 'currency', currency: m.currency }).format(major);
}

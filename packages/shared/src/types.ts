// Contratos compartidos entre API y Mobile

export type DocumentType = 'ci' | 'pasaporte';
export type RiskProfile = 'conservador' | 'moderado' | 'agresivo';
export type League = 'bronce' | 'plata' | 'oro' | 'diamante';
export type DcaCadence = 'weekly' | 'biweekly' | 'monthly';

export interface UserPublic {
  id: string;
  alias: string;
  avatar: string | null;
  league: League;
  leaderboardOptIn: boolean;
}

export interface PortfolioSummary {
  id: string;
  name: string;
  isSimulated: boolean;
  totalValueCents: bigint;
  cashCents: bigint;
  returnBps: number; // basis points (100 = 1%)
}

export interface Position {
  symbol: string;
  quantityMilli: bigint;
  avgCostCents: bigint;
  currentPriceCents: bigint;
  unrealizedPnlCents: bigint;
}

export type Allocation = Record<string, number>; // { VOO: 0.6, QQQ: 0.3, GLD: 0.1 }

export interface DcaPlan {
  id: string;
  portfolioId: string;
  amountCents: bigint;
  currency: 'USD' | 'BOB';
  cadence: DcaCadence;
  allocation: Allocation;
  active: boolean;
  nextRunAt: string; // ISO8601
}

export interface LeaderboardEntry {
  rank: number;
  alias: string;
  avatar: string | null;
  league: League;
  returnBps: number;
}

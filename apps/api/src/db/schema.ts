import { pgTable, uuid, varchar, timestamp, text, integer, bigint, pgEnum, boolean, jsonb, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ============ Enums ============

export const documentTypeEnum = pgEnum('document_type', ['ci', 'pasaporte']);
export const riskProfileEnum = pgEnum('risk_profile', ['conservador', 'moderado', 'agresivo']);
export const kycStatusEnum = pgEnum('kyc_status', ['pending', 'in_review', 'approved', 'rejected']);
export const leagueEnum = pgEnum('league', ['bronce', 'plata', 'oro', 'diamante']);
export const orderSideEnum = pgEnum('order_side', ['buy', 'sell']);
export const orderStatusEnum = pgEnum('order_status', ['pending', 'filled', 'cancelled', 'failed']);

// ============ Tables ============

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 320 }).notNull().unique(),
  alias: varchar('alias', { length: 32 }).notNull().unique(),
  avatar: varchar('avatar', { length: 64 }),
  documentType: documentTypeEnum('document_type').notNull(),
  documentNumber: varchar('document_number', { length: 32 }).notNull(),
  firstName: varchar('first_name', { length: 128 }).notNull(),
  lastName: varchar('last_name', { length: 128 }).notNull(),
  phone: varchar('phone', { length: 32 }),
  riskProfile: riskProfileEnum('risk_profile'),
  league: leagueEnum('league').notNull().default('bronce'),
  leaderboardOptIn: boolean('leaderboard_opt_in').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}, (t) => ({
  docIdx: index('users_document_idx').on(t.documentType, t.documentNumber),
}));

export const kycVerifications = pgTable('kyc_verifications', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  status: kycStatusEnum('status').notNull().default('pending'),
  provider: varchar('provider', { length: 32 }).notNull(),
  providerRef: varchar('provider_ref', { length: 128 }),
  payload: jsonb('payload'),
  submittedAt: timestamp('submitted_at', { withTimezone: true }).notNull().defaultNow(),
  decidedAt: timestamp('decided_at', { withTimezone: true }),
});

export const portfolios = pgTable('portfolios', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 64 }).notNull().default('Principal'),
  isSimulated: boolean('is_simulated').notNull().default(true),
  cashCents: bigint('cash_cents', { mode: 'bigint' }).notNull().default(0n), // USD cents
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const positions = pgTable('positions', {
  id: uuid('id').defaultRandom().primaryKey(),
  portfolioId: uuid('portfolio_id').notNull().references(() => portfolios.id, { onDelete: 'cascade' }),
  symbol: varchar('symbol', { length: 16 }).notNull(),
  quantityMilli: bigint('quantity_milli', { mode: 'bigint' }).notNull().default(0n), // 1 unit = 1000 milli (fractional shares)
  avgCostCents: bigint('avg_cost_cents', { mode: 'bigint' }).notNull().default(0n),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}, (t) => ({
  portSymIdx: index('positions_portfolio_symbol_idx').on(t.portfolioId, t.symbol),
}));

export const ordersSimulated = pgTable('orders_simulated', {
  id: uuid('id').defaultRandom().primaryKey(),
  portfolioId: uuid('portfolio_id').notNull().references(() => portfolios.id, { onDelete: 'cascade' }),
  symbol: varchar('symbol', { length: 16 }).notNull(),
  side: orderSideEnum('side').notNull(),
  quantityMilli: bigint('quantity_milli', { mode: 'bigint' }).notNull(),
  priceCents: bigint('price_cents', { mode: 'bigint' }).notNull(),
  status: orderStatusEnum('status').notNull().default('pending'),
  filledAt: timestamp('filled_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const dcaPlans = pgTable('dca_plans', {
  id: uuid('id').defaultRandom().primaryKey(),
  portfolioId: uuid('portfolio_id').notNull().references(() => portfolios.id, { onDelete: 'cascade' }),
  amountCents: bigint('amount_cents', { mode: 'bigint' }).notNull(),
  currency: varchar('currency', { length: 3 }).notNull().default('USD'),
  cadence: varchar('cadence', { length: 16 }).notNull(), // 'weekly' | 'biweekly' | 'monthly'
  allocation: jsonb('allocation').notNull(), // { VOO: 0.6, QQQ: 0.3, GLD: 0.1 }
  active: boolean('active').notNull().default(true),
  nextRunAt: timestamp('next_run_at', { withTimezone: true }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const badges = pgTable('badges', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  code: varchar('code', { length: 64 }).notNull(),
  awardedAt: timestamp('awarded_at', { withTimezone: true }).notNull().defaultNow(),
}, (t) => ({
  userCodeIdx: index('badges_user_code_idx').on(t.userId, t.code),
}));

export const leaderboardSnapshots = pgTable('leaderboard_snapshots', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  league: leagueEnum('league').notNull(),
  returnBps: integer('return_bps').notNull(), // rendimiento en basis points (1% = 100 bps)
  periodStart: timestamp('period_start', { withTimezone: true }).notNull(),
  periodEnd: timestamp('period_end', { withTimezone: true }).notNull(),
  rank: integer('rank'),
});

export const copyRelations = pgTable('copy_relations', {
  id: uuid('id').defaultRandom().primaryKey(),
  followerId: uuid('follower_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  leaderId: uuid('leader_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  allocationCents: bigint('allocation_cents', { mode: 'bigint' }).notNull(),
  active: boolean('active').notNull().default(true),
  startedAt: timestamp('started_at', { withTimezone: true }).notNull().defaultNow(),
  stoppedAt: timestamp('stopped_at', { withTimezone: true }),
});

// ============ Relations ============

export const usersRelations = relations(users, ({ many }) => ({
  portfolios: many(portfolios),
  badges: many(badges),
  kycVerifications: many(kycVerifications),
}));

export const portfoliosRelations = relations(portfolios, ({ one, many }) => ({
  user: one(users, { fields: [portfolios.userId], references: [users.id] }),
  positions: many(positions),
  orders: many(ordersSimulated),
  dcaPlans: many(dcaPlans),
}));

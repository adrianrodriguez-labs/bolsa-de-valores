import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? 'postgres://bolsabo:bolsabo_dev@localhost:5432/bolsabo',
  },
  verbose: true,
  strict: true,
} satisfies Config;

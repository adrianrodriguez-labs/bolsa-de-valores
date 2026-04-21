import type { FastifyPluginAsync } from 'fastify';
import { sql } from 'drizzle-orm';

export const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get('/health', async () => ({
    status: 'ok',
    service: 'bolsabo-api',
    timestamp: new Date().toISOString(),
  }));

  app.get('/health/ready', async (_req, reply) => {
    const checks = {
      db: 'unknown' as 'ok' | 'fail' | 'unknown',
      redis: 'unknown' as 'ok' | 'fail' | 'unknown',
    };

    try {
      await app.db.execute(sql`SELECT 1`);
      checks.db = 'ok';
    } catch (err) {
      app.log.error({ err }, 'db health check failed');
      checks.db = 'fail';
    }

    try {
      await app.redis.ping();
      checks.redis = 'ok';
    } catch (err) {
      app.log.error({ err }, 'redis health check failed');
      checks.redis = 'fail';
    }

    const allOk = Object.values(checks).every((s) => s === 'ok');
    return reply.status(allOk ? 200 : 503).send({
      status: allOk ? 'ready' : 'degraded',
      checks,
    });
  });
};

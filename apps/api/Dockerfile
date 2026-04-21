# syntax=docker/dockerfile:1.7
# Multi-stage Dockerfile para BolsaBO API (Fastify + TS)

# ============ Base ============
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate
WORKDIR /workspace

# ============ Dependencies ============
FROM base AS deps
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY turbo.json tsconfig.base.json ./
COPY apps/api/package.json apps/api/
COPY packages/shared/package.json packages/shared/
COPY packages/algorithms/package.json packages/algorithms/
RUN pnpm install --frozen-lockfile=false

# ============ Dev target (hot-reload) ============
FROM deps AS dev
WORKDIR /workspace/apps/api
ENV NODE_ENV=development
EXPOSE 3000
CMD ["pnpm", "run", "dev"]

# ============ Build ============
FROM deps AS build
COPY packages packages
COPY apps/api apps/api
RUN pnpm --filter @bolsabo/api build

# ============ Runtime ============
FROM node:22-alpine AS runtime
RUN apk add --no-cache dumb-init && \
    addgroup -S app && adduser -S app -G app
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build --chown=app:app /workspace/apps/api/dist ./dist
COPY --from=build --chown=app:app /workspace/apps/api/package.json ./package.json
COPY --from=build --chown=app:app /workspace/node_modules ./node_modules
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://localhost:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/server.js"]

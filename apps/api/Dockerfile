# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
WORKDIR /app

# Install workspace dependencies
FROM base AS deps
COPY package.json package-lock.json* ./
COPY apps/api/package.json ./apps/api/
COPY packages/shared/package.json ./packages/shared/
RUN npm ci --workspace=@ucoursehub/shared --workspace=@ucoursehub/api --include-workspace-root

# Build shared package and NestJS API
FROM deps AS builder
COPY packages/shared ./packages/shared
COPY apps/api ./apps/api
RUN npm run build --workspace=@ucoursehub/shared \
 && npm run build --workspace=@ucoursehub/api

# Minimal production runtime image (ready for AWS ECR / ECS Fargate)
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV API_PORT=4000

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nestjs

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/shared/package.json ./packages/shared/
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/apps/api/package.json ./apps/api/
COPY --from=builder /app/apps/api/dist ./apps/api/dist

USER nestjs
EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:4000/health || exit 1

CMD ["node", "apps/api/dist/main.js"]

# Build stage
FROM node:22-alpine AS builder

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN corepack pnpm install --frozen-lockfile

COPY . .

ENV NEXT_OUTPUT=standalone
ENV SKIP_ENV_VALIDATION=1
ENV NODE_ENV=production
ENV NEXT_PUBLIC_AUTH_ENABLED=false
ENV NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_Y2xlcmsucHlxdml0YXAuc2l0ZSQ
ENV NEXT_PUBLIC_POSTHOG_KEY=phc_xuizP7wS5d8kYLAp9sPC5EU3uGt5aFxucvwMB53mUTae
ENV NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
ENV NODE_OPTIONS=--max-old-space-size=2048

RUN corepack pnpm run build

# Minimal production runner stage
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]

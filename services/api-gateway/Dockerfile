# API Gateway Service - Infinity X Platform
# Express 4 + tRPC 11 + OAuth 2.0
# FAANG-grade production build

FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files
COPY ../../package.json ../../pnpm-lock.yaml ./

# Install pnpm
RUN npm install -g pnpm@10.4.1

# Install dependencies
RUN pnpm install --frozen-lockfile --prod

# Copy source code
COPY ../../server ./server
COPY ../../shared ./shared
COPY ../../drizzle ./drizzle
COPY ../../tsconfig.json ./

# Production image
FROM node:22-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm@10.4.1

# Copy dependencies and code from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
COPY --from=builder /app/server ./server
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/drizzle ./drizzle
COPY --from=builder /app/tsconfig.json ./

# Environment variables
ENV NODE_ENV=production
ENV PORT=8081

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8081/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Expose port
EXPOSE 8081

# Start server
CMD ["pnpm", "start"]

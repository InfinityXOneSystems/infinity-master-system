# Trading Service - Infinity X Platform
# Paper Trading Engine + Crypto Testnet
# FAANG-grade production build

FROM node:22-alpine

WORKDIR /app

# Copy package files
COPY ../../package.json ../../pnpm-lock.yaml ./

# Install pnpm
RUN npm install -g pnpm@10.4.1

# Install dependencies + WebSocket support
RUN pnpm install --frozen-lockfile --prod && \
    pnpm add ws @google-cloud/pubsub

# Copy trading service code
COPY services/trading/src ./src
COPY ../../shared ./shared

# Environment variables
ENV NODE_ENV=production
ENV PORT=8084

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8084/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Expose port
EXPOSE 8084

# Start server
CMD ["node", "src/server.js"]

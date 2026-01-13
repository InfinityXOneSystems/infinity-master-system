# Workspace Service - Infinity X Platform
# Google Workspace Integration (Gmail, Calendar, Drive, Keep)
# FAANG-grade production build

FROM node:22-alpine

WORKDIR /app

# Copy package files
COPY ../../package.json ../../pnpm-lock.yaml ./

# Install pnpm
RUN npm install -g pnpm@10.4.1

# Install dependencies
RUN pnpm install --frozen-lockfile --prod

# Copy workspace integration code
COPY ../../server/integrations ./server/integrations
COPY ../../shared ./shared

# Copy workspace-system repo code
COPY ../../src/server/googleWorkspace.ts ./src/server/
COPY ../../src/server/documentIntelligence.ts ./src/server/

# Environment variables
ENV NODE_ENV=production
ENV PORT=8083

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8083/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Expose port
EXPOSE 8083

# Start server
CMD ["node", "server/integrations/workspace-server.js"]

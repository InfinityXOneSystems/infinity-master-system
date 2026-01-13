# Frontend Service - Infinity X Platform
# React 19 + Vite + Tailwind 4
# FAANG-grade production build

FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files
COPY ../../package.json ../../pnpm-lock.yaml ./
COPY ../../client/package.json ./client/

# Install pnpm
RUN npm install -g pnpm@10.4.1

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY ../../client ./client
COPY ../../shared ./shared
COPY ../../vite.config.ts ./
COPY ../../tsconfig.json ./

# Build frontend
ENV NODE_ENV=production
RUN pnpm run build:client

# Production image
FROM nginx:alpine

# Copy custom nginx config
COPY services/frontend/nginx.conf /etc/nginx/nginx.conf

# Copy built assets
COPY --from=builder /app/dist /usr/share/nginx/html

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:8080/health || exit 1

# Expose port
EXPOSE 8080

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

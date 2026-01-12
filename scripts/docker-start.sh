#!/bin/bash

# Infinity X AI - Docker Compose Startup Script
# This script initializes and starts all local services

set -e

echo "🚀 Starting Infinity X AI Local Stack..."
echo "========================================"

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker Desktop."
    exit 1
fi

# Check if Docker Compose is available
if ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose is not available. Please install Docker Desktop."
    exit 1
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p config
mkdir -p scripts/init
mkdir -p volumes/{ollama,postgres,redis,minio,prometheus,grafana}

# Copy environment file if not exists
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local from .env.docker..."
    cp .env.docker .env.local
    echo "⚠️  Please update .env.local with your secure passwords!"
fi

# Create Prometheus configuration if not exists
if [ ! -f config/prometheus.yml ]; then
    echo "📝 Creating Prometheus configuration..."
    mkdir -p config
    cat > config/prometheus.yml << 'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']
  
  - job_name: 'redis'
    static_configs:
      - targets: ['redis:6379']
EOF
fi

# Create Grafana provisioning directory if not exists
if [ ! -d config/grafana-provisioning ]; then
    echo "📝 Creating Grafana provisioning configuration..."
    mkdir -p config/grafana-provisioning/datasources
    mkdir -p config/grafana-provisioning/dashboards
    
    cat > config/grafana-provisioning/datasources/prometheus.yml << 'EOF'
apiVersion: 1

datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
EOF
fi

# Load environment variables
if [ -f .env.local ]; then
    export $(cat .env.local | grep -v '^#' | xargs)
fi

# Pull latest images
echo "🐳 Pulling latest Docker images..."
docker compose pull

# Build and start services
echo "🔨 Building and starting services..."
docker compose up -d

# Wait for services to be healthy
echo "⏳ Waiting for services to be healthy..."
sleep 10

# Check service health
echo "🏥 Checking service health..."

services=("ollama" "postgres" "redis")
for service in "${services[@]}"; do
    if docker compose ps $service | grep -q "healthy\|running"; then
        echo "✅ $service is running"
    else
        echo "⚠️  $service may still be starting"
    fi
done

# Display service URLs
echo ""
echo "========================================"
echo "✅ Infinity X AI Local Stack Started!"
echo "========================================"
echo ""
echo "📊 Service URLs:"
echo "  • Ollama API:        http://localhost:11434"
echo "  • PostgreSQL:        localhost:5432"
echo "  • PgAdmin:           http://localhost:5050"
echo "  • Redis:             localhost:6379"
echo "  • Redis Commander:   http://localhost:8081"
echo "  • MinIO API:         http://localhost:9000"
echo "  • MinIO Console:     http://localhost:9001"
echo "  • Prometheus:        http://localhost:9090"
echo "  • Grafana:           http://localhost:3001"
echo ""
echo "📝 Default Credentials:"
echo "  • PgAdmin Email:     admin@infinity.local"
echo "  • PgAdmin Password:  (check .env.local)"
echo "  • Grafana Admin:     admin / (check .env.local)"
echo "  • MinIO Access:      minioadmin / (check .env.local)"
echo ""
echo "🚀 Next Steps:"
echo "  1. Update .env.local with secure passwords"
echo "  2. Pull Ollama models: docker compose exec ollama ollama pull llama2"
echo "  3. Configure PostgreSQL in PgAdmin"
echo "  4. Start your Node.js application"
echo ""
echo "📖 Documentation: See DOCKER_SETUP.md for detailed instructions"
echo ""

#!/bin/bash
# Infinity X Platform - Deployment Script
# FAANG-grade microservices deployment to Google Cloud Run (us-east1)

set -e

PROJECT_ID="infinity-x-one-systems"
REGION="us-east1"
ARTIFACT_REGISTRY="us-east1-docker.pkg.dev"
REPOSITORY="infinity-x-services"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Print with color
print_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
    print_error "gcloud CLI not found. Please install it first."
    exit 1
fi

# Check if logged in
if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" | grep -q "."; then
    print_error "Not logged in to gcloud. Run: gcloud auth login"
    exit 1
fi

# Set project
gcloud config set project $PROJECT_ID

# Function to deploy a service
deploy_service() {
    local SERVICE_NAME=$1
    local PORT=$2
    local MEMORY=$3
    local MIN_INSTANCES=$4
    local AUTH=$5
    
    print_info "Deploying $SERVICE_NAME..."
    
    gcloud run deploy $SERVICE_NAME \
        --image=$ARTIFACT_REGISTRY/$PROJECT_ID/$REPOSITORY/$SERVICE_NAME:latest \
        --region=$REGION \
        --platform=managed \
        --port=$PORT \
        --cpu=2 \
        --memory=$MEMORY \
        --min-instances=$MIN_INSTANCES \
        --max-instances=100 \
        --concurrency=80 \
        --timeout=300 \
        $AUTH
    
    print_info "$SERVICE_NAME deployed successfully!"
}

# Main deployment logic
case "$1" in
    frontend)
        deploy_service "frontend-service" 8080 "2Gi" 1 "--allow-unauthenticated"
        ;;
    api-gateway)
        deploy_service "api-gateway-service" 8081 "2Gi" 1 "--allow-unauthenticated"
        ;;
    lead-sniper)
        deploy_service "lead-sniper-service" 8080 "4Gi" 0 "--no-allow-unauthenticated"
        ;;
    workspace)
        deploy_service "workspace-service" 8083 "2Gi" 0 "--no-allow-unauthenticated"
        ;;
    trading)
        deploy_service "trading-service" 8084 "2Gi" 0 "--no-allow-unauthenticated"
        ;;
    ai-agent)
        deploy_service "ai-agent-service" 8085 "4Gi" 0 "--no-allow-unauthenticated"
        ;;
    all)
        print_info "Deploying all services..."
        deploy_service "frontend-service" 8080 "2Gi" 1 "--allow-unauthenticated"
        deploy_service "api-gateway-service" 8081 "2Gi" 1 "--allow-unauthenticated"
        deploy_service "lead-sniper-service" 8080 "4Gi" 0 "--no-allow-unauthenticated"
        deploy_service "workspace-service" 8083 "2Gi" 0 "--no-allow-unauthenticated"
        deploy_service "trading-service" 8084 "2Gi" 0 "--no-allow-unauthenticated"
        deploy_service "ai-agent-service" 8085 "4Gi" 0 "--no-allow-unauthenticated"
        print_info "All services deployed successfully!"
        ;;
    *)
        print_error "Usage: $0 {frontend|api-gateway|lead-sniper|workspace|trading|ai-agent|all}"
        exit 1
        ;;
esac

print_info "Deployment complete!"

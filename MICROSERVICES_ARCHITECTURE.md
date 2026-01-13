# Infinity X Platform - Microservices Architecture

## Overview
FAANG-grade microservices architecture deployed to Google Cloud Run (us-east region) with full CI/CD automation.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        Cloud Load Balancer                       │
│                     (infinityx.manus.space)                      │
└──────────────────────────┬──────────────────────────────────────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
           ▼               ▼               ▼
    ┌──────────┐    ┌──────────┐   ┌──────────┐
    │ Frontend │    │   API    │   │  Admin   │
    │ Service  │    │ Gateway  │   │ Service  │
    │ (React)  │    │ (tRPC)   │   │          │
    └──────────┘    └────┬─────┘   └──────────┘
                         │
         ┌───────────────┼───────────────┬──────────────┐
         │               │               │              │
         ▼               ▼               ▼              ▼
  ┌────────────┐  ┌────────────┐ ┌────────────┐ ┌────────────┐
  │Lead Sniper │  │ Workspace  │ │  Trading   │ │ AI Agent   │
  │  Service   │  │  Service   │ │  Service   │ │  Service   │
  │            │  │            │ │            │ │            │
  │• Vertex AI │  │• Gmail API │ │• Portfolio │ │• Gemini    │
  │• Scraping  │  │• Calendar  │ │• Crypto    │ │• AutoML    │
  │• Crawling  │  │• Drive API │ │• Pub/Sub   │ │• RAG       │
  │• BigQuery  │  │• Keep API  │ │  Events    │ │• Pub/Sub   │
  └────────────┘  └────────────┘ └────────────┘ └────────────┘
         │               │               │              │
         └───────────────┴───────────────┴──────────────┘
                         │
                         ▼
              ┌──────────────────────┐
              │     Pub/Sub Topics    │
              │                       │
              │ • lead-events         │
              │ • workspace-sync      │
              │ • trading-signals     │
              │ • ai-tasks            │
              └──────────────────────┘
                         │
         ┌───────────────┼───────────────┬──────────────┐
         │               │               │              │
         ▼               ▼               ▼              ▼
  ┌────────────┐  ┌────────────┐ ┌────────────┐ ┌────────────┐
  │  BigQuery  │  │  Vertex AI │ │   Cloud    │ │  Secret    │
  │            │  │            │ │  Storage   │ │  Manager   │
  │• Leads DB  │  │• Gemini    │ │            │ │            │
  │• Analytics │  │• AutoML    │ │• Files     │ │• API Keys  │
  │• RAG Data  │  │• Embeddings│ │• Artifacts │ │• Tokens    │
  └────────────┘  └────────────┘ └────────────┘ └────────────┘
```

## Services

### 1. Frontend Service
- **Tech**: React 19 + Vite + Tailwind 4
- **Port**: 8080
- **Purpose**: User interface for all features
- **Routes**: /, /lead-sniper, /voice, /calendar, /workspace, /crm, /settings, /paper-trade, /admin
- **Cloud Run**: `frontend-service`

### 2. API Gateway Service
- **Tech**: Express 4 + tRPC 11
- **Port**: 8081
- **Purpose**: Central API routing and authentication
- **Features**: 
  - OAuth 2.0 (Manus Auth)
  - Request routing to microservices
  - Rate limiting
  - API key validation
- **Cloud Run**: `api-gateway-service`

### 3. Lead Sniper Service
- **Tech**: Python 3.11 + Playwright + Vertex AI
- **Port**: 8082
- **Purpose**: Autonomous lead generation and intelligence
- **Features**:
  - Web scraping (government sites, social media)
  - Lead scoring with Vertex AI
  - BigQuery integration
  - Vision Cortex agent
- **Cloud Run**: `lead-sniper-service`
- **Existing**: Already deployed at `https://lead-sniper-896380409704.us-central1.run.app`

### 4. Workspace Service
- **Tech**: Node.js + Google Workspace APIs
- **Port**: 8083
- **Purpose**: Google Workspace integration
- **Features**:
  - Gmail automation
  - Calendar management
  - Drive file operations
  - Keep notes sync
- **Cloud Run**: `workspace-service`

### 5. Trading Service
- **Tech**: Node.js + WebSocket
- **Port**: 8084
- **Purpose**: Paper trading engine
- **Features**:
  - Crypto price feeds (testnet)
  - Portfolio management
  - Trade execution simulation
  - Pub/Sub for trading signals
- **Cloud Run**: `trading-service`

### 6. AI Agent Service
- **Tech**: Python 3.11 + Vertex AI + LangChain
- **Port**: 8085
- **Purpose**: AI orchestration and decision-making
- **Features**:
  - Gemini 2.0 Flash integration
  - AutoML model serving
  - RAG (Retrieval-Augmented Generation)
  - Pub/Sub task processing
  - Agent memory (persistent in BigQuery)
- **Cloud Run**: `ai-agent-service`

## Data Flow

### Lead Generation Flow
```
User Request → API Gateway → Lead Sniper Service
                                    ↓
                            Playwright Scraping
                                    ↓
                            Vertex AI Scoring
                                    ↓
                            BigQuery Storage
                                    ↓
                            Pub/Sub Event → AI Agent Service
                                    ↓
                            Workspace Service (Email/Calendar)
```

### AI Chat Flow
```
User Message → API Gateway → AI Agent Service
                                    ↓
                            Gemini 2.0 Flash
                                    ↓
                            RAG (BigQuery)
                                    ↓
                            Response + Actions
                                    ↓
                            Pub/Sub Tasks → Other Services
```

### Trading Flow
```
User Trade → API Gateway → Trading Service
                                    ↓
                            Portfolio Update
                                    ↓
                            Pub/Sub Signal → AI Agent Service
                                    ↓
                            AI Analysis → Trading Suggestion
```

## Infrastructure

### Cloud Run Configuration
- **Region**: us-east1
- **Min Instances**: 1 (frontend, api-gateway), 0 (others)
- **Max Instances**: 100
- **CPU**: 2
- **Memory**: 2Gi (Node.js), 4Gi (Python)
- **Concurrency**: 80
- **Timeout**: 300s (5 min)

### Pub/Sub Topics
1. **lead-events** - New leads, lead updates
2. **workspace-sync** - Gmail/Calendar/Drive events
3. **trading-signals** - Buy/sell signals, portfolio updates
4. **ai-tasks** - Async AI processing tasks

### Cloud Build Triggers
- **Branch**: main
- **Region**: us-east1
- **Build Config**: cloudbuild.yaml
- **Timeout**: 20 minutes

### Environment Variables (Secret Manager)
```
- DATABASE_URL
- GEMINI_API_KEY
- GCP_SA_KEY
- GOOGLE_WORKSPACE_CREDENTIALS
- TWILIO_API_KEY
- OPENAI_API_KEY
- STRIPE_API_KEY
```

## Deployment

### Prerequisites
```bash
# Install gcloud CLI
curl https://sdk.cloud.google.com | bash

# Authenticate
gcloud auth login
gcloud config set project infinity-x-one-systems

# Enable APIs
gcloud services enable \
  run.googleapis.com \
  cloudbuild.googleapis.com \
  pubsub.googleapis.com \
  aiplatform.googleapis.com \
  bigquery.googleapis.com \
  secretmanager.googleapis.com
```

### Deploy All Services
```bash
# Deploy from root directory
./deploy.sh all

# Or deploy individually
./deploy.sh frontend
./deploy.sh api-gateway
./deploy.sh lead-sniper
./deploy.sh workspace
./deploy.sh trading
./deploy.sh ai-agent
```

### CI/CD Pipeline
1. Push to `main` branch
2. Cloud Build triggered automatically
3. All services built in parallel
4. Docker images pushed to Artifact Registry
5. Cloud Run services updated with zero downtime
6. Health checks verify deployment

## Monitoring

### Cloud Monitoring Dashboards
- Service health and uptime
- Request latency (p50, p95, p99)
- Error rates
- Pub/Sub message backlog
- BigQuery query performance
- Vertex AI API usage

### Logging
- Structured JSON logs
- Log levels: DEBUG, INFO, WARN, ERROR
- Trace IDs for request correlation
- Cloud Logging integration

### Alerts
- Service downtime > 1 minute
- Error rate > 5%
- Latency p95 > 2 seconds
- Pub/Sub message age > 5 minutes

## Security

### Authentication
- OAuth 2.0 for user auth
- Service-to-service: IAM service accounts
- API keys for external integrations

### Network Security
- VPC for internal communication
- Cloud Armor for DDoS protection
- HTTPS only (TLS 1.3)

### Data Security
- Encryption at rest (Google-managed keys)
- Encryption in transit (TLS)
- Secret Manager for credentials
- IAM roles with least privilege

## Cost Optimization

### Cloud Run
- Scale to zero for low-traffic services
- CPU throttling when idle
- Request-based billing

### BigQuery
- Partitioned tables by date
- Clustered tables for query optimization
- Streaming inserts batched

### Pub/Sub
- Message retention: 7 days
- Dead letter queues for failed messages

## Development Workflow

### Local Development
```bash
# Start all services locally
docker-compose up

# Or start individually
cd services/frontend && pnpm dev
cd services/api-gateway && pnpm dev
cd services/lead-sniper && python cloud_run_server.py
cd services/workspace && pnpm dev
cd services/trading && pnpm dev
cd services/ai-agent && python main.py
```

### Testing
```bash
# Unit tests
pnpm test

# Integration tests
pnpm test:integration

# E2E tests
pnpm test:e2e
```

## Disaster Recovery

### Backup Strategy
- BigQuery: Daily snapshots
- Cloud Storage: Versioning enabled
- Database: Point-in-time recovery

### Failover
- Multi-region deployment (us-east1, us-west1)
- Load balancer automatic failover
- RTO: 5 minutes
- RPO: 1 hour

## Performance Targets

- **Latency**: p95 < 500ms
- **Availability**: 99.9% uptime
- **Throughput**: 10,000 req/sec
- **Error Rate**: < 0.1%

---

**Status**: Architecture defined, ready for implementation
**Next**: Create Dockerfiles and Cloud Build configuration

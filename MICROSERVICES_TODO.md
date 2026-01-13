# Microservices Deployment TODO

## Phase 1: Service Structure
- [ ] Create services/ directory structure
- [ ] Move frontend code to services/frontend/
- [ ] Create services/api-gateway/
- [ ] Create services/lead-sniper/ (copy from existing repo)
- [ ] Create services/workspace/
- [ ] Create services/trading/
- [ ] Create services/ai-agent/

## Phase 2: Dockerfiles
- [ ] Create services/frontend/Dockerfile
- [ ] Create services/api-gateway/Dockerfile
- [ ] services/lead-sniper/Dockerfile (already exists)
- [ ] Create services/workspace/Dockerfile
- [ ] Create services/trading/Dockerfile
- [ ] Create services/ai-agent/Dockerfile

## Phase 3: Cloud Build
- [ ] Create cloudbuild.yaml for CI/CD
- [ ] Create build triggers for each service
- [ ] Configure Artifact Registry
- [ ] Set up build substitutions

## Phase 4: Pub/Sub
- [ ] Create lead-events topic
- [ ] Create workspace-sync topic
- [ ] Create trading-signals topic
- [ ] Create ai-tasks topic
- [ ] Set up subscriptions for each service
- [ ] Configure dead letter queues

## Phase 5: Vertex AI & AutoML
- [ ] Configure Vertex AI endpoint
- [ ] Deploy AutoML model
- [ ] Set up RAG with BigQuery
- [ ] Create embeddings pipeline
- [ ] Configure model monitoring

## Phase 6: Deployment Scripts
- [ ] Create deploy.sh master script
- [ ] Create deploy-frontend.sh
- [ ] Create deploy-api-gateway.sh
- [ ] Create deploy-lead-sniper.sh
- [ ] Create deploy-workspace.sh
- [ ] Create deploy-trading.sh
- [ ] Create deploy-ai-agent.sh
- [ ] Create terraform/ for IaC

## Phase 7: Testing & Documentation
- [ ] Write integration tests
- [ ] Create deployment runbook
- [ ] Document API contracts
- [ ] Create monitoring dashboards
- [ ] Set up alerts

---

**Target**: Deploy all 6 microservices to Google Cloud Run (us-east1)
**Timeline**: ASAP - FAANG-grade only

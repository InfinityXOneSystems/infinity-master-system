# Infinity X AI - Google Cloud Run Deployment Guide

## Prerequisites

1. Google Cloud Project created
2. Cloud Run API enabled
3. Cloud Build API enabled
4. Container Registry API enabled
5. `gcloud` CLI installed and authenticated

## Deployment Steps

### Option 1: Automated Deployment (Recommended)

```bash
# 1. Set your GCP project ID
export PROJECT_ID="your-project-id"
gcloud config set project $PROJECT_ID

# 2. Enable required APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable containerregistry.googleapis.com

# 3. Build and deploy using Cloud Build
gcloud builds submit --config cloudbuild.yaml

# 4. Get the service URL
gcloud run services describe infinity-x-ai --platform managed --region us-central1 --format='value(status.url)'
```

### Option 2: Manual Docker Build and Deploy

```bash
# 1. Set project ID
export PROJECT_ID="your-project-id"

# 2. Build Docker image locally
docker build -t gcr.io/$PROJECT_ID/infinity-x-ai:latest .

# 3. Push to Container Registry
docker push gcr.io/$PROJECT_ID/infinity-x-ai:latest

# 4. Deploy to Cloud Run
gcloud run deploy infinity-x-ai \
  --image gcr.io/$PROJECT_ID/infinity-x-ai:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --memory 2Gi \
  --cpu 2 \
  --timeout 3600 \
  --max-instances 100 \
  --set-env-vars NODE_ENV=production
```

## Environment Variables

Set these in Cloud Run service configuration:

```
NODE_ENV=production
DATABASE_URL=<your-database-url>
JWT_SECRET=<your-jwt-secret>
VITE_APP_ID=<your-app-id>
OAUTH_SERVER_URL=<your-oauth-url>
VITE_OAUTH_PORTAL_URL=<your-oauth-portal>
OWNER_OPEN_ID=<owner-id>
OWNER_NAME=<owner-name>
BUILT_IN_FORGE_API_URL=<forge-api-url>
BUILT_IN_FORGE_API_KEY=<forge-api-key>
VITE_FRONTEND_FORGE_API_KEY=<frontend-forge-key>
VITE_FRONTEND_FORGE_API_URL=<frontend-forge-url>
STRIPE_SECRET_KEY=<stripe-secret>
STRIPE_WEBHOOK_SECRET=<stripe-webhook>
VITE_STRIPE_PUBLISHABLE_KEY=<stripe-publishable>
```

## Custom Domain Setup

```bash
# 1. Map custom domain to Cloud Run service
gcloud run domain-mappings create \
  --service=infinity-x-ai \
  --domain=yourdomain.com \
  --region=us-central1

# 2. Update DNS records with the provided CNAME
# Point yourdomain.com CNAME to ghs.googlehosted.com
```

## Monitoring and Logs

```bash
# View logs
gcloud run services describe infinity-x-ai --region us-central1

# Stream logs
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=infinity-x-ai" --limit 50 --format json

# Monitor metrics
gcloud monitoring dashboards create --config-from-file=monitoring-dashboard.json
```

## Scaling Configuration

The service is configured with:
- **Memory**: 2 GB per instance
- **CPU**: 2 vCPU per instance
- **Max Instances**: 100
- **Timeout**: 3600 seconds (1 hour)
- **Concurrency**: 80 requests per instance

Adjust these in the Cloud Run service settings as needed.

## Database Migrations

Before first deployment, run migrations:

```bash
# Connect to your database
gcloud sql connect <instance-name> --user=root

# Run migrations
pnpm db:push
```

## Troubleshooting

### Service won't start
- Check logs: `gcloud logging read "resource.type=cloud_run_revision"`
- Verify environment variables are set
- Check database connection string

### High latency
- Increase memory allocation
- Enable Cloud CDN
- Check database performance

### Build failures
- Ensure all dependencies are in package.json
- Check Node.js version compatibility
- Verify Docker build locally first

## Rollback

```bash
# List previous revisions
gcloud run revisions list --service infinity-x-ai --region us-central1

# Route traffic to previous revision
gcloud run services update-traffic infinity-x-ai \
  --to-revisions REVISION_NAME=100 \
  --region us-central1
```

## Security Considerations

1. Use Cloud Secret Manager for sensitive data
2. Enable VPC Service Controls
3. Set up Cloud Armor for DDoS protection
4. Enable audit logging
5. Use service accounts with minimal permissions
6. Enable Cloud SQL Auth proxy for database connections

## Cost Optimization

- Use Cloud Run's pay-per-use pricing
- Set appropriate max instances to control costs
- Use Cloud CDN for static assets
- Monitor and optimize database queries
- Consider committed use discounts for predictable traffic

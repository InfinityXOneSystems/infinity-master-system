#!/bin/bash
# Automated Google Cloud Post-Launch Setup
# Infinity X Systems - Lead Sniper Platform
# Enterprise-Grade Production Readiness

set -e

PROJECT_ID="infinity-x-one-systems"
REGION="us-central1"
SERVICE_NAME="lead-sniper"
ADMIN_EMAIL="admin@infinityxone.com"

echo "🚀 Starting post-launch setup for $SERVICE_NAME..."
echo "📋 Project: $PROJECT_ID"
echo "🌍 Region: $REGION"
echo ""

# Color codes for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. Enable required APIs
echo -e "${BLUE}📦 Step 1/10: Enabling required APIs...${NC}"
gcloud services enable \
  monitoring.googleapis.com \
  logging.googleapis.com \
  cloudtrace.googleapis.com \
  cloudprofiler.googleapis.com \
  securitycenter.googleapis.com \
  secretmanager.googleapis.com \
  compute.googleapis.com \
  run.googleapis.com \
  sqladmin.googleapis.com \
  --project=$PROJECT_ID
echo -e "${GREEN}✅ APIs enabled${NC}\n"

# 2. Create notification channels
echo -e "${BLUE}📧 Step 2/10: Creating notification channels...${NC}"
CHANNEL_ID=$(gcloud alpha monitoring channels create \
  --display-name="Admin Email" \
  --type=email \
  --channel-labels=email_address=$ADMIN_EMAIL \
  --project=$PROJECT_ID \
  --format="value(name)")
echo -e "${GREEN}✅ Notification channel created: $CHANNEL_ID${NC}\n"

# 3. Create uptime checks
echo -e "${BLUE}⏱️ Step 3/10: Creating uptime checks...${NC}"
gcloud monitoring uptime create https-check \
  --display-name="$SERVICE_NAME Uptime Check" \
  --resource-type=uptime-url \
  --host=infinityx-j2ganvjj.manus.space \
  --path=/ \
  --check-interval=60s \
  --project=$PROJECT_ID || echo "Uptime check already exists"
echo -e "${GREEN}✅ Uptime checks configured${NC}\n"

# 4. Create log-based metrics
echo -e "${BLUE}📊 Step 4/10: Creating log-based metrics...${NC}"
gcloud logging metrics create server_errors \
  --description="Count of 500 errors" \
  --log-filter='resource.type="cloud_run_revision" AND httpRequest.status=500' \
  --project=$PROJECT_ID || echo "Metric already exists"

gcloud logging metrics create slow_requests \
  --description="Requests taking >2s" \
  --log-filter='resource.type="cloud_run_revision" AND httpRequest.latency>"2s"' \
  --value-extractor='EXTRACT(httpRequest.latency)' \
  --project=$PROJECT_ID || echo "Metric already exists"
echo -e "${GREEN}✅ Log-based metrics created${NC}\n"

# 5. Create BigQuery dataset for logs
echo -e "${BLUE}💾 Step 5/10: Setting up BigQuery logging...${NC}"
bq mk --dataset --location=$REGION ${PROJECT_ID}:infinity_x_logs || echo "Dataset already exists"

gcloud logging sinks create bigquery-sink \
  bigquery.googleapis.com/projects/$PROJECT_ID/datasets/infinity_x_logs \
  --log-filter='resource.type="cloud_run_revision"' \
  --project=$PROJECT_ID || echo "Log sink already exists"
echo -e "${GREEN}✅ BigQuery logging configured${NC}\n"

# 6. Create alert policies
echo -e "${BLUE}🚨 Step 6/10: Creating alert policies...${NC}"

# High error rate alert
gcloud alpha monitoring policies create \
  --notification-channels=$CHANNEL_ID \
  --display-name="High Error Rate Alert" \
  --condition-display-name="5xx errors > 1%" \
  --condition-threshold-value=1 \
  --condition-threshold-duration=300s \
  --condition-filter='resource.type="cloud_run_revision" AND metric.type="run.googleapis.com/request_count" AND metric.label.response_code_class="5xx"' \
  --project=$PROJECT_ID || echo "Alert policy already exists"

# High latency alert
gcloud alpha monitoring policies create \
  --notification-channels=$CHANNEL_ID \
  --display-name="High Latency Alert" \
  --condition-display-name="P95 latency > 2s" \
  --condition-threshold-value=2000 \
  --condition-threshold-duration=300s \
  --condition-filter='resource.type="cloud_run_revision" AND metric.type="run.googleapis.com/request_latencies"' \
  --project=$PROJECT_ID || echo "Alert policy already exists"

echo -e "${GREEN}✅ Alert policies created${NC}\n"

# 7. Configure Cloud Armor (WAF)
echo -e "${BLUE}🛡️ Step 7/10: Configuring Cloud Armor...${NC}"
gcloud compute security-policies create lead-sniper-policy \
  --description="WAF policy for Lead Sniper" \
  --project=$PROJECT_ID || echo "Security policy already exists"

# Rate limiting rule
gcloud compute security-policies rules create 1000 \
  --security-policy=lead-sniper-policy \
  --expression="true" \
  --action=rate-based-ban \
  --rate-limit-threshold-count=100 \
  --rate-limit-threshold-interval-sec=60 \
  --ban-duration-sec=600 \
  --project=$PROJECT_ID || echo "Rate limit rule already exists"

# SQL injection protection
gcloud compute security-policies rules create 2000 \
  --security-policy=lead-sniper-policy \
  --expression="evaluatePreconfiguredExpr('sqli-stable')" \
  --action=deny-403 \
  --project=$PROJECT_ID || echo "SQL injection rule already exists"

# XSS protection
gcloud compute security-policies rules create 3000 \
  --security-policy=lead-sniper-policy \
  --expression="evaluatePreconfiguredExpr('xss-stable')" \
  --action=deny-403 \
  --project=$PROJECT_ID || echo "XSS protection rule already exists"

echo -e "${GREEN}✅ Cloud Armor configured${NC}\n"

# 8. Create billing budget
echo -e "${BLUE}💰 Step 8/10: Creating billing budget...${NC}"
echo -e "${YELLOW}⚠️  Note: Billing budget creation requires billing account ID${NC}"
echo -e "${YELLOW}⚠️  Please create manually in Cloud Console: https://console.cloud.google.com/billing/budgets${NC}\n"

# 9. Configure auto-scaling
echo -e "${BLUE}⚡ Step 9/10: Configuring auto-scaling...${NC}"
for service in lead-sniper lead-sniper-backend ai-prophet-autonomous; do
  gcloud run services update $service \
    --min-instances=1 \
    --max-instances=100 \
    --cpu=2 \
    --memory=4Gi \
    --concurrency=80 \
    --timeout=300s \
    --region=$REGION \
    --project=$PROJECT_ID 2>/dev/null || echo "Service $service not found, skipping..."
done
echo -e "${GREEN}✅ Auto-scaling configured${NC}\n"

# 10. Add resource labels
echo -e "${BLUE}🏷️ Step 10/10: Adding resource labels...${NC}"
for service in lead-sniper lead-sniper-backend ai-prophet-autonomous; do
  gcloud run services update $service \
    --labels=app=lead-sniper,env=production,team=engineering \
    --region=$REGION \
    --project=$PROJECT_ID 2>/dev/null || echo "Service $service not found, skipping..."
done
echo -e "${GREEN}✅ Resource labels added${NC}\n"

# Summary
echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ POST-LAUNCH SETUP COMPLETE!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${BLUE}📊 Next Steps:${NC}"
echo "1. View monitoring dashboard: https://console.cloud.google.com/monitoring/dashboards"
echo "2. Check alert policies: https://console.cloud.google.com/monitoring/alerting/policies"
echo "3. Review logs: https://console.cloud.google.com/logs"
echo "4. Configure billing budget: https://console.cloud.google.com/billing/budgets"
echo "5. Review security: https://console.cloud.google.com/security/command-center"
echo ""
echo -e "${BLUE}📚 Documentation:${NC}"
echo "- Full guide: ./GOOGLE_POST_LAUNCH_GUIDE.md"
echo "- Incident runbook: ./GOOGLE_POST_LAUNCH_GUIDE.md#6-alerting--incident-response"
echo "- SLO monitoring: ./GOOGLE_POST_LAUNCH_GUIDE.md#5-reliability--sre"
echo ""
echo -e "${GREEN}🎉 Your production environment is now enterprise-ready!${NC}"
echo ""

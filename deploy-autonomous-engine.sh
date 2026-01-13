#!/bin/bash
# Deploy Distressed Asset Autonomous Engine to Google Cloud
# All 4 layers with Cloud Functions and Cloud Scheduler

set -e

PROJECT_ID="infinity-x-one-systems"
REGION="us-central1"

echo "🚀 Deploying Distressed Asset Autonomous Engine..."
echo "📋 Project: $PROJECT_ID"
echo "🌍 Region: $REGION"
echo ""

# ============================================================================
# LAYER 2: Intelligence - Lead Scoring Agent
# ============================================================================

echo "🤖 Deploying Layer 2: Lead Scoring Agent..."

gcloud functions deploy distress-scrutiny-agent \
  --gen2 \
  --runtime=nodejs22 \
  --region=$REGION \
  --source=. \
  --entry-point=processNewLeads \
  --trigger-http \
  --allow-unauthenticated \
  --memory=512MB \
  --timeout=540s \
  --set-env-vars=PROJECT_ID=$PROJECT_ID,GEMINI_API_KEY=$GEMINI_API_KEY \
  --project=$PROJECT_ID

echo "✅ Lead Scoring Agent deployed"
echo ""

# ============================================================================
# LAYER 3: Action - Auto-Outreach Agent
# ============================================================================

echo "📤 Deploying Layer 3: Auto-Outreach Agent..."

gcloud functions deploy auto-outreach-agent \
  --gen2 \
  --runtime=nodejs22 \
  --region=$REGION \
  --source=. \
  --entry-point=processOutreachQueue \
  --trigger-http \
  --allow-unauthenticated \
  --memory=512MB \
  --timeout=540s \
  --set-env-vars=PROJECT_ID=$PROJECT_ID,GEMINI_API_KEY=$GEMINI_API_KEY,TWILIO_ACCOUNT_SID=$TWILIO_ACCOUNT_SID,TWILIO_AUTH_TOKEN=$TWILIO_AUTH_TOKEN \
  --project=$PROJECT_ID

echo "✅ Auto-Outreach Agent deployed"
echo ""

# ============================================================================
# LAYER 4: Feedback Loop - Critic Agent
# ============================================================================

echo "🔧 Deploying Layer 4: Critic Agent..."

gcloud functions deploy critic-agent \
  --gen2 \
  --runtime=nodejs22 \
  --region=$REGION \
  --source=. \
  --entry-point=monitorHighValueLeads \
  --trigger-http \
  --allow-unauthenticated \
  --memory=256MB \
  --timeout=300s \
  --set-env-vars=PROJECT_ID=$PROJECT_ID,GOOGLE_CHAT_WEBHOOK=$GOOGLE_CHAT_WEBHOOK \
  --project=$PROJECT_ID

echo "✅ Critic Agent deployed"
echo ""

# ============================================================================
# CLOUD SCHEDULER: Automated Triggers
# ============================================================================

echo "⏰ Setting up Cloud Scheduler jobs..."

# Delete existing jobs if they exist
gcloud scheduler jobs delete distress-scrutiny-schedule --location=$REGION --project=$PROJECT_ID --quiet 2>/dev/null || true
gcloud scheduler jobs delete auto-outreach-schedule --location=$REGION --project=$PROJECT_ID --quiet 2>/dev/null || true
gcloud scheduler jobs delete critic-monitor-schedule --location=$REGION --project=$PROJECT_ID --quiet 2>/dev/null || true
gcloud scheduler jobs delete daily-health-report --location=$REGION --project=$PROJECT_ID --quiet 2>/dev/null || true

# Job 1: Lead Scoring (every 5 minutes)
gcloud scheduler jobs create http distress-scrutiny-schedule \
  --location=$REGION \
  --schedule="*/5 * * * *" \
  --uri="https://$REGION-$PROJECT_ID.cloudfunctions.net/distress-scrutiny-agent" \
  --http-method=POST \
  --attempt-deadline=540s \
  --project=$PROJECT_ID

echo "✅ Lead Scoring scheduled (every 5 minutes)"

# Job 2: Auto-Outreach (every 10 minutes)
gcloud scheduler jobs create http auto-outreach-schedule \
  --location=$REGION \
  --schedule="*/10 * * * *" \
  --uri="https://$REGION-$PROJECT_ID.cloudfunctions.net/auto-outreach-agent" \
  --http-method=POST \
  --attempt-deadline=540s \
  --project=$PROJECT_ID

echo "✅ Auto-Outreach scheduled (every 10 minutes)"

# Job 3: High-Value Lead Monitor (every 15 minutes)
gcloud scheduler jobs create http critic-monitor-schedule \
  --location=$REGION \
  --schedule="*/15 * * * *" \
  --uri="https://$REGION-$PROJECT_ID.cloudfunctions.net/critic-agent" \
  --http-method=POST \
  --attempt-deadline=300s \
  --project=$PROJECT_ID

echo "✅ Critic Monitor scheduled (every 15 minutes)"

# Job 4: Daily Health Report (every day at 8 AM)
gcloud scheduler jobs create http daily-health-report \
  --location=$REGION \
  --schedule="0 8 * * *" \
  --time-zone="America/New_York" \
  --uri="https://$REGION-$PROJECT_ID.cloudfunctions.net/critic-agent?action=health_report" \
  --http-method=POST \
  --attempt-deadline=300s \
  --project=$PROJECT_ID

echo "✅ Daily Health Report scheduled (8 AM EST)"
echo ""

# ============================================================================
# GOOGLE CHAT BOT SETUP
# ============================================================================

echo "💬 Setting up Google Chat Bot..."

# Create Pub/Sub topic for Chat events
gcloud pubsub topics create distress-engine-chat --project=$PROJECT_ID 2>/dev/null || echo "Topic already exists"

# Deploy Chat Bot handler
gcloud functions deploy distress-chat-bot \
  --gen2 \
  --runtime=nodejs22 \
  --region=$REGION \
  --source=. \
  --entry-point=handleChatMessage \
  --trigger-topic=distress-engine-chat \
  --memory=256MB \
  --timeout=60s \
  --set-env-vars=PROJECT_ID=$PROJECT_ID,GEMINI_API_KEY=$GEMINI_API_KEY \
  --project=$PROJECT_ID

echo "✅ Google Chat Bot deployed"
echo ""

# ============================================================================
# SUMMARY
# ============================================================================

echo "✅ Distressed Asset Autonomous Engine Deployed!"
echo ""
echo "📊 Deployed Components:"
echo "  1. Lead Scoring Agent (every 5 min)"
echo "  2. Auto-Outreach Agent (every 10 min)"
echo "  3. Critic Monitor (every 15 min)"
echo "  4. Daily Health Report (8 AM EST)"
echo "  5. Google Chat Bot"
echo ""
echo "🔗 Cloud Functions:"
echo "  https://console.cloud.google.com/functions/list?project=$PROJECT_ID"
echo ""
echo "⏰ Cloud Scheduler:"
echo "  https://console.cloud.google.com/cloudscheduler?project=$PROJECT_ID"
echo ""
echo "💬 Google Chat Bot:"
echo "  Configure at: https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat?project=$PROJECT_ID"
echo ""
echo "📊 BigQuery Dataset:"
echo "  https://console.cloud.google.com/bigquery?project=$PROJECT_ID&ws=!1m5!1m4!4m3!1s$PROJECT_ID!2sdistressed_leads!3sraw_leads"
echo ""
echo "🎯 Next Steps:"
echo "  1. Deploy Google Apps Script for email ingestion"
echo "  2. Configure Google Chat Bot webhook"
echo "  3. Set up Twilio credentials"
echo "  4. Test end-to-end flow with sample lead"
echo ""
echo "🚀 Your autonomous engine is now running 24/7!"

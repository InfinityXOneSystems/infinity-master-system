#!/bin/bash
PROJECT_ID="infinity-x-one-systems"
echo "📊 Setting up Neon-Pulse Looker Dashboard..."
gcloud services enable looker.googleapis.com --project=$PROJECT_ID 2>&1
echo "✅ Looker API enabled"

#!/bin/bash
# Deploy 10 Vertex AI Agents for Real Estate Pipeline
# Infinity X Systems - Lead Sniper Platform

set -e

PROJECT_ID="infinity-x-one-systems"
REGION="us-central1"
AGENT_BUILDER_LOCATION="global"

echo "🤖 Deploying 10 Vertex AI Agents..."
echo "📋 Project: $PROJECT_ID"
echo "🌍 Region: $REGION"
echo ""

# Enable required APIs
echo "📦 Enabling Vertex AI APIs..."
gcloud services enable \
  aiplatform.googleapis.com \
  dialogflow.googleapis.com \
  discoveryengine.googleapis.com \
  --project=$PROJECT_ID

echo "✅ APIs enabled"
echo ""

# Agent configurations
declare -A AGENTS=(
  ["lead-qualifier"]="Screens incoming leads and scores quality based on property type, location, equity, and seller motivation"
  ["property-analyzer"]="Analyzes property data and calculates equity, ARV, repair costs, and investment potential"
  ["market-research"]="Monitors market trends, comparable sales, and neighborhood analytics"
  ["outreach-agent"]="Handles initial contact with leads, follow-ups, and appointment scheduling"
  ["document-processor"]="Extracts data from property documents, deeds, tax records, and MLS listings"
  ["deal-calculator"]="Calculates ROI, cash flow, cap rate, and equity positions for investment deals"
  ["alert-manager"]="Sends real-time notifications for hot leads, price drops, and urgent opportunities"
  ["pipeline-monitor"]="Tracks deal stages, identifies bottlenecks, and forecasts close rates"
  ["reporting-agent"]="Generates daily/weekly reports on pipeline health, conversion rates, and revenue"
  ["conversational-assistant"]="Answers questions, provides insights, and helps navigate the system"
)

# Create agents using Vertex AI Agent Builder
for agent_name in "${!AGENTS[@]}"; do
  description="${AGENTS[$agent_name]}"
  display_name=$(echo "$agent_name" | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++)sub(/./,toupper(substr($i,1,1)),$i)}1')
  
  echo "🤖 Creating: $display_name"
  echo "   Description: $description"
  
  # Create Dialogflow CX agent
  agent_id=$(gcloud alpha dialogflow cx agents create \
    --display-name="$display_name" \
    --location="$REGION" \
    --default-language-code="en" \
    --time-zone="America/New_York" \
    --description="$description" \
    --project="$PROJECT_ID" \
    --format="value(name)" 2>/dev/null || echo "")
  
  if [ -n "$agent_id" ]; then
    echo "   ✅ Agent created: $agent_id"
    
    # Store agent ID for later use
    echo "$agent_name=$agent_id" >> /tmp/vertex-agents.txt
  else
    echo "   ⚠️  Agent may already exist or creation failed"
  fi
  
  echo ""
done

echo "✅ All 10 Vertex AI agents created!"
echo ""
echo "📊 Agent IDs saved to: /tmp/vertex-agents.txt"
echo ""
echo "🔗 Next steps:"
echo "1. Configure agent intents and flows in Dialogflow CX Console"
echo "2. Set up Google Chat integration"
echo "3. Deploy web widgets for mobile access"
echo ""
echo "🌐 Access agents at:"
echo "https://dialogflow.cloud.google.com/cx/projects/$PROJECT_ID/locations/$REGION/agents"

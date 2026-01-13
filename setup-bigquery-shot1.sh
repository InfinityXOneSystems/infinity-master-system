#!/bin/bash
PROJECT_ID="infinity-x-one-systems"

echo "📊 Setting up BigQuery for Shot 1..."

# Create dataset
echo "Creating dataset: intelligence_data_v1..."
bq mk --dataset --location=US --description="InfinityXOne Intelligence Data" $PROJECT_ID:intelligence_data_v1

# Create leads_production table
echo "Creating table: leads_production..."
bq mk --table $PROJECT_ID:intelligence_data_v1.leads_production \
  id:STRING,timestamp:TIMESTAMP,industry:STRING,sub_industry:STRING,lead_source:STRING,company_name:STRING,contact_name:STRING,email:STRING,phone:STRING,address:STRING,city:STRING,state:STRING,zip:STRING,distress_score:FLOAT,ai_valuation:FLOAT,equity_estimate:FLOAT,motivation:STRING,timeline:STRING,outreach_status:STRING,last_contacted:TIMESTAMP,next_follow_up:TIMESTAMP,notes:STRING,assigned_to:STRING

echo "✅ BigQuery setup complete!"
echo ""
echo "📊 Dataset: infinity-x-one-systems:intelligence_data_v1"
echo "📊 Table: leads_production"

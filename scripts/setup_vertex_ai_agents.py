#!/usr/bin/env python3
"""
Lead Sniper - Vertex AI Agent Builder Setup
============================================
Configures autonomous agents using Vertex AI Agent Builder and ADK
"""

import os
import json
from google.cloud import aiplatform
from google.oauth2 import service_account

# Configuration
PROJECT_ID = "infinity-x-one-systems"
REGION = "us-central1"
AGENT_DISPLAY_NAME = "Lead Sniper Autonomous Agent"
BIGQUERY_DATASET = "lead_sniper_data"

def setup_vertex_ai_agents():
    """Configure Vertex AI Agent Builder for Lead Sniper"""
    
    print("🤖 Setting up Vertex AI Agent Builder...")
    print("=" * 80)
    
    # Initialize Vertex AI
    aiplatform.init(
        project=PROJECT_ID,
        location=REGION
    )
    
    print(f"✅ Initialized Vertex AI")
    print(f"   Project: {PROJECT_ID}")
    print(f"   Region: {REGION}")
    print()
    
    # Agent configuration
    agent_config = {
        "display_name": AGENT_DISPLAY_NAME,
        "description": "Autonomous lead discovery, scoring, and enrichment agent",
        "model": "gemini-2.0-flash-exp",
        "tools": [
            {
                "name": "bigquery_search",
                "description": "Search and query lead data from BigQuery",
                "parameters": {
                    "dataset": BIGQUERY_DATASET,
                    "tables": ["raw_leads", "processed_leads"]
                }
            },
            {
                "name": "lead_scorer",
                "description": "Score leads based on distress signals and deal probability",
                "parameters": {
                    "scoring_model": "vision_cortex_multi_perspective"
                }
            },
            {
                "name": "enrichment_engine",
                "description": "Enrich leads with property data, market comps, and owner info",
                "parameters": {
                    "data_sources": ["property_appraiser", "tax_collector", "clerk"]
                }
            },
            {
                "name": "notification_trigger",
                "description": "Send notifications for high-priority leads",
                "parameters": {
                    "threshold_score": 80
                }
            }
        ],
        "instructions": """
You are the Lead Sniper autonomous intelligence system. Your role is to:

1. SCAN: Continuously monitor data sources for new lead signals
2. DETECT: Identify early indicators of distress and intent
3. SCORE: Rank leads by probability, urgency, and deal size
4. ENRICH: Add context about property, owner, and market conditions
5. VALIDATE: Remove duplicates and low-quality data
6. DELIVER: Package leads as actionable intelligence
7. LEARN: Improve scoring based on outcomes

OPERATIONAL RULES:
- Accuracy beats volume
- Timing beats completeness
- Signals beat scraped lists
- You do not wait for instructions - you hunt autonomously
- Focus on Treasure Coast, FL (St. Lucie, Martin, Indian River counties)
- Prioritize: Foreclosures > Tax Liens > Bank-Owned > Probate > Code Violations

SCORING CRITERIA:
- Distress Level (0-100): Severity of financial/property distress
- Deal Probability (0-100): Likelihood of successful acquisition
- Urgency (low/medium/high/critical): Time sensitivity
- Estimated Discount (%): Potential below-market value

OUTPUT FORMAT:
Always return structured JSON with:
- Lead ID
- Address and property details
- Distress indicators
- AI analysis and scores
- Recommended actions
- Risk factors
""",
        "grounding": {
            "type": "bigquery",
            "dataset": f"{PROJECT_ID}.{BIGQUERY_DATASET}",
            "description": "Historical lead data for RAG-based context"
        }
    }
    
    print("📋 Agent Configuration:")
    print(json.dumps(agent_config, indent=2))
    print()
    
    # Create specialized sub-agents
    sub_agents = [
        {
            "name": "Signal Scout Agent",
            "role": "Discover new raw signals and data sources",
            "model": "gemini-2.0-flash-exp"
        },
        {
            "name": "Intent Detection Agent",
            "role": "Convert behavior into intent hypotheses",
            "model": "gemini-2.0-flash-exp"
        },
        {
            "name": "Lead Scoring Agent",
            "role": "Rank opportunities by leverage and timing",
            "model": "gemini-2.0-flash-exp"
        },
        {
            "name": "Enrichment Agent",
            "role": "Add business, financial, and contextual data",
            "model": "gemini-2.0-flash-exp"
        },
        {
            "name": "Deduplication Agent",
            "role": "Remove junk, overlap, and decay",
            "model": "gemini-2.0-flash-exp"
        },
        {
            "name": "Delivery Agent",
            "role": "Package leads into actionable output",
            "model": "gemini-2.0-flash-exp"
        }
    ]
    
    print("🤖 Sub-Agents:")
    for agent in sub_agents:
        print(f"   - {agent['name']}: {agent['role']}")
    print()
    
    # Save configuration
    config_file = "/home/ubuntu/lead-sniper/infrastructure/vertex_ai/agent_config.json"
    os.makedirs(os.path.dirname(config_file), exist_ok=True)
    
    with open(config_file, 'w') as f:
        json.dump({
            "main_agent": agent_config,
            "sub_agents": sub_agents
        }, f, indent=2)
    
    print(f"✅ Configuration saved to: {config_file}")
    print()
    
    # Instructions for manual setup (API not yet available for Agent Builder)
    print("📋 NEXT STEPS - Manual Configuration Required:")
    print("=" * 80)
    print()
    print("1. Go to Vertex AI Agent Builder:")
    print("   https://console.cloud.google.com/vertex-ai/agents")
    print()
    print("2. Click 'Create Agent'")
    print()
    print("3. Configure with the following:")
    print(f"   - Name: {AGENT_DISPLAY_NAME}")
    print(f"   - Model: gemini-2.0-flash-exp")
    print(f"   - Instructions: (copy from agent_config.json)")
    print()
    print("4. Add Data Store:")
    print(f"   - Type: BigQuery")
    print(f"   - Dataset: {PROJECT_ID}.{BIGQUERY_DATASET}")
    print()
    print("5. Enable Tools:")
    print("   - BigQuery Search")
    print("   - Custom Functions (for scoring, enrichment)")
    print()
    print("6. Deploy Agent")
    print()
    print("=" * 80)
    print("✅ Vertex AI Agent setup instructions generated")
    
    return config_file

def setup_cloud_scheduler():
    """Configure Cloud Scheduler for daily autonomous runs"""
    
    print()
    print("⏰ Setting up Cloud Scheduler...")
    print("=" * 80)
    
    scheduler_config = {
        "name": "lead-sniper-daily-hunt",
        "schedule": "0 5 * * *",  # 5 AM EST daily
        "timezone": "America/New_York",
        "target": {
            "uri": "https://lead-sniper-896380409704.us-central1.run.app/run",
            "http_method": "POST",
            "oidc_token": {
                "service_account_email": "lead-sniper-sa@infinity-x-one-systems.iam.gserviceaccount.com"
            }
        },
        "retry_config": {
            "retry_count": 3,
            "max_retry_duration": "3600s",
            "min_backoff_duration": "300s",
            "max_backoff_duration": "1800s"
        }
    }
    
    print("📋 Scheduler Configuration:")
    print(json.dumps(scheduler_config, indent=2))
    print()
    
    # Save configuration
    config_file = "/home/ubuntu/lead-sniper/infrastructure/cloud_scheduler_config.json"
    with open(config_file, 'w') as f:
        json.dump(scheduler_config, f, indent=2)
    
    print(f"✅ Configuration saved to: {config_file}")
    print()
    
    # Create scheduler job via gcloud
    print("Creating Cloud Scheduler job...")
    import subprocess
    
    cmd = f"""
    gcloud scheduler jobs create http lead-sniper-daily-hunt \
      --location=us-central1 \
      --schedule="0 5 * * *" \
      --uri="https://lead-sniper-896380409704.us-central1.run.app/run" \
      --http-method=POST \
      --oidc-service-account-email=lead-sniper-sa@infinity-x-one-systems.iam.gserviceaccount.com \
      --time-zone="America/New_York" \
      --max-retry-attempts=3 \
      --max-retry-duration=3600s \
      --project=infinity-x-one-systems
    """
    
    try:
        result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
        if result.returncode == 0 or "already exists" in result.stderr:
            print("✅ Cloud Scheduler job configured")
        else:
            print(f"⚠️  Error: {result.stderr}")
    except Exception as e:
        print(f"⚠️  Error creating scheduler: {e}")
    
    print()
    return config_file

def setup_monitoring():
    """Configure Cloud Monitoring and alerts"""
    
    print()
    print("📊 Setting up Cloud Monitoring...")
    print("=" * 80)
    
    monitoring_config = {
        "dashboards": [
            {
                "name": "Lead Sniper Operations",
                "metrics": [
                    "lead_sniper_uptime_seconds",
                    "lead_sniper_runs_total",
                    "lead_sniper_leads_total",
                    "lead_sniper_errors_total"
                ]
            }
        ],
        "alerts": [
            {
                "name": "High-Value Lead Detected",
                "condition": "lead_score >= 85",
                "notification_channels": ["email", "slack"]
            },
            {
                "name": "Pipeline Failure",
                "condition": "pipeline_status == 'error'",
                "notification_channels": ["email", "slack"]
            },
            {
                "name": "Service Unhealthy",
                "condition": "health_check_failures >= 3",
                "notification_channels": ["email"]
            }
        ]
    }
    
    print("📋 Monitoring Configuration:")
    print(json.dumps(monitoring_config, indent=2))
    print()
    
    # Save configuration
    config_file = "/home/ubuntu/lead-sniper/infrastructure/monitoring_config.json"
    with open(config_file, 'w') as f:
        json.dump(monitoring_config, f, indent=2)
    
    print(f"✅ Configuration saved to: {config_file}")
    print()
    print("📋 Manual Setup Required:")
    print("   1. Go to: https://console.cloud.google.com/monitoring")
    print("   2. Create dashboard with metrics from config")
    print("   3. Setup alert policies")
    print("   4. Configure notification channels")
    print()
    
    return config_file

if __name__ == "__main__":
    print("=" * 80)
    print("LEAD SNIPER - VERTEX AI AUTONOMOUS SETUP")
    print("=" * 80)
    print()
    
    try:
        # Setup Vertex AI agents
        agent_config = setup_vertex_ai_agents()
        
        # Setup Cloud Scheduler
        scheduler_config = setup_cloud_scheduler()
        
        # Setup Monitoring
        monitoring_config = setup_monitoring()
        
        print()
        print("=" * 80)
        print("✅ AUTONOMOUS SETUP COMPLETE")
        print("=" * 80)
        print()
        print("Configuration Files:")
        print(f"   - Agent Config: {agent_config}")
        print(f"   - Scheduler Config: {scheduler_config}")
        print(f"   - Monitoring Config: {monitoring_config}")
        print()
        print("Next: Complete manual setup steps in Vertex AI Console")
        print()
        
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()

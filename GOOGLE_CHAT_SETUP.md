# Google Chat Integration for Vertex AI Agents
**Mobile Access Setup Guide - Infinity X Systems**

---

## Overview

This guide shows you how to integrate your 10 Vertex AI agents with Google Chat, giving you WhatsApp-like mobile access to your entire real estate pipeline system.

---

## Prerequisites

✅ Google Workspace account (Gmail)  
✅ Google Chat app installed on your phone (iOS/Android)  
✅ Vertex AI agents created (10 agents configured)  
✅ Google Cloud Project: `infinity-x-one-systems`

---

## Step 1: Enable Google Chat API

```bash
# Enable Google Chat API
gcloud services enable chat.googleapis.com --project=infinity-x-one-systems

# Enable Pub/Sub for Chat events
gcloud services enable pubsub.googleapis.com --project=infinity-x-one-systems
```

---

## Step 2: Create Google Chat Bot for Each Agent

### Method 1: Via Google Cloud Console (Recommended)

1. **Go to Google Chat API Console**  
   https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat

2. **Click "Configuration"** in the left sidebar

3. **Fill in Bot Details:**
   - **App name**: `Lead Qualifier Agent` (use agent display name)
   - **Avatar URL**: Upload or use default
   - **Description**: `Screens incoming leads and scores quality`
   - **Functionality**: ✅ Receive 1:1 messages, ✅ Join spaces and group conversations
   - **Connection settings**: 
     - Select "Cloud Pub/Sub"
     - Topic name: `projects/infinity-x-one-systems/topics/chat-lead-qualifier`
   - **Permissions**: ✅ Specific people and groups in your domain

4. **Save and Enable**

5. **Repeat for all 10 agents**

### Method 2: Via gcloud CLI

```bash
# Create Pub/Sub topic for each agent
for agent in lead-qualifier property-analyzer market-research outreach-agent document-processor deal-calculator alert-manager pipeline-monitor reporting-agent conversational-assistant; do
  gcloud pubsub topics create chat-$agent --project=infinity-x-one-systems
  echo "✅ Created topic for $agent"
done
```

---

## Step 3: Deploy Chat Bot Backend

### Create Cloud Function to Handle Chat Messages

```python
# chat-bot-handler.py
import json
import functions_framework
from google.cloud import aiplatform
from vertexai.preview.generative_models import GenerativeModel

PROJECT_ID = "infinity-x-one-systems"
LOCATION = "us-central1"

# Load agent configurations
with open("vertex-agents-config.json") as f:
    AGENTS = {agent["name"]: agent for agent in json.load(f)}

@functions_framework.http
def handle_chat_message(request):
    """Handle incoming Google Chat messages"""
    
    # Parse Chat event
    event = request.get_json()
    
    if event["type"] == "MESSAGE":
        message_text = event["message"]["text"]
        space_name = event["space"]["name"]
        user_name = event["user"]["displayName"]
        
        # Determine which agent to use based on space/bot
        agent_name = event.get("bot", {}).get("name", "conversational-assistant")
        agent_config = AGENTS.get(agent_name, AGENTS["conversational-assistant"])
        
        # Call Vertex AI agent
        aiplatform.init(project=PROJECT_ID, location=LOCATION)
        model = GenerativeModel("gemini-2.0-flash-exp")
        
        # Build prompt with agent instructions
        prompt = f"""{agent_config['instructions']}

User: {message_text}

Respond as the {agent_config['display_name']}:"""
        
        response = model.generate_content(prompt)
        reply_text = response.text
        
        # Return Google Chat message format
        return {
            "text": reply_text,
            "cards": [{
                "header": {
                    "title": agent_config["display_name"],
                    "subtitle": "Infinity X Systems"
                },
                "sections": [{
                    "widgets": [{
                        "textParagraph": {
                            "text": reply_text
                        }
                    }]
                }]
            }]
        }
    
    return {}
```

### Deploy Cloud Function

```bash
cd /home/ubuntu/infinity_x_platform

# Deploy chat bot handler
gcloud functions deploy chat-bot-handler \
  --gen2 \
  --runtime=python311 \
  --region=us-central1 \
  --source=. \
  --entry-point=handle_chat_message \
  --trigger-http \
  --allow-unauthenticated \
  --set-env-vars=PROJECT_ID=infinity-x-one-systems \
  --project=infinity-x-one-systems

# Get function URL
FUNCTION_URL=$(gcloud functions describe chat-bot-handler \
  --region=us-central1 \
  --project=infinity-x-one-systems \
  --format="value(serviceConfig.uri)")

echo "✅ Chat bot handler deployed at: $FUNCTION_URL"
```

---

## Step 4: Configure Chat Bot Endpoints

For each of the 10 agents, update the Google Chat API configuration:

1. Go to: https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat
2. Click on each bot
3. Under "Connection settings", change to "HTTP endpoint"
4. Enter the Cloud Function URL: `$FUNCTION_URL`
5. Save

---

## Step 5: Add Bots to Google Chat

### On Desktop:

1. Open Google Chat: https://chat.google.com
2. Click "+" next to "Chat"
3. Search for your bot names:
   - Lead Qualifier Agent
   - Property Analyzer Agent
   - Market Research Agent
   - Outreach Agent
   - Document Processor Agent
   - Deal Calculator Agent
   - Alert Manager Agent
   - Pipeline Monitor Agent
   - Reporting Agent
   - Conversational Assistant Agent
4. Start chatting!

### On Mobile:

1. Open Google Chat app on your phone
2. Tap "+" button
3. Search for bot name
4. Tap to start conversation

---

## Step 6: Test Your Agents

### Example Conversations:

**Lead Qualifier Agent:**
```
You: I have a lead at 123 Main St, Orlando FL. 3bed/2bath, asking $250k, needs work. Seller wants to close in 30 days.

Bot: Great! Let me qualify this lead. Based on the information:
- Property: 3bed/2bath in Orlando
- Asking Price: $250k
- Condition: Needs work
- Seller Motivation: High (30-day close)

Lead Score: 8/10 (HOT LEAD)

Next steps:
1. Get property address for comps
2. Estimate repair costs
3. Calculate ARV and equity
4. Schedule viewing ASAP

Would you like me to route this to the Property Analyzer Agent?
```

**Deal Calculator Agent:**
```
You: Calculate ROI for: Purchase $200k, Repairs $50k, ARV $350k, rent $2000/mo

Bot: Deal Analysis:
📊 Purchase: $200,000
🔧 Repairs: $50,000
💰 Total Investment: $250,000
🏠 ARV: $350,000

Equity Position: $100,000 (40%)
Monthly Rent: $2,000
Annual Gross Income: $24,000

ROI: 40%
Cash-on-Cash Return: 9.6%
Cap Rate: 8.2%

Verdict: ✅ STRONG DEAL - Proceed with offer
```

---

## Step 7: Set Up Push Notifications

### Enable Mobile Notifications:

1. **On iPhone:**
   - Settings → Google Chat → Notifications → Allow
   - Enable "Sounds" and "Badges"

2. **On Android:**
   - Settings → Apps → Google Chat → Notifications → Allow
   - Enable "Sound" and "Vibration"

### Configure Alert Manager Agent:

The Alert Manager Agent will automatically send you push notifications for:
- 🔥 Hot leads (score 8+)
- 💰 Price drops on target properties
- 🏠 New listings matching criteria
- ⚠️ Urgent seller situations
- ⏰ Deal deadlines and milestones

---

## Step 8: Create Agent Shortcuts

### Add to Home Screen (iOS):

1. Open Google Chat app
2. Open conversation with agent
3. Tap "..." menu
4. Select "Add to Home Screen"
5. Name it (e.g., "Lead Qualifier")
6. Tap "Add"

Now you have a dedicated app icon for each agent!

### Add to Home Screen (Android):

1. Open Google Chat app
2. Long-press on agent conversation
3. Select "Add to Home Screen"
4. Confirm

---

## Step 9: Advanced Features

### Multi-Agent Workflows:

Create a Google Chat Space with multiple agents:

1. Create new Space: "Real Estate Pipeline"
2. Add all 10 agents to the space
3. Agents can collaborate and hand off tasks

Example:
```
You: @Lead Qualifier - New lead at 456 Oak Ave, Tampa

Lead Qualifier: Scored 9/10! @Property Analyzer - Please analyze this property.

Property Analyzer: ARV $400k, repairs $60k, equity $90k. @Deal Calculator - Run the numbers.

Deal Calculator: ROI 45%, Cash-on-Cash 12%. EXCELLENT DEAL! @Outreach Agent - Schedule viewing ASAP.

Outreach Agent: Viewing scheduled for tomorrow 2pm. @Alert Manager - Notify the team.

Alert Manager: 🔥 HOT LEAD ALERT sent to all team members!
```

### Voice Commands (Google Assistant):

"Hey Google, ask Lead Qualifier Agent about my hot leads"

---

## Troubleshooting

### Bot Not Responding:

1. Check Cloud Function logs:
   ```bash
   gcloud functions logs read chat-bot-handler --region=us-central1 --limit=50
   ```

2. Verify Pub/Sub topics exist:
   ```bash
   gcloud pubsub topics list --project=infinity-x-one-systems
   ```

3. Test function directly:
   ```bash
   curl -X POST $FUNCTION_URL \
     -H "Content-Type: application/json" \
     -d '{"type":"MESSAGE","message":{"text":"test"}}'
   ```

### Can't Find Bot:

1. Verify bot is published in Google Chat API Console
2. Check bot permissions (must allow your domain/email)
3. Try searching by exact name

### Notifications Not Working:

1. Check Google Chat notification settings
2. Verify Alert Manager Agent is configured
3. Test with: "Send me a test alert"

---

## Quick Reference

### Agent Shortcuts:

| Agent | Use Case | Example |
|-------|----------|---------|
| Lead Qualifier | Screen new leads | "Qualify lead at 123 Main St" |
| Property Analyzer | Analyze properties | "Analyze 456 Oak Ave" |
| Market Research | Get market data | "Show me Tampa market trends" |
| Outreach Agent | Schedule appointments | "Schedule viewing for tomorrow" |
| Document Processor | Extract document data | "Process this deed [attach file]" |
| Deal Calculator | Calculate ROI | "Calculate ROI for $200k purchase" |
| Alert Manager | Get notifications | "Alert me about hot leads" |
| Pipeline Monitor | Check pipeline | "Show me pipeline status" |
| Reporting Agent | Get reports | "Send me today's report" |
| Conversational Assistant | General help | "How many leads this week?" |

---

## Next Steps

✅ **Google Chat Integration** - Complete  
⬜ **Web Widget** - Set up mobile web interface  
⬜ **Google Cloud App** - Configure monitoring dashboard

Continue to: [Web Widget Setup Guide](./WEB_WIDGET_SETUP.md)

---

**Support:** For issues, contact Infinity X Systems  
**Documentation:** https://cloud.google.com/chat/docs  
**Project:** infinity-x-one-systems

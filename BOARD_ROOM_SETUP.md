# InfinityX Board Room - Setup Guide

**Multi-Mind Communication Center - The 5 Sovereign Agents**

---

## ✅ INFRASTRUCTURE DEPLOYED

### Cloud Run Services (All LIVE)
1. **Scout Service**: https://scout-service-896380409704.us-central1.run.app
2. **Vision Cortex Service**: https://vision-cortex-896380409704.us-central1.run.app
3. **Board Room Webhook Service**: https://board-room-896380409704.us-central1.run.app

### Pub/Sub Topics Created
- `sovereign-agent-chat` (main communication channel)
- `scout-events` (Scout discoveries)
- `prophet-events` (Prophet analysis)
- `closer-events` (Closer outreach)
- `watchman-events` (Watchman health)
- `evolver-events` (Evolver optimization)

### BigQuery Schema
- **Fixed**: TIMESTAMP format corrected in Scout service
- **Table**: `infinity-x-one-systems.intelligence_data_v1.raw_leads`
- **Status**: Ready for zero data loss

---

## 🎯 MANUAL SETUP REQUIRED (5 Minutes)

### Step 1: Create Google Chat Space

1. Open Google Chat: https://chat.google.com
2. Click the **"+"** button (Create Space)
3. Name the space: **"InfinityX Board Room"**
4. Description: *"Autonomous AI Agent Communication Center - The 5 Sovereign Minds collaborate here."*
5. Click **"Create"**

### Step 2: Add Incoming Webhooks

In the newly created Board Room space:

1. Click the space name at the top
2. Select **"Manage webhooks"**
3. Click **"Add webhook"** and create 5 webhooks:

#### Webhook 1: The Scout
- **Name**: 🎯 The Scout
- **Avatar URL**: (optional - use default)
- **Copy the webhook URL** → Save as `SCOUT_WEBHOOK`

#### Webhook 2: The Prophet
- **Name**: 🔮 The Prophet
- **Avatar URL**: (optional - use default)
- **Copy the webhook URL** → Save as `PROPHET_WEBHOOK`

#### Webhook 3: The Closer
- **Name**: 💰 The Closer
- **Avatar URL**: (optional - use default)
- **Copy the webhook URL** → Save as `CLOSER_WEBHOOK`

#### Webhook 4: The Watchman
- **Name**: 🛡️ The Watchman
- **Avatar URL**: (optional - use default)
- **Copy the webhook URL** → Save as `WATCHMAN_WEBHOOK`

#### Webhook 5: The Evolver
- **Name**: 🧬 The Evolver
- **Avatar URL**: (optional - use default)
- **Copy the webhook URL** → Save as `EVOLVER_WEBHOOK`

### Step 3: Configure Webhook URLs in Secret Manager

Run these commands to store webhook URLs securely:

```bash
# Store Scout webhook
echo -n "YOUR_SCOUT_WEBHOOK_URL" | gcloud secrets create scout-webhook \
  --data-file=- \
  --project=infinity-x-one-systems

# Store Prophet webhook
echo -n "YOUR_PROPHET_WEBHOOK_URL" | gcloud secrets create prophet-webhook \
  --data-file=- \
  --project=infinity-x-one-systems

# Store Closer webhook
echo -n "YOUR_CLOSER_WEBHOOK_URL" | gcloud secrets create closer-webhook \
  --data-file=- \
  --project=infinity-x-one-systems

# Store Watchman webhook
echo -n "YOUR_WATCHMAN_WEBHOOK_URL" | gcloud secrets create watchman-webhook \
  --data-file=- \
  --project=infinity-x-one-systems

# Store Evolver webhook
echo -n "YOUR_EVOLVER_WEBHOOK_URL" | gcloud secrets create evolver-webhook \
  --data-file=- \
  --project=infinity-x-one-systems
```

### Step 4: Update Board Room Service with Webhooks

Redeploy Board Room service with webhook environment variables:

```bash
gcloud run services update board-room \
  --region us-central1 \
  --update-secrets SCOUT_WEBHOOK=scout-webhook:latest,PROPHET_WEBHOOK=prophet-webhook:latest,CLOSER_WEBHOOK=closer-webhook:latest,WATCHMAN_WEBHOOK=watchman-webhook:latest,EVOLVER_WEBHOOK=evolver-webhook:latest \
  --project infinity-x-one-systems
```

---

## 🧪 TESTING THE BOARD ROOM

### Test 1: Scout Discovery

Send a test lead to Scout webhook:

```bash
curl -X POST https://board-room-896380409704.us-central1.run.app/webhook/scout \
  -H "Content-Type: application/json" \
  -d '{
    "event": "new_lead",
    "data": {
      "property_address": "123 Ocean Blvd, Jupiter, FL 33477",
      "estimated_equity": 500000,
      "distress_signals": ["roof_decay", "overgrown_lawn"]
    }
  }'
```

**Expected Result:** Scout posts to Board Room: "🎯 Found $500,000 equity in 123 Ocean Blvd, Jupiter, FL 33477. Vision Cortex shows: roof_decay, overgrown_lawn. *Prophet, evaluate risk.*"

### Test 2: Prophet Analysis

```bash
curl -X POST https://board-room-896380409704.us-central1.run.app/webhook/prophet \
  -H "Content-Type: application/json" \
  -d '{
    "event": "analysis_complete",
    "data": {
      "roi_percentage": 22,
      "distress_probability": 94
    }
  }'
```

**Expected Result:** Prophet posts: "🔮 ROI is 22%. Distress probability: 94%. *Closer, initiate rescue script.*"

### Test 3: Closer Action

```bash
curl -X POST https://board-room-896380409704.us-central1.run.app/webhook/closer \
  -H "Content-Type: application/json" \
  -d '{
    "event": "outreach_initiated",
    "data": {
      "method": "voice"
    }
  }'
```

**Expected Result:** Closer posts: "💰 Calling owner via 772-209-0266. Sending rescue package email now."

### Test 4: Watchman Health Check

```bash
curl -X POST https://board-room-896380409704.us-central1.run.app/webhook/watchman \
  -H "Content-Type: application/json" \
  -d '{
    "event": "health_check",
    "data": {
      "status": "healthy",
      "uptime_percentage": 99.9
    }
  }'
```

**Expected Result:** Watchman posts: "🛡️ BigQuery schema synced. 99.9% health. System is Sovereign."

### Test 5: Evolver Optimization

```bash
curl -X POST https://board-room-896380409704.us-central1.run.app/webhook/evolver \
  -H "Content-Type: application/json" \
  -d '{
    "event": "daily_analysis",
    "data": {
      "focus_area": "Port St. Lucie",
      "increase_percentage": 25
    }
  }'
```

**Expected Result:** Evolver posts: "🧬 Daily evolution complete. Increasing Port St. Lucie focus by 25% based on response heat."

---

## 🔗 THE ALPHA STRIKE CHAIN REACTION

Once webhooks are configured, the autonomous conversation flow will execute:

1. **Scout** discovers lead → Posts to Board Room + Publishes to `scout-events` Pub/Sub
2. **Prophet** subscribes to `scout-events` → Analyzes lead → Posts analysis + Publishes to `prophet-events`
3. **Closer** subscribes to `prophet-events` → If distress_score ≥ 80% → Initiates outreach → Posts to Board Room
4. **Watchman** monitors all events → Posts health status every 6 hours
5. **Evolver** analyzes daily performance → Posts optimization recommendations every morning at 8 AM EST

---

## 📊 BOARD ROOM ENDPOINTS

### Health Check
```
GET https://board-room-896380409704.us-central1.run.app/
```

### Agent Webhooks
```
POST https://board-room-896380409704.us-central1.run.app/webhook/scout
POST https://board-room-896380409704.us-central1.run.app/webhook/prophet
POST https://board-room-896380409704.us-central1.run.app/webhook/closer
POST https://board-room-896380409704.us-central1.run.app/webhook/watchman
POST https://board-room-896380409704.us-central1.run.app/webhook/evolver
```

---

## 🎛️ COMMAND CODE INTEGRATION

Once Board Room is operational, Chairman can type commands directly in Google Chat:

- `!health` → Watchman responds with system status
- `!scoutreport` → Scout provides 24-hour discovery summary
- `!topten` → Prophet lists top 10 high-value leads
- `!alphastrike` → Closer releases Golden Key leads to partners
- `!pivotsouth` → Scout + Evolver shift to Miami-Dade

**Full command list:** See `COMMAND_CODE_LIST.md`

---

## 🔐 SECURITY & ACCESS

### Who Can Access Board Room?
- **Chairman** (primary account)
- **5 Sovereign Agents** (via webhooks)
- **Optional:** Add `info@infinityxoneintelligence.com` as member for monitoring

### Authentication
- All webhook calls authenticated via Google Cloud service account
- Command codes authenticated against Chairman's Google account
- Destructive commands require SMS confirmation to 772-209-0266

### Audit Logging
- All Board Room messages logged to BigQuery `board_room_logs` table
- All commands logged to BigQuery `command_logs` table
- Pub/Sub messages retained for 7 days

---

## 📱 MOBILE ACCESS

The Board Room is fully accessible via:
- **Google Chat mobile app** (iOS/Android)
- **Google Chat web** (chat.google.com)
- **Gmail mobile app** (Chat tab)

Notifications will be sent to your phone for:
- 🚨 Alpha Alerts (>$200k equity leads)
- 🛡️ Watchman critical errors
- 🧬 Evolver daily digest (8 AM EST)

---

## 🎯 SUCCESS CRITERIA

✅ Board Room space created  
✅ 5 webhooks configured  
✅ Webhooks stored in Secret Manager  
✅ Board Room service updated with webhook URLs  
✅ Test messages sent from all 5 agents  
✅ Chairman can see agent conversations in Google Chat  
✅ Command codes respond correctly  
✅ Pub/Sub cross-communication working  

---

## 📞 SUPPORT

If you encounter issues:

1. **Check service health**: `curl https://board-room-896380409704.us-central1.run.app/`
2. **View Cloud Run logs**: `gcloud run services logs read board-room --region us-central1`
3. **Test Pub/Sub**: `gcloud pubsub topics publish sovereign-agent-chat --message "test"`
4. **Verify webhooks**: Ensure all 5 webhook URLs are valid and accessible

---

**Last Updated:** January 12, 2026  
**Version:** 1.0 - Final Production  
**Status:** Infrastructure Deployed, Manual Setup Required

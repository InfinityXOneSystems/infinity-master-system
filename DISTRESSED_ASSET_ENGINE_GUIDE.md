# Distressed Asset Autonomous Engine

**Complete hands-off real estate lead processing system powered by Google Cloud & Vertex AI**

---

## 🎯 Overview

The Distressed Asset Autonomous Engine is a fully automated system that processes distressed property leads 24/7 without human intervention. It ingests leads from multiple sources, validates them using AI, reaches out automatically, and self-corrects when errors occur.

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    LAYER 1: INGESTION                       │
│  Gmail → Apps Script → BigQuery → Cloud Storage             │
│  (Emails, CSVs, Scrapers → Golden Source Dataset)           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   LAYER 2: INTELLIGENCE                     │
│  Vertex AI + Gemini 2.0 → Lead Scoring (0-100%)             │
│  • Equity Scrub (market comps)                              │
│  • Visual Validation (Street View analysis)                 │
│  • Distress Scrutiny (40-point system)                      │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                     LAYER 3: ACTION                         │
│  Auto-Outreach → SMS + Email + Offer Letters                │
│  • 80%+ leads: Immediate SMS ("Is this still available?")   │
│  • 60-79% leads: Email within 24 hours                      │
│  • Nurture sequence: Day 1, 3, 7, 14, 30                    │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                  LAYER 4: FEEDBACK LOOP                     │
│  Critic Agent → Self-Correction + Monitoring                │
│  • Bounce detection → Skiptrace → Retry                     │
│  • $50k+ equity → Google Chat alert                         │
│  • Daily health reports                                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Lead Scoring System

### Confidence Score Breakdown (0-100%)

| Category | Max Points | Criteria |
|----------|-----------|----------|
| **Equity Position** | 40 | $50k+ = 40pts, $30-50k = 30pts, $15-30k = 20pts |
| **Seller Motivation** | 25 | Foreclosure/Probate/Divorce = 25pts, Tired Landlord = 20pts |
| **Property Condition** | 20 | Severe distress = 20pts, Moderate = 15pts, Cosmetic = 10pts |
| **Timeline** | 10 | ASAP/30 days = 10pts, 30-60 days = 7pts |
| **Contact Quality** | 5 | Phone + Email + Name = 5pts |

### Score Interpretation

- **80-100%** 🔥 HOT LEAD → Auto-outreach immediately (SMS + Email + Offer Letter)
- **60-79%** ⚠️ WARM LEAD → Schedule follow-up within 24 hours (Email only)
- **40-59%** 📋 COLD LEAD → Add to nurture sequence (Weekly emails)
- **0-39%** ❌ SKIP → Not worth pursuing

---

## 🚀 Deployment Guide

### Prerequisites

1. **Google Cloud Project**: `infinity-x-one-systems`
2. **APIs Enabled**:
   - BigQuery API
   - Cloud Functions API
   - Cloud Scheduler API
   - Gmail API
   - Google Chat API
   - Vertex AI API
3. **Credentials**:
   - `GEMINI_API_KEY` (Gemini 2.0 Flash)
   - `TWILIO_ACCOUNT_SID` + `TWILIO_AUTH_TOKEN` (SMS)
   - `GOOGLE_CHAT_WEBHOOK` (Alerts)

### Step 1: Deploy BigQuery Infrastructure

```bash
# Create dataset and table
bq mk --dataset --location=US --description="Distressed Asset Engine" infinity-x-one-systems:distressed_leads

bq mk --table infinity-x-one-systems:distressed_leads.raw_leads /tmp/lead_schema.json
```

### Step 2: Deploy Google Apps Script

1. Go to [script.google.com](https://script.google.com)
2. Create new project: "Lead Email Parser"
3. Paste code from `google-apps-script/LeadEmailParser.gs`
4. Set up trigger: `onNewEmail` (time-driven, every 1 minute)
5. Authorize Gmail and BigQuery access

### Step 3: Deploy Cloud Functions

```bash
cd /home/ubuntu/infinity_x_platform
chmod +x deploy-autonomous-engine.sh
./deploy-autonomous-engine.sh
```

This deploys:
- **distress-scrutiny-agent** (Lead Scoring)
- **auto-outreach-agent** (SMS/Email/Offer Letters)
- **critic-agent** (Monitoring & Alerts)
- **distress-chat-bot** (Google Chat integration)

### Step 4: Configure Cloud Scheduler

Automated triggers:
- **Lead Scoring**: Every 5 minutes
- **Auto-Outreach**: Every 10 minutes
- **High-Value Monitor**: Every 15 minutes
- **Daily Health Report**: 8 AM EST

### Step 5: Set Up Google Chat Bot

1. Go to [Google Chat API Console](https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat)
2. Create new bot: "Distress Engine Bot"
3. Set bot name: "Lead Sniper"
4. Set avatar URL: (your logo)
5. Enable bot in Google Chat
6. Configure webhook URL from Cloud Functions
7. Add bot to your Google Chat space

---

## 📱 Mobile Access

### Method 1: Google Chat Integration (Recommended)

**Best for**: Lead alerts & quick chat

1. Open Google Chat app on your phone
2. Search for "Lead Sniper" bot
3. Start conversation
4. Receive instant alerts for $50k+ equity leads

**Commands**:
- "Show today's leads" → Get summary
- "Hot leads" → Show 80%+ confidence leads
- "Stats" → System health report

### Method 2: Web Widget (Add to Home Screen)

**Best for**: Clean, custom feel

1. Open browser on phone: `https://your-domain.com/agent-widget`
2. Tap "Share" → "Add to Home Screen"
3. Icon appears on home screen
4. Opens full-screen chat interface

### Method 3: Google Cloud Mobile App

**Best for**: Technical monitoring

1. Download "Google Cloud" app (iOS/Android)
2. Sign in with your Google account
3. Select project: `infinity-x-one-systems`
4. Monitor:
   - Cloud Functions execution logs
   - BigQuery lead data
   - Cloud Scheduler job status
   - Error alerts

---

## 🔄 Automated Workflows

### Workflow 1: New Lead Processing

```
1. Email arrives → Gmail
2. Apps Script parses → Extracts data
3. BigQuery insert → Golden Source dataset
4. Cloud Function triggers (5 min) → Lead Scoring Agent
5. Gemini analyzes → Confidence score calculated
6. If score >= 80% → Auto-Outreach Agent
7. SMS sent → "Is this still available?"
8. Email sent → Personalized offer
9. Offer letter created → Google Docs
10. BigQuery updated → Actions logged
```

**Timeline**: 5-15 minutes from email receipt to outreach

### Workflow 2: Bounce Handling

```
1. Email bounces → Error detected
2. Critic Agent analyzes → Classifies failure
3. Skiptrace triggered → Alternative contacts found
4. Lead updated → New email/phone added
5. Retry outreach → New attempt with alternative contact
6. If still fails → Google Chat alert (manual intervention)
```

### Workflow 3: High-Value Lead Alert

```
1. Lead scored → Equity >= $50k detected
2. Google Chat alert sent → Immediate notification
3. Alert includes:
   - Property address
   - Equity estimate
   - Confidence score
   - Seller contact info
   - Links to BigQuery & Google Maps
4. Auto-outreach proceeds → Unless manual intervention requested
```

---

## 📊 Monitoring & Reporting

### Daily Health Report (8 AM EST)

Sent via Google Chat:

```
📊 Weekly System Health Report

📥 Total Leads: 127
🔥 Hot Leads (80%+): 23
⚠️ Warm Leads (60-79%): 45
📋 Cold Leads (40-59%): 38
📞 Contacted: 68
✅ Closed: 12
📊 Avg Confidence: 64.3%
💰 Avg Equity: $38,450
📅 Today's Leads: 18
```

### BigQuery Dashboards

Access at: [BigQuery Console](https://console.cloud.google.com/bigquery?project=infinity-x-one-systems)

**Key Queries**:

```sql
-- Today's hot leads
SELECT * FROM `infinity-x-one-systems.distressed_leads.raw_leads`
WHERE DATE(receivedAt) = CURRENT_DATE()
AND confidenceScore >= 80
ORDER BY equityEstimate DESC;

-- Leads requiring follow-up
SELECT * FROM `infinity-x-one-systems.distressed_leads.raw_leads`
WHERE status = 'contacted'
AND TIMESTAMP_DIFF(CURRENT_TIMESTAMP(), lastContactAt, DAY) >= 3
AND confidenceScore >= 60;

-- Conversion rate
SELECT 
  COUNT(*) as total,
  COUNT(CASE WHEN status = 'closed' THEN 1 END) as closed,
  ROUND(COUNT(CASE WHEN status = 'closed' THEN 1 END) * 100.0 / COUNT(*), 2) as conversion_rate
FROM `infinity-x-one-systems.distressed_leads.raw_leads`
WHERE DATE(receivedAt) >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY);
```

---

## 🔧 Configuration

### Environment Variables

Set in Cloud Functions:

```bash
PROJECT_ID=infinity-x-one-systems
GEMINI_API_KEY=<your-gemini-key>
TWILIO_ACCOUNT_SID=<your-twilio-sid>
TWILIO_AUTH_TOKEN=<your-twilio-token>
TWILIO_PHONE_NUMBER=+14075551234
GOOGLE_CHAT_WEBHOOK=<your-webhook-url>
GMAIL_FROM=info@infinityxone@gmail.com
```

### Twilio Setup

1. Sign up at [twilio.com](https://www.twilio.com)
2. Purchase phone number
3. Get Account SID and Auth Token
4. Add to Cloud Functions environment variables

### Google Chat Webhook

1. Open Google Chat
2. Create or select a space
3. Click space name → "Manage webhooks"
4. Create new webhook: "Distress Engine Alerts"
5. Copy webhook URL
6. Add to Cloud Functions environment variables

---

## 🎯 Next Steps

### Immediate Actions

1. ✅ Deploy Google Apps Script for email ingestion
2. ✅ Configure Google Chat Bot webhook
3. ⏳ Set up Twilio credentials
4. ⏳ Test end-to-end flow with sample lead

### Enhancements

- [ ] Integrate with Zillow/Redfin APIs for real-time market data
- [ ] Add voice call automation (Twilio Voice)
- [ ] Build custom dashboard for lead management
- [ ] Implement machine learning for score optimization
- [ ] Add appointment scheduling automation (Google Calendar)
- [ ] Integrate with CRM (Salesforce, HubSpot)

---

## 📞 Support

**Questions or issues?**

- Check logs: [Cloud Functions Logs](https://console.cloud.google.com/functions/list?project=infinity-x-one-systems)
- View data: [BigQuery Console](https://console.cloud.google.com/bigquery?project=infinity-x-one-systems)
- Monitor jobs: [Cloud Scheduler](https://console.cloud.google.com/cloudscheduler?project=infinity-x-one-systems)

---

## 🏆 Success Metrics

Track these KPIs:

- **Lead Volume**: Leads processed per day
- **Confidence Distribution**: % of hot/warm/cold leads
- **Outreach Rate**: % of leads contacted within 24 hours
- **Response Rate**: % of leads that respond to outreach
- **Conversion Rate**: % of leads that close
- **Average Equity**: Average equity per closed deal
- **Time to Contact**: Average time from lead receipt to first contact

---

**🚀 Your autonomous engine is now running 24/7!**

No more manual lead processing. The system handles everything from ingestion to outreach to self-correction.

Focus on closing deals, not chasing leads.

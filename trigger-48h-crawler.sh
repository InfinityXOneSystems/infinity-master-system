#!/bin/bash
# Trigger Lead Sniper Crawler to Run Continuously for 48 Hours
# FAANG Enterprise-Grade | 110% Protocol

set -e

PROJECT_ID="infinity-x-one-systems"
CRAWLER_URL="https://lead-sniper-896380409704.us-central1.run.app/trigger"
DURATION_HOURS=48
INTERVAL_MINUTES=30

echo "╔══════════════════════════════════════════════════════════════════════════════╗"
echo "║         STARTING 48-HOUR CONTINUOUS CRAWLER OPERATION                       ║"
echo "╚══════════════════════════════════════════════════════════════════════════════╝"

# Calculate end time
END_TIME=$(($(date +%s) + ($DURATION_HOURS * 3600)))

echo "🎯 Crawler will run every $INTERVAL_MINUTES minutes for $DURATION_HOURS hours"
echo "⏰ Start time: $(date)"
echo "⏰ End time: $(date -d @$END_TIME)"
echo ""

RUN_COUNT=0

while [ $(date +%s) -lt $END_TIME ]; do
  RUN_COUNT=$((RUN_COUNT + 1))
  CURRENT_TIME=$(date '+%Y-%m-%d %H:%M:%S')
  
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "🚀 RUN #$RUN_COUNT - $CURRENT_TIME"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  
  # Trigger crawler
  RESPONSE=$(curl -s -X POST $CRAWLER_URL \
    -H "Content-Type: application/json" \
    -d '{"mode":"continuous","duration":1800}' \
    -w "\nHTTP_CODE:%{http_code}")
  
  HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE" | cut -d: -f2)
  BODY=$(echo "$RESPONSE" | grep -v "HTTP_CODE")
  
  if [ "$HTTP_CODE" == "200" ]; then
    echo "✅ Crawler triggered successfully"
    echo "📊 Response: $BODY"
  else
    echo "❌ Error triggering crawler (HTTP $HTTP_CODE)"
    echo "📊 Response: $BODY"
  fi
  
  # Calculate time remaining
  TIME_REMAINING=$((END_TIME - $(date +%s)))
  HOURS_REMAINING=$((TIME_REMAINING / 3600))
  MINUTES_REMAINING=$(((TIME_REMAINING % 3600) / 60))
  
  echo "⏱️  Time remaining: ${HOURS_REMAINING}h ${MINUTES_REMAINING}m"
  echo ""
  
  # Wait for next interval (unless we're done)
  if [ $(date +%s) -lt $END_TIME ]; then
    echo "⏸️  Waiting $INTERVAL_MINUTES minutes until next run..."
    sleep $(($INTERVAL_MINUTES * 60))
  fi
done

echo "╔══════════════════════════════════════════════════════════════════════════════╗"
echo "║              48-HOUR CRAWLER OPERATION COMPLETE                              ║"
echo "╚══════════════════════════════════════════════════════════════════════════════╝"
echo ""
echo "📊 Total runs completed: $RUN_COUNT"
echo "⏰ End time: $(date)"
echo ""
echo "✅ Check Google Workspace for all cleaned documents:"
echo "   - Google Drive folder with all lead documents"
echo "   - Master spreadsheet with all leads"
echo "   - Individual docs for high-value properties"
echo ""

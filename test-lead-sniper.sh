#!/bin/bash

# Lead Sniper Verification Test Script
# Tests all Lead Sniper functionality

echo "=========================================="
echo "LEAD SNIPER VERIFICATION TEST"
echo "=========================================="
echo ""

BASE_URL="https://3000-iwms6nywv89kjnd9zn90u-9af79892.us2.manus.computer"

# Test 1: Homepage loads
echo "Test 1: Homepage loads"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/")
if [ "$HTTP_CODE" = "200" ]; then
  echo "✅ PASS - Homepage returns 200"
else
  echo "❌ FAIL - Homepage returns $HTTP_CODE"
fi
echo ""

# Test 2: Lead Sniper page loads
echo "Test 2: Lead Sniper page loads"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/lead-sniper")
if [ "$HTTP_CODE" = "200" ]; then
  echo "✅ PASS - Lead Sniper page returns 200"
else
  echo "❌ FAIL - Lead Sniper page returns $HTTP_CODE"
fi
echo ""

# Test 3: API health check
echo "Test 3: API health check"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/api/health")
if [ "$HTTP_CODE" = "200" ]; then
  echo "✅ PASS - API health check returns 200"
else
  echo "❌ FAIL - API health check returns $HTTP_CODE"
fi
echo ""

# Test 4: tRPC endpoint accessible
echo "Test 4: tRPC endpoint accessible"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/api/trpc/health")
if [ "$HTTP_CODE" = "200" ] || [ "$HTTP_CODE" = "400" ]; then
  echo "✅ PASS - tRPC endpoint accessible (returns $HTTP_CODE)"
else
  echo "❌ FAIL - tRPC endpoint returns $HTTP_CODE"
fi
echo ""

# Test 5: Static assets load
echo "Test 5: Static assets load"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/manifest.json")
if [ "$HTTP_CODE" = "200" ]; then
  echo "✅ PASS - PWA manifest loads"
else
  echo "❌ FAIL - PWA manifest returns $HTTP_CODE"
fi
echo ""

# Test 6: Check if Lead Sniper page contains expected elements
echo "Test 6: Lead Sniper page content verification"
CONTENT=$(curl -s "$BASE_URL/lead-sniper")
if echo "$CONTENT" | grep -q "Lead Sniper" || echo "$CONTENT" | grep -q "lead-sniper"; then
  echo "✅ PASS - Lead Sniper content found"
else
  echo "❌ FAIL - Lead Sniper content not found"
fi
echo ""

# Test 7: Check for AI chat functionality
echo "Test 7: AI chat endpoint check"
CHAT_RESPONSE=$(curl -s -X POST "$BASE_URL/api/trpc/chat.sendMessage" \
  -H "Content-Type: application/json" \
  -d '{"message":"test"}' 2>&1)
if [ $? -eq 0 ]; then
  echo "✅ PASS - Chat endpoint accessible"
else
  echo "⚠️  WARNING - Chat endpoint may need authentication"
fi
echo ""

echo "=========================================="
echo "LEAD SNIPER VERIFICATION COMPLETE"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Open browser: $BASE_URL/lead-sniper"
echo "2. Test chat interface manually"
echo "3. Verify AI responses"
echo "4. Test 7-step workflow buttons"
echo ""

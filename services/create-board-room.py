#!/usr/bin/env python3
"""
InfinityX Board Room Creator
Creates Google Chat Space with 5 agent webhooks
"""

import os
import json
import requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request

# Configuration
PROJECT_ID = 'infinity-x-one-systems'
SERVICE_ACCOUNT_KEY = os.environ.get('GCP_SA_KEY')

# Agent personalities
AGENTS = {
    'scout': {
        'name': 'The Scout',
        'role': 'Discovery Specialist',
        'avatar': '🎯',
        'sample': 'Found $500k equity in Jupiter. Vision Cortex shows roof decay. Prophet, evaluate risk.'
    },
    'prophet': {
        'name': 'The Prophet',
        'role': 'Risk/ROI Analyst',
        'avatar': '🔮',
        'sample': 'ROI is 22%. Distress probability: 94%. Closer, initiate rescue script.'
    },
    'closer': {
        'name': 'The Closer',
        'role': 'Revenue Execution',
        'avatar': '💰',
        'sample': 'Calling owner via 772-209-0266. Sending rescue package email now.'
    },
    'watchman': {
        'name': 'The Watchman',
        'role': 'Systems Auditor',
        'avatar': '🛡️',
        'sample': 'BigQuery schema synced. 99.9% health. System is Sovereign.'
    },
    'evolver': {
        'name': 'The Evolver',
        'role': 'Growth Strategist',
        'avatar': '🧬',
        'sample': 'Daily evolution complete. Increasing Port St. Lucie focus by 25% based on response heat.'
    }
}

def get_credentials():
    """Get service account credentials"""
    if SERVICE_ACCOUNT_KEY:
        # Parse JSON key from environment
        key_data = json.loads(SERVICE_ACCOUNT_KEY)
        credentials = service_account.Credentials.from_service_account_info(
            key_data,
            scopes=['https://www.googleapis.com/auth/chat.spaces']
        )
    else:
        # Use default credentials
        credentials, _ = google.auth.default(
            scopes=['https://www.googleapis.com/auth/chat.spaces']
        )
    
    return credentials

def create_chat_space():
    """Create Google Chat Space"""
    try:
        credentials = get_credentials()
        credentials.refresh(Request())
        
        # Create space
        url = 'https://chat.googleapis.com/v1/spaces'
        headers = {
            'Authorization': f'Bearer {credentials.token}',
            'Content-Type': 'application/json'
        }
        
        space_data = {
            'displayName': 'InfinityX Board Room',
            'spaceType': 'SPACE',
            'spaceDetails': {
                'description': 'Autonomous AI Agent Communication Center - The 5 Sovereign Minds collaborate here.'
            }
        }
        
        response = requests.post(url, headers=headers, json=space_data)
        
        if response.status_code == 200:
            space = response.json()
            print(f"✅ Board Room Created: {space.get('name')}")
            return space
        else:
            print(f"❌ Failed to create space: {response.status_code}")
            print(f"Response: {response.text}")
            
            # Try alternative approach: Use webhook-based space
            print("\n🔄 Attempting alternative webhook-based approach...")
            return create_webhook_space()
            
    except Exception as e:
        print(f"❌ Error creating space: {str(e)}")
        print("\n🔄 Falling back to webhook-based approach...")
        return create_webhook_space()

def create_webhook_space():
    """
    Alternative: Create incoming webhooks without creating space
    (Space must be created manually, then webhooks added)
    """
    print("\n" + "="*60)
    print("MANUAL BOARD ROOM SETUP REQUIRED")
    print("="*60)
    print("\nGoogle Chat API requires manual space creation.")
    print("\nSTEPS TO COMPLETE SETUP:")
    print("\n1. Open Google Chat (chat.google.com)")
    print("2. Click '+' to create a new Space")
    print("3. Name it: 'InfinityX Board Room'")
    print("4. Click 'Create'")
    print("\n5. In the new space, click the space name → 'Manage webhooks'")
    print("6. Create 5 webhooks with these names:")
    
    for agent_id, agent in AGENTS.items():
        print(f"   - {agent['avatar']} {agent['name']} ({agent['role']})")
    
    print("\n7. Copy each webhook URL and run:")
    print("   export SCOUT_WEBHOOK='https://chat.googleapis.com/v1/spaces/...'")
    print("   export PROPHET_WEBHOOK='https://chat.googleapis.com/v1/spaces/...'")
    print("   export CLOSER_WEBHOOK='https://chat.googleapis.com/v1/spaces/...'")
    print("   export WATCHMAN_WEBHOOK='https://chat.googleapis.com/v1/spaces/...'")
    print("   export EVOLVER_WEBHOOK='https://chat.googleapis.com/v1/spaces/...'")
    print("\n8. Then run: python3 test-board-room.py")
    print("\n" + "="*60)
    
    return None

def test_webhook(webhook_url, agent_id):
    """Test a webhook by sending a message"""
    agent = AGENTS[agent_id]
    
    message = {
        'text': f"{agent['avatar']} *{agent['name']}* ({agent['role']})\n\n{agent['sample']}"
    }
    
    response = requests.post(webhook_url, json=message)
    
    if response.status_code == 200:
        print(f"✅ {agent['name']} webhook working")
        return True
    else:
        print(f"❌ {agent['name']} webhook failed: {response.status_code}")
        return False

def main():
    print("🚀 InfinityX Board Room Setup")
    print("="*60)
    
    # Try to create space
    space = create_chat_space()
    
    if space:
        print(f"\n✅ Board Room is ready!")
        print(f"Space Name: {space.get('displayName')}")
        print(f"Space ID: {space.get('name')}")
        
        # Save space info
        with open('/tmp/board-room-info.json', 'w') as f:
            json.dump(space, f, indent=2)
        
        print("\n📝 Space info saved to: /tmp/board-room-info.json")
    else:
        print("\n⚠️ Manual setup required. Follow instructions above.")

if __name__ == '__main__':
    main()

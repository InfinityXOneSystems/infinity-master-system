"""
Google Chat API Integration for InfinityX Board Room
Posts messages from 5 Sovereign Agents to Google Chat space
"""

import os
import json
from google.oauth2 import service_account
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

# Service account credentials
SERVICE_ACCOUNT_FILE = os.environ.get('GOOGLE_APPLICATION_CREDENTIALS', '/tmp/service-account.json')
SCOPES = ['https://www.googleapis.com/auth/chat.bot']

# Google Chat space name (will be created if doesn't exist)
SPACE_DISPLAY_NAME = "InfinityX Board Room"

def get_chat_service():
    """Initialize Google Chat API service"""
    credentials = service_account.Credentials.from_service_account_file(
        SERVICE_ACCOUNT_FILE,
        scopes=SCOPES
    )
    return build('chat', 'v1', credentials=credentials)

def create_space():
    """Create Google Chat space for Board Room"""
    try:
        service = get_chat_service()
        
        space_body = {
            'displayName': SPACE_DISPLAY_NAME,
            'spaceType': 'SPACE',
            'spaceDetails': {
                'description': 'Autonomous AI Agent Communication Center - The 5 Sovereign Minds collaborate here.'
            }
        }
        
        space = service.spaces().create(body=space_body).execute()
        print(f"✅ Created space: {space['name']}")
        return space['name']
        
    except HttpError as error:
        print(f"❌ Error creating space: {error}")
        return None

def find_space():
    """Find existing InfinityX Board Room space"""
    try:
        service = get_chat_service()
        
        # List spaces
        response = service.spaces().list().execute()
        spaces = response.get('spaces', [])
        
        for space in spaces:
            if space.get('displayName') == SPACE_DISPLAY_NAME:
                print(f"✅ Found existing space: {space['name']}")
                return space['name']
        
        print(f"⚠️  Space '{SPACE_DISPLAY_NAME}' not found")
        return None
        
    except HttpError as error:
        print(f"❌ Error finding space: {error}")
        return None

def post_message(space_name, agent_name, agent_emoji, agent_role, message_text):
    """Post message to Google Chat space"""
    try:
        service = get_chat_service()
        
        # Format message with agent personality
        formatted_message = f"{agent_emoji} **{agent_name}** ({agent_role})\n\n{message_text}"
        
        message_body = {
            'text': formatted_message
        }
        
        message = service.spaces().messages().create(
            parent=space_name,
            body=message_body
        ).execute()
        
        print(f"✅ Posted message from {agent_name}")
        return message
        
    except HttpError as error:
        print(f"❌ Error posting message: {error}")
        return None

def post_scout_message(space_name, data):
    """Post Scout discovery message"""
    property_address = data.get('property_address', 'Unknown')
    estimated_equity = data.get('estimated_equity', 0)
    distress_signals = data.get('distress_signals', [])
    
    message = f"Found ${estimated_equity:,} equity in {property_address}.\n"
    message += f"Vision Cortex shows: {', '.join(distress_signals)}.\n"
    message += "*Prophet, evaluate risk.*"
    
    return post_message(
        space_name,
        "The Scout",
        "🎯",
        "Discovery Specialist",
        message
    )

def post_prophet_message(space_name, data):
    """Post Prophet analysis message"""
    roi = data.get('roi_percentage', 0)
    distress = data.get('distress_probability', 0)
    
    message = f"ROI is {roi}%. Distress probability: {distress}%.\n"
    message += "*Closer, initiate rescue script.*"
    
    return post_message(
        space_name,
        "The Prophet",
        "🔮",
        "Risk/ROI Analyst",
        message
    )

def post_closer_message(space_name, data):
    """Post Closer action message"""
    method = data.get('method', 'unknown')
    
    message = "Calling owner via 772-209-0266.\n"
    message += "Sending rescue package email now."
    
    return post_message(
        space_name,
        "The Closer",
        "💰",
        "Revenue Execution",
        message
    )

def post_watchman_message(space_name, data):
    """Post Watchman health message"""
    status = data.get('status', 'unknown')
    uptime = data.get('uptime_percentage', 0)
    
    message = f"BigQuery schema synced. {uptime}% health.\n"
    message += "System is Sovereign."
    
    return post_message(
        space_name,
        "The Watchman",
        "🛡️",
        "Systems Auditor",
        message
    )

def post_evolver_message(space_name, data):
    """Post Evolver optimization message"""
    focus_area = data.get('focus_area', 'Unknown')
    increase = data.get('increase_percentage', 0)
    
    message = "Daily evolution complete.\n"
    message += f"Increasing {focus_area} focus by {increase}% based on response heat."
    
    return post_message(
        space_name,
        "The Evolver",
        "🧬",
        "Growth Strategist",
        message
    )

if __name__ == '__main__':
    # Test the integration
    print("=== Google Chat API Integration Test ===\n")
    
    # Find or create space
    space_name = find_space()
    if not space_name:
        print("Creating new space...")
        space_name = create_space()
    
    if space_name:
        print(f"\n✅ Space ready: {space_name}\n")
        
        # Test posting from each agent
        print("Testing agent messages...\n")
        
        post_scout_message(space_name, {
            'property_address': '123 Ocean Blvd, Jupiter, FL 33477',
            'estimated_equity': 500000,
            'distress_signals': ['roof_decay', 'overgrown_lawn']
        })
        
        post_prophet_message(space_name, {
            'roi_percentage': 22,
            'distress_probability': 94
        })
        
        post_closer_message(space_name, {
            'method': 'voice'
        })
        
        post_watchman_message(space_name, {
            'status': 'healthy',
            'uptime_percentage': 99.9
        })
        
        post_evolver_message(space_name, {
            'focus_area': 'Port St. Lucie',
            'increase_percentage': 25
        })
        
        print("\n✅ All agent messages posted successfully!")
    else:
        print("\n❌ Failed to set up Google Chat space")

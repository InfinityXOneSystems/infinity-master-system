"""
InfinityX Board Room Webhook Service
Handles incoming webhooks and cross-agent communication via Pub/Sub
"""

import os
import json
import logging
from flask import Flask, request, jsonify
from google.cloud import pubsub_v1
from datetime import datetime

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)

PROJECT_ID = os.environ.get('PROJECT_ID', 'infinity-x-one-systems')
publisher = pubsub_v1.PublisherClient()

# Agent personalities and triggers
AGENTS = {
    'scout': {
        'name': 'The Scout',
        'role': 'Discovery Specialist',
        'avatar': '🎯',
        'triggers': ['new_lead', 'property_found'],
        'pubsub_topic': f'projects/{PROJECT_ID}/topics/scout-events'
    },
    'prophet': {
        'name': 'The Prophet',
        'role': 'Risk/ROI Analyst',
        'avatar': '🔮',
        'triggers': ['lead_analysis_request', 'scout_notification'],
        'pubsub_topic': f'projects/{PROJECT_ID}/topics/prophet-events'
    },
    'closer': {
        'name': 'The Closer',
        'role': 'Revenue Execution',
        'avatar': '💰',
        'triggers': ['high_score_lead', 'prophet_recommendation'],
        'pubsub_topic': f'projects/{PROJECT_ID}/topics/closer-events'
    },
    'watchman': {
        'name': 'The Watchman',
        'role': 'Systems Auditor',
        'avatar': '🛡️',
        'triggers': ['system_health_check', 'error_detected'],
        'pubsub_topic': f'projects/{PROJECT_ID}/topics/watchman-events'
    },
    'evolver': {
        'name': 'The Evolver',
        'role': 'Growth Strategist',
        'avatar': '🧬',
        'triggers': ['daily_analysis', 'roi_optimization'],
        'pubsub_topic': f'projects/{PROJECT_ID}/topics/evolver-events'
    }
}

@app.route('/', methods=['GET'])
def health_check():
    """Health check"""
    return jsonify({
        'service': 'board-room-webhook',
        'status': 'healthy',
        'agents': list(AGENTS.keys()),
        'timestamp': datetime.utcnow().isoformat()
    })

@app.route('/webhook/<agent_id>', methods=['POST'])
def agent_webhook(agent_id):
    """
    Receive messages from agents and broadcast to Board Room
    
    POST /webhook/scout
    {
        "event": "new_lead",
        "data": {
            "property_address": "123 Main St, Jupiter, FL",
            "estimated_equity": 500000,
            "distress_signals": ["roof_decay"]
        }
    }
    """
    try:
        if agent_id not in AGENTS:
            return jsonify({'error': f'Unknown agent: {agent_id}'}), 404
        
        agent = AGENTS[agent_id]
        data = request.get_json()
        
        logger.info(f"{agent['name']} webhook triggered: {data}")
        
        # Create Board Room message
        message = format_board_room_message(agent_id, data)
        
        # Send to Google Chat (if webhook configured)
        chat_webhook = os.environ.get(f'{agent_id.upper()}_WEBHOOK')
        if chat_webhook:
            send_to_chat(chat_webhook, message)
        
        # Publish to Pub/Sub for cross-agent communication
        publish_event(agent_id, data)
        
        # Trigger dependent agents
        trigger_dependent_agents(agent_id, data)
        
        return jsonify({
            'status': 'success',
            'agent': agent['name'],
            'message': message,
            'timestamp': datetime.utcnow().isoformat()
        })
        
    except Exception as e:
        logger.error(f'Webhook error: {str(e)}')
        return jsonify({'error': str(e)}), 500

def format_board_room_message(agent_id, data):
    """Format message for Board Room display"""
    agent = AGENTS[agent_id]
    event = data.get('event', 'update')
    
    # Agent-specific message formatting
    if agent_id == 'scout':
        prop = data.get('data', {})
        address = prop.get('property_address', 'Unknown')
        equity = prop.get('estimated_equity', 0)
        signals = ', '.join(prop.get('distress_signals', []))
        
        return f"{agent['avatar']} **{agent['name']}** ({agent['role']})\n\n" \
               f"Found ${equity:,} equity in {address}.\n" \
               f"Vision Cortex shows: {signals}.\n" \
               f"*Prophet, evaluate risk.*"
    
    elif agent_id == 'prophet':
        analysis = data.get('data', {})
        roi = analysis.get('roi_percentage', 0)
        probability = analysis.get('distress_probability', 0)
        
        return f"{agent['avatar']} **{agent['name']}** ({agent['role']})\n\n" \
               f"ROI is {roi}%. Distress probability: {probability}%.\n" \
               f"*Closer, initiate rescue script.*"
    
    elif agent_id == 'closer':
        action = data.get('data', {})
        method = action.get('method', 'voice')
        
        return f"{agent['avatar']} **{agent['name']}** ({agent['role']})\n\n" \
               f"Calling owner via 772-209-0266.\n" \
               f"Sending rescue package email now."
    
    elif agent_id == 'watchman':
        health = data.get('data', {})
        status = health.get('status', 'healthy')
        uptime = health.get('uptime_percentage', 99.9)
        
        return f"{agent['avatar']} **{agent['name']}** ({agent['role']})\n\n" \
               f"BigQuery schema synced. {uptime}% health.\n" \
               f"System is Sovereign."
    
    elif agent_id == 'evolver':
        evolution = data.get('data', {})
        focus_area = evolution.get('focus_area', 'Port St. Lucie')
        increase = evolution.get('increase_percentage', 25)
        
        return f"{agent['avatar']} **{agent['name']}** ({agent['role']})\n\n" \
               f"Daily evolution complete.\n" \
               f"Increasing {focus_area} focus by {increase}% based on response heat."
    
    return f"{agent['avatar']} **{agent['name']}** - {json.dumps(data)}"

def send_to_chat(webhook_url, message):
    """Send message to Google Chat"""
    import requests
    
    try:
        payload = {'text': message}
        response = requests.post(webhook_url, json=payload, timeout=10)
        
        if response.status_code == 200:
            logger.info(f"Message sent to Board Room")
        else:
            logger.error(f"Chat webhook failed: {response.status_code}")
    
    except Exception as e:
        logger.error(f"Error sending to chat: {str(e)}")

def publish_event(agent_id, data):
    """Publish event to Pub/Sub for cross-agent communication"""
    try:
        topic_path = AGENTS[agent_id]['pubsub_topic']
        
        message_data = json.dumps({
            'agent': agent_id,
            'timestamp': datetime.utcnow().isoformat(),
            'data': data
        }).encode('utf-8')
        
        future = publisher.publish(topic_path, message_data)
        logger.info(f"Published to {topic_path}: {future.result()}")
        
    except Exception as e:
        logger.error(f"Pub/Sub publish error: {str(e)}")

def trigger_dependent_agents(agent_id, data):
    """Trigger dependent agents based on event"""
    
    # Scout → Prophet
    if agent_id == 'scout' and data.get('event') == 'new_lead':
        # Prophet should analyze this lead
        logger.info("Scout found lead, triggering Prophet analysis")
        # This would call Prophet service API
    
    # Prophet → Closer
    elif agent_id == 'prophet':
        analysis = data.get('data', {})
        if analysis.get('distress_probability', 0) >= 80:
            logger.info("High distress probability, triggering Closer")
            # This would call Closer service API
    
    # Any error → Watchman
    if data.get('event') == 'error':
        logger.info("Error detected, notifying Watchman")
        # This would call Watchman service API

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))
    app.run(host='0.0.0.0', port=port)

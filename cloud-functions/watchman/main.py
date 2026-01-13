"""
WATCHMAN AGENT - Debugger-in-Residence
Cloud Function deployment with autonomous code rewriting

Executive Directive: Ghost in the Shell
- Monitors error logs every 60 seconds
- Detects 500 Internal Server Errors
- Passes traceback to Gemini 1.5 Pro
- Generates fix and triggers Cloud Build
- Sends SMS alert on Circuit Breaker OPEN
"""

import os
import json
import time
from datetime import datetime, timedelta
from google.cloud import logging_v2
from google.cloud import bigquery
from google.cloud import storage
from google.cloud import build_v1
import google.generativeai as genai
from twilio.rest import Client
import requests

# Configuration
PROJECT_ID = os.environ.get('PROJECT_ID', 'infinity-x-one-systems')
ALERT_PHONE = os.environ.get('ALERT_PHONE', '7722090266')
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY')
TWILIO_ACCOUNT_SID = os.environ.get('TWILIO_ACCOUNT_SID')
TWILIO_AUTH_TOKEN = os.environ.get('TWILIO_AUTH_TOKEN')
TWILIO_PHONE = os.environ.get('TWILIO_PHONE_NUMBER')

# Initialize clients
logging_client = logging_v2.Client(project=PROJECT_ID)
bigquery_client = bigquery.Client(project=PROJECT_ID)
storage_client = storage.Client(project=PROJECT_ID)
build_client = build_v1.CloudBuildClient()
genai.configure(api_key=GEMINI_API_KEY)
twilio_client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)

# Circuit Breaker state (stored in BigQuery)
CIRCUIT_BREAKER_TABLE = f'{PROJECT_ID}.intelligence_data_v1.circuit_breaker_state'

import functions_framework

@functions_framework.http
def monitor_and_repair(request):
    """
    Main entry point for Watchman Agent
    Triggered by Cloud Scheduler every 60 seconds
    """
    print("👁️ Watchman Agent: Starting monitoring cycle...")
    
    try:
        # Step 1: Check error logs
        errors = check_error_logs()
        
        if not errors:
            print("✅ No errors detected - System healthy")
            log_uptime_metric(100.0)
            return {'status': 'healthy', 'errors': 0}
        
        print(f"⚠️ Detected {len(errors)} errors")
        
        # Step 2: Process each error with Circuit Breaker
        results = []
        for error in errors:
            result = handle_error_with_circuit_breaker(error)
            results.append(result)
        
        # Step 3: Log metrics
        success_rate = sum(1 for r in results if r['status'] == 'repaired') / len(results) * 100
        log_uptime_metric(success_rate)
        
        return {
            'status': 'completed',
            'errors_detected': len(errors),
            'repairs_attempted': len(results),
            'success_rate': success_rate
        }
        
    except Exception as e:
        print(f"❌ Watchman critical error: {str(e)}")
        send_critical_alert('Watchman Agent Failure', str(e))
        return {'status': 'error', 'message': str(e)}, 500

def check_error_logs():
    """
    Check Google Cloud Logging for errors in last 60 seconds
    """
    print("📋 Checking error logs...")
    
    # Query logs for 500 errors
    filter_str = f'''
    resource.type="cloud_function"
    severity="ERROR"
    timestamp>="{(datetime.utcnow() - timedelta(seconds=60)).isoformat()}Z"
    '''
    
    errors = []
    
    for entry in logging_client.list_entries(filter_=filter_str, max_results=100):
        error_data = {
            'timestamp': entry.timestamp,
            'service': entry.resource.labels.get('function_name', 'unknown'),
            'message': entry.payload,
            'severity': entry.severity,
            'trace': entry.trace if hasattr(entry, 'trace') else None
        }
        errors.append(error_data)
    
    return errors

def handle_error_with_circuit_breaker(error):
    """
    Handle error with Circuit Breaker pattern (max 3 attempts)
    """
    service_name = error['service']
    
    # Get circuit breaker state
    breaker_state = get_circuit_breaker_state(service_name)
    
    if breaker_state['state'] == 'OPEN':
        print(f"🔴 Circuit OPEN for {service_name} - Pipeline frozen")
        return {'status': 'frozen', 'service': service_name}
    
    # Increment failure count
    breaker_state['failure_count'] += 1
    breaker_state['last_failure'] = datetime.utcnow().isoformat()
    
    print(f"🔧 Repair attempt {breaker_state['failure_count']}/3 for {service_name}")
    
    try:
        # Attempt autonomous repair
        repair_result = autonomous_repair(error)
        
        # Success - reset circuit breaker
        breaker_state['failure_count'] = 0
        breaker_state['state'] = 'CLOSED'
        update_circuit_breaker_state(service_name, breaker_state)
        
        print(f"✅ Repair successful for {service_name}")
        return {'status': 'repaired', 'service': service_name}
        
    except Exception as repair_error:
        print(f"❌ Repair attempt {breaker_state['failure_count']} failed: {str(repair_error)}")
        
        # Check if max attempts reached
        if breaker_state['failure_count'] >= 3:
            # OPEN circuit - freeze pipeline
            breaker_state['state'] = 'OPEN'
            breaker_state['frozen_at'] = datetime.utcnow().isoformat()
            update_circuit_breaker_state(service_name, breaker_state)
            
            print(f"🚨 Circuit OPEN for {service_name} - Max attempts reached")
            
            # Send high-priority alert
            send_high_priority_alert(service_name, error, repair_error)
            
            return {'status': 'circuit_open', 'service': service_name}
        else:
            # Update state and continue
            update_circuit_breaker_state(service_name, breaker_state)
            return {'status': 'retry_pending', 'service': service_name}

def autonomous_repair(error):
    """
    Autonomous repair using Gemini 1.5 Pro
    """
    print(f"🔧 Attempting autonomous repair for {error['service']}...")
    
    # Step 1: Diagnose with Gemini
    diagnosis = diagnose_with_gemini(error)
    print(f"📋 Diagnosis: {diagnosis}")
    
    # Step 2: Generate fix code
    fix_code = generate_fix_code(error, diagnosis)
    print(f"💡 Fix generated ({len(fix_code)} chars)")
    
    # Step 3: Apply fix to Cloud Storage
    apply_fix_to_storage(error['service'], fix_code)
    print(f"✅ Fix applied to storage")
    
    # Step 4: Trigger Cloud Build
    build_id = trigger_cloud_build(error['service'])
    print(f"🚀 Cloud Build triggered: {build_id}")
    
    # Step 5: Wait for build to complete
    wait_for_build(build_id)
    print(f"✅ Build completed")
    
    # Step 6: Verify deployment
    time.sleep(15)  # Wait for deployment
    verify_deployment(error['service'])
    print(f"✅ Deployment verified")
    
    return True

def diagnose_with_gemini(error):
    """
    Diagnose error using Gemini 1.5 Pro
    """
    model = genai.GenerativeModel('gemini-1.5-pro')
    
    prompt = f"""You are a senior DevOps engineer. Diagnose this production error:

Service: {error['service']}
Error Message: {error['message']}
Timestamp: {error['timestamp']}

Provide a 2-sentence diagnosis with root cause and fix approach."""
    
    response = model.generate_content(prompt)
    return response.text.strip()

def generate_fix_code(error, diagnosis):
    """
    Generate fix code using Gemini 1.5 Pro
    """
    model = genai.GenerativeModel('gemini-1.5-pro')
    
    # Get current code from storage
    current_code = get_code_from_storage(error['service'])
    
    prompt = f"""Fix this production bug:

Service: {error['service']}
Error: {error['message']}
Diagnosis: {diagnosis}

Current Code:
```python
{current_code}
```

Generate COMPLETE FIXED CODE. Output only Python code, no explanations."""
    
    response = model.generate_content(prompt)
    code = response.text
    
    # Extract code from markdown if present
    if '```python' in code:
        code = code.split('```python')[1].split('```')[0].strip()
    elif '```' in code:
        code = code.split('```')[1].split('```')[0].strip()
    
    return code

def get_code_from_storage(service_name):
    """
    Get current code from Cloud Storage
    """
    bucket_name = f'{PROJECT_ID}-code'
    blob_path = f'functions/{service_name}/main.py'
    
    try:
        bucket = storage_client.bucket(bucket_name)
        blob = bucket.blob(blob_path)
        return blob.download_as_text()
    except Exception as e:
        print(f"⚠️ Could not fetch code from storage: {str(e)}")
        return "# Code not found in storage"

def apply_fix_to_storage(service_name, fix_code):
    """
    Apply fix to Cloud Storage
    """
    bucket_name = f'{PROJECT_ID}-code'
    blob_path = f'functions/{service_name}/main.py'
    backup_path = f'functions/{service_name}/main.py.backup.{int(time.time())}'
    
    bucket = storage_client.bucket(bucket_name)
    
    # Backup current code
    current_blob = bucket.blob(blob_path)
    if current_blob.exists():
        bucket.copy_blob(current_blob, bucket, backup_path)
        print(f"💾 Backup created: {backup_path}")
    
    # Write fixed code
    new_blob = bucket.blob(blob_path)
    new_blob.upload_from_string(fix_code)
    print(f"✅ Fixed code uploaded: {blob_path}")

def trigger_cloud_build(service_name):
    """
    Trigger Cloud Build for redeployment
    """
    build_config = {
        'steps': [
            {
                'name': 'gcr.io/google.com/cloudsdktool/cloud-sdk',
                'args': [
                    'gcloud', 'functions', 'deploy', service_name,
                    '--runtime=python310',
                    '--trigger-http',
                    '--allow-unauthenticated',
                    f'--source=gs://{PROJECT_ID}-code/functions/{service_name}',
                    '--entry-point=main'
                ]
            }
        ]
    }
    
    build = build_v1.Build(steps=build_config['steps'])
    operation = build_client.create_build(project_id=PROJECT_ID, build=build)
    
    return operation.metadata.build.id

def wait_for_build(build_id, timeout=300):
    """
    Wait for Cloud Build to complete
    """
    start_time = time.time()
    
    while time.time() - start_time < timeout:
        build = build_client.get_build(project_id=PROJECT_ID, id=build_id)
        
        if build.status in [build_v1.Build.Status.SUCCESS]:
            return True
        elif build.status in [build_v1.Build.Status.FAILURE, build_v1.Build.Status.TIMEOUT, build_v1.Build.Status.CANCELLED]:
            raise Exception(f"Build failed with status: {build.status}")
        
        time.sleep(10)
    
    raise Exception("Build timeout")

def verify_deployment(service_name):
    """
    Verify deployment is healthy
    """
    url = f'https://{PROJECT_ID}.cloudfunctions.net/{service_name}'
    
    try:
        response = requests.get(url, timeout=10)
        if response.status_code != 200:
            raise Exception(f"Health check failed: HTTP {response.status_code}")
    except Exception as e:
        raise Exception(f"Deployment verification failed: {str(e)}")

def get_circuit_breaker_state(service_name):
    """
    Get circuit breaker state from BigQuery
    """
    query = f"""
    SELECT failure_count, state, last_failure, frozen_at
    FROM `{CIRCUIT_BREAKER_TABLE}`
    WHERE service = @service
    ORDER BY timestamp DESC
    LIMIT 1
    """
    
    job_config = bigquery.QueryJobConfig(
        query_parameters=[
            bigquery.ScalarQueryParameter("service", "STRING", service_name)
        ]
    )
    
    try:
        results = list(bigquery_client.query(query, job_config=job_config))
        if results:
            row = results[0]
            return {
                'failure_count': row.failure_count,
                'state': row.state,
                'last_failure': row.last_failure,
                'frozen_at': row.frozen_at
            }
    except Exception:
        pass
    
    # Default state
    return {
        'failure_count': 0,
        'state': 'CLOSED',
        'last_failure': None,
        'frozen_at': None
    }

def update_circuit_breaker_state(service_name, state):
    """
    Update circuit breaker state in BigQuery
    """
    query = f"""
    INSERT INTO `{CIRCUIT_BREAKER_TABLE}`
    (timestamp, service, failure_count, state, last_failure, frozen_at)
    VALUES
    (CURRENT_TIMESTAMP(), @service, @failure_count, @state, @last_failure, @frozen_at)
    """
    
    job_config = bigquery.QueryJobConfig(
        query_parameters=[
            bigquery.ScalarQueryParameter("service", "STRING", service_name),
            bigquery.ScalarQueryParameter("failure_count", "INT64", state['failure_count']),
            bigquery.ScalarQueryParameter("state", "STRING", state['state']),
            bigquery.ScalarQueryParameter("last_failure", "STRING", state.get('last_failure')),
            bigquery.ScalarQueryParameter("frozen_at", "STRING", state.get('frozen_at'))
        ]
    )
    
    bigquery_client.query(query, job_config=job_config).result()

def log_uptime_metric(uptime_percent):
    """
    Log uptime metric to BigQuery
    """
    query = f"""
    INSERT INTO `{PROJECT_ID}.intelligence_data_v1.uptime_metrics`
    (timestamp, uptime_percent, watchman_active)
    VALUES
    (CURRENT_TIMESTAMP(), @uptime, TRUE)
    """
    
    job_config = bigquery.QueryJobConfig(
        query_parameters=[
            bigquery.ScalarQueryParameter("uptime", "FLOAT64", uptime_percent)
        ]
    )
    
    try:
        bigquery_client.query(query, job_config=job_config).result()
    except Exception as e:
        print(f"⚠️ Failed to log uptime metric: {str(e)}")

def send_high_priority_alert(service_name, error, repair_error):
    """
    Send high-priority SMS alert via Twilio
    """
    message = (
        f"🚨 WATCHMAN ALERT: Circuit Breaker OPEN\n\n"
        f"Service: {service_name}\n"
        f"Error: {error['message'][:100]}\n"
        f"Attempts: 3/3 FAILED\n"
        f"Pipeline: FROZEN\n\n"
        f"Manual intervention required."
    )
    
    try:
        twilio_client.messages.create(
            to=f'+1{ALERT_PHONE}',
            from_=TWILIO_PHONE,
            body=message
        )
        print(f"✅ SMS alert sent to {ALERT_PHONE}")
    except Exception as e:
        print(f"❌ Failed to send SMS alert: {str(e)}")

def send_critical_alert(subject, message):
    """
    Send critical alert for Watchman failure
    """
    alert_message = f"🚨 CRITICAL SYSTEM ALERT\n\n{subject}\n\n{message}\n\nWatchman Agent may be compromised."
    
    try:
        twilio_client.messages.create(
            to=f'+1{ALERT_PHONE}',
            from_=TWILIO_PHONE,
            body=alert_message
        )
    except Exception as e:
        print(f"❌ Failed to send critical alert: {str(e)}")

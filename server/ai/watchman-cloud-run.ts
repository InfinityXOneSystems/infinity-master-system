/**
 * ZERO-TOUCH INTELLIGENCE PROTOCOL
 * Watchman Agent - Cloud Run Deployment
 * 
 * Executive Directive 1: Autonomous Sovereignty
 * - Full Editor permissions on project
 * - Circuit Breaker pattern (3 attempts max)
 * - High-priority SMS alert to 772-209-0266
 * - 99.9% uptime target
 * - 48-hour zero-human-patch operation
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import { BigQuery } from '@google-cloud/bigquery';
import axios from 'axios';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs/promises';

const execAsync = promisify(exec);
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const bigquery = new BigQuery({ projectId: 'infinity-x-one-systems' });

const PROJECT_ID = 'infinity-x-one-systems';
const REGION = 'us-central1';
const ALERT_PHONE = '772-209-0266';
const ALERT_EMAIL = 'info@infinityxinesystems.com';

// Circuit Breaker state
interface CircuitBreakerState {
  service: string;
  failureCount: number;
  lastFailure: Date | null;
  state: 'CLOSED' | 'OPEN' | 'HALF_OPEN';
  frozenAt: Date | null;
}

const circuitBreakers: Map<string, CircuitBreakerState> = new Map();

/**
 * Main Watchman monitoring loop
 */
export async function monitorAndRepair(): Promise<void> {
  console.log('👁️ Watchman Agent: Starting autonomous monitoring...');
  
  try {
    // Step 1: Health check all services
    const healthChecks = await performHealthChecks();
    
    // Step 2: Log uptime metrics
    await logUptimeMetrics(healthChecks);
    
    // Step 3: Identify failures
    const failures = healthChecks.filter(h => h.status === 'failed');
    
    if (failures.length === 0) {
      console.log('✅ All systems operational - 100% uptime');
      return;
    }
    
    console.log(`⚠️ Detected ${failures.length} service failures`);
    
    // Step 4: Attempt repairs with Circuit Breaker
    for (const failure of failures) {
      await handleFailureWithCircuitBreaker(failure);
    }
    
  } catch (error: any) {
    console.error('❌ Watchman critical error:', error.message);
    await sendCriticalAlert('Watchman Agent Failure', error.message);
  }
}

/**
 * Handle failure with Circuit Breaker pattern
 */
async function handleFailureWithCircuitBreaker(failure: any): Promise<void> {
  const serviceName = failure.service;
  
  // Initialize circuit breaker if not exists
  if (!circuitBreakers.has(serviceName)) {
    circuitBreakers.set(serviceName, {
      service: serviceName,
      failureCount: 0,
      lastFailure: null,
      state: 'CLOSED',
      frozenAt: null
    });
  }
  
  const breaker = circuitBreakers.get(serviceName)!;
  
  // Check if circuit is OPEN (frozen)
  if (breaker.state === 'OPEN') {
    console.log(`🔴 Circuit OPEN for ${serviceName} - Pipeline frozen`);
    return;
  }
  
  // Increment failure count
  breaker.failureCount++;
  breaker.lastFailure = new Date();
  
  console.log(`🔧 Repair attempt ${breaker.failureCount}/3 for ${serviceName}`);
  
  try {
    // Attempt autonomous repair
    await autonomousRepair(failure);
    
    // Success - reset circuit breaker
    breaker.failureCount = 0;
    breaker.state = 'CLOSED';
    console.log(`✅ Repair successful for ${serviceName} - Circuit reset`);
    
  } catch (error: any) {
    console.error(`❌ Repair attempt ${breaker.failureCount} failed:`, error.message);
    
    // Check if max attempts reached
    if (breaker.failureCount >= 3) {
      // OPEN circuit - freeze pipeline
      breaker.state = 'OPEN';
      breaker.frozenAt = new Date();
      
      console.log(`🚨 Circuit OPEN for ${serviceName} - Max attempts reached`);
      
      // Send high-priority alert
      await sendHighPriorityAlert(serviceName, failure, error);
      
      // Freeze pipeline
      await freezePipeline(serviceName);
    }
  }
  
  // Update circuit breaker state
  circuitBreakers.set(serviceName, breaker);
}

/**
 * Autonomous repair attempt
 */
async function autonomousRepair(failure: any): Promise<void> {
  console.log(`🔧 Attempting autonomous repair for ${failure.service}...`);
  
  // Step 1: Diagnose with Gemini
  const diagnosis = await diagnoseWithGemini(failure);
  console.log(`📋 Diagnosis: ${diagnosis}`);
  
  // Step 2: Generate fix code
  const fixCode = await generateFixCode(failure, diagnosis);
  console.log(`💡 Fix generated (${fixCode.length} chars)`);
  
  // Step 3: Apply fix
  await applyFix(failure.service, fixCode);
  console.log(`✅ Fix applied`);
  
  // Step 4: Redeploy
  await redeployService(failure.service);
  console.log(`🚀 Service redeployed`);
  
  // Step 5: Verify
  await new Promise(resolve => setTimeout(resolve, 15000)); // Wait 15s
  const verification = await verifyService(failure.service);
  
  if (!verification.healthy) {
    throw new Error(`Verification failed: ${verification.error}`);
  }
  
  console.log(`✅ Repair verified for ${failure.service}`);
}

/**
 * Diagnose with Gemini AI
 */
async function diagnoseWithGemini(failure: any): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  
  const prompt = `You are a senior DevOps engineer. Diagnose this production failure:

Service: ${failure.service}
Error: ${failure.errorMessage}
Status Code: ${failure.errorType}

Provide a 2-sentence diagnosis with root cause and fix approach.`;
  
  const result = await model.generateContent(prompt);
  return result.response.text().trim();
}

/**
 * Generate fix code with Gemini
 */
async function generateFixCode(failure: any, diagnosis: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  
  const currentCode = await getCurrentCode(failure.service);
  
  const prompt = `Fix this production bug:

Service: ${failure.service}
Error: ${failure.errorMessage}
Diagnosis: ${diagnosis}

Current Code:
\`\`\`typescript
${currentCode}
\`\`\`

Generate COMPLETE FIXED CODE. Output only TypeScript code, no explanations.`;
  
  const result = await model.generateContent(prompt);
  const code = result.response.text();
  
  const codeMatch = code.match(/```(?:typescript|ts)?\n([\s\S]*?)\n```/);
  return codeMatch ? codeMatch[1] : code;
}

/**
 * Get current service code
 */
async function getCurrentCode(serviceName: string): Promise<string> {
  const codeMap: Record<string, string> = {
    'distress-scrutiny-agent': '/home/ubuntu/infinity_x_platform/server/ai/distress-scrutiny-agent.ts',
    'auto-outreach-agent': '/home/ubuntu/infinity_x_platform/server/ai/auto-outreach-agent.ts',
    'critic-agent': '/home/ubuntu/infinity_x_platform/server/ai/critic-agent.ts',
    'watchman-agent': '/home/ubuntu/infinity_x_platform/server/ai/watchman-cloud-run.ts'
  };
  
  const filePath = codeMap[serviceName];
  if (!filePath) return '// Code not found';
  
  try {
    return await fs.readFile(filePath, 'utf-8');
  } catch {
    return '// Error reading file';
  }
}

/**
 * Apply fix to codebase
 */
async function applyFix(serviceName: string, fixCode: string): Promise<void> {
  const codeMap: Record<string, string> = {
    'distress-scrutiny-agent': '/home/ubuntu/infinity_x_platform/server/ai/distress-scrutiny-agent.ts',
    'auto-outreach-agent': '/home/ubuntu/infinity_x_platform/server/ai/auto-outreach-agent.ts',
    'critic-agent': '/home/ubuntu/infinity_x_platform/server/ai/critic-agent.ts'
  };
  
  const filePath = codeMap[serviceName];
  if (!filePath) throw new Error(`Unknown service: ${serviceName}`);
  
  // Backup current code
  const backupPath = `${filePath}.backup.${Date.now()}`;
  const currentCode = await fs.readFile(filePath, 'utf-8');
  await fs.writeFile(backupPath, currentCode);
  
  // Write fixed code
  await fs.writeFile(filePath, fixCode);
  
  console.log(`✅ Code updated: ${filePath}`);
  console.log(`💾 Backup: ${backupPath}`);
}

/**
 * Redeploy service to Cloud Run
 */
async function redeployService(serviceName: string): Promise<void> {
  console.log(`🚀 Redeploying ${serviceName} to Cloud Run...`);
  
  const command = `gcloud run deploy ${serviceName} \
    --source=/home/ubuntu/infinity_x_platform \
    --region=${REGION} \
    --platform=managed \
    --allow-unauthenticated \
    --memory=512Mi \
    --cpu=1 \
    --timeout=540s \
    --project=${PROJECT_ID} \
    2>&1`;
  
  const { stdout, stderr } = await execAsync(command);
  console.log(stdout);
  if (stderr) console.error(stderr);
}

/**
 * Verify service health
 */
async function verifyService(serviceName: string): Promise<{ healthy: boolean; error?: string }> {
  try {
    const url = `https://${serviceName}-${PROJECT_ID}.${REGION}.run.app`;
    const response = await axios.get(url, { timeout: 10000 });
    return { healthy: response.status === 200 };
  } catch (error: any) {
    return { healthy: false, error: error.message };
  }
}

/**
 * Perform health checks on all services
 */
async function performHealthChecks(): Promise<any[]> {
  const services = [
    'distress-scrutiny-agent',
    'auto-outreach-agent',
    'critic-agent',
    'sentinel-auditor',
    'multi-industry-scout'
  ];
  
  const checks = [];
  
  for (const service of services) {
    try {
      const url = `https://${service}-${PROJECT_ID}.${REGION}.run.app/health`;
      const response = await axios.get(url, { timeout: 10000, validateStatus: () => true });
      
      checks.push({
        service,
        status: response.status === 200 ? 'healthy' : 'failed',
        errorType: response.status !== 200 ? `HTTP_${response.status}` : null,
        errorMessage: response.status !== 200 ? response.statusText : null,
        timestamp: new Date()
      });
    } catch (error: any) {
      checks.push({
        service,
        status: 'failed',
        errorType: error.code || 'UNKNOWN',
        errorMessage: error.message,
        timestamp: new Date()
      });
    }
  }
  
  return checks;
}

/**
 * Log uptime metrics to BigQuery
 */
async function logUptimeMetrics(healthChecks: any[]): Promise<void> {
  const totalServices = healthChecks.length;
  const healthyServices = healthChecks.filter(h => h.status === 'healthy').length;
  const uptimePercent = (healthyServices / totalServices) * 100;
  
  const query = `
    INSERT INTO \`infinity-x-one-systems.intelligence_data_v1.uptime_metrics\`
    (timestamp, total_services, healthy_services, uptime_percent)
    VALUES
    (CURRENT_TIMESTAMP(), @total, @healthy, @uptime)
  `;
  
  try {
    await bigquery.query({
      query,
      params: {
        total: totalServices,
        healthy: healthyServices,
        uptime: uptimePercent
      }
    });
    
    console.log(`📊 Uptime: ${uptimePercent.toFixed(2)}% (${healthyServices}/${totalServices} services healthy)`);
  } catch (error) {
    console.error('Failed to log uptime metrics:', error);
  }
}

/**
 * Send high-priority alert (SMS + Email)
 */
async function sendHighPriorityAlert(serviceName: string, failure: any, error: Error): Promise<void> {
  console.log(`🚨 Sending high-priority alert for ${serviceName}...`);
  
  const message = `🚨 WATCHMAN ALERT: Circuit Breaker OPEN\n\n` +
                  `Service: ${serviceName}\n` +
                  `Error: ${failure.errorMessage}\n` +
                  `Attempts: 3/3 FAILED\n` +
                  `Pipeline: FROZEN\n\n` +
                  `Manual intervention required.`;
  
  // Send SMS via Twilio
  try {
    await axios.post('https://api.twilio.com/2010-04-01/Accounts/' + process.env.TWILIO_ACCOUNT_SID + '/Messages.json', 
      new URLSearchParams({
        To: ALERT_PHONE,
        From: process.env.TWILIO_PHONE_NUMBER || '',
        Body: message
      }),
      {
        auth: {
          username: process.env.TWILIO_ACCOUNT_SID || '',
          password: process.env.TWILIO_AUTH_TOKEN || ''
        }
      }
    );
    console.log(`✅ SMS alert sent to ${ALERT_PHONE}`);
  } catch (error) {
    console.error('Failed to send SMS alert:', error);
  }
  
  // Send email via SendGrid
  try {
    await axios.post('https://api.sendgrid.com/v3/mail/send', {
      personalizations: [{ to: [{ email: ALERT_EMAIL }] }],
      from: { email: 'info@infinityxinesystems.com' },
      subject: `🚨 CRITICAL: ${serviceName} Pipeline Frozen`,
      content: [{ type: 'text/plain', value: message }]
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    console.log(`✅ Email alert sent to ${ALERT_EMAIL}`);
  } catch (error) {
    console.error('Failed to send email alert:', error);
  }
}

/**
 * Send critical alert for Watchman itself
 */
async function sendCriticalAlert(subject: string, message: string): Promise<void> {
  const alertMessage = `🚨 CRITICAL SYSTEM ALERT\n\n${subject}\n\n${message}\n\nWatchman Agent may be compromised.`;
  
  try {
    await axios.post('https://api.twilio.com/2010-04-01/Accounts/' + process.env.TWILIO_ACCOUNT_SID + '/Messages.json',
      new URLSearchParams({
        To: ALERT_PHONE,
        From: process.env.TWILIO_PHONE_NUMBER || '',
        Body: alertMessage
      }),
      {
        auth: {
          username: process.env.TWILIO_ACCOUNT_SID || '',
          password: process.env.TWILIO_AUTH_TOKEN || ''
        }
      }
    );
  } catch (error) {
    console.error('Failed to send critical alert:', error);
  }
}

/**
 * Freeze pipeline for service
 */
async function freezePipeline(serviceName: string): Promise<void> {
  console.log(`❄️ Freezing pipeline for ${serviceName}...`);
  
  // Log freeze event to BigQuery
  const query = `
    INSERT INTO \`infinity-x-one-systems.intelligence_data_v1.pipeline_freezes\`
    (timestamp, service, reason)
    VALUES
    (CURRENT_TIMESTAMP(), @service, 'Circuit Breaker OPEN - Max repair attempts exceeded')
  `;
  
  try {
    await bigquery.query({
      query,
      params: { service: serviceName }
    });
    console.log(`✅ Pipeline freeze logged for ${serviceName}`);
  } catch (error) {
    console.error('Failed to log pipeline freeze:', error);
  }
}

/**
 * Express server for Cloud Run
 */
import express from 'express';
const app = express();

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', service: 'watchman-agent' });
});

app.post('/monitor', async (req, res) => {
  try {
    await monitorAndRepair();
    res.status(200).json({ status: 'completed' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`👁️ Watchman Agent listening on port ${PORT}`);
  
  // Run monitoring every 1 minute
  setInterval(monitorAndRepair, 60000);
});

/**
 * Super-Orchestrator: Watchman Agent
 * Autonomous Self-Healing Infrastructure
 * 
 * Purpose: Replace Manus with fully autonomous system that detects failures,
 * debugs code, generates fixes, and redeploys without human intervention.
 * 
 * Features:
 * - Real-time error detection (404, 500, timeouts)
 * - Autonomous debugging with Gemini Code Assist
 * - Automatic code fix generation
 * - Self-deployment to Cloud Functions
 * - Rollback on failed fixes
 * - Learning from failure patterns
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import { BigQuery } from '@google-cloud/bigquery';
import axios from 'axios';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs/promises';
import * as path from 'path';

const execAsync = promisify(exec);
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const bigquery = new BigQuery({ projectId: 'infinity-x-one-systems' });

const PROJECT_ID = 'infinity-x-one-systems';
const REGION = 'us-central1';

interface HealthCheck {
  service: string;
  url: string;
  status: 'healthy' | 'degraded' | 'failed';
  errorType?: string;
  errorMessage?: string;
  lastChecked: Date;
}

interface FixAttempt {
  timestamp: Date;
  service: string;
  error: string;
  diagnosis: string;
  fixCode: string;
  success: boolean;
  deploymentLog?: string;
}

/**
 * Main Watchman loop - runs every minute
 */
export async function watchmanLoop(): Promise<void> {
  console.log('👁️ Watchman Agent: Starting health check cycle...');
  
  try {
    // Step 1: Check health of all services
    const healthChecks = await performHealthChecks();
    
    // Step 2: Identify failed services
    const failedServices = healthChecks.filter(h => h.status === 'failed');
    
    if (failedServices.length === 0) {
      console.log('✅ All systems healthy');
      return;
    }
    
    console.log(`⚠️ Found ${failedServices.length} failed services`);
    
    // Step 3: Attempt autonomous fixes
    for (const failed of failedServices) {
      try {
        await autonomousFix(failed);
      } catch (error: any) {
        console.error(`❌ Failed to fix ${failed.service}:`, error.message);
        await alertHumanIntervention(failed, error);
      }
    }
    
  } catch (error: any) {
    console.error('❌ Watchman loop error:', error.message);
  }
}

/**
 * Perform health checks on all critical services
 */
async function performHealthChecks(): Promise<HealthCheck[]> {
  const services = [
    {
      name: 'distress-scrutiny-agent',
      url: `https://${REGION}-${PROJECT_ID}.cloudfunctions.net/distress-scrutiny-agent`
    },
    {
      name: 'auto-outreach-agent',
      url: `https://${REGION}-${PROJECT_ID}.cloudfunctions.net/auto-outreach-agent`
    },
    {
      name: 'critic-agent',
      url: `https://${REGION}-${PROJECT_ID}.cloudfunctions.net/critic-agent`
    },
    {
      name: 'lead-sniper-backend',
      url: 'https://3000-iwms6nywv89kjnd9zn90u-9af79892.us2.manus.computer'
    }
  ];
  
  const checks: HealthCheck[] = [];
  
  for (const service of services) {
    try {
      const response = await axios.get(service.url, {
        timeout: 10000,
        validateStatus: () => true // Don't throw on any status
      });
      
      const check: HealthCheck = {
        service: service.name,
        url: service.url,
        status: response.status === 200 ? 'healthy' : response.status < 500 ? 'degraded' : 'failed',
        lastChecked: new Date()
      };
      
      if (response.status !== 200) {
        check.errorType = `HTTP_${response.status}`;
        check.errorMessage = response.data?.error || response.statusText;
      }
      
      checks.push(check);
      console.log(`${check.status === 'healthy' ? '✅' : '⚠️'} ${service.name}: ${response.status}`);
      
    } catch (error: any) {
      checks.push({
        service: service.name,
        url: service.url,
        status: 'failed',
        errorType: error.code || 'UNKNOWN',
        errorMessage: error.message,
        lastChecked: new Date()
      });
      console.log(`❌ ${service.name}: ${error.message}`);
    }
  }
  
  return checks;
}

/**
 * Autonomous fix attempt
 */
async function autonomousFix(healthCheck: HealthCheck): Promise<void> {
  console.log(`🔧 Attempting autonomous fix for ${healthCheck.service}...`);
  
  const fixAttempt: FixAttempt = {
    timestamp: new Date(),
    service: healthCheck.service,
    error: healthCheck.errorMessage || 'Unknown error',
    diagnosis: '',
    fixCode: '',
    success: false
  };
  
  try {
    // Step 1: Diagnose the problem
    fixAttempt.diagnosis = await diagnoseError(healthCheck);
    console.log(`📋 Diagnosis: ${fixAttempt.diagnosis}`);
    
    // Step 2: Generate fix code
    fixAttempt.fixCode = await generateFixCode(healthCheck, fixAttempt.diagnosis);
    console.log(`💡 Generated fix (${fixAttempt.fixCode.length} chars)`);
    
    // Step 3: Apply fix to codebase
    await applyFix(healthCheck.service, fixAttempt.fixCode);
    console.log(`✅ Fix applied to codebase`);
    
    // Step 4: Redeploy service
    fixAttempt.deploymentLog = await redeployService(healthCheck.service);
    console.log(`🚀 Service redeployed`);
    
    // Step 5: Verify fix
    await new Promise(resolve => setTimeout(resolve, 10000)); // Wait 10s for deployment
    const verifyCheck = await performHealthChecks();
    const serviceCheck = verifyCheck.find(c => c.service === healthCheck.service);
    
    if (serviceCheck?.status === 'healthy') {
      fixAttempt.success = true;
      console.log(`✅ Fix successful for ${healthCheck.service}`);
    } else {
      // Rollback
      await rollbackDeployment(healthCheck.service);
      console.log(`⏪ Fix failed, rolled back ${healthCheck.service}`);
    }
    
  } catch (error: any) {
    console.error(`❌ Autonomous fix failed: ${error.message}`);
    fixAttempt.success = false;
  }
  
  // Log fix attempt
  await logFixAttempt(fixAttempt);
}

/**
 * Diagnose error using Gemini AI
 */
async function diagnoseError(healthCheck: HealthCheck): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  
  const prompt = `You are a senior DevOps engineer diagnosing a production system failure.

**Service:** ${healthCheck.service}
**URL:** ${healthCheck.url}
**Error Type:** ${healthCheck.errorType}
**Error Message:** ${healthCheck.errorMessage}

Analyze this error and provide a concise diagnosis (2-3 sentences) covering:
1. Root cause
2. Impact on system
3. Recommended fix approach

Respond in plain text, no JSON.`;
  
  const result = await model.generateContent(prompt);
  return result.response.text().trim();
}

/**
 * Generate fix code using Gemini Code Assist
 */
async function generateFixCode(healthCheck: HealthCheck, diagnosis: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  
  // Get current code
  const currentCode = await getCurrentServiceCode(healthCheck.service);
  
  const prompt = `You are an expert software engineer fixing a production bug.

**Service:** ${healthCheck.service}
**Error:** ${healthCheck.errorMessage}
**Diagnosis:** ${diagnosis}

**Current Code:**
\`\`\`typescript
${currentCode}
\`\`\`

Generate the COMPLETE FIXED CODE for this service. Include:
- Fix for the identified error
- Error handling improvements
- Any necessary imports

Output ONLY the complete TypeScript code, no explanations.`;
  
  const result = await model.generateContent(prompt);
  const code = result.response.text();
  
  // Extract code from markdown if present
  const codeMatch = code.match(/```(?:typescript|ts)?\n([\s\S]*?)\n```/);
  return codeMatch ? codeMatch[1] : code;
}

/**
 * Get current service code
 */
async function getCurrentServiceCode(serviceName: string): Promise<string> {
  const codeMap: Record<string, string> = {
    'distress-scrutiny-agent': '/home/ubuntu/infinity_x_platform/server/ai/distress-scrutiny-agent.ts',
    'auto-outreach-agent': '/home/ubuntu/infinity_x_platform/server/ai/auto-outreach-agent.ts',
    'critic-agent': '/home/ubuntu/infinity_x_platform/server/ai/critic-agent.ts'
  };
  
  const filePath = codeMap[serviceName];
  if (!filePath) {
    throw new Error(`Unknown service: ${serviceName}`);
  }
  
  try {
    return await fs.readFile(filePath, 'utf-8');
  } catch (error) {
    return '// Code file not found';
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
  if (!filePath) {
    throw new Error(`Unknown service: ${serviceName}`);
  }
  
  // Backup current code
  const backupPath = `${filePath}.backup.${Date.now()}`;
  const currentCode = await fs.readFile(filePath, 'utf-8');
  await fs.writeFile(backupPath, currentCode);
  
  // Write fixed code
  await fs.writeFile(filePath, fixCode);
  
  console.log(`✅ Code updated: ${filePath}`);
  console.log(`💾 Backup saved: ${backupPath}`);
}

/**
 * Redeploy service to Cloud Functions
 */
async function redeployService(serviceName: string): Promise<string> {
  console.log(`🚀 Redeploying ${serviceName}...`);
  
  const command = `gcloud functions deploy ${serviceName} \
    --gen2 \
    --runtime=nodejs22 \
    --region=${REGION} \
    --source=/home/ubuntu/infinity_x_platform \
    --entry-point=processNewLeads \
    --trigger-http \
    --allow-unauthenticated \
    --memory=512MB \
    --timeout=540s \
    --project=${PROJECT_ID} \
    2>&1`;
  
  const { stdout, stderr } = await execAsync(command);
  return stdout + stderr;
}

/**
 * Rollback deployment
 */
async function rollbackDeployment(serviceName: string): Promise<void> {
  console.log(`⏪ Rolling back ${serviceName}...`);
  
  // Find most recent backup
  const codeMap: Record<string, string> = {
    'distress-scrutiny-agent': '/home/ubuntu/infinity_x_platform/server/ai/distress-scrutiny-agent.ts',
    'auto-outreach-agent': '/home/ubuntu/infinity_x_platform/server/ai/auto-outreach-agent.ts',
    'critic-agent': '/home/ubuntu/infinity_x_platform/server/ai/critic-agent.ts'
  };
  
  const filePath = codeMap[serviceName];
  const dir = path.dirname(filePath);
  const fileName = path.basename(filePath);
  
  const files = await fs.readdir(dir);
  const backups = files
    .filter(f => f.startsWith(`${fileName}.backup.`))
    .sort()
    .reverse();
  
  if (backups.length === 0) {
    throw new Error('No backup found for rollback');
  }
  
  const latestBackup = path.join(dir, backups[0]);
  const backupCode = await fs.readFile(latestBackup, 'utf-8');
  await fs.writeFile(filePath, backupCode);
  
  // Redeploy with backup code
  await redeployService(serviceName);
  
  console.log(`✅ Rolled back to: ${latestBackup}`);
}

/**
 * Log fix attempt to BigQuery
 */
async function logFixAttempt(attempt: FixAttempt): Promise<void> {
  const query = `
    INSERT INTO \`infinity-x-one-systems.distressed_leads.watchman_logs\`
    (timestamp, service, error, diagnosis, success)
    VALUES
    (@timestamp, @service, @error, @diagnosis, @success)
  `;
  
  const options = {
    query,
    params: {
      timestamp: attempt.timestamp.toISOString(),
      service: attempt.service,
      error: attempt.error,
      diagnosis: attempt.diagnosis,
      success: attempt.success
    }
  };
  
  try {
    await bigquery.query(options);
  } catch (error) {
    console.error('Failed to log fix attempt:', error);
  }
}

/**
 * Alert human intervention required
 */
async function alertHumanIntervention(healthCheck: HealthCheck, error: Error): Promise<void> {
  console.log(`🚨 Human intervention required for ${healthCheck.service}`);
  
  const GOOGLE_CHAT_WEBHOOK = process.env.GOOGLE_CHAT_WEBHOOK;
  if (!GOOGLE_CHAT_WEBHOOK) {
    return;
  }
  
  const message = {
    text: `🚨 WATCHMAN ALERT: Autonomous Fix Failed\n\n` +
          `Service: ${healthCheck.service}\n` +
          `Error: ${healthCheck.errorMessage}\n` +
          `Fix Attempt Failed: ${error.message}\n\n` +
          `⚠️ MANUAL INTERVENTION REQUIRED`,
    cards: [{
      header: {
        title: '🚨 Watchman Alert: Manual Intervention Required',
        subtitle: `Service: ${healthCheck.service}`
      },
      sections: [{
        widgets: [
          {
            keyValue: {
              topLabel: 'Service',
              content: healthCheck.service
            }
          },
          {
            keyValue: {
              topLabel: 'Error',
              content: healthCheck.errorMessage || 'Unknown'
            }
          },
          {
            keyValue: {
              topLabel: 'Status',
              content: '❌ Autonomous fix failed'
            }
          },
          {
            buttons: [
              {
                textButton: {
                  text: 'View Logs',
                  onClick: {
                    openLink: {
                      url: `https://console.cloud.google.com/functions/details/${REGION}/${healthCheck.service}?project=${PROJECT_ID}&tab=logs`
                    }
                  }
                }
              }
            ]
          }
        ]
      }]
    }]
  };
  
  await axios.post(GOOGLE_CHAT_WEBHOOK, message);
}

/**
 * Export for Cloud Function deployment
 */
export const watchmanAgent = {
  watchmanLoop
};

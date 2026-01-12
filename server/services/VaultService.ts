/**
 * Vault Service - Secure Credential Storage
 * 
 * Features:
 * - Encrypted storage of API keys, OAuth tokens, passwords
 * - Agent access control (agent can use keys when user enables full auto)
 * - Audit logging of all key access
 * - Per-user encryption
 */

import { db } from '../db';
import { vault, agentActions, users } from '../../drizzle/schema';
import { eq, and } from 'drizzle-orm';
import crypto from 'crypto';

// Encryption configuration
const ENCRYPTION_ALGORITHM = 'aes-256-gcm';
const ENCRYPTION_KEY = process.env.VAULT_ENCRYPTION_KEY || crypto.randomBytes(32).toString('hex');

/**
 * Encrypt a credential value
 */
function encrypt(text: string, userId: number): { encrypted: string; iv: string; authTag: string } {
  // Use user-specific key derivation
  const key = crypto.scryptSync(ENCRYPTION_KEY, `user_${userId}`, 32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ENCRYPTION_ALGORITHM, key, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  return {
    encrypted,
    iv: iv.toString('hex'),
    authTag: authTag.toString('hex')
  };
}

/**
 * Decrypt a credential value
 */
function decrypt(encryptedData: string, userId: number): string {
  try {
    const parts = encryptedData.split(':');
    if (parts.length !== 3) {
      throw new Error('Invalid encrypted data format');
    }
    
    const [encrypted, ivHex, authTagHex] = parts;
    const key = crypto.scryptSync(ENCRYPTION_KEY, `user_${userId}`, 32);
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');
    
    const decipher = crypto.createDecipheriv(ENCRYPTION_ALGORITHM, key, iv);
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error('Failed to decrypt credential');
  }
}

/**
 * Store a credential in the vault
 */
export async function storeCredential(
  userId: number,
  service: string,
  credentialType: string,
  value: string,
  label?: string,
  expiresAt?: Date
): Promise<number> {
  const { encrypted, iv, authTag } = encrypt(value, userId);
  const encryptedValue = `${encrypted}:${iv}:${authTag}`;
  
  const result = await db.insert(vault).values({
    userId,
    service,
    credentialType,
    encryptedValue,
    label,
    expiresAt,
  });
  
  return result[0].insertId;
}

/**
 * Retrieve a credential from the vault
 * Logs access for audit trail
 */
export async function getCredential(
  userId: number,
  service: string,
  requestedBy: 'user' | 'agent' = 'user'
): Promise<string | null> {
  const credentials = await db
    .select()
    .from(vault)
    .where(and(
      eq(vault.userId, userId),
      eq(vault.service, service)
    ))
    .limit(1);
  
  if (credentials.length === 0) {
    return null;
  }
  
  const credential = credentials[0];
  
  // Check if agent is allowed to access
  if (requestedBy === 'agent') {
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    
    if (user.length === 0 || user[0].agentMode !== 'auto') {
      throw new Error('Agent access denied: User must enable full auto mode');
    }
  }
  
  // Log the access
  await db.insert(agentActions).values({
    userId,
    actionType: 'vault_access',
    actionData: {
      service,
      requestedBy,
      timestamp: new Date().toISOString()
    },
    status: 'success',
    triggeredBy: requestedBy
  });
  
  // Decrypt and return
  return decrypt(credential.encryptedValue, userId);
}

/**
 * Check if agent has permission to access vault
 */
export async function canAgentAccessVault(userId: number): Promise<boolean> {
  const user = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  
  if (user.length === 0) {
    return false;
  }
  
  return user[0].agentMode === 'auto' && user[0].agentEnabled;
}

/**
 * List all credentials for a user (without decrypting)
 */
export async function listCredentials(userId: number): Promise<Array<{
  id: number;
  service: string;
  credentialType: string;
  label?: string;
  expiresAt?: Date;
  createdAt: Date;
}>> {
  const credentials = await db
    .select({
      id: vault.id,
      service: vault.service,
      credentialType: vault.credentialType,
      label: vault.label,
      expiresAt: vault.expiresAt,
      createdAt: vault.createdAt,
    })
    .from(vault)
    .where(eq(vault.userId, userId));
  
  return credentials;
}

/**
 * Delete a credential
 */
export async function deleteCredential(userId: number, credentialId: number): Promise<boolean> {
  const result = await db
    .delete(vault)
    .where(and(
      eq(vault.id, credentialId),
      eq(vault.userId, userId)
    ));
  
  return result[0].affectedRows > 0;
}

/**
 * Update a credential
 */
export async function updateCredential(
  userId: number,
  credentialId: number,
  newValue: string
): Promise<boolean> {
  const { encrypted, iv, authTag } = encrypt(newValue, userId);
  const encryptedValue = `${encrypted}:${iv}:${authTag}`;
  
  const result = await db
    .update(vault)
    .set({ encryptedValue, updatedAt: new Date() })
    .where(and(
      eq(vault.id, credentialId),
      eq(vault.userId, userId)
    ));
  
  return result[0].affectedRows > 0;
}

/**
 * Get audit log of vault access
 */
export async function getVaultAuditLog(userId: number, limit = 50): Promise<Array<{
  actionType: string;
  actionData: any;
  status: string;
  executedAt: Date;
}>> {
  const actions = await db
    .select({
      actionType: agentActions.actionType,
      actionData: agentActions.actionData,
      status: agentActions.status,
      executedAt: agentActions.executedAt,
    })
    .from(agentActions)
    .where(and(
      eq(agentActions.userId, userId),
      eq(agentActions.actionType, 'vault_access')
    ))
    .orderBy(agentActions.executedAt)
    .limit(limit);
  
  return actions;
}

export const vaultService = {
  store: storeCredential,
  get: getCredential,
  list: listCredentials,
  delete: deleteCredential,
  update: updateCredential,
  canAgentAccess: canAgentAccessVault,
  auditLog: getVaultAuditLog,
};

export default vaultService;

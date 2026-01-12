// Notification Templates
// Pre-built templates for all notification types and triggers

import { NotificationTemplate } from '../../client/src/components/NotificationSystem';

/**
 * User Action Notifications
 */
export const userActionTemplates: Record<string, NotificationTemplate> = {
  formSubmitted: {
    id: 'form_submitted',
    name: 'Form Submitted',
    title: '✓ Form Submitted',
    message: 'Your form has been submitted successfully',
    type: 'success',
    trigger: 'user_action',
    sound: true,
    desktop: false,
    duration: 3000,
  },
  formError: {
    id: 'form_error',
    name: 'Form Error',
    title: '✗ Form Error',
    message: 'There was an error submitting your form',
    type: 'error',
    trigger: 'user_action',
    sound: true,
    desktop: true,
    duration: 5000,
  },
  loginSuccess: {
    id: 'login_success',
    name: 'Login Success',
    title: '✓ Welcome Back',
    message: 'You have been logged in successfully',
    type: 'success',
    trigger: 'user_action',
    sound: true,
    desktop: false,
    duration: 3000,
  },
  logoutSuccess: {
    id: 'logout_success',
    name: 'Logout Success',
    title: '✓ Logged Out',
    message: 'You have been logged out',
    type: 'success',
    trigger: 'user_action',
    sound: false,
    desktop: false,
    duration: 2000,
  },
};

/**
 * System Event Notifications
 */
export const systemEventTemplates: Record<string, NotificationTemplate> = {
  systemUpdate: {
    id: 'system_update',
    name: 'System Update',
    title: '⚙ System Update',
    message: 'System is being updated. Please refresh your browser.',
    type: 'warning',
    trigger: 'system_event',
    sound: true,
    desktop: true,
    duration: 10000,
  },
  maintenanceStart: {
    id: 'maintenance_start',
    name: 'Maintenance Start',
    title: '🔧 Maintenance',
    message: 'System maintenance is starting. Services may be unavailable.',
    type: 'warning',
    trigger: 'system_event',
    sound: true,
    desktop: true,
    duration: 0, // Don't auto-close
  },
  maintenanceEnd: {
    id: 'maintenance_end',
    name: 'Maintenance End',
    title: '✓ Maintenance Complete',
    message: 'System maintenance is complete. All services are online.',
    type: 'success',
    trigger: 'system_event',
    sound: true,
    desktop: true,
    duration: 5000,
  },
  dataSync: {
    id: 'data_sync',
    name: 'Data Sync',
    title: '↻ Data Syncing',
    message: 'Your data is being synchronized across devices',
    type: 'info',
    trigger: 'system_event',
    sound: false,
    desktop: false,
    duration: 3000,
  },
  dataSyncComplete: {
    id: 'data_sync_complete',
    name: 'Data Sync Complete',
    title: '✓ Sync Complete',
    message: 'Your data has been synchronized',
    type: 'success',
    trigger: 'system_event',
    sound: true,
    desktop: false,
    duration: 3000,
  },
};

/**
 * Agent Activity Notifications
 */
export const agentActivityTemplates: Record<string, NotificationTemplate> = {
  agentStarted: {
    id: 'agent_started',
    name: 'Agent Started',
    title: '▶ Agent Started',
    message: 'Your agent has been started and is running',
    type: 'info',
    trigger: 'agent_activity',
    sound: true,
    desktop: false,
    duration: 3000,
  },
  agentStopped: {
    id: 'agent_stopped',
    name: 'Agent Stopped',
    title: '⏹ Agent Stopped',
    message: 'Your agent has been stopped',
    type: 'info',
    trigger: 'agent_activity',
    sound: true,
    desktop: false,
    duration: 3000,
  },
  agentError: {
    id: 'agent_error',
    name: 'Agent Error',
    title: '✗ Agent Error',
    message: 'Your agent encountered an error',
    type: 'error',
    trigger: 'agent_activity',
    sound: true,
    desktop: true,
    duration: 0, // Don't auto-close
  },
  scraperCompleted: {
    id: 'scraper_completed',
    name: 'Scraper Completed',
    title: '✓ Scraper Completed',
    message: 'Your scraper has completed successfully',
    type: 'success',
    trigger: 'agent_activity',
    sound: true,
    desktop: true,
    duration: 5000,
  },
  crawlerCompleted: {
    id: 'crawler_completed',
    name: 'Crawler Completed',
    title: '✓ Crawler Completed',
    message: 'Your crawler has completed successfully',
    type: 'success',
    trigger: 'agent_activity',
    sound: true,
    desktop: true,
    duration: 5000,
  },
  dataProcessed: {
    id: 'data_processed',
    name: 'Data Processed',
    title: '✓ Data Processed',
    message: 'Your data has been processed',
    type: 'success',
    trigger: 'agent_activity',
    sound: true,
    desktop: false,
    duration: 3000,
  },
};

/**
 * Trading Alert Notifications
 */
export const tradingAlertTemplates: Record<string, NotificationTemplate> = {
  priceAlert: {
    id: 'price_alert',
    name: 'Price Alert',
    title: '📈 Price Alert',
    message: 'A price target has been reached',
    type: 'alert',
    trigger: 'trading_alert',
    sound: true,
    desktop: true,
    duration: 0, // Don't auto-close
  },
  orderFilled: {
    id: 'order_filled',
    name: 'Order Filled',
    title: '✓ Order Filled',
    message: 'Your order has been filled',
    type: 'success',
    trigger: 'trading_alert',
    sound: true,
    desktop: true,
    duration: 5000,
  },
  orderCancelled: {
    id: 'order_cancelled',
    name: 'Order Cancelled',
    title: '✗ Order Cancelled',
    message: 'Your order has been cancelled',
    type: 'warning',
    trigger: 'trading_alert',
    sound: true,
    desktop: true,
    duration: 5000,
  },
  portfolioUpdate: {
    id: 'portfolio_update',
    name: 'Portfolio Update',
    title: '📊 Portfolio Update',
    message: 'Your portfolio has been updated',
    type: 'info',
    trigger: 'trading_alert',
    sound: false,
    desktop: false,
    duration: 3000,
  },
  profitTarget: {
    id: 'profit_target',
    name: 'Profit Target',
    title: '💰 Profit Target Reached',
    message: 'Your profit target has been reached',
    type: 'success',
    trigger: 'trading_alert',
    sound: true,
    desktop: true,
    duration: 0, // Don't auto-close
  },
  stopLoss: {
    id: 'stop_loss',
    name: 'Stop Loss',
    title: '⚠ Stop Loss Triggered',
    message: 'Your stop loss has been triggered',
    type: 'alert',
    trigger: 'trading_alert',
    sound: true,
    desktop: true,
    duration: 0, // Don't auto-close
  },
};

/**
 * Vault Event Notifications
 */
export const vaultEventTemplates: Record<string, NotificationTemplate> = {
  credentialAccessed: {
    id: 'credential_accessed',
    name: 'Credential Accessed',
    title: '🔓 Credential Accessed',
    message: 'A credential has been accessed',
    type: 'alert',
    trigger: 'vault_event',
    sound: true,
    desktop: true,
    duration: 5000,
  },
  credentialAdded: {
    id: 'credential_added',
    name: 'Credential Added',
    title: '✓ Credential Added',
    message: 'A new credential has been added to your vault',
    type: 'success',
    trigger: 'vault_event',
    sound: true,
    desktop: false,
    duration: 3000,
  },
  credentialDeleted: {
    id: 'credential_deleted',
    name: 'Credential Deleted',
    title: '✓ Credential Deleted',
    message: 'A credential has been deleted from your vault',
    type: 'warning',
    trigger: 'vault_event',
    sound: true,
    desktop: true,
    duration: 5000,
  },
  credentialModified: {
    id: 'credential_modified',
    name: 'Credential Modified',
    title: '✓ Credential Modified',
    message: 'A credential has been modified',
    type: 'info',
    trigger: 'vault_event',
    sound: true,
    desktop: false,
    duration: 3000,
  },
  apiKeyExpiring: {
    id: 'api_key_expiring',
    name: 'API Key Expiring',
    title: '⚠ API Key Expiring',
    message: 'An API key is expiring soon',
    type: 'warning',
    trigger: 'vault_event',
    sound: true,
    desktop: true,
    duration: 0, // Don't auto-close
  },
};

/**
 * Sync Update Notifications
 */
export const syncUpdateTemplates: Record<string, NotificationTemplate> = {
  syncStarted: {
    id: 'sync_started',
    name: 'Sync Started',
    title: '↻ Sync Started',
    message: 'Synchronization has started',
    type: 'info',
    trigger: 'sync_update',
    sound: false,
    desktop: false,
    duration: 2000,
  },
  syncProgress: {
    id: 'sync_progress',
    name: 'Sync Progress',
    title: '↻ Syncing...',
    message: 'Synchronization in progress',
    type: 'info',
    trigger: 'sync_update',
    sound: false,
    desktop: false,
    duration: 2000,
  },
  syncComplete: {
    id: 'sync_complete',
    name: 'Sync Complete',
    title: '✓ Sync Complete',
    message: 'Synchronization has completed',
    type: 'success',
    trigger: 'sync_update',
    sound: true,
    desktop: false,
    duration: 3000,
  },
  syncError: {
    id: 'sync_error',
    name: 'Sync Error',
    title: '✗ Sync Error',
    message: 'Synchronization failed',
    type: 'error',
    trigger: 'sync_update',
    sound: true,
    desktop: true,
    duration: 0, // Don't auto-close
  },
};

/**
 * Get all templates
 */
export const getAllTemplates = (): Record<string, NotificationTemplate> => ({
  ...userActionTemplates,
  ...systemEventTemplates,
  ...agentActivityTemplates,
  ...tradingAlertTemplates,
  ...vaultEventTemplates,
  ...syncUpdateTemplates,
});

/**
 * Get template by ID
 */
export const getTemplateById = (id: string): NotificationTemplate | undefined => {
  return getAllTemplates()[id];
};

/**
 * Get templates by trigger
 */
export const getTemplatesByTrigger = (trigger: string): NotificationTemplate[] => {
  return Object.values(getAllTemplates()).filter((t) => t.trigger === trigger);
};

/**
 * Get templates by type
 */
export const getTemplatesByType = (type: string): NotificationTemplate[] => {
  return Object.values(getAllTemplates()).filter((t) => t.type === type);
};

export default getAllTemplates;

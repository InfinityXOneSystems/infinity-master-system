// Notification Service
// Manages notification creation, delivery, and storage

import { Notification, NotificationTrigger, NotificationType } from '../../client/src/components/NotificationSystem';
import { getAllTemplates, getTemplateById } from '../notifications/templates';

/**
 * Notification Service Class
 */
export class NotificationService {
  private static instance: NotificationService;
  private notifications: Map<string, Notification> = new Map();
  private userNotifications: Map<string, Notification[]> = new Map();

  private constructor() {}

  /**
   * Get singleton instance
   */
  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  /**
   * Create and send notification
   */
  public async createNotification(
    userId: string,
    templateId: string,
    customData?: Partial<Notification>
  ): Promise<Notification> {
    const template = getTemplateById(templateId);
    if (!template) {
      throw new Error(`Template not found: ${templateId}`);
    }

    const id = Math.random().toString(36).substr(2, 9);
    const notification: Notification = {
      ...template,
      id,
      timestamp: Date.now(),
      read: false,
      dismissed: false,
      ...customData,
    };

    // Store notification
    this.notifications.set(id, notification);

    // Store user notification
    if (!this.userNotifications.has(userId)) {
      this.userNotifications.set(userId, []);
    }
    this.userNotifications.get(userId)!.push(notification);

    // TODO: Persist to database
    // TODO: Send to WebSocket/real-time service
    // TODO: Send email if enabled
    // TODO: Send SMS if enabled

    return notification;
  }

  /**
   * Get notifications for user
   */
  public getUserNotifications(userId: string, limit: number = 50): Notification[] {
    const notifications = this.userNotifications.get(userId) || [];
    return notifications.slice(0, limit);
  }

  /**
   * Get unread notifications for user
   */
  public getUnreadNotifications(userId: string): Notification[] {
    const notifications = this.userNotifications.get(userId) || [];
    return notifications.filter((n) => !n.read);
  }

  /**
   * Mark notification as read
   */
  public markAsRead(notificationId: string): void {
    const notification = this.notifications.get(notificationId);
    if (notification) {
      notification.read = true;
      // TODO: Persist to database
    }
  }

  /**
   * Mark all notifications as read for user
   */
  public markAllAsRead(userId: string): void {
    const notifications = this.userNotifications.get(userId) || [];
    notifications.forEach((n) => {
      n.read = true;
    });
    // TODO: Persist to database
  }

  /**
   * Delete notification
   */
  public deleteNotification(notificationId: string): void {
    this.notifications.delete(notificationId);
    // TODO: Persist to database
  }

  /**
   * Delete all notifications for user
   */
  public deleteAllNotifications(userId: string): void {
    const notifications = this.userNotifications.get(userId) || [];
    notifications.forEach((n) => {
      this.notifications.delete(n.id);
    });
    this.userNotifications.set(userId, []);
    // TODO: Persist to database
  }

  /**
   * Filter notifications
   */
  public filterNotifications(
    userId: string,
    trigger?: NotificationTrigger,
    type?: NotificationType
  ): Notification[] {
    const notifications = this.userNotifications.get(userId) || [];
    return notifications.filter((n) => {
      if (trigger && n.trigger !== trigger) return false;
      if (type && n.type !== type) return false;
      return true;
    });
  }

  /**
   * Get notification statistics
   */
  public getStatistics(userId: string): {
    total: number;
    unread: number;
    byType: Record<NotificationType, number>;
    byTrigger: Record<NotificationTrigger, number>;
  } {
    const notifications = this.userNotifications.get(userId) || [];

    const stats = {
      total: notifications.length,
      unread: notifications.filter((n) => !n.read).length,
      byType: {
        success: 0,
        error: 0,
        warning: 0,
        info: 0,
        alert: 0,
      } as Record<NotificationType, number>,
      byTrigger: {
        user_action: 0,
        system_event: 0,
        agent_activity: 0,
        trading_alert: 0,
        vault_event: 0,
        sync_update: 0,
      } as Record<NotificationTrigger, number>,
    };

    notifications.forEach((n) => {
      stats.byType[n.type]++;
      stats.byTrigger[n.trigger]++;
    });

    return stats;
  }

  /**
   * Schedule notification
   */
  public scheduleNotification(
    userId: string,
    templateId: string,
    delayMs: number,
    customData?: Partial<Notification>
  ): string {
    const timeoutId = setTimeout(() => {
      this.createNotification(userId, templateId, customData).catch(console.error);
    }, delayMs);

    return timeoutId.toString();
  }

  /**
   * Cancel scheduled notification
   */
  public cancelScheduledNotification(timeoutId: string): void {
    clearTimeout(parseInt(timeoutId));
  }

  /**
   * Send bulk notifications
   */
  public async sendBulkNotifications(
    userIds: string[],
    templateId: string,
    customData?: Partial<Notification>
  ): Promise<Notification[]> {
    const notifications: Notification[] = [];

    for (const userId of userIds) {
      try {
        const notification = await this.createNotification(userId, templateId, customData);
        notifications.push(notification);
      } catch (error) {
        console.error(`Failed to send notification to user ${userId}:`, error);
      }
    }

    return notifications;
  }

  /**
   * Get notification by ID
   */
  public getNotificationById(notificationId: string): Notification | undefined {
    return this.notifications.get(notificationId);
  }

  /**
   * Clear old notifications (older than days)
   */
  public clearOldNotifications(userId: string, days: number = 30): number {
    const notifications = this.userNotifications.get(userId) || [];
    const cutoffTime = Date.now() - days * 24 * 60 * 60 * 1000;

    const oldNotifications = notifications.filter((n) => n.timestamp < cutoffTime);
    const newNotifications = notifications.filter((n) => n.timestamp >= cutoffTime);

    oldNotifications.forEach((n) => {
      this.notifications.delete(n.id);
    });

    this.userNotifications.set(userId, newNotifications);

    // TODO: Persist to database

    return oldNotifications.length;
  }

  /**
   * Export notifications
   */
  public exportNotifications(userId: string): string {
    const notifications = this.userNotifications.get(userId) || [];
    return JSON.stringify(notifications, null, 2);
  }

  /**
   * Import notifications
   */
  public importNotifications(userId: string, json: string): number {
    try {
      const notifications = JSON.parse(json) as Notification[];

      if (!this.userNotifications.has(userId)) {
        this.userNotifications.set(userId, []);
      }

      notifications.forEach((n) => {
        this.notifications.set(n.id, n);
        this.userNotifications.get(userId)!.push(n);
      });

      // TODO: Persist to database

      return notifications.length;
    } catch (error) {
      console.error('Failed to import notifications:', error);
      return 0;
    }
  }
}

/**
 * Helper function to create notification
 */
export async function createNotification(
  userId: string,
  templateId: string,
  customData?: Partial<Notification>
): Promise<Notification> {
  const service = NotificationService.getInstance();
  return service.createNotification(userId, templateId, customData);
}

/**
 * Helper function to get user notifications
 */
export function getUserNotifications(userId: string, limit?: number): Notification[] {
  const service = NotificationService.getInstance();
  return service.getUserNotifications(userId, limit);
}

/**
 * Helper function to mark as read
 */
export function markNotificationAsRead(notificationId: string): void {
  const service = NotificationService.getInstance();
  service.markAsRead(notificationId);
}

export default NotificationService;

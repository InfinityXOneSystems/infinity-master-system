// Custom Notification System
// Infinity Symbol Design with Electric Deep Blue & Neon Green Gradient

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  X,
  CheckCircle2,
  AlertCircle,
  Info,
  Zap,
  Volume2,
  VolumeX,
  Settings,
  Trash2,
  Filter,
  Clock,
} from 'lucide-react';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export type NotificationType = 'success' | 'error' | 'warning' | 'info' | 'alert';
export type NotificationTrigger =
  | 'user_action'
  | 'system_event'
  | 'agent_activity'
  | 'trading_alert'
  | 'vault_event'
  | 'sync_update';

export interface NotificationTemplate {
  id: string;
  name: string;
  title: string;
  message: string;
  type: NotificationType;
  trigger: NotificationTrigger;
  icon?: React.ReactNode;
  sound?: boolean;
  desktop?: boolean;
  duration?: number;
}

export interface Notification extends NotificationTemplate {
  timestamp: number;
  read: boolean;
  dismissed: boolean;
  id: string;
}

export interface NotificationPreferences {
  soundEnabled: boolean;
  desktopEnabled: boolean;
  showHistory: boolean;
  autoClose: boolean;
  autoCloseDuration: number;
  enabledTriggers: NotificationTrigger[];
  enabledTypes: NotificationType[];
  scheduleStart?: string;
  scheduleEnd?: string;
}

export interface NotificationContextType {
  notifications: Notification[];
  preferences: NotificationPreferences;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read' | 'dismissed'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  updatePreferences: (preferences: Partial<NotificationPreferences>) => void;
  getNotificationHistory: () => Notification[];
  filterNotifications: (trigger?: NotificationTrigger, type?: NotificationType) => Notification[];
}

// ============================================================================
// CONTEXT
// ============================================================================

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider');
  }
  return context;
};

// ============================================================================
// NOTIFICATION PROVIDER
// ============================================================================

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    soundEnabled: true,
    desktopEnabled: true,
    showHistory: true,
    autoClose: true,
    autoCloseDuration: 5000,
    enabledTriggers: ['user_action', 'system_event', 'agent_activity', 'trading_alert', 'vault_event', 'sync_update'],
    enabledTypes: ['success', 'error', 'warning', 'info', 'alert'],
  });

  // Add notification
  const addNotification = useCallback(
    (notification: Omit<Notification, 'id' | 'timestamp' | 'read' | 'dismissed'>) => {
      // Check if notification should be shown based on preferences
      if (!preferences.enabledTriggers.includes(notification.trigger)) return;
      if (!preferences.enabledTypes.includes(notification.type)) return;

      const id = Math.random().toString(36).substr(2, 9);
      const newNotification: Notification = {
        ...notification,
        id,
        timestamp: Date.now(),
        read: false,
        dismissed: false,
      };

      setNotifications((prev) => [newNotification, ...prev]);

      // Play sound if enabled
      if (preferences.soundEnabled && notification.sound !== false) {
        playNotificationSound();
      }

      // Show desktop notification if enabled
      if (preferences.desktopEnabled && notification.desktop !== false) {
        showDesktopNotification(notification.title, notification.message);
      }

      // Auto-close notification
      if (preferences.autoClose) {
        setTimeout(() => {
          removeNotification(id);
        }, notification.duration || preferences.autoCloseDuration);
      }
    },
    [preferences]
  );

  // Remove notification
  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // Clear all notifications
  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Mark as read
  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  // Mark all as read
  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  // Update preferences
  const updatePreferences = useCallback((newPreferences: Partial<NotificationPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...newPreferences }));
    localStorage.setItem('notificationPreferences', JSON.stringify({ ...preferences, ...newPreferences }));
  }, [preferences]);

  // Get notification history
  const getNotificationHistory = useCallback(() => {
    return notifications.filter((n) => n.dismissed === false);
  }, [notifications]);

  // Filter notifications
  const filterNotifications = useCallback(
    (trigger?: NotificationTrigger, type?: NotificationType) => {
      return notifications.filter((n) => {
        if (trigger && n.trigger !== trigger) return false;
        if (type && n.type !== type) return false;
        return true;
      });
    },
    [notifications]
  );

  // Load preferences from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('notificationPreferences');
    if (saved) {
      try {
        setPreferences(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load notification preferences:', e);
      }
    }
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        preferences,
        addNotification,
        removeNotification,
        clearNotifications,
        markAsRead,
        markAllAsRead,
        updatePreferences,
        getNotificationHistory,
        filterNotifications,
      }}
    >
      {children}
      <NotificationDisplay />
      <NotificationCenter />
    </NotificationContext.Provider>
  );
};

// ============================================================================
// NOTIFICATION DISPLAY (TOP CENTER + BOTTOM RIGHT)
// ============================================================================

const NotificationDisplay: React.FC = () => {
  const { notifications } = useNotification();

  // Top center notifications
  const topNotifications = notifications.slice(0, 3);

  // Bottom right notifications
  const bottomNotifications = notifications.slice(3, 6);

  return (
    <>
      {/* Top Center - Infinity Symbol Design */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
        <AnimatePresence>
          {topNotifications.map((notification) => (
            <NotificationToast key={notification.id} notification={notification} position="top" />
          ))}
        </AnimatePresence>
      </div>

      {/* Bottom Right */}
      <div className="fixed bottom-8 right-8 z-50 pointer-events-none space-y-4">
        <AnimatePresence>
          {bottomNotifications.map((notification) => (
            <NotificationToast key={notification.id} notification={notification} position="bottom" />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
};

// ============================================================================
// NOTIFICATION TOAST COMPONENT
// ============================================================================

interface NotificationToastProps {
  notification: Notification;
  position: 'top' | 'bottom';
}

const NotificationToast: React.FC<NotificationToastProps> = ({ notification, position }) => {
  const { removeNotification, markAsRead } = useNotification();

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle2 size={20} className="text-green-400" />;
      case 'error':
        return <AlertCircle size={20} className="text-red-400" />;
      case 'warning':
        return <AlertCircle size={20} className="text-yellow-400" />;
      case 'alert':
        return <Zap size={20} className="text-cyan-400" />;
      default:
        return <Info size={20} className="text-blue-400" />;
    }
  };

  const getGradient = () => {
    return 'from-blue-900/80 via-blue-800/80 to-emerald-900/80';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: position === 'top' ? -20 : 20, x: 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: position === 'top' ? -20 : 20, x: 100 }}
      transition={{ duration: 0.3 }}
      className="pointer-events-auto mb-4"
    >
      {/* Infinity Symbol Background */}
      <div className="relative">
        {/* Animated infinity symbol */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M 30 50 Q 50 30 70 50 T 110 50"
            stroke="url(#infinityGradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <defs>
            <linearGradient id="infinityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0066FF" />
              <stop offset="100%" stopColor="#39FF14" />
            </linearGradient>
          </defs>
        </svg>

        {/* Notification Card */}
        <div
          className={`relative backdrop-blur-xl bg-gradient-to-r ${getGradient()} border border-cyan-500/30 rounded-xl p-4 shadow-2xl shadow-cyan-500/20 max-w-sm`}
        >
          {/* Neon Glow Effect */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/0 via-emerald-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Content */}
          <div className="relative flex items-start gap-4">
            {/* Icon */}
            <div className="flex-shrink-0 mt-1">{getIcon()}</div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold text-sm">{notification.title}</h3>
              <p className="text-slate-300 text-xs mt-1 line-clamp-2">{notification.message}</p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => removeNotification(notification.id)}
              className="flex-shrink-0 text-slate-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Progress Bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400"
            initial={{ width: '100%' }}
            animate={{ width: '0%' }}
            transition={{ duration: 5 }}
            onAnimationComplete={() => removeNotification(notification.id)}
          />
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// NOTIFICATION CENTER
// ============================================================================

const NotificationCenter: React.FC = () => {
  const { notifications, preferences, markAllAsRead, clearNotifications, updatePreferences } =
    useNotification();
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [filterTrigger, setFilterTrigger] = useState<NotificationTrigger | undefined>();
  const [filterType, setFilterType] = useState<NotificationType | undefined>();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const triggers: NotificationTrigger[] = [
    'user_action',
    'system_event',
    'agent_activity',
    'trading_alert',
    'vault_event',
    'sync_update',
  ];

  const types: NotificationType[] = ['success', 'error', 'warning', 'info', 'alert'];

  return (
    <>
      {/* Notification Bell Icon */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-8 right-8 z-40 relative p-3 rounded-full bg-gradient-to-br from-blue-900/50 to-emerald-900/50 border border-cyan-500/30 hover:border-cyan-400/50 transition-all backdrop-blur-xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Bell size={24} className="text-cyan-400" />
        {unreadCount > 0 && (
          <motion.div
            className="absolute top-0 right-0 w-6 h-6 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold border border-red-400"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.div>
        )}
      </motion.button>

      {/* Notification Center Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 h-screen w-96 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-l border-cyan-500/30 z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-cyan-500/20">
              <div>
                <h2 className="text-white font-bold text-lg">Notifications</h2>
                <p className="text-slate-400 text-xs">{unreadCount} unread</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Toolbar */}
            <div className="flex items-center gap-2 p-4 border-b border-cyan-500/20">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 text-sm transition-colors"
              >
                <Settings size={16} />
                Settings
              </button>
              <button
                onClick={() => markAllAsRead()}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 text-sm transition-colors"
              >
                <CheckCircle2 size={16} />
                Mark All
              </button>
              <button
                onClick={() => clearNotifications()}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-900/30 hover:bg-red-800/30 text-red-400 text-sm transition-colors"
              >
                <Trash2 size={16} />
                Clear
              </button>
            </div>

            {/* Settings Panel */}
            {showSettings && (
              <NotificationSettingsPanel preferences={preferences} updatePreferences={updatePreferences} />
            )}

            {/* Filter Panel */}
            <div className="flex items-center gap-2 p-4 border-b border-cyan-500/20 overflow-x-auto">
              <Filter size={16} className="text-slate-400 flex-shrink-0" />
              <button
                onClick={() => {
                  setFilterTrigger(undefined);
                  setFilterType(undefined);
                }}
                className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                  !filterTrigger && !filterType
                    ? 'bg-cyan-500/30 text-cyan-300'
                    : 'bg-slate-700/50 text-slate-400 hover:text-white'
                }`}
              >
                All
              </button>
              {triggers.map((trigger) => (
                <button
                  key={trigger}
                  onClick={() => setFilterTrigger(filterTrigger === trigger ? undefined : trigger)}
                  className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                    filterTrigger === trigger
                      ? 'bg-cyan-500/30 text-cyan-300'
                      : 'bg-slate-700/50 text-slate-400 hover:text-white'
                  }`}
                >
                  {trigger.replace('_', ' ')}
                </button>
              ))}
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                  <Bell size={48} className="opacity-20 mb-4" />
                  <p>No notifications</p>
                </div>
              ) : (
                <div className="space-y-2 p-4">
                  {notifications.map((notification) => (
                    <NotificationItem key={notification.id} notification={notification} />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}
    </>
  );
};

// ============================================================================
// NOTIFICATION ITEM
// ============================================================================

const NotificationItem: React.FC<{ notification: Notification }> = ({ notification }) => {
  const { removeNotification, markAsRead } = useNotification();

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle2 size={16} className="text-green-400" />;
      case 'error':
        return <AlertCircle size={16} className="text-red-400" />;
      case 'warning':
        return <AlertCircle size={16} className="text-yellow-400" />;
      case 'alert':
        return <Zap size={16} className="text-cyan-400" />;
      default:
        return <Info size={16} className="text-blue-400" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      onClick={() => markAsRead(notification.id)}
      className={`p-3 rounded-lg border transition-all cursor-pointer ${
        notification.read
          ? 'bg-slate-800/30 border-slate-700/30'
          : 'bg-slate-700/50 border-cyan-500/30 hover:border-cyan-400/50'
      }`}
    >
      <div className="flex items-start gap-3">
        {getIcon()}
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-semibold text-sm">{notification.title}</h4>
          <p className="text-slate-400 text-xs mt-1 line-clamp-2">{notification.message}</p>
          <p className="text-slate-500 text-xs mt-2">
            {new Date(notification.timestamp).toLocaleTimeString()}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            removeNotification(notification.id);
          }}
          className="text-slate-400 hover:text-white transition-colors flex-shrink-0"
        >
          <X size={14} />
        </button>
      </div>
    </motion.div>
  );
};

// ============================================================================
// NOTIFICATION SETTINGS PANEL
// ============================================================================

interface NotificationSettingsPanelProps {
  preferences: NotificationPreferences;
  updatePreferences: (preferences: Partial<NotificationPreferences>) => void;
}

const NotificationSettingsPanel: React.FC<NotificationSettingsPanelProps> = ({
  preferences,
  updatePreferences,
}) => {
  return (
    <div className="p-4 border-b border-cyan-500/20 space-y-4">
      {/* Sound Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-slate-300 text-sm flex items-center gap-2">
          {preferences.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          Sound
        </label>
        <button
          onClick={() => updatePreferences({ soundEnabled: !preferences.soundEnabled })}
          className={`w-10 h-6 rounded-full transition-colors ${
            preferences.soundEnabled ? 'bg-cyan-500/50' : 'bg-slate-700/50'
          }`}
        />
      </div>

      {/* Desktop Notifications Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-slate-300 text-sm">Desktop Notifications</label>
        <button
          onClick={() => updatePreferences({ desktopEnabled: !preferences.desktopEnabled })}
          className={`w-10 h-6 rounded-full transition-colors ${
            preferences.desktopEnabled ? 'bg-cyan-500/50' : 'bg-slate-700/50'
          }`}
        />
      </div>

      {/* Auto Close Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-slate-300 text-sm flex items-center gap-2">
          <Clock size={16} />
          Auto Close
        </label>
        <button
          onClick={() => updatePreferences({ autoClose: !preferences.autoClose })}
          className={`w-10 h-6 rounded-full transition-colors ${
            preferences.autoClose ? 'bg-cyan-500/50' : 'bg-slate-700/50'
          }`}
        />
      </div>

      {/* Auto Close Duration */}
      {preferences.autoClose && (
        <div className="flex items-center gap-2">
          <label className="text-slate-300 text-sm">Duration (ms):</label>
          <input
            type="number"
            value={preferences.autoCloseDuration}
            onChange={(e) => updatePreferences({ autoCloseDuration: parseInt(e.target.value) })}
            className="w-20 px-2 py-1 bg-slate-700/50 border border-slate-600 rounded text-white text-sm"
          />
        </div>
      )}
    </div>
  );
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function playNotificationSound() {
  // Create a simple beep sound using Web Audio API
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = 800;
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}

function showDesktopNotification(title: string, message: string) {
  if ('Notification' in window) {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body: message,
        icon: '/logo.png',
        badge: '/logo.png',
      });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then((permission) => {
        if (permission === 'granted') {
          new Notification(title, {
            body: message,
            icon: '/logo.png',
            badge: '/logo.png',
          });
        }
      });
    }
  }
}

export default NotificationProvider;

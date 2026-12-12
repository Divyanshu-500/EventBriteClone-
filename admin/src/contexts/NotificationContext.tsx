import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { AppNotification, NotificationType } from '../components/NotificationBell';

interface NotificationContextProps {
  notifications: AppNotification[];
  addNotification: (message: string, type: NotificationType, link: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  unreadCount: number;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize from localStorage if available, otherwise start empty
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('admin_notifications_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Immediately trim any bloated old localStorage data down to 5
          return parsed.slice(0, 5);
        }
      } catch (err) {
        console.error('Failed to parse notifications from local storage', err);
      }
    }
    return [];
  });

  // Sync to localStorage whenever notifications array changes
  useEffect(() => {
    localStorage.setItem('admin_notifications_v2', JSON.stringify(notifications));
  }, [notifications]);

  const addNotification = (message: string, type: NotificationType, link: string) => {
    // Only add if it's a real event (driven by actual app actions)
    const newNotification: AppNotification = {
      id: Date.now().toString(),
      message,
      type,
      time: 'Just now', // Fallback for components un-updated
      createdAt: Date.now(),
      isRead: false,
      link,
    };
    
    setNotifications((prev) => {
      let filtered = prev;
      // If it's an event moderation notification, remove older notifications for the same event
      const eventMatch = message.match(/Event (?:approved|rejected): (.*)/);
      if (eventMatch) {
        const eventName = eventMatch[1];
        filtered = prev.filter(n => !n.message.includes(eventName));
      } else {
        filtered = prev.filter(n => n.message !== message);
      }
      
      // Keep only the 5 most recent unique notifications
      return [newNotification, ...filtered].slice(0, 5);
    });
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAsRead,
        markAllAsRead,
        unreadCount,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

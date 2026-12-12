import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { User, EbNotification } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  savedEvents: string[];
  toggleSaveEvent: (eventId: string) => void;
  notifications: EbNotification[];
  addNotification: (title: string, message: string, type?: 'info' | 'success' | 'warning') => void;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
  forgotPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  role: 'organizer',
  savedEvents: ['1', '3', '5'],
  phone: '+1 234 567 890',
  bio: 'Event lover and organizer of tech meetups.',
};

const defaultNotifications: EbNotification[] = [
  { id: '1', title: 'Welcome!', message: 'Thanks for joining Eventbrite!', timestamp: '2 mins ago', read: false, type: 'success' },
  { id: '2', title: 'New Event', message: 'A new tech event is happening in your area.', timestamp: '1 hour ago', read: false, type: 'info' },
  { id: '3', title: 'Reminder', message: 'Don\'t forget about your upcoming event tomorrow!', timestamp: '3 hours ago', read: true, type: 'warning' },
  { id: '4', title: 'Order Confirmed', message: 'Your tickets for "React Advanced Workshop" are ready!', timestamp: '5 hours ago', read: false, type: 'success' },
  { id: '5', title: 'Price Drop', message: 'An event on your watch list is now 20% off.', timestamp: '1 day ago', read: true, type: 'info' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('eb_user');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [savedEvents, setSavedEvents] = useState<string[]>(() => {
    const saved = localStorage.getItem('eb_saved_events');
    try {
      return saved ? JSON.parse(saved) : ['1', '3'];
    } catch {
      return ['1', '3'];
    }
  });

  const [notifications, setNotifications] = useState<EbNotification[]>(() => {
    const saved = localStorage.getItem('eb_notifications');
    try {
      return saved ? JSON.parse(saved) : defaultNotifications;
    } catch {
      return defaultNotifications;
    }
  });

  useEffect(() => {
    localStorage.setItem('eb_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('eb_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('eb_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('eb_saved_events', JSON.stringify(savedEvents));
  }, [savedEvents]);

  const login = useCallback(async (email: string, _password: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const loggedInUser = { ...mockUser, email };
    setUser(loggedInUser);
    // Merge or reset saved events on login if needed, for now just keep current or set defaults
    if (savedEvents.length === 0) setSavedEvents(['1', '3']);
  }, [savedEvents]);

  const signup = useCallback(async (name: string, email: string, _password: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const newUser = { ...mockUser, name, email };
    setUser(newUser);
    setSavedEvents([]);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setSavedEvents([]);
    localStorage.removeItem('eb_user');
    localStorage.removeItem('eb_saved_events');
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser((prev: User | null) => prev ? { ...prev, ...updates } : null);
  }, []);

  const toggleSaveEvent = useCallback((eventId: string) => {
    setSavedEvents((prev: string[]) =>
      prev.includes(eventId) ? prev.filter((id: string) => id !== eventId) : [eventId, ...prev]
    );
  }, []);

  const addNotification = useCallback((title: string, message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const newNotif: EbNotification = {
      id: Math.random().toString(36).substring(2, 9),
      title,
      message,
      timestamp: 'Just now',
      read: false,
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  }, []);

  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications((prev: EbNotification[]) => prev.map((n: EbNotification) => n.id === id ? { ...n, read: true } : n));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);
  
  const forgotPassword = useCallback(async (email: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log(`Password reset email sent to: ${email}`);
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
      updateUser,
      savedEvents,
      toggleSaveEvent,
      notifications,
      addNotification,
      markNotificationAsRead,
      clearNotifications,
      forgotPassword
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

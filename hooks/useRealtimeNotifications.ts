'use client';

import { useState, useCallback } from 'react';
import { useSocketEvent } from './useSocket';

export interface RealtimeNotification {
  id: string;
  type: 'new-job' | 'recruiter' | 'application' | 'update';
  title: string;
  message: string;
  data?: any;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

const DEFAULT_NOTIFICATIONS: RealtimeNotification[] = [
  {
    id: 'sample-1',
    type: 'new-job',
    title: 'New role posted',
    message: 'A Senior React Engineer position has just been added to the board.',
    timestamp: new Date(Date.now() - 1000 * 60 * 7).toISOString(),
    read: false,
  },
  {
    id: 'sample-2',
    type: 'recruiter',
    title: 'Recruiter reached out',
    message: 'A hiring manager wants to review your profile for a new opportunity.',
    timestamp: new Date(Date.now() - 1000 * 60 * 22).toISOString(),
    read: false,
  },
  {
    id: 'sample-3',
    type: 'application',
    title: 'Application progress update',
    message: 'Your application advanced to the interview stage.',
    timestamp: new Date(Date.now() - 1000 * 60 * 48).toISOString(),
    read: false,
  },
  {
    id: 'sample-4',
    type: 'update',
    title: 'Weekly hiring summary',
    message: 'Top jobs and trends are ready for you in the dashboard.',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    read: true,
  },
];

export function useRealtimeNotifications() {
  const [notifications, setNotifications] = useState<RealtimeNotification[]>(DEFAULT_NOTIFICATIONS);
  const [unreadCount, setUnreadCount] = useState(
    DEFAULT_NOTIFICATIONS.filter((notification) => !notification.read).length
  );

  const handleNotification = useCallback((data: RealtimeNotification) => {
    console.log('[v0] Notification received:', data.title);
    setNotifications((prev) => [data, ...prev].slice(0, 50));
    setUnreadCount((prev) => prev + 1);
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
  }, []);

  const clearNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
    setUnreadCount(0);
  }, []);

  useSocketEvent('notification', handleNotification);

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotification,
    clearAll,
  };
}

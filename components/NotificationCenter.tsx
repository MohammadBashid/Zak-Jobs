'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle,
  AlertCircle,
  Info,
  Briefcase,
  MessageSquare,
  CheckCheck,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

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

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications?: RealtimeNotification[];
  unreadCount?: number;
  markAsRead?: (id: string) => void;
  markAllAsRead?: () => void;
  clearNotification?: (id: string) => void;
  clearAll?: () => void;
}

export default function NotificationCenter({
  isOpen,
  onClose,
  notifications = [],
  unreadCount = 0,
  markAsRead = () => {},
  markAllAsRead = () => {},
  clearNotification = () => {},
  clearAll = () => {},
}: NotificationCenterProps) {

  const getIcon = (type: string) => {
    switch (type) {
      case 'new-job':
        return <Briefcase className="w-5 h-5 text-primary" />;
      case 'recruiter':
        return <MessageSquare className="w-5 h-5 text-slate-700" />;
      case 'application':
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'update':
        return <Info className="w-5 h-5 text-primary" />;
      default:
        return <AlertCircle className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-background z-50 shadow-xl flex flex-col"
          >
            {/* Header */}
            <div className="bg-background border-b border-border p-6">
              <div className="flex justify-between items-center mb-4 gap-4">
                <div>
                  <h2 className="text-2xl font-bold">Notifications</h2>
                  <p className="text-sm text-muted-foreground">Stay up to date with live alerts.</p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClose}
                    className="p-2 hover:bg-slate-100 rounded-lg transition"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {unreadCount > 0 && (
                <motion.div
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-muted-foreground">
                    {unreadCount} unread
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={markAllAsRead}
                    className="text-xs"
                  >
                    <CheckCheck className="w-3 h-3 mr-1" />
                    Mark all as read
                  </Button>
                </motion.div>
              )}
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {notifications.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full p-6 text-center"
                  >
                    <AlertCircle className="w-12 h-12 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground">No notifications yet</p>
                  </motion.div>
                ) : (
                  notifications.map((notification) => (
                    <motion.div
                      key={notification.id}
                      layout
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 20, opacity: 0 }}
                      onClick={() => {
                        if (!notification.read) {
                          markAsRead(notification.id);
                        }
                      }}
                      className={`border-b border-border p-4 cursor-pointer transition hover:bg-slate-50 group ${
                        !notification.read ? 'bg-accent/10' : ''
                      }`}
                    >
                      <div className="flex gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground">
                            {notification.title}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {formatDistanceToNow(new Date(notification.timestamp), {
                              addSuffix: true,
                            })}
                          </p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            clearNotification(notification.id);
                          }}
                          className="p-2 hover:bg-destructive/20 rounded-lg transition opacity-0 group-hover:opacity-100"
                        >
                          <X className="w-4 h-4 text-destructive" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="border-t border-border p-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearAll}
                  className="w-full"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

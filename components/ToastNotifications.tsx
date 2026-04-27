'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';

export default function ToastNotifications() {
  const { notifications, removeNotification } = useNotification();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <Check className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-primary" />;
    }
  };

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 dark:bg-green-950/30';
      case 'error':
        return 'bg-red-50 dark:bg-red-950/30';
      case 'warning':
        return 'bg-yellow-50 dark:bg-yellow-950/30';
      case 'info':
      default:
        return 'bg-primary/10 dark:bg-slate-800';
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-green-200 dark:border-green-800/50';
      case 'error':
        return 'border-red-200 dark:border-red-800/50';
      case 'warning':
        return 'border-yellow-200 dark:border-yellow-800/50';
      case 'info':
      default:
        return 'border-primary/20 dark:border-slate-600';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 pointer-events-none space-y-3">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            layout
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -20, x: 20 }}
            transition={{ type: 'spring', damping: 15 }}
            className="pointer-events-auto"
          >
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${getBackgroundColor(
                notification.type
              )} ${getBorderColor(notification.type)} shadow-lg`}
            >
              {getIcon(notification.type)}
              <span className="text-sm font-medium text-foreground">
                {notification.message}
              </span>
              <button
                onClick={() => removeNotification(notification.id)}
                className="ml-2 p-1 hover:bg-white/20 rounded transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

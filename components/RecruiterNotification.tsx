'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface RecruiterNotificationProps {
  recruiter: {
    name: string;
    company: string;
    message: string;
  };
  onClose: () => void;
}

export default function RecruiterNotification({
  recruiter,
  onClose,
}: RecruiterNotificationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className="fixed bottom-4 right-4 max-w-sm bg-white dark:bg-card border border-border rounded-lg shadow-xl overflow-hidden z-40"
    >
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white flex justify-between items-start">
        <div className="flex items-center gap-3">
          <MessageSquare className="w-5 h-5" />
          <div>
            <p className="font-bold">{recruiter.name}</p>
            <p className="text-sm opacity-90">{recruiter.company}</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="p-1 hover:bg-white/20 rounded-lg transition"
        >
          <X className="w-4 h-4" />
        </motion.button>
      </div>

      <div className="p-4">
        <p className="text-foreground text-sm mb-4">{recruiter.message}</p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={onClose}>
            Dismiss
          </Button>
          <Button size="sm">Reply</Button>
        </div>
      </div>
    </motion.div>
  );
}

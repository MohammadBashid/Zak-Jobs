'use client';

import { motion } from 'framer-motion';
import { Users } from 'lucide-react';

interface LiveViewersProps {
  count: number;
  animated?: boolean;
}

export default function LiveViewers({ count, animated = true }: LiveViewersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="inline-flex items-center gap-2 px-3 py-2 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800/50 rounded-lg"
    >
      <div className="relative flex items-center">
        {animated && (
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-green-500 rounded-full opacity-30"
          />
        )}
        <motion.div
          animate={animated ? { scale: [1, 1.1, 1] } : {}}
          transition={animated ? { repeat: Infinity, duration: 2 } : {}}
          className="relative w-2 h-2 bg-green-500 rounded-full"
        />
      </div>
      <Users className="w-4 h-4 text-green-600 dark:text-green-400" />
      <span className="text-sm font-semibold text-green-900 dark:text-green-100">
        {count} viewing now
      </span>
    </motion.div>
  );
}

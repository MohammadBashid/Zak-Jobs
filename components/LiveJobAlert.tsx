'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Zap } from 'lucide-react';

interface LiveJobAlertProps {
  newJobsCount: number;
  loadNewJobs: () => void;
}

export default function LiveJobAlert({ newJobsCount, loadNewJobs }: LiveJobAlertProps) {
  if (newJobsCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        className="relative mb-6"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-200/40 to-teal-200/30 rounded-lg blur" />

        <div className="relative bg-gradient-to-r from-slate-50 to-cyan-50 dark:from-slate-900/80 dark:to-cyan-950/30 border border-slate-200 dark:border-slate-700 rounded-lg p-4 flex items-center justify-between group hover:shadow-md transition">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="p-2 bg-accent/20 rounded-lg"
            >
              <Zap className="w-5 h-5 text-accent" />
            </motion.div>

            <div>
              <p className="font-semibold text-foreground">
                {newJobsCount} new job{newJobsCount !== 1 ? 's' : ''} just posted!
              </p>
              <p className="text-sm text-muted-foreground">
                Check out the latest opportunities
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={loadNewJobs}
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            View Now
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

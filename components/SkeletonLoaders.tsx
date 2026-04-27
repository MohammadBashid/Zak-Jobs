'use client';

import { motion } from 'framer-motion';

const pulse = {
  animate: {
    opacity: [0.5, 1, 0.5],
  },
  transition: {
    repeat: Infinity,
    duration: 1.5,
    ease: 'easeInOut',
  },
};

export function JobCardSkeleton() {
  return (
    <motion.div className="bg-card border border-border rounded-xl p-6" variants={pulse} animate="animate">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="h-6 bg-muted rounded w-3/4 mb-2" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
        <div className="w-10 h-10 bg-muted rounded-lg" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="h-4 bg-muted rounded" />
        <div className="h-4 bg-muted rounded" />
        <div className="h-4 bg-muted rounded" />
        <div className="h-4 bg-muted rounded" />
      </div>

      <div className="pt-4 border-t border-border flex gap-2">
        <div className="h-9 bg-muted rounded flex-1" />
        <div className="h-9 bg-muted rounded flex-1" />
      </div>
    </motion.div>
  );
}

export function JobDetailSkeleton() {
  return (
    <motion.div className="space-y-6" variants={pulse} animate="animate">
      {/* Header */}
      <div>
        <div className="h-10 bg-muted rounded w-3/4 mb-4" />
        <div className="h-5 bg-muted rounded w-1/2 mb-2" />
        <div className="h-5 bg-muted rounded w-2/3" />
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="h-20 bg-muted rounded" />
        <div className="h-20 bg-muted rounded" />
        <div className="h-20 bg-muted rounded" />
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div className="h-4 bg-muted rounded" />
        <div className="h-4 bg-muted rounded" />
        <div className="h-4 bg-muted rounded w-5/6" />
      </div>

      {/* Button */}
      <div className="h-11 bg-muted rounded w-1/3" />
    </motion.div>
  );
}

export function FilterSkeleton() {
  return (
    <motion.div className="space-y-6" variants={pulse} animate="animate">
      {/* Header */}
      <div className="h-6 bg-muted rounded w-1/3" />

      {/* Filters */}
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 bg-muted rounded w-1/2" />
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded" />
            <div className="h-4 bg-muted rounded" />
            <div className="h-4 bg-muted rounded" />
          </div>
        </div>
      ))}
    </motion.div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Badge } from 'lucide-react';

interface Trend {
  skill: string;
  count: number;
  growth: number;
}

interface JobTrendsProps {
  trends?: Trend[];
}

const defaultTrends: Trend[] = [
  { skill: 'React', count: 1250, growth: 12 },
  { skill: 'TypeScript', count: 980, growth: 18 },
  { skill: 'Next.js', count: 850, growth: 25 },
  { skill: 'Python', count: 720, growth: 8 },
  { skill: 'Node.js', count: 890, growth: 15 },
];

export default function JobTrends({ trends = defaultTrends }: JobTrendsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-lg p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold">Trending Skills</h3>
      </div>

      <div className="space-y-4">
        {trends.map((trend, index) => (
          <motion.div
            key={trend.skill}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Badge className="w-4 h-4 text-primary" />
                <span className="font-medium text-foreground">{trend.skill}</span>
              </div>
              <motion.span
                className="text-xs font-bold text-primary px-2 py-1 bg-accent/10 rounded-full"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                +{trend.growth}%
              </motion.span>
            </div>

            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(trend.count / 1250) * 100}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              />
            </div>

            <p className="text-xs text-muted-foreground mt-1">
              {trend.count} job positions
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 pt-4 border-t border-border text-center"
      >
        <p className="text-xs text-muted-foreground">
          Updated 2 minutes ago
        </p>
      </motion.div>
    </motion.div>
  );
}

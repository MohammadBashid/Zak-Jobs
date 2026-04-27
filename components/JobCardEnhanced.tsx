'use client';

import { motion } from 'framer-motion';
import {
  Heart,
  MapPin,
  Briefcase,
  Clock,
  TrendingUp,
  Share2,
  Star,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

interface JobCardData {
  _id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  salary: { min: number; max: number; currency: string };
  jobType: string;
  experienceLevel: string;
  postedAt?: string;
  postedDate?: string;
  skills: string[];
  requirements: string[];
  views: number;
  applicants: number;
  trending?: boolean;
  companyProfile?: {
    logo: string;
    description: string;
    size: string;
    website: string;
    rating: number;
    reviews: number;
  };
}

interface JobCardProps {
  job: JobCardData;
  onSave?: (jobId: string) => void;
  isSaved?: boolean;
}

export default function JobCardEnhanced({
  job,
  onSave,
  isSaved = false,
}: JobCardProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
    hover: {
      y: -4,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      transition: { duration: 0.2 },
    },
  };

  const postedDate = job.postedAt || job.postedDate;
  const timeAgo = postedDate
    ? formatDistanceToNow(new Date(postedDate), { addSuffix: true })
    : '2 days ago';

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-primary-start)]/10 to-[var(--brand-primary-end)]/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-500" />

      <div className="relative bg-card border border-border rounded-xl p-6 hover:border-[var(--brand-primary-end)]/50 transition-colors shadow-soft">
        {job.trending && (
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            className="absolute -top-3 -right-3 bg-[var(--brand-warning)] text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"
          >
            <TrendingUp className="w-3 h-3" />
            Trending
          </motion.div>
        )}

        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary-end)]">
          <span className="rounded-full bg-[var(--brand-primary-start)]/10 px-2 py-1">{job.category}</span>
          {job.trending && <span className="rounded-full bg-[var(--brand-accent)]/10 px-2 py-1">Live</span>}
        </div>

        <div className="flex justify-between items-start mb-4 gap-4">
          <div className="flex-1">
            <Link href={`/jobs/${job._id}`}>
              <h3 className="text-lg font-bold text-foreground hover:text-[var(--brand-primary-end)] transition mb-1">
                {job.title}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground">{job.company}</p>
            {job.companyProfile && (
              <p className="mt-2 text-sm text-muted-foreground flex items-center gap-2">
                <Star className="h-4 w-4 text-[var(--brand-accent)]" />
                {job.companyProfile.rating.toFixed(1)} · {job.companyProfile.size}
              </p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSave?.(job._id)}
            className="p-2 hover:bg-[var(--brand-accent)]/10 rounded-lg transition"
            aria-label={isSaved ? 'Unsave job' : 'Save job'}
          >
            <Heart
              className={`w-5 h-5 transition ${
                isSaved
                  ? 'fill-[var(--brand-error)] text-[var(--brand-error)]'
                  : 'text-muted-foreground hover:text-[var(--brand-error)]'
              }`}
            />
          </motion.button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            {job.location}
          </div>

          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            {job.jobType}
          </div>

          <div className="flex items-center gap-2">
            <span>${job.salary.min / 1000}K - ${job.salary.max / 1000}K</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {timeAgo}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border text-sm text-muted-foreground gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Users className="w-4 h-4" />
            <span>{job.views} views</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-semibold text-foreground">{job.applicants}</span>
            <span>applicants</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-accent rounded-lg transition"
            aria-label="Share job"
          >
            <Share2 className="w-4 h-4 text-muted-foreground" />
          </motion.button>

          <Link href={`/jobs/${job._id}`}>
            <Button size="sm" className="rounded-lg">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

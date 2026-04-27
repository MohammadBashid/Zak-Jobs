'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, MapPin, DollarSign, Briefcase, Loader2 } from 'lucide-react';

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  salary: { min: number; max: number };
  description: string;
  requirements: string[];
  jobType: string;
  experienceLevel: string;
  postedDate: string;
  deadline: string;
  views: number;
  applicants: number;
}

export default function DemoPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('/api/jobs?page=1&limit=10');
        const data = await response.json();
        console.log('[v0] Jobs fetched:', data);
        setJobs(data.jobs || []);
      } catch (error) {
        console.error('[v0] Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleSaveJob = (jobId: string) => {
    setSavedJobs((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-4"
          >
            ZakJobs
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary/80"
          >
            Find your next career opportunity with AI-powered matching
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
            <p className="text-gray-400">Loading jobs...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">No jobs found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, index) => (
              <motion.div
                key={job._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card className="h-full bg-slate-800 border-blue-500/20 hover:border-blue-500/50 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1">
                        <CardTitle className="text-white text-xl mb-1">
                          {job.title}
                        </CardTitle>
                        <p className="text-blue-400 font-semibold text-sm">
                          {job.company}
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSaveJob(job._id)}
                        className={`p-2 rounded-lg transition-all ${
                          savedJobs.has(job._id)
                            ? 'bg-red-500 text-white'
                            : 'bg-slate-700 text-gray-400 hover:bg-red-500/20'
                        }`}
                      >
                        <Heart
                          className="w-5 h-5"
                          fill={savedJobs.has(job._id) ? 'currentColor' : 'none'}
                        />
                      </motion.button>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Meta Info */}
                    <div className="space-y-2 text-sm text-gray-300">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-accent" />
                        <span>
                          ${job.salary.min.toLocaleString()} - $
                          {job.salary.max.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-secondary" />
                        <span>{job.jobType}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-sm line-clamp-2">
                      {job.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2">
                      {job.requirements.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.requirements.length > 3 && (
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20">
                          +{job.requirements.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Stats */}
                    <div className="flex gap-4 text-xs text-gray-400 pt-2 border-t border-slate-700">
                      <span>{job.views} views</span>
                      <span>{job.applicants} applied</span>
                    </div>

                    {/* Action Button */}
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

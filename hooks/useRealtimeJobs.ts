'use client';

import { useState, useCallback } from 'react';
import { useSocketEvent, useSocket } from './useSocket';
import type { Job as BaseJob } from './useJobs';

export type Job = BaseJob & {
  postedAt?: string;
  postedDate?: string;
  isHot?: boolean;
};

export function useRealtimeJobs(initialJobs: Job[] = []) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [newJobsCount, setNewJobsCount] = useState(0);
  const { socket } = useSocket();

  const handleNewJob = useCallback((data: { job: Job; timestamp: string }) => {
    console.log('[v0] New job received:', data.job.title);
    setJobs((prev) => [
      { ...data.job, isHot: true },
      ...prev.slice(0, 19),
    ]);
    setNewJobsCount((prev) => prev + 1);

    // Reset hot badge after 5 seconds
    setTimeout(() => {
      setJobs((prev) =>
        prev.map((j) =>
          j._id === data.job._id ? { ...j, isHot: false } : j
        )
      );
    }, 5000);
  }, []);

  useSocketEvent('new-job', handleNewJob);

  const loadNewJobs = useCallback(() => {
    setNewJobsCount(0);
  }, []);

  return {
    jobs,
    newJobsCount,
    loadNewJobs,
    setJobs,
  };
}

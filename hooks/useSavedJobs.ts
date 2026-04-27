import { useState, useCallback } from 'react';
import type { Job } from './useJobs';

export interface SavedJob {
  _id: string;
  userId: string;
  jobId: Job;
  savedAt: string;
  notes?: string;
}

export const useSavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSavedJobs = useCallback(async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/saved?userId=${userId}`);
      if (!response.ok) throw new Error('Failed to fetch saved jobs');
      const data = await response.json();
      setSavedJobs(data.savedJobs || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch saved jobs');
      setSavedJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveJob = useCallback(async (userId: string, job: Job) => {
    try {
      const response = await fetch('/api/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, jobId: job._id, job }),
      });

      if (!response.ok) throw new Error('Failed to save job');
      // Optimistically update UI
      const newSavedJob: SavedJob = {
        _id: job._id,
        userId,
        jobId: job,
        savedAt: new Date().toISOString(),
      };
      setSavedJobs(prev => [newSavedJob, ...prev]);
      return newSavedJob;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save job');
      return null;
    }
  }, []);

  const removeSavedJob = useCallback(async (userId: string, jobId: string) => {
    try {
      const response = await fetch(`/api/saved`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, jobId }),
      });

      if (!response.ok) throw new Error('Failed to remove saved job');
      setSavedJobs(prev => prev.filter(job => job.jobId._id !== jobId));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove saved job');
      return false;
    }
  }, []);

  return { savedJobs, loading, error, fetchSavedJobs, saveJob, removeSavedJob };
};

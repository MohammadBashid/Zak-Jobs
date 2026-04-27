import { useState, useCallback } from 'react';

export interface ATSResult {
  jobId?: string;
  jobTitle?: string;
  company?: string;
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  feedback: string;
  matchRate: number;
  suggestedKeywords: string[];
  summary: string;
  estimatedReadTime: string;
}

export const useATS = () => {
  const [result, setResult] = useState<ATSResult | null>(null);
  const [comparisons, setComparisons] = useState<ATSResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeResume = useCallback(
    async (
      resumeText: string,
      jobRequirements: string[],
      metadata?: { jobId?: string; jobTitle?: string; company?: string }
    ) => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/resume', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resumeText, jobRequirements, ...metadata }),
        });

        if (!response.ok) {
          const body = await response.json().catch(() => null);
          throw new Error(body?.error || 'Failed to analyze resume');
        }

        const data: ATSResult = await response.json();
        setResult(data);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to analyze resume';
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const compareResume = useCallback(async (resumeText: string, jobIds: string[]) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/resume/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobIds }),
      });

      if (!response.ok) throw new Error('Failed to compare resume');
      const data = await response.json();
      setComparisons(data.comparisons);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to compare resume';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { result, comparisons, loading, error, analyzeResume, compareResume };
};

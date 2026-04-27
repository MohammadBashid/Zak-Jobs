import { useState, useCallback } from 'react';

export interface FilterCriteria {
  searchTerm?: string;
  location?: string[];
  jobType?: string[];
  experienceLevel?: string[];
  category?: string[];
  salaryMin?: number;
  salaryMax?: number;
  skills?: string[];
}

export interface CompanyProfile {
  name: string;
  logo: string;
  description: string;
  size: string;
  website: string;
  rating: number;
  reviews: number;
}

export interface Job {
  _id: string;
  title: string;
  company: string;
  companyProfile: CompanyProfile;
  location: string;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  benefits: string[];
  perks: string[];
  growthPath: string[];
  requirements: string[];
  certifications: string[];
  skills: string[];
  jobType: string;
  experienceLevel: string;
  category: string;
  postedDate: string;
  postedAt?: string;
  deadline: string;
  remotePercentage: number;
  views: number;
  applicants: number;
  savedCount: number;
  trending: boolean;
  analytics: {
    applicationRate: number;
    acceptanceRate: number;
    salaryStats: {
      avg: number;
      median: number;
    };
  };
  logo?: string;
}

export interface JobsResponse {
  jobs: Job[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, pages: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = useCallback(async (filters: FilterCriteria = {}, page: number = 1) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('limit', '10');

      if (filters.searchTerm) params.append('search', filters.searchTerm);
      if (filters.location?.length) filters.location.forEach((l) => params.append('location', l));
      if (filters.jobType?.length) filters.jobType.forEach((j) => params.append('jobType', j));
      if (filters.experienceLevel?.length) filters.experienceLevel.forEach((e) => params.append('experienceLevel', e));
      if (filters.category?.length) filters.category.forEach((c) => params.append('category', c));
      if (filters.salaryMin) params.append('salaryMin', filters.salaryMin.toString());
      if (filters.salaryMax) params.append('salaryMax', filters.salaryMax.toString());
      if (filters.skills?.length) filters.skills.forEach((s) => params.append('skills', s));

      const response = await fetch(`/api/jobs?${params.toString()}`);
      const data: JobsResponse = await response.json();

      setJobs(data.jobs);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchJobById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/jobs?id=${id}`);
      const data: JobsResponse = await response.json();
      return data.jobs[0] || null;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch job');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { jobs, pagination, loading, error, fetchJobs, fetchJobById };
};

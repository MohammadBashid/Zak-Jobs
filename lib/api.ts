const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const apiCall = async (endpoint: string, options?: RequestInit) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    throw error;
  }
};

export const endpoints = {
  jobs: {
    list: '/api/jobs',
    detail: (id: string) => `/api/jobs/${id}`,
    options: '/api/jobs/filters/options',
  },
  resume: {
    analyze: (jobId: string) => `/api/resume/analyze/${jobId}`,
    compare: '/api/resume/compare',
  },
  saved: {
    list: (userId: string) => `/api/saved/user/${userId}`,
    save: '/api/saved',
    remove: (savedJobId: string) => `/api/saved/${savedJobId}`,
    update: (savedJobId: string) => `/api/saved/${savedJobId}`,
  },
};

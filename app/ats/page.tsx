'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import ResumeUpload from '@/components/ResumeUpload';
import { useJobs } from '@/hooks/useJobs';
import { useATS, type ATSResult } from '@/hooks/useATS';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';

export default function ATSPage() {
  const { jobs, fetchJobs } = useJobs();
  const { result, comparisons, loading, analyzeResume, compareResume } = useATS();
  const [activeTab, setActiveTab] = useState<'single' | 'multiple'>('single');
  const [selectedJobId, setSelectedJobId] = useState('');
  const [selectedJobIds, setSelectedJobIds] = useState<string[]>([]);

  useEffect(() => {
    fetchJobs({}, 1);
  }, []);

  const handleAnalyzeResume = async (resumeText: string) => {
    if (activeTab === 'single' && selectedJobId) {
      const selectedJob = jobs.find((job) => job._id === selectedJobId);
      if (!selectedJob) return;
      await analyzeResume(resumeText, selectedJob.requirements, {
        jobId: selectedJobId,
        jobTitle: selectedJob.title,
        company: selectedJob.company,
      });
    } else if (activeTab === 'multiple' && selectedJobIds.length > 0) {
      await compareResume(resumeText, selectedJobIds);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-primary';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 dark:bg-green-900';
    if (score >= 60) return 'bg-primary/10 dark:bg-primary/20';
    if (score >= 40) return 'bg-yellow-100 dark:bg-yellow-900';
    return 'bg-red-100 dark:bg-red-900';
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">ATS Resume Checker</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Get an AI-powered analysis of how well your resume matches specific job requirements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upload Section */}
            <div className="lg:col-span-1">
              <ResumeUpload onUpload={handleAnalyzeResume} disabled={loading} />
            </div>

            {/* Analysis Section */}
            <div className="lg:col-span-2">
              {/* Tab Switcher */}
              <div className="flex gap-2 mb-6">
                <Button
                  variant={activeTab === 'single' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('single')}
                >
                  Single Job Match
                </Button>
                <Button
                  variant={activeTab === 'multiple' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('multiple')}
                >
                  Compare Multiple Jobs
                </Button>
              </div>

              {/* Single Job Analysis */}
              {activeTab === 'single' && (
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Select a Job</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <select
                        value={selectedJobId}
                        onChange={(e) => setSelectedJobId(e.target.value)}
                        className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Choose a job to analyze...</option>
                        {jobs.map((job) => (
                          <option key={job._id} value={job._id}>
                            {job.title} - {job.company}
                          </option>
                        ))}
                      </select>
                    </CardContent>
                  </Card>

                  {result && (
                    <Card>
                      <CardHeader>
                        <CardTitle>{result.jobTitle}</CardTitle>
                        <p className="text-sm text-muted-foreground">{result.company}</p>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Score Display */}
                        <div className={`p-6 rounded-lg ${getScoreBgColor(result.score)}`}>
                          <div className="text-center">
                            <div className={`text-5xl font-bold ${getScoreColor(result.score)}`}>
                              {result.score}%
                            </div>
                            <p className="text-sm font-medium mt-2">ATS Match Score</p>
                          </div>
                        </div>

                        {/* Feedback */}
                        <div className="p-4 bg-secondary rounded-lg">
                          <p className="text-sm">{result.feedback}</p>
                        </div>

                        {/* Matched Skills */}
                        {result.matchedSkills.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              Matched Skills ({result.matchedSkills.length})
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {result.matchedSkills.map((skill) => (
                                <span
                                  key={skill}
                                  className="bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100 px-3 py-1 rounded-full text-xs font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Missing Skills */}
                        {result.missingSkills.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 text-orange-600" />
                              Missing Skills ({result.missingSkills.length})
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {result.missingSkills.map((skill) => (
                                <span
                                  key={skill}
                                  className="bg-orange-100 dark:bg-orange-900 text-orange-900 dark:text-orange-100 px-3 py-1 rounded-full text-xs font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}

              {/* Multiple Jobs Comparison */}
              {activeTab === 'multiple' && (
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Select Multiple Jobs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {jobs.map((job) => (
                          <label key={job._id} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-secondary rounded">
                            <input
                              type="checkbox"
                              checked={selectedJobIds.includes(job._id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedJobIds([...selectedJobIds, job._id]);
                                } else {
                                  setSelectedJobIds(selectedJobIds.filter(id => id !== job._id));
                                }
                              }}
                              className="w-4 h-4"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-medium truncate">{job.title}</p>
                              <p className="text-xs text-muted-foreground truncate">{job.company}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {comparisons.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Comparison Results</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {comparisons.map((comparison) => (
                            <div key={comparison.jobId} className="p-4 border border-border rounded-lg">
                              <div className="flex justify-between items-start mb-3">
                                <div>
                                  <h4 className="font-semibold text-sm">{comparison.jobTitle}</h4>
                                  <p className="text-xs text-muted-foreground">{comparison.company}</p>
                                </div>
                                <div className={`text-2xl font-bold ${getScoreColor(comparison.score)}`}>
                                  {comparison.score}%
                                </div>
                              </div>
                              <p className="text-xs text-muted-foreground">{comparison.feedback}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import NavbarEnhanced from '@/components/NavbarEnhanced';
import NotificationCenter from '@/components/NotificationCenter';
import LiveViewers from '@/components/LiveViewers';
import ResumeUpload from '@/components/ResumeUpload';
import { useJobs, type Job } from '@/hooks/useJobs';
import { useATS, type ATSResult } from '@/hooks/useATS';
import { useSavedJobs } from '@/hooks/useSavedJobs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import CompanyCard from '@/components/CompanyCard';
import BenefitsShowcase from '@/components/BenefitsShowcase';
import {
  MapPin,
  DollarSign,
  Briefcase,
  BarChart3,
  Calendar,
  Heart,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Share2,
  Clock,
} from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

export default function JobDetailPage() {
  const params = useParams();
  const jobId = params.id as string;
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [notificationCenterOpen, setNotificationCenterOpen] = useState(false);
  const [liveViewers, setLiveViewers] = useState(Math.floor(Math.random() * 45) + 5);
  const { fetchJobById } = useJobs();
  const { result, loading: analysisLoading, error: analysisError, analyzeResume } = useATS();
  const { saveJob, savedJobs } = useSavedJobs();
  const [isSaved, setIsSaved] = useState(false);
  const userId = 'user-1';

  useEffect(() => {
    const loadJob = async () => {
      const jobData = await fetchJobById(jobId);
      setJob(jobData);
      setLoading(false);
    };
    loadJob();

    // Simulate live viewers changing
    const interval = setInterval(() => {
      setLiveViewers((prev) => prev + Math.floor(Math.random() * 3) - 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [jobId, fetchJobById]);

  useEffect(() => {
    setIsSaved(savedJobs.some(saved => saved.jobId._id === jobId));
  }, [savedJobs, jobId]);

  const handleSaveJob = async () => {
    if (job) {
      await saveJob(userId, job);
      setIsSaved(true);
    }
  };

  const handleResumeAnalyze = async (resumeText: string) => {
    if (!job) return;
    await analyzeResume(resumeText, job.requirements, {
      jobId: job._id,
      jobTitle: job.title,
      company: job.company,
    });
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

  if (loading) {
    return (
      <>
        <NavbarEnhanced onNotificationClick={() => setNotificationCenterOpen(!notificationCenterOpen)} />
        <NotificationCenter isOpen={notificationCenterOpen} onClose={() => setNotificationCenterOpen(false)} />
        <main className="min-h-screen bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-center items-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading job details...</p>
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  if (!job) {
    return (
      <>
        <NavbarEnhanced onNotificationClick={() => setNotificationCenterOpen(!notificationCenterOpen)} />
        <NotificationCenter isOpen={notificationCenterOpen} onClose={() => setNotificationCenterOpen(false)} />
        <main className="min-h-screen bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-lg text-muted-foreground">Job not found</p>
                <Link href="/" className="text-primary hover:underline mt-4 inline-block">
                  Back to jobs
                </Link>
              </CardContent>
            </Card>
          </div>
        </main>
      </>
    );
  }

  const daysUntilDeadline = Math.ceil(
    (new Date(job.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <>
      <NavbarEnhanced onNotificationClick={() => setNotificationCenterOpen(!notificationCenterOpen)} />
      <NotificationCenter isOpen={notificationCenterOpen} onClose={() => setNotificationCenterOpen(false)} />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Job Header */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
                        <p className="text-lg text-muted-foreground mb-3">{job.company}</p>
                        <LiveViewers count={liveViewers} />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="rounded-lg"
                        >
                          <Share2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant={isSaved ? 'default' : 'outline'}
                          onClick={handleSaveJob}
                          className="flex items-center gap-2 rounded-lg"
                        >
                          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                          {isSaved ? 'Saved' : 'Save'}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>

              {/* Job Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">Location</p>
                        <p className="font-semibold">{job.location}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">Salary</p>
                        <p className="font-semibold">
                          {job.salary.currency} {job.salary.min.toLocaleString()}-{job.salary.max.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">Job Type</p>
                        <p className="font-semibold">{job.jobType}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <BarChart3 className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">Experience</p>
                        <p className="font-semibold">{job.experienceLevel}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>About the Role</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{job.description}</p>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle>Required Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {(job.skills || job.requirements || []).map((skill) => (
                      <span
                        key={skill}
                        className="bg-[var(--brand-primary-start)]/10 text-[var(--brand-primary-end)] px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {job.benefits?.length > 0 && job.perks?.length > 0 && (
                <BenefitsShowcase benefits={job.benefits} perks={job.perks} />
              )}

              {job.growthPath?.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Growth Path</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-3 text-sm text-muted-foreground">
                      {job.growthPath.map((step) => (
                        <li key={step} className="flex items-start gap-3">
                          <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--brand-accent)]" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <CompanyCard profile={job.companyProfile} />

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Application Deadline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{daysUntilDeadline} days left</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(job.deadline).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Role Snapshot</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--brand-primary-start)]/5 px-4 py-3">
                  <span>Remote</span>
                  <span>{job.remotePercentage}%</span>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--brand-accent)]/5 px-4 py-3">
                  <span>Application Rate</span>
                  <span>{job.analytics.applicationRate}%</span>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--brand-success)]/10 px-4 py-3">
                  <span>Acceptance Rate</span>
                  <span>{job.analytics.acceptanceRate}%</span>
                </div>
              </CardContent>
            </Card>

            {/* Resume Analysis */}
            <ResumeUpload onUpload={handleResumeAnalyze} disabled={analysisLoading} />

            {analysisError && (
              <Card className="border-red-200 bg-red-50 dark:bg-red-950/50">
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-red-700 dark:text-red-200">
                    <AlertCircle className="w-4 h-4" />
                    <span>{analysisError}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* ATS Results */}
              {result && (
                <Card className="border-primary/10 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <CardTitle className="text-sm">ATS Resume Review</CardTitle>
                      <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
                        {result.estimatedReadTime}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="rounded-3xl border border-primary/10 bg-primary/5 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Score</p>
                          <p className={`text-4xl font-bold ${getScoreColor(result.score)}`}>{result.score}%</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Match rate</p>
                          <p className="text-xl font-semibold">{result.matchRate}%</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <Progress value={result.score} className="h-2 rounded-full" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm font-semibold">Summary</p>
                      <p className="text-sm text-muted-foreground">{result.summary}</p>
                    </div>

                    <div className="grid gap-3">
                      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-emerald-700">What you did well</p>
                        <p className="mt-2 text-sm text-emerald-900">{result.feedback}</p>
                      </div>

                      {result.suggestedKeywords.length > 0 && (
                        <div className="rounded-3xl border border-orange-200 bg-orange-50 p-4">
                          <p className="text-xs uppercase tracking-[0.2em] text-orange-700">Suggested keywords</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {result.suggestedKeywords.map((keyword) => (
                              <span key={keyword} className="rounded-full bg-white px-3 py-1 text-xs text-orange-900 shadow-sm">
                                {keyword}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Matched skills</h4>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {result.matchedSkills.map((skill) => (
                            <span key={skill} className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-900">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {result.missingSkills.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Missing skills</h4>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {result.missingSkills.map((skill) => (
                              <span key={skill} className="rounded-full bg-orange-100 px-3 py-1 text-xs text-orange-900">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

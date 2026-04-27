'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import NavbarEnhanced from '@/components/NavbarEnhanced';
import JobCardEnhanced from '@/components/JobCardEnhanced';
import FilterSidebar from '@/components/FilterSidebar';
import LiveJobAlert from '@/components/LiveJobAlert';
import NotificationCenter from '@/components/NotificationCenter';
import JobTrends from '@/components/JobTrends';
import { JobCardSkeleton } from '@/components/SkeletonLoaders';
import { useJobs, type FilterCriteria } from '@/hooks/useJobs';
import { useSavedJobs } from '@/hooks/useSavedJobs';
import { useRealtimeJobs } from '@/hooks/useRealtimeJobs';
import { useRealtimeNotifications } from '@/hooks/useRealtimeNotifications';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const { jobs: fetchedJobs, pagination, loading, fetchJobs } = useJobs();
  const normalizedFetchedJobs = fetchedJobs.map((job) => ({
    ...job,
    postedAt: job.postedDate || job.postedAt,
  }));
  const { jobs: realtimeJobs, setJobs, newJobsCount, loadNewJobs } = useRealtimeJobs(normalizedFetchedJobs);
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotification,
    clearAll,
  } = useRealtimeNotifications();
  const { savedJobs, fetchSavedJobs, saveJob, removeSavedJob } = useSavedJobs();
  const [filters, setFilters] = useState<FilterCriteria>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [notificationCenterOpen, setNotificationCenterOpen] = useState(false);
  const userId = 'user-1'; // Mock user ID

  useEffect(() => {
    fetchJobs(filters, currentPage);
    fetchSavedJobs(userId);
  }, [filters, currentPage, fetchJobs, fetchSavedJobs, userId]);

  useEffect(() => {
    setJobs(
      fetchedJobs.map((job) => ({
        ...job,
        postedAt: job.postedDate || job.postedAt,
      }))
    );
  }, [fetchedJobs, setJobs]);

  const handleSearch = (term: string) => {
    const normalized = term.trim();
    const nextFilters = {
      ...filters,
      searchTerm: normalized || undefined,
    };

    setSearchTerm(normalized);
    setFilters(nextFilters);
    setCurrentPage(1);
    fetchJobs(nextFilters, 1);
  };

  const handleFilterChange = (newFilters: FilterCriteria) => {
    const mergedFilters = {
      ...filters,
      ...newFilters,
      searchTerm: newFilters.searchTerm === undefined ? filters.searchTerm : newFilters.searchTerm,
    };

    setFilters(mergedFilters);
    setCurrentPage(1);
    fetchJobs(mergedFilters, 1);
  };

  const handleSaveJob = async (job: any) => {
    if (isSaved(job._id)) {
      await removeSavedJob(userId, job._id);
    } else {
      await saveJob(userId, job);
    }
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    fetchJobs(filters, newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSaved = (jobId: string) => {
    return savedJobs.some(saved => saved.jobId._id === jobId);
  };

  return (
    <>
      <NavbarEnhanced
        onNotificationClick={() => setNotificationCenterOpen(!notificationCenterOpen)}
        unreadCount={unreadCount}
        searchTerm={searchTerm}
        onSearch={handleSearch}
      />
      <NotificationCenter
        isOpen={notificationCenterOpen}
        onClose={() => setNotificationCenterOpen(false)}
        notifications={notifications}
        unreadCount={unreadCount}
        markAsRead={markAsRead}
        markAllAsRead={markAllAsRead}
        clearNotification={clearNotification}
        clearAll={clearAll}
      />
      <main className="min-h-screen bg-slate-50 text-slate-900">
        <div className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-r from-slate-950 via-slate-800 to-slate-950 opacity-95" />
          <div className="absolute left-[-4rem] top-20 h-72 w-72 rounded-full bg-slate-400/20 blur-3xl" />
          <div className="absolute right-[-4rem] top-24 h-80 w-80 rounded-full bg-slate-500/15 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LiveJobAlert newJobsCount={newJobsCount} loadNewJobs={loadNewJobs} />

          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-400/10 p-10 lg:p-12 mb-12"
          >
            <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] xl:gap-14 items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-primary">
                  Trusted by modern teams
                </span>
                <h1 className="mt-6 text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
                  Match the right job faster with smart discovery.
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Search premium roles, streamline your career growth, and get instant alerts when relevant opportunities launch.
                  Our platform combines powerful filters, resume insights, and real-time updates in one polished experience.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  <Button className="min-w-[12rem]" size="lg">
                    Explore jobs
                  </Button>
                  <Button variant="outline" className="min-w-[12rem]" size="lg" asChild>
                    <a href="/ats">Review resume</a>
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Available roles</p>
                  <p className="mt-4 text-4xl font-semibold text-slate-950">52+</p>
                  <p className="mt-2 text-sm text-slate-500">Curated positions for strong candidates.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Hiring teams</p>
                  <p className="mt-4 text-4xl font-semibold text-slate-950">8</p>
                  <p className="mt-2 text-sm text-slate-500">Active companies ready to interview.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Live notifications</p>
                  <p className="mt-4 text-4xl font-semibold text-slate-950">Enabled</p>
                  <p className="mt-2 text-sm text-slate-500">Stay ahead on new postings.</p>
                </div>
              </div>
            </div>
          </motion.section>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="sticky top-20 space-y-6">
                <FilterSidebar
                  searchTerm={searchTerm}
                  onSearchTermChange={handleSearch}
                  onFilterChange={handleFilterChange}
                />
                <JobTrends />
              </div>
            </div>

            {/* Jobs Grid */}
            <div className="lg:col-span-4">
              {loading && currentPage === 1 ? (
                <div className="flex justify-center items-center py-12">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading jobs...</p>
                  </div>
                </div>
              ) : realtimeJobs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">No jobs found. Try adjusting your filters.</p>
                </div>
              ) : (
                <>
                  <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
                    layout
                  >
                    {realtimeJobs.map((job, index) => (
                      <motion.div
                        key={job._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        layout
                      >
                        <JobCardEnhanced
                          job={job}
                          onSave={handleSaveJob}
                          isSaved={isSaved(job._id)}
                        />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Pagination */}
                  {pagination.pages > 1 && (
                    <div className="flex justify-center items-center gap-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </Button>

                      <div className="flex items-center gap-2">
                        {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                          <Button
                            key={page}
                            variant={page === currentPage ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handlePageChange(page)}
                          >
                            {page}
                          </Button>
                        ))}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === pagination.pages}
                      >
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

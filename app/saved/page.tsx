'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import NavbarEnhanced from '@/components/NavbarEnhanced';
import NotificationCenter from '@/components/NotificationCenter';
import JobCardEnhanced from '@/components/JobCardEnhanced';
import { useSavedJobs } from '@/hooks/useSavedJobs';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, BookmarkX, BarChart3 } from 'lucide-react';

export default function SavedPage() {
  const { savedJobs, loading, fetchSavedJobs, removeSavedJob } = useSavedJobs();
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [notificationCenterOpen, setNotificationCenterOpen] = useState(false);
  const userId = 'user-1'; // Mock user ID

  useEffect(() => {
    fetchSavedJobs(userId);
  }, []);

  const handleRemove = async (savedJobId: string) => {
    setIsDeleting(savedJobId);
    await removeSavedJob(userId, savedJobId);
    setIsDeleting(null);
  };

  return (
    <>
      <NavbarEnhanced onNotificationClick={() => setNotificationCenterOpen(!notificationCenterOpen)} />
      <NotificationCenter isOpen={notificationCenterOpen} onClose={() => setNotificationCenterOpen(false)} />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="p-2 bg-red-100 dark:bg-red-950/30 rounded-lg"
                  >
                    <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                  </motion.div>
                  <h1 className="text-4xl font-bold">Saved Jobs</h1>
                </div>
                <p className="text-lg text-muted-foreground">
                  {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved for later
                </p>
              </div>
              {savedJobs.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg flex items-center gap-2"
                >
                  <BarChart3 className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">
                    {savedJobs.length} opportunities tracked
                  </span>
                </motion.div>
              )}
            </div>
          </motion.div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading saved jobs...</p>
              </div>
            </div>
          ) : savedJobs.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <BookmarkX className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg text-muted-foreground">No saved jobs yet</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Start exploring and save jobs you&apos;re interested in
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {savedJobs.map((savedJob, index) => (
                  <motion.div
                    key={savedJob._id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative group"
                  >
                    <JobCardEnhanced
                      job={savedJob.jobId}
                      onSave={() => handleRemove(savedJob._id)}
                      isSaved={true}
                    />
                    {savedJob.notes && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="absolute top-4 right-4 bg-yellow-100 dark:bg-yellow-900 text-yellow-900 dark:text-yellow-100 px-3 py-1 rounded-lg text-xs max-w-xs shadow-lg"
                      >
                        {savedJob.notes}
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </>
          )}
        </div>
      </main>
    </>
  );
}

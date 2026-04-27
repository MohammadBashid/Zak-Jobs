'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, MapPin, DollarSign, Calendar } from 'lucide-react';
import type { Job } from '@/hooks/useJobs';
import Link from 'next/link';
import { useState } from 'react';

interface JobCardProps {
  job: Job;
  onSave?: (jobId: string) => void;
  isSaved?: boolean;
}

export default function JobCard({ job, onSave, isSaved = false }: JobCardProps) {
  const [saved, setSaved] = useState(isSaved);

  const handleSave = () => {
    if (onSave) {
      onSave(job._id);
      setSaved(!saved);
    }
  };

  const formatSalary = () => {
    return `${job.salary.currency} ${job.salary.min.toLocaleString()}-${job.salary.max.toLocaleString()}`;
  };

  const daysUntilDeadline = Math.ceil(
    (new Date(job.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-bold text-lg line-clamp-2">{job.title}</h3>
            <p className="text-sm text-muted-foreground">{job.company}</p>
          </div>
          <button
            onClick={handleSave}
            className="text-muted-foreground hover:text-primary transition flex-shrink-0"
          >
            <Heart className={`w-5 h-5 ${saved ? 'fill-primary text-primary' : ''}`} />
          </button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          {job.location}
        </div>

        <div className="flex items-center gap-2 text-sm font-semibold">
          <DollarSign className="w-4 h-4 text-primary" />
          {formatSalary()}
        </div>

        <div className="flex flex-wrap gap-1">
          <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
            {job.jobType}
          </span>
          <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
            {job.experienceLevel}
          </span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>

        <div className="flex flex-wrap gap-1 pt-2">
          {job.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
              {skill}
            </span>
          ))}
          {job.skills.length > 3 && (
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
              +{job.skills.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
          <Calendar className="w-3 h-3" />
          {daysUntilDeadline} days left
        </div>
      </CardContent>

      <div className="p-4 pt-0">
        <Link href={`/jobs/${job._id}`} className="w-full">
          <Button className="w-full" variant="default">
            View Details
          </Button>
        </Link>
      </div>
    </Card>
  );
}

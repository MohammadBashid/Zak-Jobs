'use client';

import { ExternalLink, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export interface CompanyProfile {
  name: string;
  logo: string;
  description: string;
  size: string;
  website: string;
  rating: number;
  reviews: number;
}

interface CompanyCardProps {
  profile: CompanyProfile;
}

export default function CompanyCard({ profile }: CompanyCardProps) {
  return (
    <Card className="overflow-hidden border border-border shadow-soft">
      <div className="bg-gradient-to-br from-[var(--brand-primary-start)] to-[var(--brand-primary-end)] p-6 text-white">
        <div className="flex items-center gap-4">
          <img
            src={profile.logo}
            alt={`${profile.name} logo`}
            className="h-14 w-14 rounded-2xl border border-white/20 bg-white/10 object-cover"
          />
          <div>
            <p className="text-lg font-semibold">{profile.name}</p>
            <p className="mt-1 text-sm text-white/80">
              {profile.size} • {profile.rating.toFixed(1)} <Star className="inline h-4 w-4 align-text-bottom" /> ({profile.reviews} reviews)
            </p>
          </div>
        </div>
      </div>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{profile.description}</p>
        <a
          href={profile.website}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-[var(--brand-accent)] font-medium hover:underline"
        >
          Visit company site
          <ExternalLink className="h-4 w-4" />
        </a>
      </CardContent>
    </Card>
  );
}

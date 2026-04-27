'use client';

import { Award, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface BenefitsShowcaseProps {
  benefits: string[];
  perks: string[];
}

export default function BenefitsShowcase({ benefits, perks }: BenefitsShowcaseProps) {
  return (
    <Card className="border border-border shadow-soft">
      <CardHeader>
        <CardTitle>Benefits & Perks</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-2 text-[var(--brand-primary-start)]">
            <Award className="h-5 w-5" />
            <h3 className="text-sm font-semibold">Team benefits</h3>
          </div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--brand-primary-end)]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 flex items-center gap-2 text-[var(--brand-primary-start)]">
            <Sparkles className="h-5 w-5" />
            <h3 className="text-sm font-semibold">Culture perks</h3>
          </div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--brand-accent)]" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

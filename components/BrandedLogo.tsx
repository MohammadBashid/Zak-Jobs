'use client';

import Link from 'next/link';

interface BrandedLogoProps {
  className?: string;
  compact?: boolean;
}

export default function BrandedLogo({ className = '', compact = false }: BrandedLogoProps) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 ${className}`}>
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-[var(--brand-primary-start)] to-[var(--brand-primary-end)] shadow-brand text-white ring-1 ring-white/10">
        <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="brandGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path d="M14 12L34 12L18 36L14 12Z" fill="url(#brandGradient)" />
          <path d="M20 12L36 12L20 36L20 12Z" fill="white" opacity="0.12" />
        </svg>
      </span>
      {!compact && (
        <span className="text-lg font-semibold tracking-tight bg-gradient-to-r from-[var(--brand-primary-start)] to-[var(--brand-primary-end)] bg-clip-text text-transparent">
          ZakJobs
        </span>
      )}
    </Link>
  );
}

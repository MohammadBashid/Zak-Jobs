'use client';

import Link from 'next/link';
import { Heart, FileText, Menu, X } from 'lucide-react';
import { useState } from 'react';
import BrandedLogo from '@/components/BrandedLogo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <BrandedLogo compact />

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="hover:text-[var(--brand-primary-end)] transition">
              Browse Jobs
            </Link>
            <Link href="/saved" className="hover:text-[var(--brand-primary-end)] transition flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Saved
            </Link>
            <Link href="/ats" className="hover:text-[var(--brand-primary-end)] transition flex items-center gap-2">
              <FileText className="w-4 h-4" />
              ATS Checker
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 hover:text-[var(--brand-primary-end)] transition">
              Browse Jobs
            </Link>
            <Link href="/saved" className="block py-2 hover:text-[var(--brand-primary-end)] transition flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Saved Jobs
            </Link>
            <Link href="/ats" className="block py-2 hover:text-[var(--brand-primary-end)] transition flex items-center gap-2">
              <FileText className="w-4 h-4" />
              ATS Checker
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

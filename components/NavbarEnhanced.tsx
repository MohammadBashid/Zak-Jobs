'use client';

import Link from 'next/link';
import { Heart, FileText, Menu, X, Bell, Search } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandedLogo from '@/components/BrandedLogo';

interface NavbarEnhancedProps {
  onNotificationClick?: () => void;
  unreadCount?: number;
  searchTerm?: string;
  onSearch?: (searchTerm: string) => void;
}

export default function NavbarEnhanced({
  onNotificationClick,
  unreadCount = 0,
  searchTerm = '',
  onSearch,
}: NavbarEnhancedProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const menuVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <nav className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <BrandedLogo />
          </div>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition">
              Browse Jobs
            </Link>
            <Link
              href="/saved"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition"
            >
              <Heart className="w-4 h-4" />
              Saved
            </Link>
            <Link
              href="/ats"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition"
            >
              <FileText className="w-4 h-4" />
              ATS Checker
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="hidden md:block"
                >
                  <input
                    type="text"
                    placeholder="Search jobs..."
                    value={searchTerm}
                    onChange={(event) => onSearch?.(event.target.value)}
                    className="w-full px-3 py-2 bg-accent rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-accent rounded-lg transition hidden md:flex"
            >
              <Search className="w-5 h-5" />
            </motion.button>

            <motion.div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNotificationClick}
                className="p-2 hover:bg-accent rounded-lg transition relative"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                  >
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </motion.span>
                )}
              </motion.button>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-accent rounded-lg transition"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="md:hidden pb-4 flex flex-col gap-3"
            >
              <Link
                href="/"
                className="px-4 py-2 hover:bg-accent rounded-lg transition"
                onClick={() => setIsOpen(false)}
              >
                Browse Jobs
              </Link>
              <Link
                href="/saved"
                className="px-4 py-2 hover:bg-accent rounded-lg transition flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <Heart className="w-4 h-4" />
                Saved
              </Link>
              <Link
                href="/ats"
                className="px-4 py-2 hover:bg-accent rounded-lg transition flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <FileText className="w-4 h-4" />
                ATS Checker
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

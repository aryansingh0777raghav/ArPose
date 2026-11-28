'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Camera,
  Bookmark,
  Sparkles,
  BookOpen,
  User,
  Moon,
  Sun,
  Search
} from 'lucide-react';
import { useTheme } from '../theme/ThemeProvider';

interface NavbarProps {
  onOpenCreatorModal: () => void;
  onOpenSearchModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCreatorModal, onOpenSearchModal }) => {
  const pathname = usePathname();
  const { resolvedTheme, toggleTheme } = useTheme();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/explore', label: 'Explore' },
    { href: '/camera', label: 'Camera', icon: Camera },
    { href: '/tips', label: 'Tips & Guides', icon: BookOpen },
    { href: '/assistant', label: 'AI Director', icon: Sparkles },
    { href: '/saved', label: 'Saved', icon: Bookmark },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-light-grey/80 dark:border-brand-800 bg-white/85 dark:bg-[#111111]/85 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-4">
          <Link href="/" className="group flex items-baseline gap-1">
            <span className="font-editorial text-2xl font-bold tracking-tight text-obsidian dark:text-pure-white transition-opacity group-hover:opacity-85">
              ArPose<span className="font-sans text-xl text-neutral-400 dark:text-neutral-500">.</span>
            </span>
            <span className="hidden lg:inline-block text-[10px] font-mono uppercase tracking-widest text-medium-grey ml-2 pl-2 border-l border-light-grey dark:border-brand-800">
              Every Pose Has a Story
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-obsidian text-white dark:bg-pure-white dark:text-obsidian shadow-sm'
                    : 'text-dark-grey dark:text-brand-300 hover:text-obsidian dark:hover:text-pure-white hover:bg-soft-white dark:hover:bg-brand-900/50'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Action Icons: Command Search, Theme Toggle, Creator Shortcut */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quick Command Search trigger */}
          {onOpenSearchModal ? (
            <button
              type="button"
              onClick={onOpenSearchModal}
              aria-label="Global Pose Search (Ctrl+K)"
              className="inline-flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-full text-dark-grey dark:text-brand-300 hover:bg-light-grey dark:hover:bg-brand-800 sm:border sm:border-light-grey sm:dark:border-brand-800 sm:bg-soft-white/60 sm:dark:bg-brand-900/40 transition-colors"
              title="Search poses & guides (Ctrl+K)"
            >
              <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden xl:inline text-[10px] font-mono text-medium-grey">Ctrl K</span>
            </button>
          ) : (
            <Link
              href="/explore"
              aria-label="Search poses"
              className="md:hidden p-2 rounded-full text-dark-grey dark:text-brand-300 hover:bg-light-grey dark:hover:bg-brand-800 transition-colors"
            >
              <Search className="w-4 h-4" />
            </Link>
          )}

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            type="button"
            aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
            className="p-2 rounded-full text-dark-grey dark:text-brand-300 hover:bg-light-grey dark:hover:bg-brand-800 transition-colors"
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-neutral-700" />
            )}
          </button>

          {/* Creator Profile Shortcut button */}
          <button
            onClick={onOpenCreatorModal}
            type="button"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-medium-grey hover:text-obsidian dark:hover:text-pure-white rounded-full border border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/40 hover:bg-light-grey dark:hover:bg-brand-800 transition-all"
            title="Platform Architect Profile"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-obsidian dark:bg-pure-white" />
            <span>Aryan Singh</span>
          </button>
        </div>
      </div>
    </header>
  );
};

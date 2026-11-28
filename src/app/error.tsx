'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw, Home, AlertTriangle } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('ArPose Runtime Error:', error);
  }, [error]);

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full p-8 rounded-2xl border border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-[#141414] text-center space-y-5 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-obsidian text-white dark:bg-pure-white dark:text-obsidian flex items-center justify-center mx-auto">
          <AlertTriangle className="w-5 h-5" />
        </div>

        <div className="space-y-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-medium-grey block">
            Viewport Interrupted
          </span>
          <h1 className="text-xl font-editorial font-bold text-obsidian dark:text-pure-white">
            Something Went Out of Frame
          </h1>
          <p className="text-xs text-medium-grey leading-relaxed">
            {error?.message || 'An unexpected rendering issue occurred. Your saved poses and preferences remain safe locally.'}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 text-obsidian dark:text-pure-white text-xs font-medium hover:bg-light-grey dark:hover:bg-brand-800 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

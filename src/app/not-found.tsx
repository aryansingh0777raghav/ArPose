import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass, Camera } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16 animate-fadeIn">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-medium-grey block">
            Frame 404
          </span>
          <h1 className="text-4xl sm:text-5xl font-editorial font-bold text-obsidian dark:text-pure-white tracking-tight">
            Scene Not Found.
          </h1>
          <p className="text-xs sm:text-sm text-medium-grey leading-relaxed">
            The requested pose or studio route does not exist or has been relocated within ArPose.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Explore Pose Library</span>
          </Link>
          <Link
            href="/camera"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white text-xs font-medium hover:bg-light-grey dark:hover:bg-brand-800 transition-colors"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Open Camera</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-medium-grey hover:text-obsidian dark:hover:text-pure-white px-2 py-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

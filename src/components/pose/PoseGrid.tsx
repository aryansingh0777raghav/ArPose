'use client';

import React from 'react';
import { Pose } from '@/types/pose';
import { PoseCard } from './PoseCard';
import { Camera } from 'lucide-react';

interface PoseGridProps {
  poses: Pose[];
  emptyMessage?: string;
}

export const PoseGrid: React.FC<PoseGridProps> = ({
  poses,
  emptyMessage = 'No poses found matching your criteria.'
}) => {
  if (poses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl border border-dashed border-light-grey dark:border-brand-800 bg-soft-white/30 dark:bg-brand-900/10">
        <div className="w-12 h-12 rounded-full flex items-center justify-center bg-light-grey/80 dark:bg-brand-800 text-medium-grey mb-3">
          <Camera className="w-6 h-6" />
        </div>
        <h4 className="text-sm font-medium text-obsidian dark:text-pure-white mb-1">
          {emptyMessage}
        </h4>
        <p className="text-xs text-medium-grey max-w-sm">
          Try adjusting your search terms, difficulty levels, or clearing applied filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
      {poses.map((pose, index) => (
        <PoseCard key={pose.id} pose={pose} priority={index < 4} />
      ))}
    </div>
  );
};

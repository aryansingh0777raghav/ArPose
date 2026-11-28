'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Bookmark, Sparkles, Camera } from 'lucide-react';
import { Pose } from '@/types/pose';
import { isPoseFavorited, toggleFavoritePose } from '@/utils/storage';

interface PoseCardProps {
  pose: Pose;
  priority?: boolean;
}

export const PoseCard: React.FC<PoseCardProps> = ({ pose, priority = false }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setIsSaved(isPoseFavorited(pose.id));

    const handleFavChange = () => {
      setIsSaved(isPoseFavorited(pose.id));
    };

    window.addEventListener('arpose-favorites-changed', handleFavChange);
    return () => window.removeEventListener('arpose-favorites-changed', handleFavChange);
  }, [pose.id]);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = toggleFavoritePose(pose.id);
    setIsSaved(nextState);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy':
        return 'text-neutral-700 dark:text-neutral-300 bg-neutral-100/90 dark:bg-neutral-800/90';
      case 'Medium':
        return 'text-neutral-900 dark:text-neutral-100 bg-neutral-200/90 dark:bg-neutral-700/90';
      case 'Advanced':
        return 'text-white dark:text-black bg-neutral-900/90 dark:bg-neutral-100/90 font-semibold';
      default:
        return 'text-medium-grey bg-light-grey dark:bg-brand-800';
    }
  };

  return (
    <div className="group relative flex flex-col rounded-xl overflow-hidden bg-white dark:bg-[#151515] border border-light-grey/80 dark:border-brand-800 transition-all duration-300 hover:shadow-lg hover:border-obsidian/30 dark:hover:border-white/25">
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-light-grey/50 dark:bg-brand-900/50">
        <Link href={`/pose/${pose.id}`} className="absolute inset-0 block">
          {/* Skeleton placeholder while loading */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-light-grey/60 dark:bg-brand-800/40 animate-pulse" />
          )}

          {/* Monochrome Editorial Image with offline/broken-link fallback */}
          {imageError ? (
            <div className="absolute inset-0 bg-neutral-900 flex flex-col items-center justify-center p-4 text-center text-neutral-400 space-y-2">
              <Camera className="w-7 h-7 text-neutral-500" />
              <span className="text-[11px] font-medium text-neutral-200 line-clamp-2">{pose.title}</span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">
                Offline Reference
              </span>
            </div>
          ) : (
            <Image
              src={pose.coverImage}
              alt={pose.title}
              fill
              unoptimized={Boolean(pose.isCustom || pose.coverImage.startsWith('data:') || pose.coverImage.startsWith('blob:'))}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={priority}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`object-cover filter grayscale contrast-[1.18] brightness-[0.98] transition-all duration-500 group-hover:scale-[1.03] group-hover:contrast-[1.25] ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </Link>

        {/* Top badging */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between z-10 pointer-events-none">
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full backdrop-blur-md shadow-sm ${getDifficultyColor(pose.difficulty)}`}>
              {pose.difficulty}
            </span>
            {pose.isCustom ? (
              <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full bg-emerald-600/90 text-white backdrop-blur-md font-semibold">
                <Sparkles className="w-2.5 h-2.5" />
                Custom AI
              </span>
            ) : pose.trending ? (
              <span className="hidden sm:inline-flex items-center gap-0.5 text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full bg-black/70 text-white backdrop-blur-md">
                <Sparkles className="w-2.5 h-2.5" />
                Trending
              </span>
            ) : null}
          </div>

          <button
            onClick={handleToggleFavorite}
            type="button"
            aria-label={isSaved ? 'Remove from saved' : 'Save pose'}
            className="pointer-events-auto p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md transition-transform active:scale-90 shadow-md"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white text-white' : 'text-white'}`} />
          </button>
        </div>

        {/* Direct Launch Camera Guide Action pill */}
        <Link
          href={`/camera?poseId=${pose.id}`}
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-2.5 right-2.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 z-10 inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md border border-white/20 shadow-lg"
          title="Open straight in Camera Guide"
        >
          <Camera className="w-3 h-3" />
          <span>Try Pose</span>
        </Link>
      </div>

      {/* Metadata */}
      <div className="p-3.5 flex flex-col justify-between flex-grow">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-medium-grey mb-1">
            <span>{pose.category}</span>
            <span>{pose.gender}</span>
          </div>

          <Link href={`/pose/${pose.id}`}>
            <h3 className="font-medium text-sm text-obsidian dark:text-pure-white line-clamp-1 group-hover:underline">
              {pose.title}
            </h3>
          </Link>
        </div>

        <div className="mt-2.5 pt-2 border-t border-light-grey/60 dark:border-brand-800/60 flex items-center justify-between text-[11px] text-medium-grey">
          <span className="truncate max-w-[170px]">{pose.recommendedOutfit}</span>
          <span className="font-mono text-[10px]">{pose.popularityScore}%</span>
        </div>
      </div>
    </div>
  );
};

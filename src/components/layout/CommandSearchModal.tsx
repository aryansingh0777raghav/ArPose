'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  Clock,
  Sparkles,
  Camera,
  BookOpen,
  Trash2,
  ArrowRight,
  Compass
} from 'lucide-react';
import { POSES_DATA } from '@/data/poses';
import { PHOTOGRAPHY_TIPS } from '@/data/photographyTips';
import { Pose } from '@/types/pose';
import {
  getCustomUserPoses,
  getRecentSearches,
  addRecentSearch,
  clearRecentSearches
} from '@/utils/storage';

interface CommandSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_KEYWORDS = [
  'Black outfit',
  'Streetwear',
  'Saree',
  'Mirror selfie',
  'Rooftop',
  'Cafe',
  'Gym',
  'Portrait',
];

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [customPoses, setCustomPoses] = useState<Pose[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setRecentSearches(getRecentSearches());
      setCustomPoses(getCustomUserPoses());
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const allPoses = useMemo(() => [...customPoses, ...POSES_DATA], [customPoses]);

  const matchingPoses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allPoses.slice(0, 6);
    return allPoses
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.recommendedOutfit.toLowerCase().includes(q) ||
          p.recommendedSetting.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [allPoses, query]);

  const matchingTips = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PHOTOGRAPHY_TIPS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q)
    ).slice(0, 2);
  }, [query]);

  const navigateToSearch = (term: string) => {
    const clean = term.trim();
    if (clean) {
      addRecentSearch(clean);
      router.push(`/explore?q=${encodeURIComponent(clean)}`);
    } else {
      router.push('/explore');
    }
    onClose();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateToSearch(query);
  };

  if (!isOpen || !mounted) return null;

  const content = (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[9999] flex items-start justify-center pt-[10vh] px-3 sm:px-4 bg-black/55 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Global Pose Search"
        className="w-full max-w-xl bg-white dark:bg-[#141414] border border-light-grey dark:border-brand-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[76vh]"
      >
        {/* Search Input Header */}
        <form
          onSubmit={handleFormSubmit}
          className="flex items-center gap-2.5 px-4 py-3.5 border-b border-light-grey/80 dark:border-brand-800 bg-soft-white/50 dark:bg-brand-900/40"
        >
          <Search className="w-4 h-4 text-medium-grey flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search poses, outfits, settings, saree, street, portraits..."
            className="flex-1 bg-transparent text-xs sm:text-sm text-obsidian dark:text-pure-white placeholder-medium-grey focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-[10px] font-mono uppercase px-2 py-1 rounded border border-light-grey dark:border-brand-800 text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
          >
            Esc
          </button>
        </form>

        {/* Scrollable Results */}
        <div className="p-4 overflow-y-auto space-y-5 flex-1 min-h-0">
          {/* Recent Searches & Quick Keywords when query is empty */}
          {!query.trim() && (
            <div className="space-y-4">
              {recentSearches.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-medium-grey">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        clearRecentSearches();
                        setRecentSearches([]);
                      }}
                      className="hover:text-obsidian dark:hover:text-pure-white inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentSearches.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => navigateToSearch(item)}
                        className="px-2.5 py-1 rounded-full text-xs border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900/50 text-obsidian dark:text-pure-white hover:border-obsidian dark:hover:border-pure-white transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-medium-grey block">
                  Popular Discovery Queries
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_KEYWORDS.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => navigateToSearch(kw)}
                      className="px-2.5 py-1 rounded-full text-[11px] bg-soft-white dark:bg-brand-900/40 text-dark-grey dark:text-brand-300 border border-light-grey/80 dark:border-brand-800/80 hover:border-obsidian dark:hover:border-pure-white transition-colors"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Pose Results */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase text-medium-grey">
              <span>{query.trim() ? `Matching Poses (${matchingPoses.length})` : 'Featured Poses'}</span>
              <button
                type="button"
                onClick={() => navigateToSearch(query)}
                className="text-obsidian dark:text-pure-white hover:underline inline-flex items-center gap-1"
              >
                <span>Open in Library</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {matchingPoses.length === 0 ? (
              <div className="py-6 text-center text-xs text-medium-grey">
                No direct pose matches for &ldquo;{query}&rdquo;. Try pressing Enter to browse all filters or ask AI Director.
              </div>
            ) : (
              <div className="space-y-1.5">
                {matchingPoses.map((pose) => (
                  <div
                    key={pose.id}
                    className="flex items-center justify-between gap-3 p-2 rounded-xl border border-transparent hover:border-light-grey dark:hover:border-brand-800 hover:bg-soft-white/70 dark:hover:bg-brand-900/40 transition-colors group"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (query.trim()) addRecentSearch(query);
                        router.push(`/pose/${pose.id}`);
                        onClose();
                      }}
                      className="flex items-center gap-3 flex-1 min-w-0 text-left"
                    >
                      <img
                        src={pose.coverImage}
                        alt={pose.title}
                        className="w-10 h-12 rounded-lg object-cover filter grayscale contrast-125 bg-neutral-900 flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-obsidian dark:text-pure-white truncate">
                            {pose.title}
                          </span>
                          {pose.isCustom && (
                            <span className="text-[8px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-600/90 text-white">
                              Custom
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-mono text-medium-grey block truncate">
                          {pose.category} • {pose.gender} • {pose.difficulty}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        router.push(`/camera?poseId=${pose.id}`);
                        onClose();
                      }}
                      className="p-2 rounded-lg border border-light-grey dark:border-brand-800 text-medium-grey hover:text-obsidian dark:hover:text-pure-white hover:bg-white dark:hover:bg-brand-800 transition-colors flex-shrink-0"
                      title="Try directly in Camera Guide"
                    >
                      <Camera className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Photography Tips Matches */}
          {matchingTips.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-light-grey/60 dark:border-brand-800/60">
              <span className="text-[10px] font-mono uppercase text-medium-grey block">
                Masterclasses & Tips
              </span>
              {matchingTips.map((tip) => (
                <button
                  key={tip.id}
                  type="button"
                  onClick={() => {
                    router.push('/tips');
                    onClose();
                  }}
                  className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl border border-light-grey/70 dark:border-brand-800/70 hover:border-obsidian dark:hover:border-pure-white transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-medium-grey flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-medium text-obsidian dark:text-pure-white block truncate">
                      {tip.title}
                    </span>
                    <span className="text-[10px] font-mono text-medium-grey">
                      {tip.category} • {tip.readTime}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer Quick Jumps */}
        <div className="p-2.5 px-4 border-t border-light-grey/80 dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/50 flex items-center justify-between text-[10px] font-mono text-medium-grey">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                router.push('/explore');
                onClose();
              }}
              className="hover:text-obsidian dark:hover:text-pure-white inline-flex items-center gap-1"
            >
              <Compass className="w-3 h-3" />
              All Poses
            </button>
            <button
              type="button"
              onClick={() => {
                router.push('/assistant');
                onClose();
              }}
              className="hover:text-obsidian dark:hover:text-pure-white inline-flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" />
              AI Director
            </button>
          </div>
          <span>Enter to search • Esc to close</span>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
};

'use client';

import React from 'react';
import { Search, X, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { GenderCategory } from '@/types/pose';
import { CATEGORIES_MEN, CATEGORIES_WOMEN } from '@/data/poses';

interface PoseFiltersProps {
  gender: GenderCategory;
  onGenderChange: (g: GenderCategory) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  selectedDifficulty: string;
  onDifficultyChange: (diff: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onReset: () => void;
  totalResults: number;
}

export const PoseFilters: React.FC<PoseFiltersProps> = ({
  gender,
  onGenderChange,
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  searchQuery,
  onSearchChange,
  onReset,
  totalResults,
}) => {
  const currentCategories = gender === 'men'
    ? CATEGORIES_MEN
    : gender === 'women'
    ? CATEGORIES_WOMEN
    : Array.from(new Set(['All', ...CATEGORIES_MEN.slice(1), ...CATEGORIES_WOMEN.slice(1)]));

  const hasActiveFilters =
    gender !== 'all' ||
    selectedCategory !== 'All' ||
    selectedDifficulty !== 'All' ||
    searchQuery.trim().length > 0;

  return (
    <div className="space-y-4 mb-6">
      {/* Top Bar: Search Input & Gender Pill Switcher */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-medium-grey" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search poses, outfits (e.g. 'black shirt', 'stairs', 'portrait')..."
            className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-soft-white/80 dark:bg-brand-900/60 border border-light-grey dark:border-brand-800 rounded-full text-obsidian dark:text-pure-white placeholder-medium-grey focus:outline-none focus:ring-1 focus:ring-obsidian dark:focus:ring-pure-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Gender Segmented Switcher */}
        <div className="inline-flex p-1 rounded-full bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 self-start sm:self-auto">
          {(['all', 'men', 'women'] as GenderCategory[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                onGenderChange(g);
                onCategoryChange('All');
              }}
              className={`px-3.5 py-1 text-xs font-medium rounded-full capitalize transition-all ${
                gender === g
                  ? 'bg-obsidian text-pure-white dark:bg-pure-white dark:text-obsidian shadow-sm'
                  : 'text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills (Horizontal Scroll) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none text-xs">
        {currentCategories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full transition-all text-xs font-medium ${
                isSelected
                  ? 'bg-obsidian text-pure-white dark:bg-pure-white dark:text-obsidian'
                  : 'bg-soft-white dark:bg-brand-900/60 text-dark-grey dark:text-brand-300 hover:bg-light-grey dark:hover:bg-brand-800 border border-light-grey/80 dark:border-brand-800/80'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Difficulty & Quick Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-light-grey/60 dark:border-brand-800/60 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-medium-grey flex items-center gap-1 font-mono text-[11px]">
            <SlidersHorizontal className="w-3 h-3" />
            Difficulty:
          </span>
          {['All', 'Easy', 'Medium', 'Advanced'].map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => onDifficultyChange(diff)}
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono transition-colors ${
                selectedDifficulty === diff
                  ? 'bg-obsidian text-pure-white dark:bg-pure-white dark:text-obsidian'
                  : 'text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-medium-grey text-[11px] font-mono">
            {totalResults} {totalResults === 1 ? 'pose' : 'poses'}
          </span>
          {hasActiveFilters && (
            <button
              onClick={onReset}
              type="button"
              className="inline-flex items-center gap-1 text-[11px] text-medium-grey hover:text-obsidian dark:hover:text-pure-white transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

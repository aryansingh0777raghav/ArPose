'use client';

import React from 'react';
import { Search, X, SlidersHorizontal, RotateCcw, MapPin, ArrowUpDown } from 'lucide-react';
import { GenderCategory } from '@/types/pose';
import { CATEGORIES_MEN, CATEGORIES_WOMEN } from '@/data/poses';

export type SettingFilter = 'All' | 'Street & Outdoor' | 'Studio & Indoor' | 'Cafe & Travel' | 'Home & Mirror';
export type SortOption = 'default' | 'popular' | 'custom-first';

interface PoseFiltersProps {
  gender: GenderCategory;
  onGenderChange: (g: GenderCategory) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  selectedDifficulty: string;
  onDifficultyChange: (diff: string) => void;
  selectedSetting: SettingFilter;
  onSettingChange: (setting: SettingFilter) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit?: () => void;
  onReset: () => void;
  totalResults: number;
}

const SETTING_OPTIONS: SettingFilter[] = [
  'All',
  'Street & Outdoor',
  'Studio & Indoor',
  'Cafe & Travel',
  'Home & Mirror',
];

export const PoseFilters: React.FC<PoseFiltersProps> = ({
  gender,
  onGenderChange,
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  selectedSetting,
  onSettingChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onReset,
  totalResults,
}) => {
  const currentCategories =
    gender === 'men'
      ? CATEGORIES_MEN
      : gender === 'women'
      ? CATEGORIES_WOMEN
      : Array.from(new Set(['All', ...CATEGORIES_MEN.slice(1), ...CATEGORIES_WOMEN.slice(1)]));

  const hasActiveFilters =
    gender !== 'all' ||
    selectedCategory !== 'All' ||
    selectedDifficulty !== 'All' ||
    selectedSetting !== 'All' ||
    sortBy !== 'default' ||
    searchQuery.trim().length > 0;

  return (
    <div className="space-y-3.5 mb-6">
      {/* Top Bar: Search Input & Gender Pill Switcher */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit?.();
          }}
          className="relative flex-1"
        >
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-medium-grey pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search poses, outfits, locations (e.g. 'black shirt', 'stairs', 'saree')..."
            className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-soft-white/80 dark:bg-brand-900/60 border border-light-grey dark:border-brand-800 rounded-full text-obsidian dark:text-pure-white placeholder-medium-grey focus:outline-none focus:ring-1 focus:ring-obsidian dark:focus:ring-pure-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
              aria-label="Clear filter query"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>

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
                  ? 'bg-obsidian text-white dark:bg-pure-white dark:text-obsidian shadow-sm'
                  : 'text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills (Horizontal Scroll) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
        {currentCategories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full transition-all text-xs font-medium ${
                isSelected
                  ? 'bg-obsidian text-white dark:bg-pure-white dark:text-obsidian'
                  : 'bg-soft-white dark:bg-brand-900/60 text-dark-grey dark:text-brand-300 hover:bg-light-grey dark:hover:bg-brand-800 border border-light-grey/80 dark:border-brand-800/80'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Setting Filter + Difficulty + Sort Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-light-grey/60 dark:border-brand-800/60 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          {/* Difficulty */}
          <div className="flex items-center gap-1.5">
            <span className="text-medium-grey flex items-center gap-1 font-mono text-[11px]">
              <SlidersHorizontal className="w-3 h-3" />
              Level:
            </span>
            {['All', 'Easy', 'Medium', 'Advanced'].map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => onDifficultyChange(diff)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-mono transition-colors ${
                  selectedDifficulty === diff
                    ? 'bg-obsidian text-white dark:bg-pure-white dark:text-obsidian'
                    : 'text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          {/* Location Setting */}
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-medium-grey" />
            <select
              value={selectedSetting}
              onChange={(e) => onSettingChange(e.target.value as SettingFilter)}
              aria-label="Filter by location setting"
              className="text-[11px] font-mono py-1 px-2 rounded-md border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white focus:outline-none"
            >
              {SETTING_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? 'All Settings' : opt}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3 h-3 text-medium-grey" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort poses"
              className="text-[11px] font-mono py-1 px-2 rounded-md border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white focus:outline-none"
            >
              <option value="default">Curated Order</option>
              <option value="popular">Most Popular</option>
              <option value="custom-first">My Custom First</option>
            </select>
          </div>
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

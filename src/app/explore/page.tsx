'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { POSES_DATA } from '@/data/poses';
import { GenderCategory } from '@/types/pose';
import { PoseGrid } from '@/components/pose/PoseGrid';
import { PoseFilters } from '@/components/pose/PoseFilters';

function ExploreContent() {
  const searchParams = useSearchParams();

  const [gender, setGender] = useState<GenderCategory>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const g = searchParams.get('gender') as GenderCategory;
    if (g && ['all', 'men', 'women'].includes(g)) {
      setGender(g);
    }
    const q = searchParams.get('q');
    if (q) {
      setSearchQuery(q);
    }
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const filteredPoses = useMemo(() => {
    return POSES_DATA.filter((pose) => {
      // Gender filter
      if (gender !== 'all' && pose.gender !== gender && pose.gender !== 'unisex') {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'All' && pose.category !== selectedCategory) {
        return false;
      }

      // Difficulty filter
      if (selectedDifficulty !== 'All' && pose.difficulty !== selectedDifficulty) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchTitle = pose.title.toLowerCase().includes(query);
        const matchCategory = pose.category.toLowerCase().includes(query);
        const matchOutfit = pose.recommendedOutfit.toLowerCase().includes(query);
        const matchSetting = pose.recommendedSetting.toLowerCase().includes(query);
        const matchTags = pose.tags.some((t) => t.toLowerCase().includes(query));
        const matchInstructions = Object.values(pose.instructions).some((inst) =>
          inst.toLowerCase().includes(query)
        );

        if (!matchTitle && !matchCategory && !matchOutfit && !matchSetting && !matchTags && !matchInstructions) {
          return false;
        }
      }

      return true;
    });
  }, [gender, selectedCategory, selectedDifficulty, searchQuery]);

  const handleResetFilters = () => {
    setGender('all');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Page Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-4xl font-editorial font-bold text-obsidian dark:text-pure-white">
          Pose Discovery Library
        </h1>
        <p className="text-xs sm:text-sm text-medium-grey">
          Curated monochrome reference poses for smartphone photography, fashion, and lifestyle.
        </p>
      </div>

      {/* Filter Bar */}
      <PoseFilters
        gender={gender}
        onGenderChange={setGender}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onReset={handleResetFilters}
        totalResults={filteredPoses.length}
      />

      {/* Poses Grid */}
      <PoseGrid
        poses={filteredPoses}
        emptyMessage="No photography poses match your filter parameters."
      />
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs font-mono text-medium-grey">Loading library...</div>}>
      <ExploreContent />
    </Suspense>
  );
}

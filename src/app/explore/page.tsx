'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ImagePlus } from 'lucide-react';
import { POSES_DATA } from '@/data/poses';
import { Pose, GenderCategory } from '@/types/pose';
import { PoseGrid } from '@/components/pose/PoseGrid';
import { PoseFilters, SettingFilter, SortOption } from '@/components/pose/PoseFilters';
import { UploadPoseModal } from '@/components/pose/UploadPoseModal';
import { getCustomUserPoses, addRecentSearch } from '@/utils/storage';

function matchesSettingFilter(pose: Pose, setting: SettingFilter): boolean {
  if (setting === 'All') return true;
  const text = `${pose.recommendedSetting} ${pose.category} ${pose.tags.join(' ')}`.toLowerCase();
  switch (setting) {
    case 'Street & Outdoor':
      return /street|outdoor|urban|plaza|rooftop|beach|park|cliff|alley|sunset|city/.test(text);
    case 'Studio & Indoor':
      return /studio|cyclorama|lounge|concrete|minimal|gallery|indoor|portrait|room|window/.test(text);
    case 'Cafe & Travel':
      return /cafe|coffee|travel|balcony|hotel|road|overland|mountain|patio/.test(text);
    case 'Home & Mirror':
      return /mirror|selfie|gym|bedroom|elevator|apartment/.test(text);
    default:
      return true;
  }
}

function ExploreContent() {
  const searchParams = useSearchParams();

  const [gender, setGender] = useState<GenderCategory>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedSetting, setSelectedSetting] = useState<SettingFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [customPoses, setCustomPoses] = useState<Pose[]>([]);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    setCustomPoses(getCustomUserPoses());

    const handleCustomChange = () => {
      setCustomPoses(getCustomUserPoses());
    };

    window.addEventListener('arpose-custom-poses-changed', handleCustomChange);
    return () => window.removeEventListener('arpose-custom-poses-changed', handleCustomChange);
  }, []);

  useEffect(() => {
    const g = searchParams.get('gender') as GenderCategory;
    if (g && ['all', 'men', 'women'].includes(g)) {
      setGender(g);
    }
    const q = searchParams.get('q');
    if (q !== null) {
      setSearchQuery(q);
      if (q.trim()) addRecentSearch(q.trim());
    }
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const allPoses = useMemo(() => {
    return [...customPoses, ...POSES_DATA];
  }, [customPoses]);

  const filteredPoses = useMemo(() => {
    const filtered = allPoses.filter((pose) => {
      if (gender !== 'all' && pose.gender !== gender && pose.gender !== 'unisex') {
        return false;
      }

      if (selectedCategory !== 'All' && pose.category !== selectedCategory) {
        return false;
      }

      if (selectedDifficulty !== 'All' && pose.difficulty !== selectedDifficulty) {
        return false;
      }

      if (!matchesSettingFilter(pose, selectedSetting)) {
        return false;
      }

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

    if (sortBy === 'popular') {
      return [...filtered].sort((a, b) => b.popularityScore - a.popularityScore);
    }
    if (sortBy === 'custom-first') {
      return [...filtered].sort((a, b) => (b.isCustom ? 1 : 0) - (a.isCustom ? 1 : 0));
    }
    return filtered;
  }, [allPoses, gender, selectedCategory, selectedDifficulty, selectedSetting, sortBy, searchQuery]);

  const handleResetFilters = () => {
    setGender('all');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setSelectedSetting('All');
    setSortBy('default');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Page Title & Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-4xl font-editorial font-bold text-obsidian dark:text-pure-white">
            Pose Discovery Library
          </h1>
          <p className="text-xs sm:text-sm text-medium-grey">
            {allPoses.length} curated monochrome poses & custom AI references for smartphone photography.
          </p>
        </div>

        {/* Attach Custom Pose Button */}
        <button
          onClick={() => setIsUploadModalOpen(true)}
          type="button"
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-semibold hover:opacity-90 active:scale-95 transition-all shadow-md group"
        >
          <ImagePlus className="w-4 h-4 transition-transform group-hover:scale-110" />
          <span>Attach Custom Pose</span>
          <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded-full bg-white/20 dark:bg-black/20 font-bold ml-1">
            + AI
          </span>
        </button>
      </div>

      {/* Filter Bar */}
      <PoseFilters
        gender={gender}
        onGenderChange={setGender}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
        selectedSetting={selectedSetting}
        onSettingChange={setSelectedSetting}
        sortBy={sortBy}
        onSortChange={setSortBy}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {
          if (searchQuery.trim()) addRecentSearch(searchQuery.trim());
        }}
        onReset={handleResetFilters}
        totalResults={filteredPoses.length}
      />

      {/* Poses Grid */}
      <PoseGrid
        poses={filteredPoses}
        emptyMessage="No photography poses match your filter parameters."
      />

      {/* Upload Custom Pose Modal */}
      <UploadPoseModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onPoseCreated={(newPose) => {
          setCustomPoses((prev) => [newPose, ...prev]);
        }}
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

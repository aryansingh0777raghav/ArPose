'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Sparkles, Plus, ImagePlus } from 'lucide-react';
import { POSES_DATA } from '@/data/poses';
import { Pose, GenderCategory } from '@/types/pose';
import { PoseGrid } from '@/components/pose/PoseGrid';
import { PoseFilters } from '@/components/pose/PoseFilters';
import { UploadPoseModal } from '@/components/pose/UploadPoseModal';
import { getCustomUserPoses } from '@/utils/storage';

function ExploreContent() {
  const searchParams = useSearchParams();

  const [gender, setGender] = useState<GenderCategory>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [customPoses, setCustomPoses] = useState<Pose[]>([]);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    // Load custom user poses stored locally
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
    if (q) {
      setSearchQuery(q);
    }
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  // Merge custom user uploaded poses with predefined editorial poses
  const allPoses = useMemo(() => {
    return [...customPoses, ...POSES_DATA];
  }, [customPoses]);

  const filteredPoses = useMemo(() => {
    return allPoses.filter((pose) => {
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
  }, [allPoses, gender, selectedCategory, selectedDifficulty, searchQuery]);

  const handleResetFilters = () => {
    setGender('all');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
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

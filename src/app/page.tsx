'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Search,
  Sparkles,
  Camera,
  Shirt,
  MapPin,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Layers,
  ImagePlus
} from 'lucide-react';
import { POSES_DATA } from '@/data/poses';
import { PoseGrid } from '@/components/pose/PoseGrid';
import { UploadPoseModal } from '@/components/pose/UploadPoseModal';
import { addRecentSearch, getCustomUserPoses } from '@/utils/storage';

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [customCount, setCustomCount] = useState(0);

  useEffect(() => {
    setCustomCount(getCustomUserPoses().length);
    const onCustom = () => setCustomCount(getCustomUserPoses().length);
    window.addEventListener('arpose-custom-poses-changed', onCustom);
    return () => window.removeEventListener('arpose-custom-poses-changed', onCustom);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery.trim());
      router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/explore');
    }
  };

  const menPosesCount = POSES_DATA.filter((p) => p.gender === 'men').length;
  const womenPosesCount = POSES_DATA.filter((p) => p.gender === 'women').length;

  // Deterministic calendar-day Pose of the Day spotlight
  const poseOfTheDay = useMemo(() => {
    const featured = POSES_DATA.filter((p) => p.featured);
    const pool = featured.length > 0 ? featured : POSES_DATA;
    const now = new Date();
    const dayIndex = Math.floor(
      (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) -
        Date.UTC(now.getFullYear(), 0, 0)) /
        86400000
    );
    return pool[dayIndex % pool.length];
  }, []);

  const trendingPoses = POSES_DATA.filter((p) => p.trending).slice(0, 4);
  const recentPoses = POSES_DATA.slice(0, 4);

  return (
    <div className="space-y-12 sm:space-y-16 animate-fadeIn pb-12">
      {/* Hero Section */}
      <section className="text-center pt-4 sm:pt-10 max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 text-medium-grey">
          <span className="w-1.5 h-1.5 rounded-full bg-obsidian dark:bg-pure-white" />
          <span>Monochrome Photography Companion</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-editorial font-bold tracking-tight text-obsidian dark:text-pure-white">
          Find Your Best Pose<span className="text-neutral-400">.</span>
        </h1>

        <p className="text-sm sm:text-base text-medium-grey max-w-xl mx-auto font-light leading-relaxed">
          Explore curated poses, master camera angles, and capture better photographs using your smartphone.
        </p>

        {/* Prominent Search Bar */}
        <form onSubmit={handleSearchSubmit} className="pt-2 max-w-xl mx-auto">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-4 h-4 text-medium-grey pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search poses by outfit, location, aesthetic, or keyword..."
              className="w-full pl-11 pr-28 py-3.5 text-xs sm:text-sm bg-soft-white/80 dark:bg-brand-900/60 border border-light-grey dark:border-brand-800 rounded-full text-obsidian dark:text-pure-white placeholder-medium-grey focus:outline-none focus:ring-1 focus:ring-obsidian dark:focus:ring-pure-white transition-all shadow-sm"
            />
            <button
              type="submit"
              className="absolute right-2 px-4 py-2 rounded-full bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-medium hover:opacity-90 transition-opacity"
            >
              Search
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-[11px] text-medium-grey">
            <span className="font-mono">Trending:</span>
            {['Black outfit', 'Stairs', 'Streetwear', 'Mirror selfie', 'Cafe portrait'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => router.push(`/explore?q=${encodeURIComponent(tag)}`)}
                className="hover:text-obsidian dark:hover:text-pure-white underline underline-offset-4"
              >
                {tag}
              </button>
            ))}
          </div>
        </form>
      </section>

      {/* Main Categories: Two Large Visual Editorial Cards (MEN & WOMEN) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-widest text-medium-grey">
            Pose Collections By Discipline
          </h2>
          <Link href="/explore" className="text-xs font-medium text-obsidian dark:text-pure-white hover:underline flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* MEN Card */}
          <Link
            href="/explore?gender=men"
            className="group relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-light-grey/80 dark:border-brand-800 shadow-md block"
          >
            <Image
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop"
              alt="Men Photography Poses"
              fill
              className="object-cover filter grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                {menPosesCount} Curated Poses
              </span>
              <h3 className="text-2xl sm:text-3xl font-editorial font-bold tracking-tight">
                MEN
              </h3>
              <p className="text-xs text-neutral-300 font-light flex items-center justify-between">
                <span>Explore streetwear, formal, candid, and seated positions.</span>
                <span className="p-2 rounded-full bg-white/10 group-hover:bg-white group-hover:text-black transition-colors ml-2">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </p>
            </div>
          </Link>

          {/* WOMEN Card */}
          <Link
            href="/explore?gender=women"
            className="group relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-light-grey/80 dark:border-brand-800 shadow-md block"
          >
            <Image
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop"
              alt="Women Photography Poses"
              fill
              className="object-cover filter grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                {womenPosesCount} Curated Poses
              </span>
              <h3 className="text-2xl sm:text-3xl font-editorial font-bold tracking-tight">
                WOMEN
              </h3>
              <p className="text-xs text-neutral-300 font-light flex items-center justify-between">
                <span>Explore haute couture, ethnic saree drapery, western strides, and beauty.</span>
                <span className="p-2 rounded-full bg-white/10 group-hover:bg-white group-hover:text-black transition-colors ml-2">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Quick Access Utility Bar */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-widest text-medium-grey">
            Quick Access
          </h2>
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="text-xs font-medium text-obsidian dark:text-pure-white hover:underline inline-flex items-center gap-1.5"
          >
            <ImagePlus className="w-3.5 h-3.5" />
            <span>Attach Custom Pose {customCount > 0 ? `(${customCount})` : ''}</span>
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="p-4 rounded-xl border border-obsidian/25 dark:border-white/25 bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-95 transition-all shadow-sm group flex flex-col justify-between h-28 text-left"
          >
            <div className="flex items-center justify-between w-full">
              <ImagePlus className="w-4 h-4" />
              <span className="text-[9px] font-mono uppercase opacity-80">+ AI Scan</span>
            </div>
            <div>
              <h4 className="text-xs font-semibold group-hover:underline">
                Attach Your Pose
              </h4>
              <p className="text-[11px] opacity-75">Analyze & overlay</p>
            </div>
          </button>

          <Link
            href="/assistant"
            className="p-4 rounded-xl border border-light-grey/80 dark:border-brand-800 bg-white dark:bg-[#141414] hover:border-obsidian/30 dark:hover:border-white/30 transition-all shadow-sm group flex flex-col justify-between h-28"
          >
            <div className="flex items-center justify-between">
              <Sparkles className="w-4 h-4 text-obsidian dark:text-pure-white" />
              <span className="text-[9px] font-mono uppercase text-medium-grey">BYOK</span>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-obsidian dark:text-pure-white group-hover:underline">
                AI Pose Assistant
              </h4>
              <p className="text-[11px] text-medium-grey">Smart direction & critique</p>
            </div>
          </Link>

          <Link
            href="/explore?q=outfit"
            className="p-4 rounded-xl border border-light-grey/80 dark:border-brand-800 bg-white dark:bg-[#141414] hover:border-obsidian/30 dark:hover:border-white/30 transition-all shadow-sm group flex flex-col justify-between h-28"
          >
            <div className="flex items-center justify-between">
              <Shirt className="w-4 h-4 text-obsidian dark:text-pure-white" />
              <span className="text-[9px] font-mono uppercase text-medium-grey">Wardrobe</span>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-obsidian dark:text-pure-white group-hover:underline">
                Outfit Poses
              </h4>
              <p className="text-[11px] text-medium-grey">Tailored to garments</p>
            </div>
          </Link>

          <Link
            href="/explore?q=outdoor"
            className="p-4 rounded-xl border border-light-grey/80 dark:border-brand-800 bg-white dark:bg-[#141414] hover:border-obsidian/30 dark:hover:border-white/30 transition-all shadow-sm group flex flex-col justify-between h-28"
          >
            <div className="flex items-center justify-between">
              <MapPin className="w-4 h-4 text-obsidian dark:text-pure-white" />
              <span className="text-[9px] font-mono uppercase text-medium-grey">Settings</span>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-obsidian dark:text-pure-white group-hover:underline">
                Location Poses
              </h4>
              <p className="text-[11px] text-medium-grey">Stairs, streets, cafes</p>
            </div>
          </Link>

          <Link
            href="/tips"
            className="p-4 rounded-xl border border-light-grey/80 dark:border-brand-800 bg-white dark:bg-[#141414] hover:border-obsidian/30 dark:hover:border-white/30 transition-all shadow-sm group flex flex-col justify-between h-28"
          >
            <div className="flex items-center justify-between">
              <BookOpen className="w-4 h-4 text-obsidian dark:text-pure-white" />
              <span className="text-[9px] font-mono uppercase text-medium-grey">Guide</span>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-obsidian dark:text-pure-white group-hover:underline">
                Photography Tips
              </h4>
              <p className="text-[11px] text-medium-grey">Angles, light, and framing</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Pose of the Day Spotlight */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-obsidian dark:bg-pure-white" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-medium-grey">
              Pose of the Day
            </h2>
          </div>
          <span className="text-xs font-mono text-medium-grey">Editorial Pick</span>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border border-light-grey/80 dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/30 flex flex-col md:flex-row items-center gap-6 sm:gap-8 shadow-sm">
          <div className="relative w-full md:w-64 aspect-[3/4] rounded-xl overflow-hidden shadow-lg border border-light-grey dark:border-brand-800 flex-shrink-0">
            <Image
              src={poseOfTheDay.coverImage}
              alt={poseOfTheDay.title}
              fill
              className="object-cover filter grayscale contrast-125"
            />
          </div>

          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-obsidian text-white dark:bg-pure-white dark:text-obsidian">
                {poseOfTheDay.difficulty}
              </span>
              <span className="text-xs font-mono uppercase text-medium-grey">
                {poseOfTheDay.category} • {poseOfTheDay.gender}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-editorial font-bold text-obsidian dark:text-pure-white">
              {poseOfTheDay.title}
            </h3>

            <p className="text-xs sm:text-sm text-medium-grey leading-relaxed">
              {poseOfTheDay.instructions.bodyPositioning}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs pt-1 border-t border-light-grey/60 dark:border-brand-800/60">
              <div>
                <span className="font-mono text-[10px] uppercase text-medium-grey block">Outfit Match:</span>
                <span className="text-obsidian dark:text-pure-white">{poseOfTheDay.recommendedOutfit}</span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-medium-grey block">Setting:</span>
                <span className="text-obsidian dark:text-pure-white">{poseOfTheDay.recommendedSetting}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Link
                href={`/pose/${poseOfTheDay.id}`}
                className="px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                <span>Read Full Guidance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href={`/camera?poseId=${poseOfTheDay.id}`}
                className="px-4 py-2 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 text-obsidian dark:text-pure-white text-xs font-medium hover:bg-light-grey dark:hover:bg-brand-800 transition-colors inline-flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Try In Camera</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Poses Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-obsidian dark:text-pure-white" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-medium-grey">
              Trending In Community
            </h2>
          </div>
          <Link href="/explore" className="text-xs font-medium text-obsidian dark:text-pure-white hover:underline flex items-center gap-1">
            <span>Explore All</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <PoseGrid poses={trendingPoses} />
      </section>

      {/* Recently Added Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-obsidian dark:text-pure-white" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-medium-grey">
              Recently Curated
            </h2>
          </div>
          <Link href="/explore" className="text-xs font-medium text-obsidian dark:text-pure-white hover:underline flex items-center gap-1">
            <span>Browse Library</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <PoseGrid poses={recentPoses} />
      </section>

      <UploadPoseModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </div>
  );
}

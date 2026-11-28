'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Camera,
  Bookmark,
  Share2,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  ArrowLeft,
  Shirt,
  MapPin,
  Compass,
  Check,
  Trash2
} from 'lucide-react';
import { POSES_DATA } from '@/data/poses';
import { Pose, PoseCollection } from '@/types/pose';
import { PoseCard } from '@/components/pose/PoseCard';
import {
  isPoseFavorited,
  toggleFavoritePose,
  recordRecentPose,
  getSavedCollections,
  togglePoseInCollection,
  getCustomUserPoses,
  deleteCustomUserPose
} from '@/utils/storage';

export default function PoseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const poseId = params?.id as string;

  const [pose, setPose] = useState<Pose | null>(null);
  const [loading, setLoading] = useState(true);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [activeImageIndex, poseId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFullscreen]);

  // Accordion open states
  const [openGuidance, setOpenGuidance] = useState<Record<string, boolean>>({
    camera: true,
    lighting: true,
    background: false,
    outfit: false,
    composition: false,
  });

  // Collection picker drawer
  const [showCollectionPicker, setShowCollectionPicker] = useState(false);
  const [collections, setCollections] = useState<PoseCollection[]>([]);

  useEffect(() => {
    const preset = POSES_DATA.find((p) => p.id === poseId);
    if (preset) {
      setPose(preset);
      setLoading(false);
    } else {
      const customs = getCustomUserPoses();
      const custom = customs.find((p) => p.id === poseId);
      setPose(custom || null);
      setLoading(false);
    }
  }, [poseId]);

  useEffect(() => {
    if (pose) {
      recordRecentPose(pose.id);
      setIsSaved(isPoseFavorited(pose.id));
      setCollections(getSavedCollections());
    }
  }, [pose]);

  if (loading) {
    return (
      <div className="py-24 text-center space-y-2">
        <div className="w-6 h-6 border-2 border-obsidian dark:border-pure-white border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-mono text-medium-grey">Loading pose profile...</p>
      </div>
    );
  }

  if (!pose) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-xl font-bold text-obsidian dark:text-pure-white">Pose Not Found</h2>
        <p className="text-xs text-medium-grey">The requested pose may have been moved or does not exist.</p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Explore</span>
        </Link>
      </div>
    );
  }

  const allImages = [pose.coverImage, ...(pose.additionalImages || [])];

  const handleToggleFavorite = () => {
    const next = toggleFavoritePose(pose.id);
    setIsSaved(next);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${pose.title} — ArPose.`,
        text: `Discover how to perform the "${pose.title}" pose on ArPose.`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const toggleAccordion = (key: string) => {
    setOpenGuidance((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const relatedPoses = POSES_DATA.filter(
    (p) => p.category === pose.category && p.id !== pose.id
  ).slice(0, 4);

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-16 animate-fadeIn">
      {/* Top Breadcrumb & Action Strip */}
      <div className="flex items-center justify-between text-xs text-medium-grey">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 hover:text-obsidian dark:hover:text-pure-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Library</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            type="button"
            className="p-2 rounded-full hover:bg-light-grey dark:hover:bg-brand-800 text-medium-grey hover:text-obsidian dark:hover:text-pure-white transition-colors"
            title="Share Pose"
          >
            {isCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setShowCollectionPicker(!showCollectionPicker)}
            type="button"
            className="px-3 py-1.5 rounded-full border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 text-xs font-medium transition-colors"
          >
            Collections
          </button>

          <button
            onClick={handleToggleFavorite}
            type="button"
            className={`p-2 rounded-full border transition-colors ${
              isSaved
                ? 'bg-obsidian text-white border-obsidian dark:bg-pure-white dark:text-obsidian dark:border-pure-white'
                : 'border-light-grey dark:border-brand-800 hover:bg-light-grey dark:hover:bg-brand-800 text-medium-grey'
            }`}
            title={isSaved ? 'Remove from Saved' : 'Save Pose'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          {pose.isCustom && (
            <button
              onClick={() => {
                if (confirm('Delete this attached custom pose?')) {
                  deleteCustomUserPose(pose.id);
                  router.push('/saved');
                }
              }}
              type="button"
              className="p-2 rounded-full border border-red-200 dark:border-red-900/60 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
              title="Delete Custom Pose"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Collection Picker Dropdown */}
      {showCollectionPicker && (
        <div className="p-4 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#141414] shadow-lg space-y-2 animate-fadeIn">
          <span className="text-xs font-mono uppercase text-medium-grey block">
            Add to Collection:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {collections.map((col) => {
              const inCol = col.poseIds.includes(pose.id);
              return (
                <button
                  key={col.id}
                  onClick={() => {
                    togglePoseInCollection(col.id, pose.id);
                    setCollections(getSavedCollections());
                  }}
                  type="button"
                  className={`p-2 rounded-lg text-xs font-medium border text-left flex items-center justify-between transition-colors ${
                    inCol
                      ? 'border-obsidian bg-obsidian text-white dark:border-white dark:bg-pure-white dark:text-obsidian'
                      : 'border-light-grey dark:border-brand-800 hover:bg-soft-white dark:hover:bg-brand-900'
                  }`}
                >
                  <span className="truncate">{col.name}</span>
                  {inCol && <Check className="w-3.5 h-3.5 ml-1 flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Two-Column Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Visual Photography Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-light-grey/40 dark:bg-brand-900/40 border border-light-grey/80 dark:border-brand-800 shadow-md group">
            {imageError ? (
              <div className="absolute inset-0 bg-neutral-900 flex flex-col items-center justify-center p-6 text-center text-neutral-400 space-y-2">
                <Camera className="w-8 h-8 text-neutral-500" />
                <span className="text-xs font-medium text-neutral-200">{pose.title}</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                  Reference Offline
                </span>
              </div>
            ) : (
              <Image
                src={allImages[activeImageIndex]}
                alt={pose.title}
                fill
                priority
                unoptimized={Boolean(pose.isCustom || allImages[activeImageIndex]?.startsWith('data:') || allImages[activeImageIndex]?.startsWith('blob:'))}
                onError={() => setImageError(true)}
                className="object-cover filter grayscale contrast-[1.2] brightness-[0.98] transition-transform duration-500"
              />
            )}

            {/* Fullscreen Trigger */}
            <button
              onClick={() => setIsFullscreen(true)}
              type="button"
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md transition-colors"
              title="View Fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Multiple angle carousel buttons */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setActiveImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))
                  }
                  type="button"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/85 backdrop-blur-md transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() =>
                    setActiveImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))
                  }
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/85 backdrop-blur-md transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Bottom thumbnail indicators */}
            {allImages.length > 1 && (
              <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-1.5 z-10">
                {allImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    type="button"
                    className={`h-1.5 rounded-full transition-all ${
                      activeImageIndex === i ? 'w-6 bg-white' : 'w-2 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Primary Action Button: "Try This Pose" */}
          <Link
            href={`/camera?poseId=${pose.id}`}
            className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-90 font-semibold text-sm shadow-xl transition-all active:scale-[0.99]"
          >
            <Camera className="w-4 h-4" />
            <span>Try This Pose In Camera Guide</span>
          </Link>
        </div>

        {/* Right: Pose Instructions & Photography Guidance */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header Info */}
          <div className="space-y-2 border-b border-light-grey/80 dark:border-brand-800 pb-5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 text-obsidian dark:text-pure-white font-medium">
                {pose.difficulty}
              </span>
              {pose.isCustom && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-600 text-white font-semibold shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  Custom AI Analyzed
                </span>
              )}
              <span className="text-xs font-mono uppercase text-medium-grey">
                {pose.category} • {pose.gender}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-editorial font-bold text-obsidian dark:text-pure-white tracking-tight">
              {pose.title}
            </h1>

            <div className="grid grid-cols-2 gap-3 pt-3 text-xs">
              <div className="flex items-start gap-2 p-2.5 rounded-xl bg-soft-white/60 dark:bg-brand-900/30 border border-light-grey/60 dark:border-brand-800/40">
                <Shirt className="w-4 h-4 text-medium-grey flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-[10px] uppercase text-medium-grey block">Recommended Outfit</span>
                  <span className="text-obsidian dark:text-pure-white font-medium">{pose.recommendedOutfit}</span>
                </div>
              </div>

              <div className="flex items-start gap-2 p-2.5 rounded-xl bg-soft-white/60 dark:bg-brand-900/30 border border-light-grey/60 dark:border-brand-800/40">
                <MapPin className="w-4 h-4 text-medium-grey flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-[10px] uppercase text-medium-grey block">Ideal Setting</span>
                  <span className="text-obsidian dark:text-pure-white font-medium">{pose.recommendedSetting}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section: "How to Perform This Pose" */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-widest text-medium-grey flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              How to Perform This Pose
            </h2>

            <div className="space-y-2.5 text-xs">
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#141414] border border-light-grey/80 dark:border-brand-800 space-y-1">
                <span className="font-mono text-[10px] uppercase text-medium-grey block">
                  1. Body Positioning & Torso Angle
                </span>
                <p className="text-obsidian dark:text-pure-white leading-relaxed">
                  {pose.instructions.bodyPositioning}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-[#141414] border border-light-grey/80 dark:border-brand-800 space-y-1">
                <span className="font-mono text-[10px] uppercase text-medium-grey block">
                  2. Hand & Arm Placement
                </span>
                <p className="text-obsidian dark:text-pure-white leading-relaxed">
                  {pose.instructions.handPlacement}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-[#141414] border border-light-grey/80 dark:border-brand-800 space-y-1">
                <span className="font-mono text-[10px] uppercase text-medium-grey block">
                  3. Leg & Stance Positioning
                </span>
                <p className="text-obsidian dark:text-pure-white leading-relaxed">
                  {pose.instructions.legPositioning}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#141414] border border-light-grey/80 dark:border-brand-800 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-medium-grey block">
                    4. Head & Chin Direction
                  </span>
                  <p className="text-obsidian dark:text-pure-white leading-relaxed">
                    {pose.instructions.headDirection}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-[#141414] border border-light-grey/80 dark:border-brand-800 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-medium-grey block">
                    5. Facial Expression & Gaze
                  </span>
                  <p className="text-obsidian dark:text-pure-white leading-relaxed">
                    {pose.instructions.facialExpression}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-[#141414] border border-light-grey/80 dark:border-brand-800 space-y-1">
                <span className="font-mono text-[10px] uppercase text-medium-grey block">
                  6. Posture & Spine Alignment
                </span>
                <p className="text-obsidian dark:text-pure-white leading-relaxed">
                  {pose.instructions.bodyPosture}
                </p>
              </div>
            </div>
          </div>

          {/* Section: "Photography Guidance" Expandables */}
          <div className="space-y-3 pt-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-medium-grey">
              Photography Guidance
            </h2>

            <div className="space-y-2 text-xs">
              {/* 1. Camera & Angle */}
              <div className="rounded-xl border border-light-grey/80 dark:border-brand-800 bg-soft-white/40 dark:bg-brand-900/20 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleAccordion('camera')}
                  className="w-full p-3.5 flex items-center justify-between font-medium text-obsidian dark:text-pure-white hover:bg-light-grey/40 dark:hover:bg-brand-800/40 transition-colors"
                >
                  <span>1. Camera Height & Angle</span>
                  <ChevronDown className={`w-4 h-4 text-medium-grey transition-transform ${openGuidance.camera ? 'rotate-180' : ''}`} />
                </button>
                {openGuidance.camera && (
                  <div className="p-3.5 pt-0 text-medium-grey border-t border-light-grey/60 dark:border-brand-800/40 leading-relaxed">
                    {pose.guidance.cameraAngle}
                  </div>
                )}
              </div>

              {/* 2. Lighting */}
              <div className="rounded-xl border border-light-grey/80 dark:border-brand-800 bg-soft-white/40 dark:bg-brand-900/20 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleAccordion('lighting')}
                  className="w-full p-3.5 flex items-center justify-between font-medium text-obsidian dark:text-pure-white hover:bg-light-grey/40 dark:hover:bg-brand-800/40 transition-colors"
                >
                  <span>2. Monochrome Lighting Direction</span>
                  <ChevronDown className={`w-4 h-4 text-medium-grey transition-transform ${openGuidance.lighting ? 'rotate-180' : ''}`} />
                </button>
                {openGuidance.lighting && (
                  <div className="p-3.5 pt-0 text-medium-grey border-t border-light-grey/60 dark:border-brand-800/40 leading-relaxed">
                    {pose.guidance.lighting}
                  </div>
                )}
              </div>

              {/* 3. Background */}
              <div className="rounded-xl border border-light-grey/80 dark:border-brand-800 bg-soft-white/40 dark:bg-brand-900/20 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleAccordion('background')}
                  className="w-full p-3.5 flex items-center justify-between font-medium text-obsidian dark:text-pure-white hover:bg-light-grey/40 dark:hover:bg-brand-800/40 transition-colors"
                >
                  <span>3. Background Separation & Depth</span>
                  <ChevronDown className={`w-4 h-4 text-medium-grey transition-transform ${openGuidance.background ? 'rotate-180' : ''}`} />
                </button>
                {openGuidance.background && (
                  <div className="p-3.5 pt-0 text-medium-grey border-t border-light-grey/60 dark:border-brand-800/40 leading-relaxed">
                    {pose.guidance.background}
                  </div>
                )}
              </div>

              {/* 4. Outfit Suggestions */}
              <div className="rounded-xl border border-light-grey/80 dark:border-brand-800 bg-soft-white/40 dark:bg-brand-900/20 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleAccordion('outfit')}
                  className="w-full p-3.5 flex items-center justify-between font-medium text-obsidian dark:text-pure-white hover:bg-light-grey/40 dark:hover:bg-brand-800/40 transition-colors"
                >
                  <span>4. Wardrobe & Fabric Suggestions</span>
                  <ChevronDown className={`w-4 h-4 text-medium-grey transition-transform ${openGuidance.outfit ? 'rotate-180' : ''}`} />
                </button>
                {openGuidance.outfit && (
                  <div className="p-3.5 pt-0 text-medium-grey border-t border-light-grey/60 dark:border-brand-800/40 leading-relaxed">
                    {pose.guidance.outfitSuggestions}
                  </div>
                )}
              </div>

              {/* 5. Composition Tips */}
              <div className="rounded-xl border border-light-grey/80 dark:border-brand-800 bg-soft-white/40 dark:bg-brand-900/20 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleAccordion('composition')}
                  className="w-full p-3.5 flex items-center justify-between font-medium text-obsidian dark:text-pure-white hover:bg-light-grey/40 dark:hover:bg-brand-800/40 transition-colors"
                >
                  <span>5. Framing & Composition Grid Rules</span>
                  <ChevronDown className={`w-4 h-4 text-medium-grey transition-transform ${openGuidance.composition ? 'rotate-180' : ''}`} />
                </button>
                {openGuidance.composition && (
                  <div className="p-3.5 pt-0 text-medium-grey border-t border-light-grey/60 dark:border-brand-800/40 leading-relaxed">
                    {pose.guidance.compositionTips}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Poses in the Same Category */}
      {relatedPoses.length > 0 && (
        <div className="pt-10 border-t border-light-grey/80 dark:border-brand-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono uppercase tracking-widest text-medium-grey">
              More {pose.category} Poses
            </h3>
            <Link
              href={`/explore?category=${encodeURIComponent(pose.category)}`}
              className="text-xs text-obsidian dark:text-pure-white hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {relatedPoses.map((p) => (
              <PoseCard key={p.id} pose={p} />
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Photo Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fadeIn">
          <button
            onClick={() => setIsFullscreen(false)}
            type="button"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative w-full max-w-4xl h-[85vh]">
            <Image
              src={allImages[activeImageIndex]}
              alt={pose.title}
              fill
              unoptimized
              className="object-contain filter grayscale contrast-125"
            />
          </div>
        </div>
      )}
    </div>
  );
}

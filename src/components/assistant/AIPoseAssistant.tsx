'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  Key,
  Camera,
  Upload,
  ArrowRight,
  Sliders,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Compass,
  Shirt
} from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AIConfig, AIPoseSuggestionResponse, PhotoAnalysisFeedback } from '@/types/ai';
import { getAIConfig } from '@/utils/storage';
import { generatePoseSuggestions, analyzePhoto } from '@/utils/aiService';
import { compressImageFile } from '@/utils/imageAnalysis';
import { AISettingsModal } from './AISettingsModal';

export const AIPoseAssistant: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'analysis' ? 'analysis' : 'suggestions';

  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'suggestions' | 'analysis'>(initialMode);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [aiConfig, setAIConfig] = useState<AIConfig>({
    provider: 'groq',
    apiKey: '',
    model: 'llama-3.3-70b-versatile',
  });

  // Form states for suggestions
  const [gender, setGender] = useState<'men' | 'women' | 'any'>('any');
  const [category, setCategory] = useState('Casual');
  const [outfit, setOutfit] = useState('');
  const [location, setLocation] = useState('');
  const [aesthetic, setAesthetic] = useState('Monochrome Editorial');
  const [userPrompt, setUserPrompt] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState<AIPoseSuggestionResponse[]>([]);

  // Photo analysis states
  const [analysisImage, setAnalysisImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisFeedback, setAnalysisFeedback] = useState<PhotoAnalysisFeedback | null>(null);

  useEffect(() => {
    setMounted(true);
    setAIConfig(getAIConfig());

    const handleConfigChange = () => setAIConfig(getAIConfig());
    window.addEventListener('arpose-ai-config-changed', handleConfigChange);

    // Check if there is a pending image from camera capture
    if (typeof window !== 'undefined') {
      const pending = sessionStorage.getItem('arpose_pending_photo_analysis');
      if (pending) {
        setAnalysisImage(pending);
        setActiveTab('analysis');
        sessionStorage.removeItem('arpose_pending_photo_analysis');
      }
    }

    return () => window.removeEventListener('arpose-ai-config-changed', handleConfigChange);
  }, []);

  const handleGenerate = async (presetPrompt?: string) => {
    setIsGenerating(true);
    const req = {
      gender,
      category,
      outfit,
      location,
      aesthetic,
      userPrompt: presetPrompt || userPrompt,
    };
    try {
      const results = await generatePoseSuggestions(req, aiConfig);
      setSuggestions(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const compressed = await compressImageFile(file);
      if (compressed) {
        setAnalysisImage(compressed);
        setAnalysisFeedback(null);
      }
    }
  };

  const handleAnalyzePhoto = async () => {
    if (!analysisImage) return;
    setIsAnalyzing(true);
    try {
      const feedback = await analyzePhoto(analysisImage, aiConfig);
      setAnalysisFeedback(feedback);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const quickPresets = [
    { label: 'Black oversized shirt', outfit: 'Black oversized shirt, wide trousers', loc: 'Urban concrete street', gen: 'men' as const },
    { label: 'Rooftop golden hour', outfit: 'Minimalist blazer and tee', loc: 'Rooftop terrace at sunset', gen: 'women' as const },
    { label: 'Coffee shop candid', outfit: 'Cozy wool knit sweater', loc: 'Window cafe table', gen: 'any' as const },
    { label: 'Traditional ethnic look', outfit: 'Classic ethnic formal attire', loc: 'Stone courtyard corridor', gen: 'any' as const },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* BYOK Status Banner */}
      <div className="p-4 rounded-xl border border-light-grey dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-obsidian text-white dark:bg-pure-white dark:text-obsidian">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-semibold text-obsidian dark:text-pure-white">
                AI Photography Director
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-light-grey dark:bg-brand-800 text-medium-grey">
                {mounted && aiConfig.apiKey ? `${aiConfig.provider.toUpperCase()} Active` : 'Local Expert Engine'}
              </span>
            </div>
            <p className="text-[11px] text-medium-grey mt-0.5">
              {mounted && aiConfig.apiKey
                ? `Using ${aiConfig.model} with your private BYOK credentials.`
                : 'Runs seamlessly offline with curated professional photography rules.'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsSettingsOpen(true)}
          type="button"
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 text-obsidian dark:text-pure-white hover:bg-light-grey dark:hover:bg-brand-800 transition-colors shadow-sm"
        >
          <Key className="w-3.5 h-3.5" />
          <span>Configure BYOK</span>
        </button>
      </div>

      {/* Main Mode Tabs */}
      <div className="flex border-b border-light-grey dark:border-brand-800">
        <button
          onClick={() => setActiveTab('suggestions')}
          type="button"
          className={`pb-3 px-4 text-xs font-medium border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'suggestions'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
          <span>Pose Director</span>
        </button>

        <button
          onClick={() => setActiveTab('analysis')}
          type="button"
          className={`pb-3 px-4 text-xs font-medium border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'analysis'
              ? 'border-obsidian text-obsidian dark:border-pure-white dark:text-pure-white'
              : 'border-transparent text-medium-grey hover:text-obsidian dark:hover:text-pure-white'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>Photo Feedback & Vision</span>
        </button>
      </div>

      {/* TAB 1: POSE SUGGESTIONS */}
      {activeTab === 'suggestions' && (
        <div className="space-y-6">
          {/* Quick Preset Inspiration Chips */}
          <div>
            <span className="text-[11px] font-mono text-medium-grey uppercase tracking-wider block mb-2">
              Quick Inspiration Prompts
            </span>
            <div className="flex flex-wrap gap-2">
              {quickPresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setOutfit(preset.outfit);
                    setLocation(preset.loc);
                    setGender(preset.gen);
                    handleGenerate(`Focus on outfit: ${preset.outfit} at ${preset.loc}`);
                  }}
                  type="button"
                  className="px-3 py-1.5 rounded-full text-xs border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900/40 text-dark-grey dark:text-brand-300 hover:border-obsidian dark:hover:border-pure-white transition-colors"
                >
                  &ldquo;{preset.label}&rdquo;
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Specification Form */}
          <div className="p-5 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#151515] space-y-4 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Gender */}
              <div>
                <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                  Target Subject
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as 'men' | 'women' | 'any')}
                  className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                >
                  <option value="any">Any / Unisex</option>
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                >
                  <option value="Casual">Casual</option>
                  <option value="Streetwear">Streetwear</option>
                  <option value="Formal">Formal</option>
                  <option value="Traditional">Traditional / Ethnic</option>
                  <option value="Portrait">Portrait / DP</option>
                  <option value="Travel">Travel & Landscape</option>
                  <option value="Mirror Selfie">Mirror Selfie</option>
                </select>
              </div>

              {/* Aesthetic */}
              <div>
                <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                  Aesthetic Mood
                </label>
                <select
                  value={aesthetic}
                  onChange={(e) => setAesthetic(e.target.value)}
                  className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                >
                  <option value="Monochrome Editorial">Monochrome Editorial</option>
                  <option value="Minimalist Modern">Minimalist Modern</option>
                  <option value="Moody & Cinematic">Moody & Cinematic</option>
                  <option value="High-Fashion Vogue">High-Fashion Vogue</option>
                  <option value="Relaxed Candid">Relaxed Candid</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Outfit */}
              <div>
                <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1 flex items-center gap-1">
                  <Shirt className="w-3 h-3" />
                  What Are You Wearing?
                </label>
                <input
                  type="text"
                  value={outfit}
                  onChange={(e) => setOutfit(e.target.value)}
                  placeholder="e.g. Black trench coat, white crewneck tee, denim..."
                  className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white placeholder-medium-grey"
                />
              </div>

              {/* Location */}
              <div>
                <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1 flex items-center gap-1">
                  <Compass className="w-3 h-3" />
                  Location / Setting
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Concrete stairs, cafe patio, rooftop at sunset..."
                  className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white placeholder-medium-grey"
                />
              </div>
            </div>

            {/* Custom Notes */}
            <div>
              <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                Specific Creative Requests (Optional)
              </label>
              <input
                type="text"
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="e.g. Want a pose that looks effortless without holding phone, sharp jawline focus"
                className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white placeholder-medium-grey"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => handleGenerate()}
                disabled={isGenerating}
                type="button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-90 transition-all font-medium text-xs shadow-md disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isGenerating ? 'Directing Poses...' : 'Generate Poses'}</span>
              </button>
            </div>
          </div>

          {/* Results Grid */}
          {suggestions.length > 0 && (
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-medium-grey">
                Recommended Direction ({suggestions.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suggestions.map((sug, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#151515] flex flex-col justify-between space-y-4 shadow-sm hover:border-obsidian/30 dark:hover:border-white/30 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-soft-white dark:bg-brand-900 text-medium-grey border border-light-grey dark:border-brand-800">
                          {sug.vibe}
                        </span>
                        <div className="flex gap-1">
                          {sug.suggestedTags?.map((t, i) => (
                            <span key={i} className="text-[9px] font-mono text-medium-grey">
                              #{t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3 className="text-base font-semibold text-obsidian dark:text-pure-white">
                        {sug.title}
                      </h3>
                      <p className="text-xs text-medium-grey leading-relaxed">
                        {sug.concept}
                      </p>

                      <div className="space-y-2 pt-2 border-t border-light-grey/60 dark:border-brand-800/60 text-xs">
                        <div>
                          <span className="font-mono text-[10px] uppercase text-medium-grey block">
                            Posture Direction:
                          </span>
                          <p className="text-obsidian dark:text-pure-white mt-0.5">
                            {sug.postureDescription}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-[10px] uppercase text-medium-grey block">
                            Hands Placement:
                          </span>
                          <p className="text-obsidian dark:text-pure-white mt-0.5">
                            {sug.handPlacement}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                          <div>
                            <span className="font-mono text-[10px] uppercase text-medium-grey block">
                              Lens & Angle:
                            </span>
                            <span className="text-obsidian dark:text-pure-white">{sug.cameraAngle}</span>
                          </div>
                          <div>
                            <span className="font-mono text-[10px] uppercase text-medium-grey block">
                              Monochrome Light:
                            </span>
                            <span className="text-obsidian dark:text-pure-white">{sug.lightingAdvice}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => router.push('/camera')}
                      type="button"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-obsidian/20 dark:border-white/20 bg-soft-white dark:bg-brand-900 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white text-xs font-medium transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Open Camera Guide</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PHOTO ANALYSIS & VISION */}
      {activeTab === 'analysis' && (
        <div className="space-y-6">
          <div className="p-5 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#151515] space-y-4">
            <h4 className="text-sm font-semibold text-obsidian dark:text-pure-white">
              Upload Photograph for Editorial Critique
            </h4>
            <p className="text-xs text-medium-grey max-w-xl">
              Get an objective, professional evaluation of your body alignment, camera angle, rule-of-thirds balance, and monochrome contrast.
            </p>

            {/* Drop / Upload Zone */}
            <div className="relative border-2 border-dashed border-light-grey dark:border-brand-800 rounded-xl p-6 text-center hover:border-obsidian dark:hover:border-white transition-colors">
              {analysisImage ? (
                <div className="relative aspect-[3/4] max-w-xs mx-auto rounded-lg overflow-hidden border border-light-grey dark:border-brand-800">
                  <Image
                    src={analysisImage}
                    alt="Upload for analysis"
                    fill
                    unoptimized
                    className="object-contain filter grayscale"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-full bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 flex items-center justify-center mx-auto text-medium-grey">
                    <Upload className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-medium text-obsidian dark:text-pure-white">
                    Click to select or drag photo here
                  </p>
                  <p className="text-[11px] text-medium-grey">
                    Supports JPEG, PNG, WebP up to 10MB
                  </p>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>

            {analysisImage && (
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAnalysisImage(null);
                    setAnalysisFeedback(null);
                  }}
                  className="text-xs text-medium-grey hover:text-obsidian dark:hover:text-pure-white"
                >
                  Choose Different Photo
                </button>

                <button
                  type="button"
                  onClick={handleAnalyzePhoto}
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-90 text-xs font-semibold shadow-md disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAnalyzing ? 'Analyzing Alignment...' : 'Analyze Photograph'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Feedback Output */}
          {analysisFeedback && (
            <div className="p-6 rounded-2xl border border-light-grey dark:border-brand-800 bg-white dark:bg-[#151515] space-y-5 animate-fadeIn shadow-sm">
              {analysisFeedback.apiError && (
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-600 dark:text-amber-400">
                  ⚠️ Vision API returned an error ({analysisFeedback.apiError}). Showing local pixel-vision critique instead.
                </div>
              )}
              <div className="flex items-center justify-between border-b border-light-grey/80 dark:border-brand-800 pb-4">
                <div>
                  <span className="text-[11px] font-mono text-medium-grey uppercase tracking-wider">
                    Overall Pose Mastery Score
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-mono font-bold text-obsidian dark:text-pure-white">
                      {analysisFeedback.score}
                    </span>
                    <span className="text-sm font-mono text-medium-grey">/ 100</span>
                  </div>
                </div>

                <div className="max-w-md text-right text-xs text-medium-grey">
                  {analysisFeedback.overallImpression}
                </div>
              </div>

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-soft-white dark:bg-brand-900/40 border border-light-grey/80 dark:border-brand-800/80 space-y-2">
                  <span className="text-xs font-semibold text-obsidian dark:text-pure-white flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    Key Strengths
                  </span>
                  <ul className="space-y-1.5 text-xs text-medium-grey">
                    {analysisFeedback.strengths.map((str, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-obsidian dark:text-pure-white font-mono">•</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-soft-white dark:bg-brand-900/40 border border-light-grey/80 dark:border-brand-800/80 space-y-2">
                  <span className="text-xs font-semibold text-obsidian dark:text-pure-white flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-amber-500" />
                    Refinement Opportunities
                  </span>
                  <ul className="space-y-1.5 text-xs text-medium-grey">
                    {analysisFeedback.improvements.map((imp, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-obsidian dark:text-pure-white font-mono">•</span>
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Specific Technical Critiques */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                <div className="p-3 rounded-lg border border-light-grey/60 dark:border-brand-800/60">
                  <span className="font-mono text-[10px] uppercase text-medium-grey block mb-1">
                    Body Alignment:
                  </span>
                  <p className="text-obsidian dark:text-pure-white leading-relaxed">
                    {analysisFeedback.bodyAlignment}
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-light-grey/60 dark:border-brand-800/60">
                  <span className="font-mono text-[10px] uppercase text-medium-grey block mb-1">
                    Framing & Angle:
                  </span>
                  <p className="text-obsidian dark:text-pure-white leading-relaxed">
                    {analysisFeedback.framingAndAngle}
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-light-grey/60 dark:border-brand-800/60">
                  <span className="font-mono text-[10px] uppercase text-medium-grey block mb-1">
                    Monochrome Lighting:
                  </span>
                  <p className="text-obsidian dark:text-pure-white leading-relaxed">
                    {analysisFeedback.lightingQuality}
                  </p>
                </div>
              </div>

              {/* Suggested Next Pose */}
              <div className="pt-2 border-t border-light-grey/60 dark:border-brand-800/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-medium-grey block">
                    Recommended Next Pose to Master
                  </span>
                  <span className="text-xs font-semibold text-obsidian dark:text-pure-white">
                    {analysisFeedback.suggestedNextPose}
                  </span>
                </div>

                <button
                  onClick={() => router.push('/explore')}
                  type="button"
                  className="inline-flex items-center gap-1 text-xs font-medium text-obsidian dark:text-pure-white hover:underline"
                >
                  <span>Explore Pose</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* BYOK Settings Modal */}
      <AISettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSaved={() => setAIConfig(getAIConfig())}
      />
    </div>
  );
};

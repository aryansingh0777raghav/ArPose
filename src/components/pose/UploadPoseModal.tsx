'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  X,
  Sparkles,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  ImagePlus
} from 'lucide-react';
import { Pose, PoseCategory, DifficultyLevel } from '@/types/pose';
import { AIConfig } from '@/types/ai';
import { getAIConfig, saveAIConfig, saveCustomUserPose } from '@/utils/storage';
import { analyzeUploadedPoseImage } from '@/utils/aiService';

interface UploadPoseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPoseCreated?: (newPose: Pose) => void;
}

export const UploadPoseModal: React.FC<UploadPoseModalProps> = ({
  isOpen,
  onClose,
  onPoseCreated,
}) => {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [aiConfig, setAiConfig] = useState<AIConfig>(() => getAIConfig());
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [keyProvider, setKeyProvider] = useState<'groq' | 'gemini' | 'openai'>('groq');

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAdvancedEdit, setShowAdvancedEdit] = useState(false);

  // Generated or edited pose fields
  const [title, setTitle] = useState('');
  const [gender, setGender] = useState<'men' | 'women' | 'unisex'>('unisex');
  const [category, setCategory] = useState<PoseCategory>('Casual');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Medium');
  const [recommendedOutfit, setRecommendedOutfit] = useState('');
  const [recommendedSetting, setRecommendedSetting] = useState('');

  // Instructions
  const [bodyPositioning, setBodyPositioning] = useState('');
  const [handPlacement, setHandPlacement] = useState('');
  const [legPositioning, setLegPositioning] = useState('');
  const [headDirection, setHeadDirection] = useState('');
  const [facialExpression, setFacialExpression] = useState('');
  const [bodyPosture, setBodyPosture] = useState('');

  // Guidance
  const [cameraAngle, setCameraAngle] = useState('');
  const [lighting, setLighting] = useState('');
  const [background, setBackground] = useState('');
  const [outfitSuggestions, setOutfitSuggestions] = useState('');
  const [compositionTips, setCompositionTips] = useState('');

  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [apiErrorMessage, setApiErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll whenever modal is open so background never jumps or scrolls
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const handleReset = () => {
    setUploadedImage(null);
    setHasAnalyzed(false);
    setIsAnalyzing(false);
    setApiErrorMessage(null);
    setTitle('');
  };

  const compressImageFile = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new window.Image();
        img.onload = () => {
          const maxDim = 800;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(e.target?.result as string);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => resolve(e.target?.result as string);
        img.src = e.target?.result as string;
      };
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });
  };

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsAnalyzing(true);
      setApiErrorMessage(null);
      const compressed = await compressImageFile(file);
      setUploadedImage(compressed);
      setHasAnalyzed(false);
      runAIAnalysis(compressed);
    }
  };

  const runAIAnalysis = async (imgData: string) => {
    setIsAnalyzing(true);
    setApiErrorMessage(null);
    const config = getAIConfig();
    try {
      const result = await analyzeUploadedPoseImage(imgData, config);

      if (result.apiError) {
        setApiErrorMessage(result.apiError);
      }

      setTitle(result.title || 'My Reference Pose');
      if (result.gender) setGender(result.gender);
      if (result.category) setCategory(result.category);
      if (result.difficulty) setDifficulty(result.difficulty);
      if (result.recommendedOutfit) setRecommendedOutfit(result.recommendedOutfit);
      if (result.recommendedSetting) setRecommendedSetting(result.recommendedSetting);

      if (result.instructions) {
        setBodyPositioning(result.instructions.bodyPositioning || '');
        setHandPlacement(result.instructions.handPlacement || '');
        setLegPositioning(result.instructions.legPositioning || '');
        setHeadDirection(result.instructions.headDirection || '');
        setFacialExpression(result.instructions.facialExpression || '');
        setBodyPosture(result.instructions.bodyPosture || '');
      }

      if (result.guidance) {
        setCameraAngle(result.guidance.cameraAngle || '');
        setLighting(result.guidance.lighting || '');
        setBackground(result.guidance.background || '');
        setOutfitSuggestions(result.guidance.outfitSuggestions || '');
        setCompositionTips(result.guidance.compositionTips || '');
      }

      setHasAnalyzed(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Analysis failed';
      setApiErrorMessage(msg);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const buildPoseObject = (): Pose => {
    return {
      id: `custom-pose-${Date.now()}`,
      title: title.trim() || 'My Custom Pose',
      gender,
      category,
      difficulty,
      coverImage: uploadedImage || '',
      recommendedOutfit: recommendedOutfit || 'Neutral comfortable clothing',
      recommendedSetting: recommendedSetting || 'Clean minimalist environment',
      tags: ['custom', category.toLowerCase(), gender],
      popularityScore: 100,
      isCustom: true,
      createdAt: Date.now(),
      source: 'user',
      instructions: {
        bodyPositioning: bodyPositioning || 'Align posture naturally with reference.',
        handPlacement: handPlacement || 'Keep hands relaxed and intentional.',
        legPositioning: legPositioning || 'Distribute weight evenly with natural foot spacing.',
        headDirection: headDirection || 'Direct gaze toward the lens or slightly off-center.',
        facialExpression: facialExpression || 'Soft neutral expression with relaxed jaw.',
        bodyPosture: bodyPosture || 'Keep spine long and shoulders rolled down and back.',
      },
      guidance: {
        cameraAngle: cameraAngle || 'Eye level to chest level.',
        lighting: lighting || 'Natural soft window or open shade light.',
        background: background || 'Clean separation with minimal clutter.',
        outfitSuggestions: outfitSuggestions || 'Clean solid colors or monochrome layers.',
        compositionTips: compositionTips || 'Align subject with rule-of-thirds grid.',
      },
    };
  };

  const handleSaveOnly = () => {
    if (!uploadedImage) return;
    const newPose = buildPoseObject();
    saveCustomUserPose(newPose);
    onPoseCreated?.(newPose);
    handleReset();
    onClose();
  };

  const handleSaveAndLaunchCamera = () => {
    if (!uploadedImage) return;
    const newPose = buildPoseObject();
    saveCustomUserPose(newPose);
    onPoseCreated?.(newPose);
    handleReset();
    onClose();
    router.push(`/camera?poseId=${newPose.id}`);
  };

  const modalContent = (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleReset();
          onClose();
        }
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm"
      style={{ margin: 0, top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <div
        className={`relative w-full ${
          uploadedImage ? 'max-w-md sm:max-w-lg' : 'max-w-md'
        } max-h-[82vh] flex flex-col bg-white dark:bg-[#151515] border border-light-grey dark:border-brand-800 rounded-2xl shadow-2xl overflow-hidden`}
      >
        {/* Header - Always Fixed at top of popup */}
        <div className="flex items-center justify-between p-3.5 px-5 border-b border-light-grey/80 dark:border-brand-800 bg-soft-white/80 dark:bg-brand-900/60 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-obsidian text-white dark:bg-pure-white dark:text-obsidian shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-xs sm:text-sm font-semibold text-obsidian dark:text-pure-white">
              Attach Custom Pose
            </h3>
          </div>

          <button
            onClick={() => {
              handleReset();
              onClose();
            }}
            type="button"
            className="p-1.5 rounded-full hover:bg-light-grey dark:hover:bg-brand-800 text-medium-grey hover:text-obsidian dark:hover:text-pure-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content Body - Guaranteed never to push the footer away */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs text-dark-grey dark:text-brand-300 flex-1 min-h-0">
          {/* STATE 1: Choose photo (Zero scroll needed, compact & instant) */}
          {!uploadedImage ? (
            <div className="relative border-2 border-dashed border-light-grey dark:border-brand-800 hover:border-obsidian dark:hover:border-pure-white rounded-xl p-6 text-center transition-all bg-soft-white/40 dark:bg-brand-900/10 cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 flex items-center justify-center mx-auto text-obsidian dark:text-pure-white mb-3 shadow-sm group-hover:scale-105 transition-transform">
                <ImagePlus className="w-5 h-5 text-obsidian dark:text-pure-white" />
              </div>
              <h4 className="text-sm font-semibold text-obsidian dark:text-pure-white mb-1">
                Select Photo from Device
              </h4>
              <p className="text-[11px] text-medium-grey max-w-xs mx-auto mb-4 leading-relaxed">
                Choose any photo from gallery or Pinterest. Our AI will analyze the pose and guide your camera shot.
              </p>
              <span className="inline-flex px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian font-semibold text-xs shadow-sm hover:opacity-90 transition-opacity">
                Choose Photo
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFile}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          ) : (
            /* STATE 2: Image Preview & AI Breakdown */
            <div className="space-y-3.5">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-soft-white dark:bg-brand-900/30 border border-light-grey/80 dark:border-brand-800/80">
                <div className="relative w-24 h-32 rounded-xl overflow-hidden border border-light-grey dark:border-brand-800 flex-shrink-0 bg-neutral-900 shadow-sm">
                  <img
                    src={uploadedImage}
                    alt="Attached pose reference"
                    className="w-full h-full object-cover filter grayscale contrast-125"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {aiConfig.apiKey && aiConfig.apiKey.trim().length > 5 ? (
                      <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold flex items-center gap-1">
                        <Check className="w-2.5 h-2.5" />
                        {aiConfig.provider.toUpperCase()} Vision AI
                      </span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-semibold">
                          ⚡ Pixel Vision Engine
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowKeyInput(!showKeyInput)}
                          className="text-[10px] text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-0.5 font-medium"
                        >
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>{showKeyInput ? 'Hide Key Setup' : 'Use Free Groq/Gemini LLM'}</span>
                        </button>
                      </div>
                    )}

                    {isAnalyzing && (
                      <span className="text-[10px] font-mono text-medium-grey animate-pulse flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        Analyzing Pixels...
                      </span>
                    )}
                  </div>

                  {apiErrorMessage && (
                    <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[10px] text-amber-600 dark:text-amber-400 leading-snug">
                      ⚠️ {apiErrorMessage}
                    </div>
                  )}

                  {/* Inline Vision Key Input Drawer */}
                  {showKeyInput && (
                    <div className="p-2.5 rounded-lg border border-amber-500/30 bg-amber-500/5 space-y-2 animate-fadeIn">
                      <div className="flex items-center justify-between text-[10px] text-medium-grey">
                        <span className="font-semibold text-obsidian dark:text-pure-white">
                          Connect Vision AI Model
                        </span>
                        <select
                          value={keyProvider}
                          onChange={(e) => setKeyProvider(e.target.value as any)}
                          className="text-[10px] p-1 rounded border border-light-grey dark:border-brand-800 bg-white dark:bg-[#1a1a1a] text-obsidian dark:text-pure-white"
                        >
                          <option value="groq">Groq (Llama 4 Scout Vision)</option>
                          <option value="gemini">Google Gemini (Free 1.5 Flash)</option>
                          <option value="openai">OpenAI (GPT-4o)</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="password"
                          value={apiKeyInput}
                          onChange={(e) => setApiKeyInput(e.target.value)}
                          placeholder={keyProvider === 'groq' ? 'gsk_...' : 'Paste API Key...'}
                          className="flex-1 p-1.5 text-xs rounded border border-light-grey dark:border-brand-800 bg-white dark:bg-[#111] text-obsidian dark:text-pure-white font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!apiKeyInput.trim()) return;
                            const newCfg: AIConfig = {
                              provider: keyProvider,
                              apiKey: apiKeyInput.trim(),
                              model: keyProvider === 'groq' ? 'meta-llama/llama-4-scout-17b-16e-instruct' : 'gemini-1.5-flash',
                              temperature: 0.3
                            };
                            saveAIConfig(newCfg);
                            setAiConfig(newCfg);
                            setShowKeyInput(false);
                            if (uploadedImage) {
                              runAIAnalysis(uploadedImage);
                            }
                          }}
                          className="px-3 py-1.5 rounded bg-obsidian text-white dark:bg-pure-white dark:text-obsidian text-[11px] font-semibold flex-shrink-0"
                        >
                          Save & Analyze
                        </button>
                      </div>
                      <p className="text-[9px] text-medium-grey">
                        Saved locally in your browser only. Never transmitted to any third-party servers.
                      </p>
                    </div>
                  )}

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Pose title..."
                    className="w-full text-xs font-semibold bg-transparent border-b border-light-grey dark:border-brand-800 pb-0.5 text-obsidian dark:text-pure-white focus:outline-none"
                  />

                  <p className="text-[11px] text-medium-grey line-clamp-2 leading-relaxed">
                    {bodyPositioning || 'Reverse-engineering body alignment and camera framing...'}
                  </p>

                  <div className="flex items-center gap-2 pt-0.5">
                    <label className="text-[10px] text-medium-grey hover:text-obsidian dark:hover:text-pure-white cursor-pointer underline">
                      Change Photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFile}
                        className="hidden"
                      />
                    </label>

                    {!isAnalyzing && (
                      <button
                        type="button"
                        onClick={() => runAIAnalysis(uploadedImage)}
                        className="text-[10px] text-obsidian dark:text-pure-white font-medium hover:underline flex items-center gap-1 ml-1"
                      >
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        Re-Analyze
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Categorization Pickers */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-[9px] font-mono uppercase text-medium-grey block mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as PoseCategory)}
                    className="w-full p-1.5 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                  >
                    {['Casual', 'Streetwear', 'Formal', 'Traditional', 'Ethnic', 'Western', 'Fashion', 'Standing', 'Sitting', 'Portrait', 'Mirror Selfie', 'Travel', 'Outdoor', 'Couple'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[9px] font-mono uppercase text-medium-grey block mb-1">
                    Difficulty
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                    className="w-full p-1.5 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              {/* Step-by-Step Instructions Preview */}
              <div className="space-y-1.5 pt-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase text-medium-grey">
                    AI Guidance Breakdown
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAdvancedEdit(!showAdvancedEdit)}
                    className="text-[10px] text-medium-grey hover:text-obsidian dark:hover:text-pure-white flex items-center gap-1"
                  >
                    <span>{showAdvancedEdit ? 'Less' : 'More Details'}</span>
                    {showAdvancedEdit ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>
                </div>

                <div className="p-3 rounded-lg border border-light-grey/80 dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/20 space-y-1.5">
                  <div>
                    <span className="font-mono text-[9px] uppercase text-medium-grey block">Body & Pose:</span>
                    <p className="text-obsidian dark:text-pure-white text-[11px] font-medium leading-relaxed">{bodyPositioning}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase text-medium-grey block">Hands:</span>
                    <p className="text-obsidian dark:text-pure-white text-[11px] font-medium leading-relaxed">{handPlacement}</p>
                  </div>
                </div>

                {showAdvancedEdit && (
                  <div className="space-y-2 pt-1 animate-fadeIn">
                    <div>
                      <label className="text-[9px] font-mono uppercase text-medium-grey block mb-0.5">Camera Angle</label>
                      <input
                        type="text"
                        value={cameraAngle}
                        onChange={(e) => setCameraAngle(e.target.value)}
                        className="w-full p-1.5 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono uppercase text-medium-grey block mb-0.5">Lighting</label>
                      <input
                        type="text"
                        value={lighting}
                        onChange={(e) => setLighting(e.target.value)}
                        className="w-full p-1.5 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer - PERMANENTLY FIXED & VISIBLE AT BOTTOM */}
        <div className="p-3 px-5 border-t border-light-grey/80 dark:border-brand-800 bg-soft-white/90 dark:bg-brand-900/90 flex items-center justify-between gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => {
              handleReset();
              onClose();
            }}
            className="text-xs text-medium-grey hover:text-obsidian dark:hover:text-pure-white px-2 py-1.5"
          >
            Cancel
          </button>

          {uploadedImage && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveOnly}
                disabled={isAnalyzing}
                className="px-3.5 py-2 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white text-xs font-medium transition-colors disabled:opacity-50 inline-flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save</span>
              </button>

              <button
                type="button"
                onClick={handleSaveAndLaunchCamera}
                disabled={isAnalyzing}
                className="px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-90 text-xs font-semibold shadow-md transition-all disabled:opacity-50 inline-flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Try In Camera</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
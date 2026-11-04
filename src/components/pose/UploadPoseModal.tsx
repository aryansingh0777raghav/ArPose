'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  X,
  Upload,
  Sparkles,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Shirt,
  MapPin,
  Sliders
} from 'lucide-react';
import { Pose, PoseCategory, DifficultyLevel, GenderCategory } from '@/types/pose';
import { getAIConfig, saveCustomUserPose } from '@/utils/storage';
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

  if (!isOpen) return null;

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setUploadedImage(result);
        setHasAnalyzed(false);
        // Automatically start AI analysis for a smooth magical experience!
        runAIAnalysis(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAIAnalysis = async (imgData: string) => {
    setIsAnalyzing(true);
    const config = getAIConfig();
    try {
      const result = await analyzeUploadedPoseImage(imgData, config);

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
    } catch (err) {
      console.error(err);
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
    onClose();
  };

  const handleSaveAndLaunchCamera = () => {
    if (!uploadedImage) return;
    const newPose = buildPoseObject();
    saveCustomUserPose(newPose);
    onPoseCreated?.(newPose);
    onClose();
    router.push(`/camera?poseId=${newPose.id}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-obsidian/75 dark:bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white dark:bg-[#141414] border border-light-grey dark:border-brand-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-light-grey/80 dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-obsidian dark:text-pure-white">
                Attach Custom Pose & AI Guide
              </h3>
              <p className="text-[11px] text-medium-grey">
                Upload any pose from Pinterest, Instagram, or gallery. AI reverse-engineers the instructions.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="p-1.5 rounded-full hover:bg-light-grey dark:hover:bg-brand-800 text-medium-grey hover:text-obsidian dark:hover:text-pure-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-dark-grey dark:text-brand-300">
          {/* Image Upload Zone */}
          {!uploadedImage ? (
            <div className="relative border-2 border-dashed border-light-grey dark:border-brand-800 rounded-2xl p-8 text-center hover:border-obsidian dark:hover:border-pure-white transition-all bg-soft-white/40 dark:bg-brand-900/10">
              <div className="w-14 h-14 rounded-full bg-soft-white dark:bg-brand-900 border border-light-grey dark:border-brand-800 flex items-center justify-center mx-auto text-medium-grey mb-3 shadow-sm">
                <Upload className="w-6 h-6 text-obsidian dark:text-pure-white" />
              </div>
              <h4 className="text-sm font-semibold text-obsidian dark:text-pure-white mb-1">
                Upload Pose Reference Image
              </h4>
              <p className="text-xs text-medium-grey max-w-sm mx-auto mb-3">
                Select any photo from your phone or desktop. Our AI will analyze the body positioning and provide camera angles.
              </p>
              <span className="inline-flex px-3.5 py-1.5 rounded-full bg-obsidian text-white dark:bg-pure-white dark:text-obsidian font-medium text-xs shadow-sm">
                Choose Photograph
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFile}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          ) : (
            <div className="space-y-4">
              {/* Image Preview & AI status */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-xl bg-soft-white dark:bg-brand-900/30 border border-light-grey/80 dark:border-brand-800/80">
                <div className="relative w-28 h-36 rounded-lg overflow-hidden border border-light-grey dark:border-brand-800 flex-shrink-0 bg-black">
                  <Image
                    src={uploadedImage}
                    alt="Attached pose reference"
                    fill
                    unoptimized
                    className="object-contain filter grayscale"
                  />
                </div>

                <div className="flex-1 space-y-2 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                      Attached Locally
                    </span>
                    {isAnalyzing && (
                      <span className="text-[10px] font-mono text-medium-grey animate-pulse flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        AI Reverse-Engineering Pose...
                      </span>
                    )}
                  </div>

                  <h4 className="text-base font-bold text-obsidian dark:text-pure-white">
                    {title || 'Analyzing Pose Structure...'}
                  </h4>

                  <p className="text-xs text-medium-grey leading-relaxed">
                    {bodyPositioning || 'Extracting body angles, hand placements, and camera framing...'}
                  </p>

                  <div className="pt-1 flex items-center gap-2 justify-center sm:justify-start">
                    <label className="text-[11px] text-medium-grey hover:text-obsidian dark:hover:text-pure-white cursor-pointer underline">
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
                        className="text-[11px] text-obsidian dark:text-pure-white font-medium hover:underline flex items-center gap-1 ml-2"
                      >
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        Re-Analyze
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Pose Metadata Inputs */}
              {hasAnalyzed && (
                <div className="space-y-4 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                        Pose Title
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as PoseCategory)}
                        className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                      >
                        {['Casual', 'Streetwear', 'Formal', 'Traditional', 'Ethnic', 'Western', 'Fashion', 'Standing', 'Sitting', 'Portrait', 'Mirror Selfie', 'Travel', 'Outdoor', 'Couple'].map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">
                        Difficulty
                      </label>
                      <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                        className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                  </div>

                  {/* Wardrobe & Setting */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg border border-light-grey/80 dark:border-brand-800 bg-white dark:bg-[#161616]">
                      <span className="font-mono text-[10px] uppercase text-medium-grey block mb-1 flex items-center gap-1">
                        <Shirt className="w-3 h-3" /> Recommended Outfit
                      </span>
                      <input
                        type="text"
                        value={recommendedOutfit}
                        onChange={(e) => setRecommendedOutfit(e.target.value)}
                        className="w-full text-xs bg-transparent border-b border-light-grey dark:border-brand-800 pb-1 text-obsidian dark:text-pure-white focus:outline-none"
                      />
                    </div>

                    <div className="p-3 rounded-lg border border-light-grey/80 dark:border-brand-800 bg-white dark:bg-[#161616]">
                      <span className="font-mono text-[10px] uppercase text-medium-grey block mb-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> Recommended Setting
                      </span>
                      <input
                        type="text"
                        value={recommendedSetting}
                        onChange={(e) => setRecommendedSetting(e.target.value)}
                        className="w-full text-xs bg-transparent border-b border-light-grey dark:border-brand-800 pb-1 text-obsidian dark:text-pure-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* AI Generated Step-by-Step Guidance Preview */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase text-medium-grey">
                        AI Step-by-Step Instructions
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowAdvancedEdit(!showAdvancedEdit)}
                        className="text-[10px] text-medium-grey hover:text-obsidian dark:hover:text-pure-white flex items-center gap-1"
                      >
                        <span>{showAdvancedEdit ? 'Hide Details' : 'View / Edit All Steps'}</span>
                        {showAdvancedEdit ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl border border-light-grey/80 dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/20 space-y-2">
                      <div>
                        <span className="font-mono text-[10px] uppercase text-medium-grey block">Body & Torso:</span>
                        <p className="text-obsidian dark:text-pure-white font-medium mt-0.5">{bodyPositioning}</p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-medium-grey block">Hand Placement:</span>
                        <p className="text-obsidian dark:text-pure-white font-medium mt-0.5">{handPlacement}</p>
                      </div>
                    </div>

                    {showAdvancedEdit && (
                      <div className="space-y-3 pt-2 animate-fadeIn">
                        <div>
                          <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">Leg Positioning</label>
                          <input
                            type="text"
                            value={legPositioning}
                            onChange={(e) => setLegPositioning(e.target.value)}
                            className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">Head & Gaze Direction</label>
                          <input
                            type="text"
                            value={headDirection}
                            onChange={(e) => setHeadDirection(e.target.value)}
                            className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">Camera Height & Angle</label>
                          <input
                            type="text"
                            value={cameraAngle}
                            onChange={(e) => setCameraAngle(e.target.value)}
                            className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono uppercase text-medium-grey block mb-1">Monochrome Lighting Direction</label>
                          <input
                            type="text"
                            value={lighting}
                            onChange={(e) => setLighting(e.target.value)}
                            className="w-full p-2 text-xs rounded-lg border border-light-grey dark:border-brand-800 bg-soft-white dark:bg-brand-900 text-obsidian dark:text-pure-white"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 px-6 border-t border-light-grey/80 dark:border-brand-800 bg-soft-white/60 dark:bg-brand-900/50 flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-medium-grey hover:text-obsidian dark:hover:text-pure-white order-2 sm:order-1"
          >
            Cancel
          </button>

          {uploadedImage && (
            <div className="flex items-center gap-2.5 w-full sm:w-auto order-1 sm:order-2">
              <button
                type="button"
                onClick={handleSaveOnly}
                disabled={isAnalyzing}
                className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-light-grey dark:border-brand-800 bg-white dark:bg-brand-900 hover:bg-light-grey dark:hover:bg-brand-800 text-obsidian dark:text-pure-white text-xs font-medium transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save to Library</span>
              </button>

              <button
                type="button"
                onClick={handleSaveAndLaunchCamera}
                disabled={isAnalyzing}
                className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-obsidian text-white dark:bg-pure-white dark:text-obsidian hover:opacity-90 text-xs font-semibold shadow-md transition-all disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Try in Camera Guide</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

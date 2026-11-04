export type GenderCategory = 'men' | 'women' | 'all';

export type MenCategory =
  | 'Casual'
  | 'Streetwear'
  | 'Formal'
  | 'Traditional'
  | 'Standing'
  | 'Sitting'
  | 'Portrait'
  | 'Mirror Selfie'
  | 'Travel'
  | 'Gym'
  | 'Outdoor'
  | 'Couple';

export type WomenCategory =
  | 'Casual'
  | 'Traditional'
  | 'Ethnic'
  | 'Western'
  | 'Fashion'
  | 'Standing'
  | 'Sitting'
  | 'Portrait'
  | 'Mirror Selfie'
  | 'Travel'
  | 'Outdoor'
  | 'Couple';

export type PoseCategory = MenCategory | WomenCategory;

export type DifficultyLevel = 'Easy' | 'Medium' | 'Advanced';

export interface PoseStepInstructions {
  bodyPositioning: string;
  handPlacement: string;
  legPositioning: string;
  headDirection: string;
  facialExpression: string;
  bodyPosture: string;
}

export interface PhotographyGuidance {
  cameraAngle: string;
  lighting: string;
  background: string;
  outfitSuggestions: string;
  compositionTips: string;
}

export interface Pose {
  id: string;
  title: string;
  gender: 'men' | 'women' | 'unisex';
  category: PoseCategory;
  difficulty: DifficultyLevel;
  coverImage: string;
  additionalImages?: string[];
  recommendedSetting: string;
  recommendedOutfit: string;
  tags: string[];
  instructions: PoseStepInstructions;
  guidance: PhotographyGuidance;
  popularityScore: number;
  trending?: boolean;
  featured?: boolean;
  aspectRatio?: 'portrait' | 'square' | 'tall';
  isCustom?: boolean;
  createdAt?: number;
  source?: 'preset' | 'user';
  apiError?: string;
}

export interface PoseCollection {
  id: string;
  name: string;
  description?: string;
  poseIds: string[];
  createdAt: number;
  updatedAt: number;
  isCustom?: boolean;
}

export interface FilterState {
  gender: GenderCategory;
  category: string;
  difficulty: string;
  outfit: string;
  location: string;
  searchQuery: string;
}

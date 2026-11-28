export type AIProvider = 'groq' | 'openai' | 'gemini' | 'custom';

export interface AIConfig {
  provider: AIProvider;
  apiKey: string;
  model: string;
  customEndpoint?: string;
  temperature?: number;
}

export interface AIPoseSuggestionRequest {
  category?: string;
  gender?: 'men' | 'women' | 'any';
  outfit?: string;
  location?: string;
  aesthetic?: string;
  occasion?: string;
  userPrompt?: string;
}

export interface AIPoseSuggestionResponse {
  title: string;
  concept: string;
  postureDescription: string;
  handPlacement: string;
  cameraAngle: string;
  lightingAdvice: string;
  vibe: string;
  suggestedTags: string[];
}

export interface PhotoAnalysisFeedback {
  score: number; // 1-100
  overallImpression: string;
  strengths: string[];
  improvements: string[];
  bodyAlignment: string;
  framingAndAngle: string;
  lightingQuality: string;
  suggestedNextPose: string;
  apiError?: string;
}

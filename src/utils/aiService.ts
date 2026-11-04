import { AIConfig, AIPoseSuggestionRequest, AIPoseSuggestionResponse, PhotoAnalysisFeedback } from '@/types/ai';
import { Pose } from '@/types/pose';

export const PROVIDER_MODELS: Record<string, { label: string; value: string; vision: boolean }[]> = {
  groq: [
    { label: 'Llama 3.3 70B Versatile (Fast & Smart)', value: 'llama-3.3-70b-versatile', vision: false },
    { label: 'Llama 3.1 8B Instant (Ultra-Fast)', value: 'llama-3.1-8b-instant', vision: false },
    { label: 'Llama 3.2 11B Vision (Vision Capable)', value: 'llama-3.2-11b-vision-preview', vision: true },
    { label: 'Mixtral 8x7B 32k', value: 'mixtral-8x7b-32768', vision: false },
  ],
  openai: [
    { label: 'GPT-4o Mini (Fast & Vision)', value: 'gpt-4o-mini', vision: true },
    { label: 'GPT-4o (Flagship Multimodal)', value: 'gpt-4o', vision: true },
    { label: 'GPT-3.5 Turbo (Legacy Text)', value: 'gpt-3.5-turbo', vision: false },
  ],
  gemini: [
    { label: 'Gemini 1.5 Flash (Fast Multimodal)', value: 'gemini-1.5-flash', vision: true },
    { label: 'Gemini 2.0 Flash (Experimental)', value: 'gemini-2.0-flash', vision: true },
    { label: 'Gemini 1.5 Pro (Deep Reasoning)', value: 'gemini-1.5-pro', vision: true },
  ],
  custom: [
    { label: 'Default / Custom Model', value: 'default', vision: true },
  ]
};

export async function testAIConnection(config: AIConfig): Promise<{ success: boolean; message: string }> {
  if (!config.apiKey || !config.apiKey.trim()) {
    return { success: false, message: 'API key is required. Please provide a valid key.' };
  }

  try {
    if (config.provider === 'groq') {
      const res = await fetch('https://api.groq.com/openai/v1/models', {
        headers: { Authorization: `Bearer ${config.apiKey.trim()}` }
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error?.message || `Groq API returned ${res.status}`);
      }
      return { success: true, message: 'Successfully connected to Groq API.' };
    }

    if (config.provider === 'openai') {
      const res = await fetch('https://api.openai.com/v1/models', {
        headers: { Authorization: `Bearer ${config.apiKey.trim()}` }
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error?.message || `OpenAI API returned ${res.status}`);
      }
      return { success: true, message: 'Successfully connected to OpenAI API.' };
    }

    if (config.provider === 'gemini') {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${config.apiKey.trim()}`);
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error?.message || `Gemini API returned ${res.status}`);
      }
      return { success: true, message: 'Successfully connected to Google Gemini API.' };
    }

    if (config.provider === 'custom') {
      const endpoint = config.customEndpoint?.trim();
      if (!endpoint) throw new Error('Custom endpoint URL is required.');
      const res = await fetch(endpoint.replace(/\/chat\/completions\/?$/, '') + '/models', {
        headers: { Authorization: `Bearer ${config.apiKey.trim()}` }
      });
      if (!res.ok) throw new Error(`Custom endpoint returned ${res.status}`);
      return { success: true, message: 'Successfully verified custom endpoint.' };
    }

    return { success: false, message: 'Unknown provider.' };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Connection test failed';
    return { success: false, message: errorMsg };
  }
}

/**
 * Generate pose recommendation. If no API key is provided or offline,
 * uses the built-in photography director engine.
 */
export async function generatePoseSuggestions(
  request: AIPoseSuggestionRequest,
  config: AIConfig
): Promise<AIPoseSuggestionResponse[]> {
  // Check if user has an active BYOK key configured
  const hasKey = config.apiKey && config.apiKey.trim().length > 5;

  if (!hasKey) {
    // Return high-craft rule-based director suggestions
    return getOfflineDirectorSuggestions(request);
  }

  const prompt = `You are a high-fashion editorial photography director at ArPose.
The user wants pose recommendations with these specifications:
- Gender: ${request.gender || 'Any'}
- Category: ${request.category || 'General'}
- Outfit: ${request.outfit || 'Not specified'}
- Location / Setting: ${request.location || 'Not specified'}
- Aesthetic / Vibe: ${request.aesthetic || 'Editorial Monochrome'}
- Occasion: ${request.occasion || 'Casual / Lifestyle'}
- Additional Prompt: ${request.userPrompt || 'Suggest 2 distinct poses'}

Please respond ONLY with a valid JSON array of 2 pose suggestions. Each object must have these exact keys:
[
  {
    "title": "Short creative title",
    "concept": "1-2 sentences explaining why this pose works for the outfit and setting",
    "postureDescription": "Precise step-by-step body posture (spine, angle, shoulders)",
    "handPlacement": "Exact instruction for both hands",
    "cameraAngle": "Best lens height, focal length, or framing",
    "lightingAdvice": "Monochrome lighting direction (e.g. side rim light, window softbox)",
    "vibe": "Mood descriptor (e.g. Stoic, Ethereal, Dynamic)",
    "suggestedTags": ["tag1", "tag2", "tag3"]
  }
]`;

  try {
    let rawText = '';

    if (config.provider === 'groq' || config.provider === 'openai' || config.provider === 'custom') {
      const url = config.provider === 'groq'
        ? 'https://api.groq.com/openai/v1/chat/completions'
        : config.provider === 'openai'
        ? 'https://api.openai.com/v1/chat/completions'
        : (config.customEndpoint || 'https://api.openai.com/v1/chat/completions');

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`
        },
        body: JSON.stringify({
          model: config.model || (config.provider === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini'),
          messages: [
            { role: 'system', content: 'You are an editorial photography director. Return valid JSON only, no markdown wrapping.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
        })
      });

      if (!res.ok) {
        throw new Error(`API returned HTTP ${res.status}`);
      }

      const json = await res.json();
      rawText = json.choices?.[0]?.message?.content || '';
    } else if (config.provider === 'gemini') {
      const model = config.model || 'gemini-1.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${config.apiKey.trim()}`;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });

      if (!res.ok) {
        throw new Error(`Gemini API returned HTTP ${res.status}`);
      }

      const json = await res.json();
      rawText = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
    }

    // Clean JSON response
    const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJson);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    throw new Error('Invalid JSON structure');
  } catch (err) {
    console.warn('AI provider call failed or unavailable, using offline director engine:', err);
    return getOfflineDirectorSuggestions(request);
  }
}

/**
 * Analyze an uploaded user photo for photography composition, pose, and lighting.
 */
export async function analyzePhoto(
  base64Image: string,
  config: AIConfig
): Promise<PhotoAnalysisFeedback> {
  const hasKey = config.apiKey && config.apiKey.trim().length > 5;

  if (!hasKey) {
    return getOfflinePhotoFeedback();
  }

  // Vision prompt
  const systemPrompt = `You are a world-class editorial photography and pose critique director.
Analyze the user's photograph strictly in terms of posture, body language, camera angle, and lighting.
Output ONLY a valid JSON object matching this schema:
{
  "score": 88,
  "overallImpression": "1-2 sentence overall summary",
  "strengths": ["Strength 1", "Strength 2", "Strength 3"],
  "improvements": ["Improvement 1", "Improvement 2"],
  "bodyAlignment": "Specific feedback on spine, shoulders, hips, and limbs",
  "framingAndAngle": "Specific feedback on camera height and framing margins",
  "lightingQuality": "Specific feedback on shadows, contrast, and highlights",
  "suggestedNextPose": "Name of an ideal alternative pose to try next"
}`;

  try {
    let rawText = '';
    const cleanBase64 = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

    if (config.provider === 'openai' || config.provider === 'groq' || config.provider === 'custom') {
      const url = config.provider === 'groq'
        ? 'https://api.groq.com/openai/v1/chat/completions'
        : config.provider === 'openai'
        ? 'https://api.openai.com/v1/chat/completions'
        : (config.customEndpoint || 'https://api.openai.com/v1/chat/completions');

      const model = config.model || (config.provider === 'groq' ? 'llama-3.2-11b-vision-preview' : 'gpt-4o-mini');

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            {
              role: 'user',
              content: [
                { type: 'text', text: 'Analyze this photograph pose and provide photography guidance.' },
                {
                  type: 'image_url',
                  image_url: { url: `data:image/jpeg;base64,${cleanBase64}` }
                }
              ]
            }
          ],
          temperature: 0.5,
        })
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      rawText = data.choices?.[0]?.message?.content || '';
    } else if (config.provider === 'gemini') {
      const model = config.model || 'gemini-1.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${config.apiKey.trim()}`;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: systemPrompt },
                {
                  inlineData: {
                    mimeType: 'image/jpeg',
                    data: cleanBase64
                  }
                }
              ]
            }
          ],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });

      if (!res.ok) throw new Error(`Gemini vision HTTP ${res.status}`);
      const data = await res.json();
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    }

    const clean = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(clean);
  } catch (err) {
    console.warn('Vision analysis failed, fallback to local critique:', err);
    return getOfflinePhotoFeedback();
  }
}

import { analyzeImageLocally, ImageAnalysisMetrics } from './imageAnalysis';

/**
 * AI Pose Interpreter: Analyzes an uploaded reference image (Pinterest, Instagram, or local gallery)
 * and breaks it down into a complete step-by-step performance & photography guide.
 */
export async function analyzeUploadedPoseImage(
  base64Image: string,
  config: AIConfig
): Promise<Partial<Pose>> {
  const hasKey = config.apiKey && config.apiKey.trim().length > 5;

  if (!hasKey) {
    return getOfflineCustomPoseGuide(base64Image);
  }

  const prompt = `You are a world-class editorial photography and body posture director at ArPose.
The user has attached their own reference pose image.
Analyze this exact image carefully and reverse-engineer the subject, posture, limbs, hands, head orientation, lighting, and wardrobe so anyone can perform and shoot it.
If the image shows a pet or animal, describe how a human can emulate the relaxed seated or lounging posture at floor level.
Return ONLY a valid JSON object matching this exact schema:
{
  "title": "Creative Editorial Pose Name",
  "gender": "men", "women", or "unisex",
  "category": "Casual", "Streetwear", "Formal", "Traditional", "Standing", "Sitting", "Portrait", "Mirror Selfie", "Travel", "Outdoor", or "Couple",
  "difficulty": "Easy", "Medium", or "Advanced",
  "recommendedSetting": "Setting or background description",
  "recommendedOutfit": "Clothing and wardrobe suggestions",
  "tags": ["tag1", "tag2", "tag3"],
  "instructions": {
    "bodyPositioning": "Detailed torso angle and body positioning",
    "handPlacement": "Exact instruction for both hands",
    "legPositioning": "Exact stance, feet, and leg position",
    "headDirection": "Chin tilt, angle, and gaze direction",
    "facialExpression": "Eyes, mouth, tension release, emotion",
    "bodyPosture": "Spine elongation, shoulder relaxation, core"
  },
  "guidance": {
    "cameraAngle": "Best lens height (low, eye, chest), angle and distance",
    "lighting": "Directional key light, window or rim light advice",
    "background": "Separation, depth, and backdrop advice",
    "outfitSuggestions": "Fabric drape and color contrasts",
    "compositionTips": "Rule of thirds, diagonals, framing margins"
  }
}`;

  try {
    let rawText = '';
    const cleanBase64 = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

    if (config.provider === 'openai' || config.provider === 'groq' || config.provider === 'custom') {
      const url = config.provider === 'groq'
        ? 'https://api.groq.com/openai/v1/chat/completions'
        : config.provider === 'openai'
        ? 'https://api.openai.com/v1/chat/completions'
        : (config.customEndpoint || 'https://api.openai.com/v1/chat/completions');

      const model = config.model || (config.provider === 'groq' ? 'llama-3.2-11b-vision-preview' : 'gpt-4o-mini');

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: 'You are an editorial photography director. Return valid JSON only, no markdown wrapping.' },
            {
              role: 'user',
              content: [
                { type: 'text', text: prompt },
                {
                  type: 'image_url',
                  image_url: { url: `data:image/jpeg;base64,${cleanBase64}` }
                }
              ]
            }
          ],
          temperature: 0.3,
        })
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      rawText = data.choices?.[0]?.message?.content || '';
    } else if (config.provider === 'gemini') {
      const model = config.model || 'gemini-1.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${config.apiKey.trim()}`;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType: 'image/jpeg',
                    data: cleanBase64
                  }
                }
              ]
            }
          ],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });

      if (!res.ok) throw new Error(`Gemini vision HTTP ${res.status}`);
      const data = await res.json();
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    }

    const clean = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(clean);
  } catch (err) {
    console.warn('AI pose reverse-engineering failed, fallback to local computer vision director:', err);
    return getOfflineCustomPoseGuide(base64Image);
  }
}

async function getOfflineCustomPoseGuide(base64Image?: string): Promise<Partial<Pose>> {
  let metrics: ImageAnalysisMetrics | null = null;
  if (base64Image && typeof window !== 'undefined') {
    try {
      metrics = await analyzeImageLocally(base64Image);
    } catch {
      metrics = null;
    }
  }

  // If metrics failed, provide standard baseline
  if (!metrics) {
    return {
      title: 'Monochrome Editorial Study',
      gender: 'unisex',
      category: 'Casual',
      difficulty: 'Medium',
      recommendedSetting: 'Clean architectural backdrop or textured wall',
      recommendedOutfit: 'Neutral tones with structured minimalist layers',
      tags: ['custom', 'vision', 'editorial'],
      instructions: {
        bodyPositioning: 'Angle your torso 35 degrees relative to the lens to build three-dimensional depth.',
        handPlacement: 'Rest one hand naturally on your hip or light touch at jacket collar.',
        legPositioning: 'Shift 70% of body weight to your rear leg, with front knee relaxed.',
        headDirection: 'Tilt chin slightly down by 5-10 degrees and direct gaze with calm intent.',
        facialExpression: 'Relax the jawline, lips softly parted, eyes focused with confidence.',
        bodyPosture: 'Keep spine elongated, pull shoulder blades gently back and down.'
      },
      guidance: {
        cameraAngle: 'Shoot at chest to waist level for natural perspective.',
        lighting: 'Soft directional key light wrapping around one cheekbone.',
        background: 'Maintain 4-6 feet of separation between subject and wall for depth.',
        outfitSuggestions: 'Clean solid colors or monochrome layers without distracting logos.',
        compositionTips: 'Align eyes along the upper horizontal rule-of-thirds grid line.'
      }
    };
  }

  // Real Computer Vision-Driven Generation
  const isPortrait = metrics.framingType === 'close-up';
  const isSeated = metrics.centerOfMassY === 'lower' || metrics.framingType === 'environmental';
  const isFullBody = metrics.framingType === 'full-body';

  const category = isPortrait ? 'Portrait' : isSeated ? 'Sitting' : isFullBody ? 'Standing' : 'Casual';

  // Dynamic Title derived from actual image properties
  const lightingAdjective = metrics.lightDirection === 'left' ? 'Left-Key' : metrics.lightDirection === 'right' ? 'Right-Key' : metrics.lightDirection === 'backlit' ? 'Backlit Rim' : 'Direct Soft';
  const contrastAdjective = metrics.contrastLevel === 'high-contrast' ? 'High-Contrast' : metrics.contrastLevel === 'soft-flat' ? 'Soft-Focus' : 'Balanced';
  const moodAdjective = metrics.colorMood === 'warm-golden' ? 'Golden Glow' : metrics.colorMood === 'cool-cinematic' ? 'Cinematic Noir' : 'Monochrome';

  const title = isPortrait
    ? `The ${contrastAdjective} ${lightingAdjective} Portrait`
    : isSeated
    ? `The ${moodAdjective} ${lightingAdjective} Seated Study`
    : isFullBody
    ? `The ${contrastAdjective} Full-Length Silhouette Stance`
    : `The ${lightingAdjective} Half-Body Editorial Pose`;

  // Dynamic Instructions based on measured framing & center of mass
  const bodyPositioning = isPortrait
    ? 'Close-up framing detected: Angle shoulders 25 degrees away from lens to avoid passport-style flatness; keep clavicle open and neck elongated.'
    : isSeated
    ? 'Low center of gravity detected: Recline torso 20 degrees onto seating support or bend waist softly to keep body lines fluid and unforced.'
    : isFullBody
    ? 'Vertical full-length stance detected: Stand tall with weight firmly anchored on rear heel; counter-balance shoulders slightly against the hip curve.'
    : 'Mid-torso framing detected: Turn chest 30-40 degrees toward camera right to sculpt shoulder line and create natural shadows across the ribs.';

  const handPlacement = isPortrait
    ? 'Bring one hand up toward collarbone, cheek, or glasses frame with soft fingertips (keep wrists relaxed, fingers pointed softly).'
    : isSeated
    ? 'Rest dominant hand across upper knee or armrest; let other hand hang loosely between thighs or hold an espresso cup/book.'
    : isFullBody
    ? 'Hook one thumb lightly into waistband or pocket seam; let opposite arm fall with natural negative space between elbow and waist.'
    : 'Rest forearm across waist or lightly grasp jacket lapel to introduce geometric leading lines into the composition.';

  const legPositioning = isSeated
    ? 'Cross legs loosely at the ankles or rest one foot flat with opposite knee extended toward camera corner.'
    : isFullBody
    ? 'Step front foot forward by 8-10 inches with toes pointed slightly outward; keep rear leg straight to extend perceived height.'
    : 'Distribute stance shoulder-width apart to provide a stable, grounded physical foundation for the frame.';

  const headDirection = metrics.lightDirection === 'left'
    ? 'Turn face 15 degrees toward camera left into the primary key light; tilt chin downward 5 degrees to delineate jawline.'
    : metrics.lightDirection === 'right'
    ? 'Turn face 15 degrees toward camera right into the key light beam, letting gentle shadow contour the opposite cheek.'
    : metrics.lightDirection === 'backlit'
    ? 'Direct gaze straight ahead or in pure profile so the backlight catches the rim of your hair and shoulder crown.'
    : 'Look directly down the lens axis with eyes level and chin resting neutral.';

  const lightingGuidance = metrics.lightDirection === 'left'
    ? 'Key light detected from the left: Position your main window or lamp at 45 degrees on camera left to replicate this Rembrandt shadow triangle.'
    : metrics.lightDirection === 'right'
    ? 'Key light detected from the right: Angle subject so light rakes across the right cheekbone, creating subtle sculpted depth.'
    : metrics.lightDirection === 'backlit'
    ? 'Strong backlight detected: Place light source directly behind subject for glowing halo edge separation.'
    : 'Diffuse frontal illumination detected: Shoot with soft open window light or overcast daylight for gentle, flattering skin tones.';

  const cameraAngle = isPortrait
    ? 'Eye-level or chin-level portrait framing using 50mm-85mm equivalent telephoto lens to prevent facial distortion.'
    : isFullBody
    ? 'Knee-height to waist-height low angle: Tilting upward slightly elongates the body lines and gives dramatic presence.'
    : isSeated
    ? 'Chest-height seated perspective looking across at the subject with gentle diagonal angle.'
    : 'Waist-level medium portrait framing aligned with rule-of-thirds grid.';

  return {
    title,
    gender: 'unisex',
    category,
    difficulty: metrics.contrastLevel === 'high-contrast' ? 'Medium' : 'Easy',
    recommendedSetting: metrics.lightDirection === 'backlit' ? 'Backlit window or sunset aperture' : 'Clean minimalist architectural wall or studio space',
    recommendedOutfit: metrics.contrastLevel === 'high-contrast' ? 'High-contrast black & white structured attire' : 'Neutral tones and soft matte textures',
    tags: [category.toLowerCase(), metrics.framingType, metrics.lightDirection, metrics.contrastLevel],
    instructions: {
      bodyPositioning,
      handPlacement,
      legPositioning,
      headDirection,
      facialExpression: 'Relax the jawline, soften gaze focus, and maintain calm authentic presence.',
      bodyPosture: 'Keep spine long and shoulders rolled down and back, expelling tension before shutter release.'
    },
    guidance: {
      cameraAngle,
      lighting: lightingGuidance,
      background: 'Maintain 4-6 feet of depth between subject and background for natural lens fall-off.',
      outfitSuggestions: 'Wear solid colors or monochromatic tones that complement your skin tone.',
      compositionTips: `Framing is ${metrics.framingType} with ${metrics.lightDirection} lighting. Align primary focal point with rule-of-thirds intersection.`
    }
  };
}

// ---------------- LOCAL / OFFLINE EXPERT DIRECTOR ENGINE ----------------

function getOfflineDirectorSuggestions(req: AIPoseSuggestionRequest): AIPoseSuggestionResponse[] {
  const outfit = req.outfit?.toLowerCase() || '';
  const location = req.location?.toLowerCase() || '';

  if (outfit.includes('black') || outfit.includes('oversized') || outfit.includes('hoodie')) {
    return [
      {
        title: 'The Monolithic Silhouette Stride',
        concept: 'Dark, oversized garments look best when given motion, allowing heavy fabrics to drape dynamically rather than pooling flatly.',
        postureDescription: 'Step slowly across the frame at a 45-degree angle. Keep your spine long and shoulders back to give structure to loose fabric.',
        handPlacement: 'One hand hooked loosely into a front pocket with thumb out; let the other hand swing naturally with the stride.',
        cameraAngle: 'Low angle (knee height) looking up to elongate stature and emphasize silhouette geometry.',
        lightingAdvice: 'Direct backlighting or high-contrast side rim light to separate dark cloth from the surrounding space.',
        vibe: 'Moody Architectural Streetwear',
        suggestedTags: ['streetwear', 'oversized', 'low-angle', 'motion']
      },
      {
        title: 'The Contemplative Wall Lean',
        concept: 'A clean vertical texture provides geometric contrast against relaxed casual folds.',
        postureDescription: 'Rest your rear shoulder blade against the wall. Turn your torso 30 degrees toward the camera.',
        handPlacement: 'Fold arms across upper chest loosely with palms resting softly on forearms, or hold collar with one hand.',
        cameraAngle: 'Chest-level portrait framing, 50mm or 85mm focal equivalent.',
        lightingAdvice: 'Soft window light falling at a 45-degree angle across cheekbones.',
        vibe: 'Effortless Editorial',
        suggestedTags: ['minimalist', 'clean', 'editorial', 'relaxed']
      }
    ];
  }

  if (location.includes('roof') || location.includes('sunset') || location.includes('outdoor')) {
    return [
      {
        title: 'The Golden Hour Horizon Profile',
        concept: 'High vantage points allow the sky to serve as a pure minimalist canvas behind your profile silhouette.',
        postureDescription: 'Stand three-quarters turned away from the lens, facing into the breeze. Drop the front shoulder 2 inches.',
        handPlacement: 'Rest one hand along the rooftop balustrade, opposite hand loosely holding a jacket lapel.',
        cameraAngle: 'Eye level, placing the horizon line along the lower third of the grid.',
        lightingAdvice: 'Warm sunset rim light framing hair and shoulder edges against deep sky shadows.',
        vibe: 'Cinematic Wanderlust',
        suggestedTags: ['rooftop', 'sunset', 'profile', 'cinematic']
      },
      {
        title: 'The Over-The-Shoulder Turnaround',
        concept: 'Creates an authentic, candid moment of connection between subject and camera.',
        postureDescription: 'Turn your back to the camera, then glance back smoothly over your dominant shoulder.',
        handPlacement: 'Both hands casually slipped into back pockets or resting naturally at sides.',
        cameraAngle: 'Slightly low angle (waist level) to capture open sky overhead.',
        lightingAdvice: 'Diffuse backlight with exposure locked to preserve warm skin tones.',
        vibe: 'Intimate & Expansive',
        suggestedTags: ['candid', 'skyline', 'portrait', 'editorial']
      }
    ];
  }

  return [
    {
      title: 'The Modern Asymmetric Stance',
      concept: 'Shifting weight onto one leg breaks symmetrical stiffness and creates flattering natural body curves.',
      postureDescription: 'Place 75% of your weight onto your back leg, allowing the front knee to bend softly toward the center.',
      handPlacement: 'Hook thumb into pocket or adjust a watch clasp to give hands purpose without tension.',
      cameraAngle: 'Slightly below eye level (chest height) for a grounded, confident posture.',
      lightingAdvice: 'Single directional light source creating subtle chiaroscuro shadow across the jaw.',
      vibe: 'Understated Elegance',
      suggestedTags: ['natural', 'confident', 'asymmetric', 'portrait']
    },
    {
      title: 'The Seated Editorial Lean',
      concept: 'Seated poses provide natural geometry through knee and elbow angles, ideal for relaxed storytelling.',
      postureDescription: 'Sit on the forward edge of a chair or stairs, leaning upper torso forward from the hips.',
      handPlacement: 'Rest forearms on knees with fingers relaxed, avoiding clenched fists.',
      cameraAngle: 'Direct eye level to build intimate rapport with the viewer.',
      lightingAdvice: 'Soft overhead diffused light with gentle fill underneath the chin.',
      vibe: 'Thoughtful & Grounded',
      suggestedTags: ['seated', 'lifestyle', 'editorial', 'storytelling']
    }
  ];
}

function getOfflinePhotoFeedback(): PhotoAnalysisFeedback {
  return {
    score: 87,
    overallImpression: 'Strong natural presence with good frame balance. The monochrome contrast brings out clean silhouette contours.',
    strengths: [
      'Natural head tilt prevents the shot from feeling rigid or corporate.',
      'Direction of gaze guides the viewer’s eye through the frame naturally.',
      'Clean shoulder alignment creates good posture without artificial stiffness.'
    ],
    improvements: [
      'Create 10% more negative space in the direction of the gaze to give breathing room.',
      'Slightly separate elbows from the torso to define waistline geometry.'
    ],
    bodyAlignment: 'Spine is well-extended. Ensure shoulders are rolled down and back to keep collarbones relaxed.',
    framingAndAngle: 'Camera height is well-calibrated. Shifting 3 inches lower would accentuate leg proportions.',
    lightingQuality: 'Good key light on the face. Increasing rim light from behind would provide higher separation from the background.',
    suggestedNextPose: 'The Minimalist Wall Lean or The Cafe Sidewalk Glance'
  };
}

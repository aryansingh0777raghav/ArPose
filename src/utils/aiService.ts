import { AIConfig, AIPoseSuggestionRequest, AIPoseSuggestionResponse, PhotoAnalysisFeedback } from '@/types/ai';
import { Pose } from '@/types/pose';
import { analyzeImageLocally, ImageAnalysisMetrics } from './imageAnalysis';

export const PROVIDER_MODELS: Record<string, { label: string; value: string; vision: boolean }[]> = {
  groq: [
    { label: 'Llama 4 Scout 17B (Fast Vision)', value: 'meta-llama/llama-4-scout-17b-16e-instruct', vision: true },
    { label: 'Llama 4 Maverick 17B (Deep Vision)', value: 'meta-llama/llama-4-maverick-17b-128e-instruct', vision: true },
    { label: 'Qwen 3.8 27B (Multimodal Vision)', value: 'qwen/qwen3.8-27b', vision: true },
    { label: 'Llama 3.3 70B Versatile (Text Director)', value: 'llama-3.3-70b-versatile', vision: false },
    { label: 'Llama 3.1 8B Instant (Ultra-Fast Text)', value: 'llama-3.1-8b-instant', vision: false },
  ],
  openai: [
    { label: 'GPT-4o Mini (Fast & Vision)', value: 'gpt-4o-mini', vision: true },
    { label: 'GPT-4o (Flagship Multimodal)', value: 'gpt-4o', vision: true },
  ],
  gemini: [
    { label: 'Gemini 3.8 Flash (Fast Multimodal)', value: 'gemini-3.8-flash', vision: true },
    { label: 'Gemini 2.5 Flash (Balanced Multimodal)', value: 'gemini-2.5-flash', vision: true },
    { label: 'Gemini 2.0 Flash (Vision Ready)', value: 'gemini-2.0-flash', vision: true },
    { label: 'Gemini 1.5 Flash (Compatibility)', value: 'gemini-1.5-flash', vision: true },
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

async function callVisionProxy(
  base64Image: string,
  config: AIConfig,
  mode: 'reverse-pose' | 'critique'
): Promise<{ pose?: Partial<Pose>; feedback?: PhotoAnalysisFeedback; error?: string }> {
  try {
    const res = await fetch('/api/analyze-pose', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image: base64Image,
        provider: config.provider,
        apiKey: config.apiKey,
        model: config.model,
        customEndpoint: config.customEndpoint,
        mode,
      }),
    });
    const data = await res.json();
    if (!res.ok || data.error) {
      return { error: data.error || `Vision API Error: HTTP ${res.status}` };
    }
    return { pose: data.pose, feedback: data.feedback };
  } catch (err: unknown) {
    return { error: err instanceof Error ? err.message : 'Network failure calling Vision API' };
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

  if (hasKey) {
    const res = await callVisionProxy(base64Image, config, 'critique');
    if (res.feedback) {
      return res.feedback;
    }
    const fallback = await getOfflinePhotoFeedback(base64Image);
    return { ...fallback, apiError: res.error };
  }

  return getOfflinePhotoFeedback(base64Image);
}

/**
 * AI Pose Interpreter: Analyzes an uploaded reference image (Pinterest, Instagram, or local gallery)
 * and breaks it down into a complete step-by-step performance & photography guide.
 */
export async function analyzeUploadedPoseImage(
  base64Image: string,
  config: AIConfig
): Promise<Partial<Pose>> {
  const hasKey = config.apiKey && config.apiKey.trim().length > 5;

  if (hasKey) {
    const res = await callVisionProxy(base64Image, config, 'reverse-pose');
    if (res.pose) {
      return res.pose;
    }
    const fallback = await getOfflineCustomPoseGuide(base64Image);
    return { ...fallback, apiError: res.error };
  }

  // Fallback to real client-side pixel Computer Vision analysis
  return getOfflineCustomPoseGuide(base64Image);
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

async function getOfflinePhotoFeedback(base64Image?: string): Promise<PhotoAnalysisFeedback> {
  let metrics: ImageAnalysisMetrics | null = null;
  if (base64Image && typeof window !== 'undefined') {
    try {
      metrics = await analyzeImageLocally(base64Image);
    } catch {
      metrics = null;
    }
  }

  if (!metrics) {
    return {
      score: 86,
      overallImpression: 'Clean monochrome frame with composed alignment. Connect a Groq or Gemini Vision key for pixel-deep limb critique.',
      strengths: [
        'Balanced frame ratio and intentional subject positioning.',
        'Clean tonal balance compatible with monochrome editorial styling.'
      ],
      improvements: [
        'Keep 10% breathing space above hairline for vertical composition.',
        'Drop shoulder slightly toward the lens to elongate the neck.'
      ],
      bodyAlignment: 'Maintain an asymmetrical stance with weight shifted onto rear heel.',
      framingAndAngle: 'Eye-to-chest height camera placement preserves natural human proportions.',
      lightingQuality: 'Use 45-degree side window or open shade illumination for stronger jaw definition.',
      suggestedNextPose: 'The Minimalist Wall Lean'
    };
  }

  const baseScore =
    78 +
    (metrics.contrastLevel === 'high-contrast' ? 6 : metrics.contrastLevel === 'balanced' ? 4 : 1) +
    (metrics.lightDirection !== 'frontal' ? 5 : 2) +
    (metrics.framingType === 'close-up' || metrics.framingType === 'full-body' ? 3 : 2);
  const score = Math.min(96, Math.max(72, baseScore));

  const lightNote =
    metrics.lightDirection === 'left'
      ? 'Directional key light detected from the left, creating classic sculpted cheekbone depth.'
      : metrics.lightDirection === 'right'
      ? 'Strong key illumination from the right adds crisp editorial shadow fall-off on the opposite profile.'
      : metrics.lightDirection === 'backlit'
      ? 'Backlit contrast detected — dramatic rim outline around hair and shoulders with moody exposure.'
      : 'Even frontal ambient illumination softens skin texture and lowers shadow harshness.';

  return {
    score,
    overallImpression: `${metrics.framingType.replace('-', ' ')} composition evaluated (${metrics.contrastLevel}, ${metrics.lightDirection} light). Solid editorial foundation with clear avenues to heighten depth.`,
    strengths: [
      `Effective ${metrics.framingType} crop keeps visual focus locked cleanly on the subject.`,
      `${metrics.contrastLevel === 'high-contrast' ? 'Crisp monochrome tonal contrast' : 'Smooth mid-tone balance'} transfers naturally to editorial B&W.`,
      metrics.lightDirection !== 'frontal'
        ? `Natural ${metrics.lightDirection} lighting adds three-dimensional contour.`
        : 'Uniform luminance eliminates unflattering harsh under-eye shadows.'
    ],
    improvements: [
      metrics.lightDirection === 'frontal'
        ? 'Angle your shoulders 35° away from the light source to introduce sculpting cheekbones shadows.'
        : 'Step 1 foot forward from the backdrop to strengthen background separation.',
      metrics.averageLuminance < 70
        ? 'Increase exposure compensation slightly or step closer to a window to brighten eye catchlights.'
        : 'Keep hands purposefully anchored (pocket rim, jacket lapel, or subtle chin touch).'
    ],
    bodyAlignment:
      metrics.centerOfMassY === 'lower'
        ? 'Seated/low center-of-gravity stance reads grounded. Extend spine an extra inch upward to preserve waist lines.'
        : 'Upright stance balanced well across the vertical axis; relax jawline and breathe out right before shutter release.',
    framingAndAngle: `Captured in ${metrics.framingType} ratio (${metrics.aspectRatio.toFixed(2)}). ${
      metrics.framingType === 'close-up'
        ? 'Switch to 2x telephoto portrait lens to minimize nose/forehead wide-angle distortion.'
        : 'Keep horizon straight and align eyes near the upper horizontal rule-of-thirds line.'
    }`,
    lightingQuality: lightNote,
    suggestedNextPose:
      metrics.framingType === 'close-up'
        ? 'The Venetian Blind Geometric Shadow Play'
        : metrics.centerOfMassY === 'lower'
        ? 'The Velvet Lounge Silhouette'
        : 'The Stride in Motion'
  };
}

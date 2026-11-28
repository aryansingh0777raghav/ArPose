import { NextRequest, NextResponse } from 'next/server';

const REVERSE_POSE_PROMPT = `You are a world-class editorial photography and pose director at ArPose.
The user has attached their own reference photograph.
Carefully examine this exact image: identify the subject (man, woman, animal, or object), what they are wearing, how their torso, hands, legs, head, and facial expression are positioned, and what the background and lighting look like.
Reverse-engineer this exact photograph into step-by-step instructions so anyone can replicate the shot with their smartphone.
If it is a pet/cat/dog, explain how a human can replicate the relaxed seated or lounging posture on the floor.
Return ONLY a valid JSON object matching this schema without any markdown formatting or ticks:
{
  "title": "Creative Editorial Pose Name specific to this exact photo",
  "gender": "men", "women", or "unisex",
  "category": "Casual", "Streetwear", "Formal", "Traditional", "Standing", "Sitting", "Portrait", "Mirror Selfie", "Travel", "Outdoor", or "Couple",
  "difficulty": "Easy", "Medium", or "Advanced",
  "recommendedSetting": "Specific background description based on the photo",
  "recommendedOutfit": "Specific clothing seen in the photo",
  "tags": ["tag1", "tag2", "tag3"],
  "instructions": {
    "bodyPositioning": "Exact torso position, angle, and lean observed in the photo",
    "handPlacement": "Exact placement of both hands and fingers observed in the photo",
    "legPositioning": "Exact stance, feet, or seated leg arrangement",
    "headDirection": "Exact chin tilt and eye gaze direction",
    "facialExpression": "Exact expression, smile, or facial tension observed",
    "bodyPosture": "Spine alignment, shoulder relaxation, and body presence"
  },
  "guidance": {
    "cameraAngle": "Exact lens height and angle needed to replicate this perspective",
    "lighting": "Exact lighting direction and contrast observed in the photo",
    "background": "Separation, depth, and backdrop advice",
    "outfitSuggestions": "Wardrobe and fabric advice based on the photo",
    "compositionTips": "Composition rule (rule-of-thirds, diagonal, frame-in-frame) used"
  }
}`;

const CRITIQUE_PROMPT = `You are a world-class editorial photography and pose critique director at ArPose.
Analyze this user's photograph strictly and specifically in terms of posture, body language, hands, head angle, camera framing, and lighting contrast.
Return ONLY a valid JSON object matching this exact schema without any markdown formatting:
{
  "score": 88,
  "overallImpression": "1-2 sentence specific assessment of this photograph",
  "strengths": ["Specific strength 1", "Specific strength 2", "Specific strength 3"],
  "improvements": ["Specific actionable improvement 1", "Specific actionable improvement 2"],
  "bodyAlignment": "Specific feedback on spine, shoulders, hips, and limbs seen in this image",
  "framingAndAngle": "Specific feedback on lens height, headroom, and composition margins",
  "lightingQuality": "Specific feedback on highlights, shadow fall-off, and contrast",
  "suggestedNextPose": "Name of an ideal alternative pose to try next"
}`;

function parseCleanJson(rawText: string) {
  const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  const sliced = firstBrace !== -1 && lastBrace > firstBrace
    ? cleaned.slice(firstBrace, lastBrace + 1)
    : cleaned;
  return JSON.parse(sliced);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      image,
      provider = 'groq',
      apiKey,
      model,
      customEndpoint,
      mode = 'reverse-pose',
    } = body;

    if (!apiKey || typeof apiKey !== 'string' || apiKey.trim().length < 5) {
      return NextResponse.json(
        { error: 'Please enter a valid API key (e.g. from console.groq.com or Google AI Studio).' },
        { status: 400 }
      );
    }

    if (!image || typeof image !== 'string') {
      return NextResponse.json({ error: 'No image data provided' }, { status: 400 });
    }

    const cleanBase64 = image.includes(',') ? image.split(',')[1] : image;
    const prompt = mode === 'critique' ? CRITIQUE_PROMPT : REVERSE_POSE_PROMPT;
    const payloadKey = mode === 'critique' ? 'feedback' : 'pose';

    // 1. GROQ VISION
    if (provider === 'groq') {
      const candidateModels = [
        'meta-llama/llama-4-scout-17b-16e-instruct',
        'meta-llama/llama-4-maverick-17b-128e-instruct',
        'qwen/qwen3.8-27b',
      ];

      const legacyModels = new Set([
        'llama-3.2-11b-vision-preview',
        'llama-3.2-90b-vision-preview',
      ]);

      if (model && !legacyModels.has(model) && !candidateModels.includes(model)) {
        candidateModels.unshift(model);
      }

      let lastError = '';
      for (const m of candidateModels) {
        try {
          const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey.trim()}`,
            },
            body: JSON.stringify({
              model: m,
              messages: [
                {
                  role: 'system',
                  content: 'You are an editorial photography director. Return valid JSON only, without any markdown formatting or code blocks.',
                },
                {
                  role: 'user',
                  content: [
                    { type: 'text', text: prompt },
                    {
                      type: 'image_url',
                      image_url: { url: `data:image/jpeg;base64,${cleanBase64}` },
                    },
                  ],
                },
              ],
              temperature: 0.2,
              max_tokens: 1024,
            }),
          });

          const data = await groqRes.json();
          if (groqRes.ok) {
            const rawText = data.choices?.[0]?.message?.content || '';
            const parsed = parseCleanJson(rawText);
            return NextResponse.json({ success: true, [payloadKey]: parsed, modelUsed: m });
          } else {
            lastError = data?.error?.message || `Groq API Error: HTTP ${groqRes.status}`;
            if (
              lastError.includes('decommissioned') ||
              lastError.includes('not found') ||
              lastError.includes('model_') ||
              lastError.includes('does not exist')
            ) {
              continue;
            }
            return NextResponse.json({ error: lastError }, { status: groqRes.status });
          }
        } catch (e: unknown) {
          lastError = e instanceof Error ? e.message : 'Groq connection failed';
        }
      }

      return NextResponse.json(
        { error: `Groq Vision models error: ${lastError}` },
        { status: 400 }
      );
    }

    // 2. GOOGLE GEMINI VISION
    if (provider === 'gemini') {
      const candidateModels = [
        'gemini-3.8-flash',
        'gemini-2.5-flash',
        'gemini-2.0-flash',
        'gemini-1.5-flash',
      ];
      if (model && !candidateModels.includes(model)) {
        candidateModels.unshift(model);
      }

      let lastError = '';
      for (const m of candidateModels) {
        try {
          const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${apiKey.trim()}`;
          const geminiRes = await fetch(geminiUrl, {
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
                        data: cleanBase64,
                      },
                    },
                  ],
                },
              ],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.2,
              },
            }),
          });

          const data = await geminiRes.json();
          if (geminiRes.ok) {
            const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const parsed = parseCleanJson(rawText);
            return NextResponse.json({ success: true, [payloadKey]: parsed, modelUsed: m });
          } else {
            lastError = data?.error?.message || `Gemini API Error: HTTP ${geminiRes.status}`;
            if (geminiRes.status === 404 || lastError.includes('not found') || lastError.includes('not supported')) {
              continue;
            }
            return NextResponse.json({ error: lastError }, { status: geminiRes.status });
          }
        } catch (e: unknown) {
          lastError = e instanceof Error ? e.message : 'Gemini connection failed';
        }
      }

      return NextResponse.json({ error: `Gemini Vision error: ${lastError}` }, { status: 400 });
    }

    // 3. OPENAI OR CUSTOM VISION
    if (provider === 'openai' || provider === 'custom') {
      const selectedModel = model && model !== 'default' ? model : 'gpt-4o-mini';
      const targetUrl = provider === 'custom' && customEndpoint?.trim()
        ? customEndpoint.trim()
        : 'https://api.openai.com/v1/chat/completions';

      const openaiRes = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey.trim()}`,
        },
        body: JSON.stringify({
          model: selectedModel,
          messages: [
            {
              role: 'system',
              content: 'You are an editorial photography director. Return valid JSON only, without markdown code fences.',
            },
            {
              role: 'user',
              content: [
                { type: 'text', text: prompt },
                {
                  type: 'image_url',
                  image_url: { url: `data:image/jpeg;base64,${cleanBase64}` },
                },
              ],
            },
          ],
          temperature: 0.2,
          ...(provider === 'openai' ? { response_format: { type: 'json_object' } } : {}),
        }),
      });

      const data = await openaiRes.json();
      if (!openaiRes.ok) {
        const errorMsg = data?.error?.message || `OpenAI API Error: HTTP ${openaiRes.status}`;
        return NextResponse.json({ error: errorMsg }, { status: openaiRes.status });
      }

      const rawText = data.choices?.[0]?.message?.content || '';
      const parsed = parseCleanJson(rawText);
      return NextResponse.json({ success: true, [payloadKey]: parsed, modelUsed: selectedModel });
    }

    return NextResponse.json({ error: `Unsupported provider: ${provider}` }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown server error during image analysis';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

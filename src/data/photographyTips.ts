export interface PhotographyTipArticle {
  id: string;
  title: string;
  tagline: string;
  category: 'Angles' | 'Lighting' | 'Composition' | 'Mobile Gear' | 'Natural Posing';
  readTime: string;
  coverImage: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    content: string;
    proTip?: string;
  }[];
}

export const PHOTOGRAPHY_TIPS: PhotographyTipArticle[] = [
  {
    id: 'understanding-camera-angles',
    title: 'The Geometry of Angles: Low, Eye, & High Perspectives',
    tagline: 'How shifting your lens by 12 inches completely transforms posture and perceived stature.',
    category: 'Angles',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1080&auto=format&fit=crop',
    summary: 'Camera height dictates human emotion. Shooting from below commands authority and lengthens the body; shooting at eye level builds intimate rapport; shooting from slightly above sculpts the jawline.',
    keyTakeaways: [
      'Low angles (knee-to-waist height) lengthen leg lines and create an imposing, heroic silhouette.',
      'Eye-level shots feel authentic, conversational, and direct for intimate editorial portraits.',
      'Slight high-angle (5-10° above eye level) chisels the jawline and minimizes double-chin tension.'
    ],
    sections: [
      {
        heading: '1. The Heroic Low Angle',
        content: 'Lowering the camera to waist or knee height forces the lens to tilt upward slightly. This elongates the legs and frames the subject against open sky or architectural ceilings, isolating them from distracting ground debris.',
        proTip: 'Invert your smartphone so the lens is at the absolute bottom of the phone frame. This gives you an extra 5 inches of low perspective without bending to the floor.'
      },
      {
        heading: '2. The Conversational Eye Level',
        content: 'Eye-level framing eliminates psychological hierarchy. The viewer feels as if they are standing across from the subject in real time. Perfect for street candid photography and cafe portraits.',
        proTip: 'Align the subject’s nearest pupil directly with the upper horizontal rule-of-thirds grid line.'
      },
      {
        heading: '3. The Sculpted Angle for Portraits',
        content: 'Elevating the camera just 3 to 6 inches above eye level encourages the subject to raise their chin slightly. This stretches neck muscles and emphasizes cheekbones and eyes while creating natural chin shadow separation.',
        proTip: 'Never elevate higher than 20 degrees, which causes unnatural forehead enlargement (the classic 2012 selfie distortion).'
      }
    ]
  },
  {
    id: 'natural-lighting-and-golden-hour',
    title: 'Mastering Natural Light & The Golden Hour Gradient',
    tagline: 'Harnessing the sun as your primary key light without harsh squinting or blowout.',
    category: 'Lighting',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?q=80&w=1080&auto=format&fit=crop',
    summary: 'Lighting makes or breaks a photograph. Understanding how directional window light, open shade, and golden hour backlight interact with monochrome contrast is essential.',
    keyTakeaways: [
      'Open shade produces the softest, most forgiving wrap-around light with zero harsh shadows.',
      'Golden hour (60 minutes after sunrise / before sunset) casts long, dramatic directional shadows.',
      'Backlighting subject silhouettes provides crisp rim light that separates subject from dark backgrounds.'
    ],
    sections: [
      {
        heading: '1. The Open Shade Secret',
        content: 'Direct midday sun produces harsh raccoon eyes and unflattering nose shadows. Step 2 steps back into the shadow of a tall building, tree canopy, or doorway. You get 100% diffused sky illumination that smooths skin texture.',
        proTip: 'Stand right at the edge of the shadow boundary facing outward toward the open sky for maximum eye catchlights.'
      },
      {
        heading: '2. Directional Window Light for B&W',
        content: 'In monochrome photography, tonal gradation replaces color. A north-facing window provides rich Rembrandt side-lighting that adds sculptural depth and drama to jawlines, collars, and hands.',
        proTip: 'Turn the subject 45 degrees away from the window so the light rolls off the cheek into deep, velvety shadows.'
      },
      {
        heading: '3. Rim Light & Hair Halo',
        content: 'Place the sun directly behind your subject’s head or shoulder. This illuminates hair outlines and fabric textures with a luminous rim light, making them pop from dark or complex backgrounds.',
        proTip: 'Tap and hold on the subject’s face to lock exposure so the smartphone camera doesn’t underexpose due to the bright backlight.'
      }
    ]
  },
  {
    id: 'smartphone-photography-masterclass',
    title: 'Smartphone Masterclass: Defeating Lens Distortion',
    tagline: 'Why the 1x lens makes noses look bigger and how switching to 2x or 3x changes everything.',
    category: 'Mobile Gear',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1080&auto=format&fit=crop',
    summary: 'Default smartphone lenses are ultra-wide (24-26mm equivalent). Up close, they stretch features and distort body proportions. Learn how optical telephoto cropping changes your portraits instantly.',
    keyTakeaways: [
      'Never stand 2 feet away on 1x lens; step back 6 feet and switch to 2x or 3x telephoto.',
      'Clean your smartphone lens with a microfiber cloth before every single shoot—fingerprint smudges destroy contrast.',
      'Lock AF/AE and pull exposure slider down 10-15% to preserve highlights in monochrome.'
    ],
    sections: [
      {
        heading: '1. The Telephoto Compression Advantage',
        content: 'Wide-angle lenses distort anything close to the edge of the frame. By stepping back and zooming optically to 2x or 3x (50mm–77mm equivalent), facial features compress naturally, shoulders look proportionate, and the background blurs smoothly.',
        proTip: 'Keep feet and hands away from the extreme corners of the phone screen where wide-angle barrel distortion is strongest.'
      },
      {
        heading: '2. Tonal Exposure Management',
        content: 'Smartphones default to over-brightening scenes to preserve shadow detail. In black-and-white editorial photography, deep true blacks and controlled highlights are desirable. Lower the exposure dial slightly for rich, moody contrast.',
        proTip: 'Tap the brightest highlight in your frame (e.g. cheekbone or collar) to prevent blown-out pure white clips.'
      }
    ]
  },
  {
    id: 'how-to-look-natural-and-confident',
    title: 'Defeating Awkwardness: Natural Micro-Movement Posing',
    tagline: 'How to stop freezing when the camera clicks and cultivate relaxed, candid presence.',
    category: 'Natural Posing',
    readTime: '6 min read',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1080&auto=format&fit=crop',
    summary: 'The biggest enemy of great portraits is stiffness. Professional models rarely hold rigid statuesque poses; they flow through gentle micro-movements between shutter clicks.',
    keyTakeaways: [
      'Inhale before the shutter, exhale slowly through parted lips right as the photo is taken to release jaw tension.',
      'Give hands an objective: holding a coat collar, cuff, sunglasses, coffee cup, or pocket rim.',
      'Shift weight onto the back leg to create natural asymmetrical angles throughout the body.'
    ],
    sections: [
      {
        heading: '1. The "Breath Out" Technique',
        content: 'When people are nervous in front of a camera, they hold their breath and clench their jaw. Take a deep breath in through your nose, and as the countdown reaches 1, exhale softly through your mouth. Your shoulders drop 1 inch and facial muscles instantly relax.',
        proTip: 'Keep teeth slightly separated behind soft lips to eliminate jaw clenching.'
      },
      {
        heading: '2. The Hand Solution',
        content: 'Awkward hands happen when fingers don’t know their purpose. Never let hands hang limp like flat spatulas. Give them gentle interaction: hooking a thumb into a denim pocket, adjusting a watch, lightly touching a collarbone, or resting on a hip.',
        proTip: 'Always show the side profile of the hand rather than the flat back or palm to avoid making hands look oversized.'
      },
      {
        heading: '3. Micro-Movements & Continuous Flow',
        content: 'Instead of freezing in one position, rotate your chin 5 degrees to the left, then 5 degrees down, then look up. Small micro-shifts yield 10 distinct variations in 15 seconds.',
        proTip: 'Have the photographer count down or shoot in 3-shot bursts so you can fluidly transition between expressions.'
      }
    ]
  }
];

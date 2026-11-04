import { Pose } from '@/types/pose';

export const POSES_DATA: Pose[] = [
  // ==================== MEN POSES ====================
  {
    id: 'men-casual-pocket-lean',
    title: 'The Minimalist Wall Lean',
    gender: 'men',
    category: 'Casual',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1080&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1080&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1080&auto=format&fit=crop'
    ],
    recommendedSetting: 'Clean concrete wall, urban alley, or architectural facade',
    recommendedOutfit: 'Plain black or charcoal t-shirt, relaxed chinos, minimal watch',
    tags: ['casual', 'minimal', 'standing', 'urban', 'effortless'],
    popularityScore: 98,
    trending: true,
    featured: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Lean one shoulder lightly against a textured wall with your torso turned at a 30-degree angle toward the lens.',
      handPlacement: 'Slide one hand loosely into your front pocket with your thumb out. Keep the opposite arm hanging naturally.',
      legPositioning: 'Cross the outside leg over the inside leg, resting lightly on the ball of your foot.',
      headDirection: 'Tilt your chin down 10 degrees and look 45 degrees away from the lens as if caught in thought.',
      facialExpression: 'Neutral, calm, softly closed lips with relaxed jawline.',
      bodyPosture: 'Keep your spine long and shoulders back, avoiding a slumped upper back.'
    },
    guidance: {
      cameraAngle: 'Eye-level to chest-level shot, 50mm or 85mm focal equivalent for zero distortion.',
      lighting: 'Side directional soft light (window or diffused open shade) creating subtle contrast along the jaw.',
      background: 'Monolithic texture, neutral grey concrete or stone with no distracting signage.',
      outfitSuggestions: 'Monochrome layers: charcoal overshirt or heavy cotton tee.',
      compositionTips: 'Position your eyes along the upper horizontal third line. Leave negative space in the direction of your gaze.'
    }
  },
  {
    id: 'men-streetwear-crosswalk-stride',
    title: 'The Stride in Motion',
    gender: 'men',
    category: 'Streetwear',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1080&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1080&auto=format&fit=crop'
    ],
    recommendedSetting: 'Wide asphalt crosswalk, city intersection, or brutalist plaza',
    recommendedOutfit: 'Oversized boxy jacket, wide-leg trousers, retro sneakers',
    tags: ['streetwear', 'motion', 'stride', 'urban', 'lifestyle'],
    popularityScore: 95,
    trending: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Take purposeful, slow steps across the frame while keeping your upper torso upright and moving smoothly.',
      handPlacement: 'One hand adjusting a coat lapel or sunglasses, the other swinging naturally with the stride.',
      legPositioning: 'Capture right at the peak of the stride when the lead leg is extended forward and rear heel begins to lift.',
      headDirection: 'Straight ahead or glancing slightly toward the camera over the shoulder.',
      facialExpression: 'Focused, steady gaze, confident demeanor.',
      bodyPosture: 'Upright and energetic, core lightly engaged.'
    },
    guidance: {
      cameraAngle: 'Low-angle (knee to hip height) looking slightly up to accentuate stature and fabric drape.',
      lighting: 'Backlit with rim light separating dark clothing from urban background.',
      background: 'Long street perspective with leading lines converging into the distance.',
      outfitSuggestions: 'High-contrast outerwear with bold silhouette contours.',
      compositionTips: 'Use burst mode or 1/500s shutter speed to freeze the motion cleanly.'
    }
  },
  {
    id: 'men-formal-cuff-adjustment',
    title: 'The Sartorial Cuff Adjustment',
    gender: 'men',
    category: 'Formal',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Lobby interior, boardroom, private lounge, or tailored studio',
    recommendedOutfit: 'Tailored black tuxedo or charcoal two-piece suit with crisp white collar',
    tags: ['formal', 'suit', 'editorial', 'cufflinks', 'luxury'],
    popularityScore: 92,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand upright at a 45-degree angle to the lens, weight evenly distributed on both heels.',
      handPlacement: 'Bring both hands together at navel height, with one hand adjusting your cufflink or watch clasp.',
      legPositioning: 'Feet shoulder-width apart, parallel to each other.',
      headDirection: 'Gazing downward toward your hands or turning sharply sideways in profile.',
      facialExpression: 'Contemplative, stoic, professional composure.',
      bodyPosture: 'Broad shoulders pushed down and back; chest lifted.'
    },
    guidance: {
      cameraAngle: 'Chest-level portrait framing, medium close-up.',
      lighting: 'Chiaroscuro high-contrast lighting; key light from 45 degrees, soft fill.',
      background: 'Deep dark background with subtle architectural wood or stone accent.',
      outfitSuggestions: 'Fitted blazer with peak lapels and French cuff shirt.',
      compositionTips: 'Focus sharpness sharply on the hands/watch with smooth background falloff.'
    }
  },
  {
    id: 'men-traditional-kurta-stare',
    title: 'The Majestic Heritage Stance',
    gender: 'men',
    category: 'Traditional',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Courtyard, palace corridor, stone arches, or festive celebration',
    recommendedOutfit: 'Embroidered black or silk Nehru jacket over structured kurta',
    tags: ['traditional', 'ethnic', 'heritage', 'kurta', 'regal'],
    popularityScore: 89,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand square to the camera with royal posture, chin elevated slightly.',
      handPlacement: 'One hand resting lightly on the waist or pocket, opposite hand relaxed at side or holding a stole.',
      legPositioning: 'One foot placed 4 inches forward to ground your presence.',
      headDirection: 'Directly into the camera lens with penetrating intensity.',
      facialExpression: 'Dignified, calm, royal poise.',
      bodyPosture: 'Maximum spine extension, regal presence.'
    },
    guidance: {
      cameraAngle: 'Eye-level or slight low-angle shot to communicate authority.',
      lighting: 'Diffused natural daylight illuminating intricate fabric textures.',
      background: 'Stone arches, carved wooden doors, or warm architectural textures.',
      outfitSuggestions: 'Dark monochrome textured kurta with contrast embroidery.',
      compositionTips: 'Center-weighted symmetry framing the figure inside architectural elements.'
    }
  },
  {
    id: 'men-sitting-chair-profile',
    title: 'The Editorial Chair Turn',
    gender: 'men',
    category: 'Sitting',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Studio with a wooden stool or minimalist mid-century armchair',
    recommendedOutfit: 'Black turtleneck, wool trousers, leather Chelsea boots',
    tags: ['sitting', 'editorial', 'chair', 'moody', 'portrait'],
    popularityScore: 94,
    featured: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Sit backwards on a simple armless wooden chair or stool, resting your chest toward the chair back.',
      handPlacement: 'Cross your forearms lightly over the chair back; let fingers relax without clenching.',
      legPositioning: 'Straddle the seat with feet flat on the floor, knees angled outward.',
      headDirection: 'Rest chin gently on or near your wrists, eyes gazing directly into the lens.',
      facialExpression: 'Intense, intimate, softly parted lips.',
      bodyPosture: 'Lean forward slightly from the hips, avoiding hunching shoulders.'
    },
    guidance: {
      cameraAngle: 'Eye-level close-up or medium shot.',
      lighting: 'Rembrandt lighting with the characteristic triangle on the shadowed cheek.',
      background: 'Dark seamless paper or painted canvas backdrop.',
      outfitSuggestions: 'Dark ribbed knitwear to accentuate shoulder contours.',
      compositionTips: 'Use a wide aperture (f/1.8 - f/2.8) to blur the chair back softly.'
    }
  },
  {
    id: 'men-portrait-hand-to-chin',
    title: 'The Philosopher Jawline Touch',
    gender: 'men',
    category: 'Portrait',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Window sill, coffee house corner, or portrait studio',
    recommendedOutfit: 'Minimalist collared linen shirt or cashmere sweater',
    tags: ['portrait', 'jawline', 'close-up', 'thinking', 'clean'],
    popularityScore: 96,
    trending: true,
    aspectRatio: 'square',
    instructions: {
      bodyPositioning: 'Sit or stand angled at 45 degrees. Turn only your head toward the camera.',
      handPlacement: 'Gently rest your knuckles or index finger along your jawline without pressing hard or distorting skin.',
      legPositioning: 'Comfortable relaxed posture.',
      headDirection: 'Tilt head slightly to one side, elongating the neck line.',
      facialExpression: 'Pensive, soft eyes, gentle focus.',
      bodyPosture: 'Relaxed shoulders; drop the shoulder closer to the camera slightly.'
    },
    guidance: {
      cameraAngle: 'Slightly above eye level to sharpen the jawline definition.',
      lighting: 'Side window lighting with soft natural shadows.',
      background: 'Bokeh-blurred interior or smooth monochrome backdrop.',
      outfitSuggestions: 'Unbuttoned top collar creating a V-neckline.',
      compositionTips: 'Focus sharply on the pupil of the eye nearest to the camera.'
    }
  },
  {
    id: 'men-mirror-selfie-phone-cover',
    title: 'The Half-Face Mirror Angle',
    gender: 'men',
    category: 'Mirror Selfie',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Minimalist bathroom mirror, full-length fitting room, or elevator',
    recommendedOutfit: 'Clean gym tee or oversized hoodie with tailored sweatpants',
    tags: ['mirror', 'selfie', 'lifestyle', 'casual', 'aesthetic'],
    popularityScore: 91,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand 3 feet from the mirror, angle your hips 20 degrees away from the mirror surface.',
      handPlacement: 'Hold phone with both hands or one steady hand at cheekbone height, partially framing your face.',
      legPositioning: 'Shift 70% of your body weight onto your rear leg.',
      headDirection: 'Look down through the phone screen rather than staring directly at the mirror glass.',
      facialExpression: 'Subtle smirk or relaxed resting expression.',
      bodyPosture: 'Shoulders squared to the phone, stomach pulled in lightly.'
    },
    guidance: {
      cameraAngle: 'Parallel to mirror plane to eliminate converging keystoning.',
      lighting: 'Warm overhead diffused spotlight or vanity LED strip.',
      background: 'Ensure the mirror surface is spotless and the background is uncluttered.',
      outfitSuggestions: 'Structured streetwear with visible silhouette lines.',
      compositionTips: 'Keep the phone edge aligned with the grid lines.'
    }
  },
  {
    id: 'men-travel-overlook-horizon',
    title: 'The Horizon Wanderer',
    gender: 'men',
    category: 'Travel',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Mountain cliff, seaside overlook, scenic bridge, or desert dune',
    recommendedOutfit: 'Field jacket, utility cargo pants, hiking boots, backpack strap visible',
    tags: ['travel', 'landscape', 'horizon', 'wanderlust', 'adventure'],
    popularityScore: 93,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Stand three-quarters turned away from the camera, gazing out across the vast panorama.',
      handPlacement: 'One hand tucked into pocket, one hand gripping backpack strap or jacket lapel.',
      legPositioning: 'One foot placed onto an elevated rock or ledge step.',
      headDirection: 'Profile view looking toward the distant horizon.',
      facialExpression: 'Awe, calm, contemplation.',
      bodyPosture: 'Tall and grounded, letting the jacket drape naturally in the wind.'
    },
    guidance: {
      cameraAngle: 'Wide shot from behind and to the side, framing subject against the vast sky.',
      lighting: 'Golden hour sidelight or dawn mist providing atmospheric depth.',
      background: 'Deep panoramic vista with layered mountains or open coastline.',
      outfitSuggestions: 'Earthy monochrome tones (black, slate, stone grey).',
      compositionTips: 'Subject positioned in the left or right third, looking into the negative space.'
    }
  },
  {
    id: 'men-gym-dumbbell-bench',
    title: 'The Athlete Chalk & Focus',
    gender: 'men',
    category: 'Gym',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Raw iron gym, crossfit box, or minimalist weight room',
    recommendedOutfit: 'Fitted stringer or compression top with athletic shorts',
    tags: ['gym', 'fitness', 'athletic', 'workout', 'strength'],
    popularityScore: 90,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Sit on the edge of a flat weight bench with elbows resting lightly on your knees.',
      handPlacement: 'Clasp your hands together or apply chalk to palms, letting chalk dust catch the air.',
      legPositioning: 'Feet planted wide, knees flared at 90 degrees.',
      headDirection: 'Lowered chin, gazing downward with intense concentration.',
      facialExpression: 'Focused, determined, between sets.',
      bodyPosture: 'Back flat and muscular tension visible through deltoids and traps.'
    },
    guidance: {
      cameraAngle: 'Low angle from the floor, angled upward to emphasize muscular symmetry.',
      lighting: 'Dramatic overhead gym lights creating high-contrast cuts across musculature.',
      background: 'Dark gym floor, dumbbells rack in soft focus.',
      outfitSuggestions: 'Deep charcoal or black sleeveless athletic wear.',
      compositionTips: 'High contrast B&W grade emphasizing vascularity and muscle separation.'
    }
  },
  {
    id: 'men-outdoor-jacket-over-shoulder',
    title: 'The Over-The-Shoulder Jacket Sling',
    gender: 'men',
    category: 'Outdoor',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Open countryside road, coastal boardwalk, or rooftop terrace',
    recommendedOutfit: 'Tailored leather jacket or trench slung over one shoulder, basic white tee',
    tags: ['outdoor', 'jacket', 'cinematic', 'effortless', 'cool'],
    popularityScore: 94,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Walk toward the camera and pause with weight on your front leg.',
      handPlacement: 'Hook your index finger under the collar of your jacket, slinging it casually over your shoulder.',
      legPositioning: 'Casual stride stance, legs relaxed.',
      headDirection: 'Look past the camera to the left or right, slight head tilt.',
      facialExpression: 'Relaxed, subtle confident smirk.',
      bodyPosture: 'Loose, natural, unforced ease.'
    },
    guidance: {
      cameraAngle: 'Eye level, medium full-body framing.',
      lighting: 'Natural overcast light or late afternoon sun.',
      background: 'Open horizon or receding perspective line.',
      outfitSuggestions: 'Contrasting textures like leather vs soft cotton.',
      compositionTips: 'Leave room for the diagonal line of the slung jacket.'
    }
  },
  {
    id: 'men-couple-forehead-touch',
    title: 'The Intimate Forehead Rest',
    gender: 'men',
    category: 'Couple',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Secluded beach, dimly lit bistro corner, or sunset field',
    recommendedOutfit: 'Coordinated monochrome attire (black blazer and chic dress)',
    tags: ['couple', 'romance', 'intimate', 'editorial', 'love'],
    popularityScore: 97,
    featured: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand chest to chest, gently leaning your foreheads together.',
      handPlacement: 'One hand tenderly cupping the jawline or neck, other hand around the waist.',
      legPositioning: 'Standing close with feet intertwined naturally.',
      headDirection: 'Eyes closed or looking down at each other’s lips.',
      facialExpression: 'Soft, tender, genuine emotional connection.',
      bodyPosture: 'Soft curve in the spine, completely relaxed shoulders.'
    },
    guidance: {
      cameraAngle: 'Tight intimate close-up or medium portrait.',
      lighting: 'Backlit rim light creating a halo around the silhouette.',
      background: 'Deeply blurred, dreamy bokeh with zero distractions.',
      outfitSuggestions: 'Texture-rich fabrics like wool, silk, or knitwear.',
      compositionTips: 'Focus precisely on the point of contact between brows/cheeks.'
    }
  },

  // ==================== WOMEN POSES ====================
  {
    id: 'women-casual-coffee-look',
    title: 'The Cafe Sidewalk Glance',
    gender: 'women',
    category: 'Casual',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1080&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1080&auto=format&fit=crop'
    ],
    recommendedSetting: 'Outdoor Parisian cafe table, marble cafe counter, or city bench',
    recommendedOutfit: 'Relaxed oversized blazer, crisp white t-shirt, high-waist straight denim',
    tags: ['casual', 'cafe', 'chic', 'candid', 'lifestyle'],
    popularityScore: 99,
    trending: true,
    featured: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Sit angled on a small cafe chair with one arm resting on the table surface.',
      handPlacement: 'Hold an espresso cup or water glass gently with two fingers; opposite hand relaxed in lap.',
      legPositioning: 'Cross legs at the ankles, tucking feet slightly under the chair.',
      headDirection: 'Turn head toward the camera as if someone called your name across the patio.',
      facialExpression: 'Subtle, effortless smile or curious, relaxed gaze.',
      bodyPosture: 'Straight spine, shoulders soft and rolled back.'
    },
    guidance: {
      cameraAngle: 'Slightly above eye level across the table to capture coffee cup details in foreground.',
      lighting: 'Natural open shade with soft, flattering wrap-around daylight.',
      background: 'Cafe glass window with ambient reflections.',
      outfitSuggestions: 'Neutral tones with structured shoulders for an editorial aesthetic.',
      compositionTips: 'Use foreground elements (glass, flowers) to add cinematic depth.'
    }
  },
  {
    id: 'women-fashion-haute-silhouette',
    title: 'The High-Fashion Angular Silhouette',
    gender: 'women',
    category: 'Fashion',
    difficulty: 'Advanced',
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1080&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1080&auto=format&fit=crop'
    ],
    recommendedSetting: 'Minimalist studio cyclorama or architectural museum facade',
    recommendedOutfit: 'Sculptural trench coat, wide-brim hat, or structured avant-garde dress',
    tags: ['fashion', 'vogue', 'editorial', 'haute-couture', 'dramatic'],
    popularityScore: 96,
    trending: true,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Stand with extreme poise, creating dynamic triangles with arms and legs.',
      handPlacement: 'Place one hand firmly on the high waist/ribs with elbow sharply winged outward.',
      legPositioning: 'One leg extended straight forward with pointed toe; rear leg bearing 80% weight.',
      headDirection: 'Tilt head backward 15 degrees, chin thrust up to elongate throat and jawline.',
      facialExpression: 'High-fashion editorial detached gaze, serene yet commanding.',
      bodyPosture: 'Extreme core engagement, spine stretched to maximum height.'
    },
    guidance: {
      cameraAngle: 'Low angle shot (knee level) pointing upward to elongate the limbs.',
      lighting: 'Hard, direct strobe or harsh sunlight creating razor-sharp shadow lines.',
      background: 'Clean geometric lines, concrete wall or plain studio backdrop.',
      outfitSuggestions: 'Bold architectural tailoring with crisp edges.',
      compositionTips: 'Capture bold diagonal lines cutting through the rectangular frame.'
    }
  },
  {
    id: 'women-ethnic-saree-pallu-flow',
    title: 'The Graceful Saree Pallu Drapery',
    gender: 'women',
    category: 'Ethnic',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Heritage temple corridor, palace courtyard, or carved stone portico',
    recommendedOutfit: 'Rich silk saree with woven gold zari border and statement jhumkas',
    tags: ['ethnic', 'traditional', 'saree', 'grace', 'heritage'],
    popularityScore: 97,
    featured: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand in a classical Indian tribhanga (three-bend) subtle posture.',
      handPlacement: 'Hold the edge of the saree pallu lightly between fingertips at wrist height, letting it drape like water.',
      legPositioning: 'Weight on rear leg, front knee bent softly and turned inward.',
      headDirection: 'Turn face 45 degrees, looking softly downward at an imaginary blossom.',
      facialExpression: 'Subtle enigmatic smile (laaj), eyes softly expressive.',
      bodyPosture: 'Gentle S-curve from shoulders through hips.'
    },
    guidance: {
      cameraAngle: 'Eye level, medium shot capturing waist to headwear.',
      lighting: 'Warm diffused golden-hour daylight catching the metallic sheen of fabric.',
      background: 'Intricate sandstone lattices (jaali) or carved pillars.',
      outfitSuggestions: 'Deep monochrome fabric with contrasting textures and ornaments.',
      compositionTips: 'Allow the pallu drape to guide the viewer’s eye through the frame.'
    }
  },
  {
    id: 'women-western-trench-walk',
    title: 'The Editorial Trench Stride',
    gender: 'women',
    category: 'Western',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Metropolitan sidewalk, bridge walkway, or glass skyscraper plaza',
    recommendedOutfit: 'Double-breasted trench coat tied at waist, knee-high leather boots',
    tags: ['western', 'trench', 'stride', 'urban', 'chic'],
    popularityScore: 92,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Walk purposefully toward the camera with shoulders back and coat flying back.',
      handPlacement: 'Both hands casually slipped into coat pockets, thumbs resting outside.',
      legPositioning: 'Mid-stride snapshot with front boot touching pavement.',
      headDirection: 'Eyes locked confidently on the camera lens.',
      facialExpression: 'Commanding, self-assured modern urbanite.',
      bodyPosture: 'Tall, effortless spine with natural walking bounce.'
    },
    guidance: {
      cameraAngle: 'Waist-height tracking shot moving backward with subject.',
      lighting: 'Overcast urban diffuse light with crisp contrast.',
      background: 'Blurred street traffic and architectural pillars in bokeh.',
      outfitSuggestions: 'Structured belt cinching the waistline.',
      compositionTips: 'Keep subject centered with equal negative space on both sides.'
    }
  },
  {
    id: 'women-standing-arms-crossed-power',
    title: 'The Modern Power Stance',
    gender: 'women',
    category: 'Standing',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Executive gallery, clean studio wall, or library',
    recommendedOutfit: 'Tailored pantsuit with satin camisole or structured blazer',
    tags: ['standing', 'power', 'confidence', 'portrait', 'professional'],
    popularityScore: 94,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Face the camera at a slight 15-degree angle, body grounded and balanced.',
      handPlacement: 'Cross arms loosely over the lower ribcage with hands resting softly on opposite arms, not tucked tightly.',
      legPositioning: 'Feet shoulder-width apart, weight evenly split.',
      headDirection: 'Chin level with floor, looking directly into the camera.',
      facialExpression: 'Warm, confident, approachable authority.',
      bodyPosture: 'Broad open chest, shoulders relaxed away from ears.'
    },
    guidance: {
      cameraAngle: 'Direct eye-level framing.',
      lighting: 'Even beauty-dish lighting with gentle fill beneath chin.',
      background: 'Subtle gradient backdrop or minimalist office architecture.',
      outfitSuggestions: 'Sharp tailored blazer with clean lapels.',
      compositionTips: 'Rule of thirds alignment with eyes on the upper horizontal grid line.'
    }
  },
  {
    id: 'women-sitting-stairs-editorial',
    title: 'The Stone Steps Drape',
    gender: 'women',
    category: 'Sitting',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Grand museum stone staircase, outdoor amphitheater, or stoop',
    recommendedOutfit: 'Long flowing slip dress or wide-leg culottes with minimal sandals',
    tags: ['sitting', 'stairs', 'editorial', 'relaxed', 'lifestyle'],
    popularityScore: 95,
    trending: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Sit across two stairs diagonally, leaning back on one hand on the higher step.',
      handPlacement: 'Rear hand supports body weight behind hip; forward hand drapes over the knee.',
      legPositioning: 'One leg bent with foot on lower step, other leg elongated downward.',
      headDirection: 'Head tilted sideways toward the supporting shoulder.',
      facialExpression: 'Dreamy, relaxed, lips softly relaxed.',
      bodyPosture: 'Relaxed torso with natural spine curvature.'
    },
    guidance: {
      cameraAngle: 'Shoot from 3 steps below, aiming up diagonally along the staircase.',
      lighting: 'Indirect daylight bouncing off stone steps.',
      background: 'Rhythmic repeating lines of stone steps creating visual texture.',
      outfitSuggestions: 'Fluid fabric that pools elegantly on the steps.',
      compositionTips: 'Use the diagonal step lines as leading lines toward the subject.'
    }
  },
  {
    id: 'women-portrait-hair-tuck',
    title: 'The Delicate Hair Tuck',
    gender: 'women',
    category: 'Portrait',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Window alcove, vanity corner, or outdoor garden terrace',
    recommendedOutfit: 'Fine-gauge knit sweater, off-shoulder top, or silk blouse',
    tags: ['portrait', 'hair', 'delicate', 'close-up', 'beauty'],
    popularityScore: 98,
    trending: true,
    featured: true,
    aspectRatio: 'square',
    instructions: {
      bodyPositioning: 'Torso turned 60 degrees away; turn head over shoulder toward the camera.',
      handPlacement: 'Use fingertips to tuck a loose strand of hair behind your ear, elbow held close to chest.',
      legPositioning: 'Relaxed seated or standing position.',
      headDirection: 'Tilt head slightly downward while looking up with eyes into the lens.',
      facialExpression: 'Intimate, gentle smile, bright expressive eyes.',
      bodyPosture: 'Neck elongated, shoulder closest to camera lowered.'
    },
    guidance: {
      cameraAngle: 'Eye-level or 5 degrees above eye-level.',
      lighting: 'Large window softbox light creating a clear catchlight in both eyes.',
      background: 'Soft pastel or dark blurred background.',
      outfitSuggestions: 'Exposed collarbone or off-shoulder styling to enhance neckline.',
      compositionTips: 'Focus on the iris of the front eye; let the hand be in soft secondary focus.'
    }
  },
  {
    id: 'women-mirror-selfie-flash-reflection',
    title: 'The High-Contrast Flash Mirror',
    gender: 'women',
    category: 'Mirror Selfie',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Dark bedroom or dressing room with a full-length vintage mirror',
    recommendedOutfit: 'Little black dress or casual slip with chunky jewelry',
    tags: ['mirror', 'selfie', 'flash', 'night', 'y2k', 'aesthetic'],
    popularityScore: 93,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand in front of the mirror with hips cocked to one side.',
      handPlacement: 'Hold phone at eye height with camera flash turned ON. Finger relaxed on shutter.',
      legPositioning: 'Cross front ankle over rear ankle to create an hourglass line.',
      headDirection: 'Tilt chin toward phone screen.',
      facialExpression: 'Playful pout or enigmatic cool gaze.',
      bodyPosture: 'Arched lower back, chest lifted.'
    },
    guidance: {
      cameraAngle: 'Straight into mirror with direct phone flash.',
      lighting: 'Direct on-camera flash creating high contrast fashion magazine look.',
      background: 'Dark room behind you so the flash only illuminates subject and mirror rim.',
      outfitSuggestions: 'Black glossy or satin fabric that catches flash highlights.',
      compositionTips: 'Position the flash burst just off-center to prevent blinding reflection.'
    }
  },
  {
    id: 'women-travel-coastal-wind',
    title: 'The Coastal Breeze Gaze',
    gender: 'women',
    category: 'Travel',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Coastal sea cliff, sandy beach at low tide, or open rooftop',
    recommendedOutfit: 'Breezy white maxi dress or linen shirt with straw sun hat',
    tags: ['travel', 'coastal', 'breeze', 'seaside', 'freedom'],
    popularityScore: 96,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Walk alongside the shore, letting the wind catch your dress and hair.',
      handPlacement: 'One hand holding down the brim of a hat or brushing wind-blown hair from face.',
      legPositioning: 'Barefoot on sand or rock, mid-stride step.',
      headDirection: 'Profile view looking out toward the endless ocean horizon.',
      facialExpression: 'Serene, peaceful, deep breath.',
      bodyPosture: 'Arms open to the elements, spine relaxed.'
    },
    guidance: {
      cameraAngle: 'Medium-wide framing capturing environment and breaking waves.',
      lighting: 'Low afternoon sun rim-lighting hair strands.',
      background: 'Crashing surf, rocky headland, or sea mist.',
      outfitSuggestions: 'Lightweight linen or chiffon fabric that moves dramatically with air.',
      compositionTips: 'Follow the 2/3 sea and 1/3 sky horizon composition rule.'
    }
  },
  {
    id: 'women-outdoor-shadow-play',
    title: 'The Architectural Shadow Play',
    gender: 'women',
    category: 'Outdoor',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Pergola, slatted window facade, botanical greenhouse, or urban canopy',
    recommendedOutfit: 'Monochrome minimalist dress or tailored jumpsuit',
    tags: ['outdoor', 'shadow', 'architecture', 'artistic', 'creative'],
    popularityScore: 94,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Position yourself directly where shadows from blinds, leaves, or slats fall across your face and body.',
      handPlacement: 'Raise one hand near face to interact with the light beams.',
      legPositioning: 'Standing tall against the light source.',
      headDirection: 'Turn face into the direct beam of light so eyes catch illumination while cheeks hold shadows.',
      facialExpression: 'Artistic, contemplative, subtle gaze.',
      bodyPosture: 'Still, statuesque composure.'
    },
    guidance: {
      cameraAngle: 'Close-up to medium portrait to highlight pattern geometry.',
      lighting: 'Harsh midday or low directional sunlight creating high-contrast geometric shadows.',
      background: 'Neutral textured wall catching shadow patterns.',
      outfitSuggestions: 'Plain unpatterned fabric to avoid clashing with cast shadows.',
      compositionTips: 'Emphasize the interplay between dark shadow bands and bright skin highlights.'
    }
  },
  {
    id: 'women-couple-walk-away-hand',
    title: 'The Walk-Away Hand Clasp',
    gender: 'women',
    category: 'Couple',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Old town cobblestone street, forested path, or sunset pier',
    recommendedOutfit: 'Bohemian midi dress and companion in linen button-down',
    tags: ['couple', 'follow-me', 'travel', 'hand-in-hand', 'romance'],
    popularityScore: 95,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Walk slightly ahead of partner, turning upper body back toward camera.',
      handPlacement: 'Reach one hand back to grasp partner’s hand (which enters the frame from photographer’s POV).',
      legPositioning: 'Forward walking step, dynamic movement.',
      headDirection: 'Look back over shoulder with an inviting smile.',
      facialExpression: 'Playful, joyful, inviting.',
      bodyPosture: 'Spirited, torso twisted gracefully back.'
    },
    guidance: {
      cameraAngle: 'First-person perspective, chest-level.',
      lighting: 'Backlit with golden rim light or sunset glow.',
      background: 'Receding cobblestones, scenic European street, or lush path.',
      outfitSuggestions: 'Flowing fabric that trails behind motion.',
      compositionTips: 'Leading arm forms a strong dynamic diagonal from corner to center.'
    }
  },

  // ==================== EXPANDED MEN POSES ====================
  {
    id: 'men-casual-coffee-window',
    title: 'The Coffee Window Contemplation',
    gender: 'men',
    category: 'Casual',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Corner cafe window booth, rain droplets on glass',
    recommendedOutfit: 'Heavy ribbed wool knit sweater or soft flannel overshirt',
    tags: ['coffee', 'window', 'candid', 'cozy', 'casual'],
    popularityScore: 94,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Sit angled toward the window with one elbow propped on the sill.',
      handPlacement: 'Cradle a warm ceramic mug with both hands near chest height.',
      legPositioning: 'Legs relaxed beneath table, ankle crossed over opposite knee.',
      headDirection: 'Looking out through the glass into the street, 3/4 profile.',
      facialExpression: 'Gentle, reflective, peaceful contemplation.',
      bodyPosture: 'Slight natural forward lean, shoulders completely lowered.'
    },
    guidance: {
      cameraAngle: 'Shoot from inside the cafe looking toward the window, 50mm lens.',
      lighting: 'Strong directional window light illuminating profile while interior falls into shadow.',
      background: 'Steaming glass, blurred street passerbys.',
      outfitSuggestions: 'Textured knitwear that catches side grazing light.',
      compositionTips: 'Use the vertical window frame as a clean divider on the left third.'
    }
  },
  {
    id: 'men-streetwear-sneaker-crouch',
    title: 'The Low-Angle Sneaker Crouch',
    gender: 'men',
    category: 'Streetwear',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Industrial loading dock, subway platform, or brutalist stairs',
    recommendedOutfit: 'Cargo utility trousers, oversized graphic hoodie, statement retro sneakers',
    tags: ['streetwear', 'crouch', 'sneakers', 'urban', 'attitude'],
    popularityScore: 97,
    trending: true,
    aspectRatio: 'square',
    instructions: {
      bodyPositioning: 'Crouch deeply on the balls of your feet with one knee pointed forward and other knee flared outward.',
      handPlacement: 'Rest elbows loosely on knees, hands relaxed between knees with fingers open.',
      legPositioning: 'Wide athletic crouch with footwear positioned forward in dominant view.',
      headDirection: 'Look directly down into camera lens with confident tilt.',
      facialExpression: 'Stoic, effortless edge, relaxed lips.',
      bodyPosture: 'Rounded athletic upper back, centered balance.'
    },
    guidance: {
      cameraAngle: 'Extreme ground-level shot angled up at 30 degrees.',
      lighting: 'Overhead street lamp or hard flash creating graphic rim highlights.',
      background: 'Textured pavement or graffiti mural in dark monochrome.',
      outfitSuggestions: 'Oversized layers that stack cleanly over footwear.',
      compositionTips: 'Lead sneaker placed on lower third line to emphasize footwear silhouette.'
    }
  },
  {
    id: 'men-formal-double-breasted',
    title: 'The Bespoke Button Fasten',
    gender: 'men',
    category: 'Formal',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Penthouse gallery, architectural corridor, or tailored studio',
    recommendedOutfit: 'Tailored charcoal pinstripe or black wool double-breasted suit',
    tags: ['formal', 'bespoke', 'suit', 'gentleman', 'luxury'],
    popularityScore: 96,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Stand three-quarters to the lens with chest open and upright.',
      handPlacement: 'Both hands brought together at the mid-waist, with fingers buttoning or adjusting jacket waist anchor button.',
      legPositioning: 'Heels 6 inches apart, weight slightly forward onto toes.',
      headDirection: 'Glance 15 degrees past the lens with authoritative focus.',
      facialExpression: 'Decisive, polished, understated composure.',
      bodyPosture: 'Spine fully extended, chest expanded, shoulder pads squared.'
    },
    guidance: {
      cameraAngle: 'Waist-level vertical portrait capturing sharp lapel drape.',
      lighting: 'Chiaroscuro studio key light from 45 degrees, subtle fill on shaded side.',
      background: 'Dark velvet or stone backdrop with zero clutter.',
      outfitSuggestions: 'Crisp French-cuffed shirt and silk knit tie.',
      compositionTips: 'Frame subject with clean symmetry along the vertical axis.'
    }
  },
  {
    id: 'men-traditional-stole-sway',
    title: 'The Silk Dupatta Heritage Sway',
    gender: 'men',
    category: 'Traditional',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Haveli courtyard, carved temple steps, or heritage arches',
    recommendedOutfit: 'Black silk Bandhgala jacket with hand-woven zari stole draped over one shoulder',
    tags: ['traditional', 'ethnic', 'sherwani', 'heritage', 'regal'],
    popularityScore: 93,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand proud with torso turned 30 degrees, letting the heavy stole drape over front arm.',
      handPlacement: 'One hand resting on hip beneath the stole; other hand loosely gathering stole pleats at waist.',
      legPositioning: 'Front foot stepped forward 4 inches to elongate presence.',
      headDirection: 'Slight upward chin tilt, gazing regally into distance.',
      facialExpression: 'Dignified, calm, royal poise.',
      bodyPosture: 'Maximum spine extension, shoulders pinned back.'
    },
    guidance: {
      cameraAngle: 'Slight low angle looking up, 85mm portrait focal length.',
      lighting: 'Warm golden hour daylight emphasizing woven fabric sheen.',
      background: 'Intricate sandstone lattices or ornate carved pillars.',
      outfitSuggestions: 'Contrasting black and gold or raw silk monochrome weaves.',
      compositionTips: 'Allow the diagonal line of the stole to lead the eye through the frame.'
    }
  },
  {
    id: 'men-sitting-stairs-perch',
    title: 'The Urban Concrete Stoop Perch',
    gender: 'men',
    category: 'Sitting',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Museum outdoor steps, brownstone stoop, or city hall plaza',
    recommendedOutfit: 'Classic denim jacket, heavyweight black t-shirt, relaxed chinos',
    tags: ['sitting', 'stairs', 'casual', 'stoop', 'effortless'],
    popularityScore: 95,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Sit on the 3rd step, leaning forward with elbows resting comfortably on your knees.',
      handPlacement: 'Clasp hands loosely between your shins or let fingers interlock gently.',
      legPositioning: 'Feet planted two steps down, knees wide and comfortable.',
      headDirection: 'Look up into the lens with an open, authentic gaze.',
      facialExpression: 'Approachable, candid, subtle relaxed smile.',
      bodyPosture: 'Lean forward 20 degrees from the hips to flatten upper back.'
    },
    guidance: {
      cameraAngle: 'Shoot from 2 steps above looking slightly downward, 35mm lens.',
      lighting: 'Diffused open shade with even facial catchlights.',
      background: 'Linear stone steps creating rhythmic horizontal lines.',
      outfitSuggestions: 'Rugged textures like denim, canvas, and heavy cotton.',
      compositionTips: 'Place subject’s head in the center third, steps creating horizontal grid harmony.'
    }
  },
  {
    id: 'men-portrait-shadow-jawline',
    title: 'The Chiaroscuro Jawline Shadow',
    gender: 'men',
    category: 'Portrait',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Darkened studio room, window slit, or Venetian blind room',
    recommendedOutfit: 'Black fine-knit turtleneck or unbuttoned silk shirt',
    tags: ['portrait', 'jawline', 'shadow', 'moody', 'chiaroscuro'],
    popularityScore: 98,
    trending: true,
    aspectRatio: 'square',
    instructions: {
      bodyPositioning: 'Stand in strict profile or 75-degree turn toward camera.',
      handPlacement: 'Arms relaxed down at sides, completely still.',
      legPositioning: 'Grounded stance, feet shoulder-width apart.',
      headDirection: 'Turn chin sharply into light source so half the face falls into velvety shadow.',
      facialExpression: 'Stoic, deep eye focus, closed lips with relaxed jaw.',
      bodyPosture: 'Neck elongated, throat muscles smooth and firm.'
    },
    guidance: {
      cameraAngle: 'Exact eye-level close-up portrait, 85mm or 105mm prime lens.',
      lighting: 'Razor-sharp split lighting cutting directly down the bridge of the nose.',
      background: '100% pitch black negative space.',
      outfitSuggestions: 'Dark neckline that seamlessly blends into dark background.',
      compositionTips: 'Focus sharpness strictly on the illuminated eye pupil.'
    }
  },
  {
    id: 'men-mirror-selfie-elevator',
    title: 'The Sleek Elevator Angle',
    gender: 'men',
    category: 'Mirror Selfie',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Modern mirrored elevator, brushed steel luxury lift',
    recommendedOutfit: 'Minimalist trench coat or tailored bomber jacket with clean phone case',
    tags: ['mirror', 'selfie', 'elevator', 'modern', 'style'],
    popularityScore: 92,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand angled in the back corner of elevator, using the reflective stainless steel walls.',
      handPlacement: 'Hold phone steady at upper chest height, tilted 5 degrees toward mirror.',
      legPositioning: 'One foot resting slightly back against elevator corner.',
      headDirection: 'Tilt head slightly to one side, looking at phone screen through glasses or brows.',
      facialExpression: 'Understated cool, calm confidence.',
      bodyPosture: 'Straight spine, relaxed shoulder carriage.'
    },
    guidance: {
      cameraAngle: 'Hold smartphone at 0.9x or 1x lens equivalent without wide distortion.',
      lighting: 'Overhead recessed elevator spotlights creating sharp rim contrast.',
      background: 'Clean brushed steel walls, endless mirror reflections.',
      outfitSuggestions: 'Layered monochrome textures (wool, nylon, leather).',
      compositionTips: 'Use the elevator corners to frame subject symmetrically.'
    }
  },
  {
    id: 'men-gym-chalk-grip',
    title: 'The Barbell Grip Tension',
    gender: 'men',
    category: 'Gym',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Olympic lifting platform, raw concrete powerlifting gym',
    recommendedOutfit: 'Fitted training tank, compression pants, lifting belt',
    tags: ['gym', 'strength', 'barbell', 'power', 'athletic'],
    popularityScore: 91,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Set up over an Olympic barbell in deadlift starting posture with hips hinged and back locked flat.',
      handPlacement: 'Grip knurled bar firmly with hook grip or chalked hands, white chalk dusting the metal.',
      legPositioning: 'Shins touching the bar, feet hip-width apart.',
      headDirection: 'Eyes locked on floor 6 feet in front, neck neutral.',
      facialExpression: 'Immense focus, focused warrior intensity.',
      bodyPosture: 'Lats engaged, shoulder blades pulled back, spinal erectors fired.'
    },
    guidance: {
      cameraAngle: 'Floor-level side profile capturing full biomechanical line.',
      lighting: 'Harsh overhead gym lights casting deep shadows under musculature.',
      background: 'Gym rubber flooring, chalk marks, weight plates in soft bokeh.',
      outfitSuggestions: 'Dark athletic wear contrasting with white chalk dust.',
      compositionTips: 'Align barbell along the lower horizontal grid line.'
    }
  },

  // ==================== EXPANDED WOMEN POSES ====================
  {
    id: 'women-casual-oversized-shirt',
    title: 'The Oversized Linen Half-Tuck',
    gender: 'women',
    category: 'Casual',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Sunlit living space, minimalist balcony, or clean street sidewalk',
    recommendedOutfit: 'Crisp white oversized poplin button-down half-tucked into straight denim',
    tags: ['casual', 'linen', 'effortless', 'chic', 'minimalist'],
    popularityScore: 98,
    trending: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand with body shifted at 25 degrees, front hip slightly dropped.',
      handPlacement: 'One hand hooked loosely into front jeans pocket, opposite hand pushing loose sleeve up past elbow.',
      legPositioning: 'Front foot stepped forward with soft knee bend.',
      headDirection: 'Tilt head slightly to one side and gaze into lens with warmth.',
      facialExpression: 'Soft natural smile, eyes sparkling.',
      bodyPosture: 'Effortless slouch with elongated neckline.'
    },
    guidance: {
      cameraAngle: 'Waist-to-chest level, 50mm focal length.',
      lighting: 'Diffused window light catching the cotton fabric weave.',
      background: 'Warm neutral wall or clean airy interior.',
      outfitSuggestions: 'Unbutton top 2 buttons of shirt to elongate throat.',
      compositionTips: 'Capture the asymmetric drape of the half-tucked shirt.'
    }
  },
  {
    id: 'women-ethnic-lehenga-twirl',
    title: 'The Royal Lehenga Twirl in Motion',
    gender: 'women',
    category: 'Ethnic',
    difficulty: 'Advanced',
    coverImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Palace marble courtyard, heritage garden, or grand ballroom',
    recommendedOutfit: 'Flared silk lehenga with intricate sequin border and matching choli',
    tags: ['ethnic', 'lehenga', 'twirl', 'motion', 'festive', 'grace'],
    popularityScore: 99,
    featured: true,
    trending: true,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Spin smoothly on the ball of one foot so the circular skirt flares outward into full 360-degree bloom.',
      handPlacement: 'Lift both hands outward gracefully at shoulder height, fingertips extended like classical mudras.',
      legPositioning: 'Continuous pivot movement captured at peak fabric flare.',
      headDirection: 'Turn face toward camera midway through the spin.',
      facialExpression: 'Radiant, euphoric, joyful laugh.',
      bodyPosture: 'High arched back with chest lifted toward sky.'
    },
    guidance: {
      cameraAngle: 'Low angle (knee height) to maximize skirt diameter and volume.',
      lighting: 'Backlight catching airborne glitter and sheer dupatta embroidery.',
      background: 'Open palace arches or grand courtyard steps.',
      outfitSuggestions: 'Voluminous flared skirt with heavy cancan.',
      compositionTips: 'Use 1/1000s shutter speed burst mode to freeze flowing fabric.'
    }
  },
  {
    id: 'women-ethnic-jhumka-touch',
    title: 'The Delicate Jhumka Gaze',
    gender: 'women',
    category: 'Traditional',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Wooden carved mirror room, festive celebration, or window alcove',
    recommendedOutfit: 'Embroidered Anarkali or silk saree with antique statement jhumkas',
    tags: ['traditional', 'jhumka', 'jewelry', 'ethnic', 'intimate'],
    popularityScore: 97,
    aspectRatio: 'square',
    instructions: {
      bodyPositioning: 'Sit or stand in three-quarters profile, shoulders squared to key light.',
      handPlacement: 'Raise one hand gently to touch or adjust the dangling bell of the jhumka earring.',
      legPositioning: 'Comfortable seated or upright position.',
      headDirection: 'Tilt head slightly away, looking softly downward past the camera.',
      facialExpression: 'Serene, shy elegance (laaj), subtle smile.',
      bodyPosture: 'Graceful curve from neck through shoulder line.'
    },
    guidance: {
      cameraAngle: 'Tight macro/beauty close-up portrait, 85mm lens.',
      lighting: 'Side directional softbox illuminating earring metallic facets and cheekbone.',
      background: 'Deep velvety bokeh with subtle warm ambient tones.',
      outfitSuggestions: 'Traditional handloom silk with woven gold threads.',
      compositionTips: 'Focus sharply on the earring and front eyelashes.'
    }
  },
  {
    id: 'women-western-blazer-cape',
    title: 'The Power Blazer Shoulder Cape',
    gender: 'women',
    category: 'Western',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Financial district plaza, modern art museum, or luxury hotel terrace',
    recommendedOutfit: 'Structured oversized tailored blazer draped over shoulders without arms in sleeves, silk camisole, wide trousers',
    tags: ['western', 'power', 'blazer', 'boss', 'chic', 'editorial'],
    popularityScore: 96,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand tall with feet hip-width apart and weight grounded.',
      handPlacement: 'Arms crossed loosely over stomach or one hand clasping a leather clutch bag.',
      legPositioning: 'One leg straight, other leg relaxed with knee slightly bent.',
      headDirection: 'Head held high, looking straight into lens with unwavering authority.',
      facialExpression: 'Commanding, professional, confident poise.',
      bodyPosture: 'Shoulders squared under the draped blazer pads, spine tall.'
    },
    guidance: {
      cameraAngle: 'Chest-level portrait framing, 70mm lens.',
      lighting: 'Even overcast daylight or large diffused beauty reflector.',
      background: 'Modern glass skyscraper lines or brutalist architecture.',
      outfitSuggestions: 'Sharp contrasting lapels and monochromatic tailoring.',
      compositionTips: 'Center-weighted powerful framing along the vertical axis.'
    }
  },
  {
    id: 'women-fashion-swan-neck',
    title: 'The High-Fashion Swan Neck Extension',
    gender: 'women',
    category: 'Fashion',
    difficulty: 'Advanced',
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'High-fashion cyclorama studio or raw concrete warehouse',
    recommendedOutfit: 'Sculptural asymmetric black gown or architectural high-collar garment',
    tags: ['fashion', 'vogue', 'editorial', 'haute-couture', 'avant-garde'],
    popularityScore: 95,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Torso turned 90 degrees in pure profile; twist neck smoothly toward the camera.',
      handPlacement: 'One arm extended along thigh with pointed fingertips; opposite hand resting lightly on collarbone.',
      legPositioning: 'Standing tall on tiptoes or heels, legs forming a straight vertical line.',
      headDirection: 'Chin elevated 25 degrees upward, stretching throat and jawline to maximum length.',
      facialExpression: 'Sculptural, detached editorial gaze, lips parted a few millimeters.',
      bodyPosture: 'Extreme spine extension, shoulders pulled down to maximize neck length.'
    },
    guidance: {
      cameraAngle: 'Shoot from waist height looking up to accentuate vertical lines.',
      lighting: 'Hard direct strobe lighting creating graphic, razor-sharp shadow contours.',
      background: 'Clean seamless grey or white cyclorama.',
      outfitSuggestions: 'Black structured fabric that holds its own geometric shape.',
      compositionTips: 'Negative space on both sides emphasizing the statuesque silhouette.'
    }
  },
  {
    id: 'women-sitting-velvet-lounge',
    title: 'The Velvet Lounge Silhouette',
    gender: 'women',
    category: 'Sitting',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Speakeasy lounge, boutique hotel library, or velvet mid-century sofa',
    recommendedOutfit: 'Slip dress with delicate straps or tailored silk jumpsuit',
    tags: ['sitting', 'lounge', 'velvet', 'moody', 'cinematic'],
    popularityScore: 94,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Recline sideways along the sofa cushions with upper torso propped up by one elbow.',
      handPlacement: 'Supporting hand rests flat on velvet; opposite hand drapes softly across hip or holds champagne glass.',
      legPositioning: 'Legs stretched gracefully along the sofa length with knees bent softly.',
      headDirection: 'Tilt head backward over cushion, eyes looking directly at camera.',
      facialExpression: 'Enigmatic, relaxed, cinematic intimacy.',
      bodyPosture: 'Long sweeping S-curve from neckline down to toes.'
    },
    guidance: {
      cameraAngle: 'Eye-level with subject’s recline, medium portrait framing.',
      lighting: 'Warm ambient pool of lamplight with soft shadow roll-off.',
      background: 'Deep jewel-toned or dark wood bookshelves in soft focus.',
      outfitSuggestions: 'Fabrics that reflect light gently (satin, silk, or velvet).',
      compositionTips: 'Horizontal diagonal line cutting smoothly across the lower two-thirds.'
    }
  },
  {
    id: 'women-travel-balcony-morning',
    title: 'The Old Town Balcony Morning',
    gender: 'women',
    category: 'Travel',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'European wrought-iron balcony, seaside hotel terrace, or rooftop overlook',
    recommendedOutfit: 'Breezy linen sundress or white oversized robe with coffee cup',
    tags: ['travel', 'balcony', 'morning', 'wanderlust', 'lifestyle'],
    popularityScore: 96,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Stand leaning against the ornate balcony railing with back half-turned to camera.',
      handPlacement: 'Both hands resting on the iron rail, one hand holding an espresso saucer.',
      legPositioning: 'Weight on rear leg, front ankle relaxed.',
      headDirection: 'Turn head over shoulder looking back toward the room with a morning smile.',
      facialExpression: 'Sun-kissed, vibrant, relaxed vacation glow.',
      bodyPosture: 'Loose, natural, enjoying the morning breeze.'
    },
    guidance: {
      cameraAngle: 'Shoot from inside the balcony doorway looking out, framing with the door jambs.',
      lighting: 'Fresh morning golden sunlight wrapping around the subject’s hair.',
      background: 'Terracotta rooftops, cobblestone streets, or morning sea mist.',
      outfitSuggestions: 'Light white linen that catches translucent morning rays.',
      compositionTips: 'Use architectural doorway as a frame-within-a-frame.'
    }
  },
  {
    id: 'women-couple-slow-dance',
    title: 'The Streetlamp Slow Dance Dip',
    gender: 'women',
    category: 'Couple',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Empty city plaza at dusk, wet cobblestone street, or quiet park under streetlamp',
    recommendedOutfit: 'Flowing evening gown and tailored dark suit',
    tags: ['couple', 'dance', 'romance', 'dip', 'cinematic', 'love'],
    popularityScore: 98,
    featured: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Gentle classical dance dip: partner supports lower back while subject arches back with grace.',
      handPlacement: 'One arm draped lovingly around partner’s shoulder/neck; other hand held securely in partner’s hand.',
      legPositioning: 'Partner steps forward to brace weight; subject extends front leg back in a clean line.',
      headDirection: 'Tilt head backward, eyes laughing up toward partner’s eyes.',
      facialExpression: 'Joyful, deeply connected, genuine laughter.',
      bodyPosture: 'Fluid sweeping back arch with full trust.'
    },
    guidance: {
      cameraAngle: 'Waist-height wide portrait capturing full bodies and street reflections.',
      lighting: 'Backlit streetlamp casting long romantic shadows on wet pavement.',
      background: 'Dusk urban skyline with soft ambient city bokeh.',
      outfitSuggestions: 'Evening dress with movement and fluid hemline.',
      compositionTips: 'Position the couple in the intersection of rule-of-thirds lines.'
    }
  },
  {
    id: 'men-traditional-royal-sherwani',
    title: 'The Royal Heritage Sherwani & Shawl Drape',
    gender: 'men',
    category: 'Traditional',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Palace courtyard, heritage fort archways, or grand marble staircase',
    recommendedOutfit: 'Embroidered bandhgala sherwani with a folded pashmina shawl over one shoulder',
    tags: ['traditional', 'sherwani', 'royal', 'wedding', 'heritage', 'kurta'],
    popularityScore: 97,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Stand upright with chest lifted 3 inches; 30-degree quarter turn away from lens.',
      handPlacement: 'One hand holds the drape of the shawl at rib height; other hand loosely clasps antique ring or watch.',
      legPositioning: 'Feet shoulder-width apart, weight anchored on rear leg with regal stability.',
      headDirection: 'Head held proud, gaze directed slightly over camera right into the distance.',
      facialExpression: 'Stoic, aristocratic, composed calm dignity.',
      bodyPosture: 'Impeccable royal spine posture, squared shoulders.'
    },
    guidance: {
      cameraAngle: 'Chest to knee level, slightly low angle to accentuate stature and heritage archways.',
      lighting: 'Side-directional natural sunlight carving deep textures across the embroidery.',
      background: 'Sandstone jaali lattice, grand carved wooden doors, or antique pillar colonnade.',
      outfitSuggestions: 'Structured raw silk or jacquard weave with textured contrast borders.',
      compositionTips: 'Use architectural arches to frame the silhouette centrally.'
    }
  },
  {
    id: 'men-streetwear-cargo-hoodie',
    title: 'The Brutalist Concrete Oversized Hoodie Stance',
    gender: 'men',
    category: 'Streetwear',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Brutalist concrete parking garage, underground tunnel, or industrial overpass',
    recommendedOutfit: 'Heavyweight boxy washed black hoodie, baggy parachute pants, high-top chunky sneakers',
    tags: ['streetwear', 'hoodie', 'brutalist', 'urban', 'oversized', 'y2k'],
    popularityScore: 95,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand facing camera with feet slightly wider than shoulders, relaxed slouch in upper shoulders.',
      handPlacement: 'Both hands loosely tucked into the front kangaroo pouch or cargo side pockets.',
      legPositioning: 'Wide athletic plant, knees slightly soft, toes pointed outward 15 degrees.',
      headDirection: 'Tilt chin down slightly so hood rim casts subtle shadow over eye level.',
      facialExpression: 'Effortless street nonchalance, neutral or micro-smirk.',
      bodyPosture: 'Boxy streetwear silhouette emphasizing the oversized drop-shoulder cut.'
    },
    guidance: {
      cameraAngle: 'Knee level wide-angle (24mm equivalent) looking upward for dynamic sneaker scale.',
      lighting: 'Overhead tube lighting or sharp single-side tungsten beam.',
      background: 'Exposed concrete pillar with stencil graffiti or industrial metal conduit.',
      outfitSuggestions: 'Heavy cotton fleece (450+ GSM) with matte fabric texture.',
      compositionTips: 'Subject vertically centered, bottom edge framing footwear tightly.'
    }
  },
  {
    id: 'men-sitting-cafe-reading',
    title: 'The Parisian Morning Press & Espresso',
    gender: 'men',
    category: 'Sitting',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Outdoor sidewalk cafe with round bistro table, awning shadow, and cobblestones',
    recommendedOutfit: 'Relaxed linen shirt with rolled sleeves, pleated chinos, tortoiseshell glasses',
    tags: ['sitting', 'cafe', 'lifestyle', 'reading', 'espresso', 'editorial'],
    popularityScore: 92,
    aspectRatio: 'square',
    instructions: {
      bodyPositioning: 'Sit angled 45 degrees at bistro chair, leaning forward onto the table with one forearm.',
      handPlacement: 'One hand holds an unfolded art book or newspaper; other hand lightly holds espresso demitasse cup.',
      legPositioning: 'Legs crossed at ankles under the small marble bistro table.',
      headDirection: 'Eyes cast down toward reading material, head tilted 10 degrees down.',
      facialExpression: 'Absorbed in thought, authentic relaxed intellectual mood.',
      bodyPosture: 'Casual European street-life posture, natural curve in thoracic spine.'
    },
    guidance: {
      cameraAngle: 'Table-top height looking past a foreground blurred water glass or espresso spoon.',
      lighting: 'Diffused morning light under cafe awning with soft shadows.',
      background: 'Blur of passing bicycles, classic street architecture, or French bistro glass.',
      outfitSuggestions: 'Natural off-white linen or light knitted polo.',
      compositionTips: 'Foreground elements (coffee cup, napkin) create rich cinematic depth.'
    }
  },
  {
    id: 'men-gym-dumbbell-rack',
    title: 'The Heavy Dumbbell Rest & Chalk Focus',
    gender: 'men',
    category: 'Gym',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Old-school iron gym, barbell platform, or heavy dumbbell row station',
    recommendedOutfit: 'Sleeveless heavyweight drop-arm tank or compression tee, training shorts, wrist wraps',
    tags: ['gym', 'fitness', 'workout', 'iron', 'muscle', 'gains'],
    popularityScore: 96,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Seated on flat bench between sets, elbows resting on knees, torso leaning forward 30 degrees.',
      handPlacement: 'Hands dusted in chalk, clapping softly or resting on knees highlighting vascularity.',
      legPositioning: 'Feet planted firm and wide on gym rubber flooring.',
      headDirection: 'Gaze lowered into middle distance as if catching breath before next set.',
      facialExpression: 'Intense mental focus, raw athletic determination.',
      bodyPosture: 'Broad shoulders flared, back muscles engaged and delineated.'
    },
    guidance: {
      cameraAngle: 'Seated eye-level straight-on or 30-degree profile.',
      lighting: 'Harsh overhead spot lighting creating deep rim highlights on deltoids and forearms.',
      background: 'Chrome dumbbell rack receding in sharp bokeh.',
      outfitSuggestions: 'Black, charcoal, or dark grey athletic apparel.',
      compositionTips: 'Leading diagonal lines from barbell benches pointing toward athlete.'
    }
  },
  {
    id: 'men-travel-vintage-defender',
    title: 'The Overland Expedition Tailgate Rest',
    gender: 'men',
    category: 'Travel',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Mountain lookout, gravel switchback, or desert highway edge beside 4x4',
    recommendedOutfit: 'Utility canvas field jacket, rugged denim, worn leather lace-up boots',
    tags: ['travel', 'adventure', 'overland', 'road-trip', 'wilderness', 'rugged'],
    popularityScore: 94,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Lean back casually against vehicle spare tire or hood with one foot hitched on the bumper.',
      handPlacement: 'One hand resting on hip, other holding metal camp thermos or binoculars.',
      legPositioning: 'One leg grounded straight, opposite knee bent resting on running board.',
      headDirection: 'Looking out across valley horizon, jawline highlighted by wind.',
      facialExpression: 'Wanderer reflection, relaxed adventurous calmness.',
      bodyPosture: 'Rugged, grounded stance weathered by the elements.'
    },
    guidance: {
      cameraAngle: 'Low angle showing scale of vehicle tires and vast alpine background.',
      lighting: 'Late afternoon side-rake golden hour light catching dusty metal textures.',
      background: 'Mountain ridge line, alpine pine forests, or desert canyon.',
      outfitSuggestions: 'Earthy textures: waxed canvas, corduroy collar, heavyweight denim.',
      compositionTips: 'Vehicle anchors one third of frame, traveler and horizon occupy remaining two thirds.'
    }
  },
  {
    id: 'women-ethnic-anarkali-flare',
    title: 'The Royal Lucknowi Anarkali Twirl Flare',
    gender: 'women',
    category: 'Ethnic',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1583391733975-ae4dd794b0df?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Haveli courtyard, mirror palace (Sheesh Mahal), or antique stone patio',
    recommendedOutfit: 'Full-flared chikankari or gota-patti Anarkali suit with sheer organza dupatta',
    tags: ['ethnic', 'anarkali', 'traditional', 'twirl', 'indian', 'festive'],
    popularityScore: 98,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Initiate a graceful half-spin: torso decelerating as the fabric flare reaches maximum circular volume.',
      handPlacement: 'Both hands lightly guiding the dupatta or extended outward at wrist level with graceful classical mudra curve.',
      legPositioning: 'Weight on the ball of the pivot foot, front foot stepping out lightly.',
      headDirection: 'Turn chin toward lens over trailing shoulder, catching the light in hair ornaments.',
      facialExpression: 'Radiant smile or playful candid joy in motion.',
      bodyPosture: 'Spine extended tall, ribcage lifted to let the skirt flare unimpeded.'
    },
    guidance: {
      cameraAngle: 'Shoot from waist level with fast shutter speed (1/500s or faster) to freeze fabric motion crisp.',
      lighting: 'Backlit sunlight illuminating the translucent organza and zari embroidery.',
      background: 'Ornate Mughal arches, floral stone inlays, or cascading marigold backdrop.',
      outfitSuggestions: 'Layered georgette or mulmul fabric with at least 8 meters of flare.',
      compositionTips: 'Leave ample headroom and floor space so the circular fabric flare isn’t cropped.'
    }
  },
  {
    id: 'women-traditional-saree-jhumka',
    title: 'The Temple Saree & Jhumka Touch',
    gender: 'women',
    category: 'Traditional',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Traditional veranda, temple entrance steps, or carved doorway with brass lamps',
    recommendedOutfit: 'Pure Kanjeevaram or Banarasi silk saree with gold zari border and statement jhumkas',
    tags: ['traditional', 'saree', 'jhumka', 'heritage', 'indian', 'portrait'],
    popularityScore: 99,
    featured: true,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Side-on three-quarter profile pose, standing close to a carved wooden door frame.',
      handPlacement: 'Near hand gently touches the hanging gold jhumka earring at lobe; other hand holds saree pleats at hip.',
      legPositioning: 'Subtle cross of the feet at ankles, creating a gentle feminine hourglass silhouette.',
      headDirection: 'Tilt head slightly toward the touching hand, eyes gazing shyly downward at 45 degrees.',
      facialExpression: 'Subtle serene smile, graceful traditional elegance.',
      bodyPosture: 'Long neck, soft dropped shoulders, pallu draped neatly across left shoulder.'
    },
    guidance: {
      cameraAngle: 'Eye-level portrait (85mm focal length) focusing sharply on the jhumka and eye lashes.',
      lighting: 'Soft warm window light glancing across the silk sheen and gold threadwork.',
      background: 'Deep wooden carved door panels or raw brick with soft warm bokeh.',
      outfitSuggestions: 'Rich contrasting blouse with high neckline or temple jewellery borders.',
      compositionTips: 'Rule-of-thirds alignment on the earring and eye line.'
    }
  },
  {
    id: 'women-western-trench-walk',
    title: 'The St. Germain Oversized Wool Trench Mid-Stride',
    gender: 'women',
    category: 'Western',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Haussmannian avenue, rain-slicked city sidewalk, or bridge over river',
    recommendedOutfit: 'Floor-length tailored camel/black wool trench coat, pointed leather ankle boots, structured leather tote',
    tags: ['western', 'trench', 'fashion', 'street-style', 'parisian', 'stride'],
    popularityScore: 97,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Natural street walking stride directed toward camera, coat tails billowing behind.',
      handPlacement: 'One hand thrust into deep coat pocket; other hand holding sunglasses or leather bag handle.',
      legPositioning: 'Front foot stepping forward confidently with heel striking pavement, back heel lifting.',
      headDirection: 'Face forward, looking slightly beyond camera with purposeful momentum.',
      facialExpression: 'High-fashion determination, sharp eyes, slight parted lips.',
      bodyPosture: 'Upright, commanding runway posture adapted to wet street environment.'
    },
    guidance: {
      cameraAngle: 'Knee height, tracking backward with subject as she walks toward lens.',
      lighting: 'Overcast diffused sky providing even, soft studio-grade light outdoors.',
      background: 'Classic limestone facades, wrought iron balconies, and yellow street reflections.',
      outfitSuggestions: 'Heavy wool or double-breasted gabardine coat with substantial collar.',
      compositionTips: 'Center subject in vertical frame, allowing street perspective lines to converge behind.'
    }
  },
  {
    id: 'women-mirror-selfie-flash',
    title: 'The Flash Flare Boutique Mirror Selfie',
    gender: 'women',
    category: 'Mirror Selfie',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Minimalist full-length gilded mirror, luxury elevator, or dimly lit dressing salon',
    recommendedOutfit: 'Little black slip dress or fitted blazer with layered silver chains and pointed heels',
    tags: ['mirror-selfie', 'flash', 'aesthetic', 'party', 'instagram', 'glow'],
    popularityScore: 96,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Stand angled 30 degrees to the full-length mirror, popping one hip sideways.',
      handPlacement: 'Phone held at cheek level angled down; opposite hand in back pocket or hanging loose at side.',
      legPositioning: 'Forward leg extended pointing toe toward mirror, back leg bearing 80% body weight.',
      headDirection: 'Tilt head slightly toward phone, looking through screen into mirror reflection.',
      facialExpression: 'Chic, understated, relaxed confident gaze.',
      bodyPosture: 'Elongated spine with hip cocked for classic silhouette curve.'
    },
    guidance: {
      cameraAngle: 'Mirror reflection angle, phone lens positioned at upper-chest height.',
      lighting: 'Direct phone flash fired into mirror creating artistic retro starburst flare.',
      background: 'Clean boutique mirror frame, antique wallpaper, or hotel elevator woodwork.',
      outfitSuggestions: 'Dark monochrome tones with subtle sheen or metallic accessories.',
      compositionTips: 'Phone screen and flash burst aligned near upper left third.'
    }
  },
  {
    id: 'women-gym-barbell-squat',
    title: 'The Chalked Grip & Barbell Platform Focus',
    gender: 'women',
    category: 'Gym',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Olympic lifting platform, cross-training box, or industrial power rack',
    recommendedOutfit: 'Seamless compression gym leggings, ribbed sports crop top, lifting belt and flat training shoes',
    tags: ['gym', 'fitness', 'squat', 'strength', 'athletic', 'power'],
    popularityScore: 93,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Standing tall behind the racked barbell, hands gripping knurled steel outside shoulders.',
      handPlacement: 'Both hands set firmly on the bar, chalk dust visible on fingers and thumb knuckles.',
      legPositioning: 'Shoulder-width athletic stance, glutes engaged, ready to unrack.',
      headDirection: 'Eyes locked on mirror straight ahead through the center of the barbell.',
      facialExpression: 'Unshakable mental clarity, fierce workout mindset.',
      bodyPosture: 'Lats packed tight, chest puffed, core braced 360 degrees.'
    },
    guidance: {
      cameraAngle: 'Shoot through the round rubber bumper plates from 45-degree angle.',
      lighting: 'Side kicker light tracing shoulder muscles and spine definition.',
      background: 'Industrial steel power cages, chalk buckets, and wooden lifting platforms.',
      outfitSuggestions: 'Solid monochrome activewear (black, charcoal, or forest dark tone).',
      compositionTips: 'The barbell creates a strong horizontal geometric anchor across the frame.'
    }
  },
  {
    id: 'women-portrait-shadow-venetian',
    title: 'The Venetian Blind Geometric Shadow Play',
    gender: 'women',
    category: 'Portrait',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Minimalist white room with large window fitted with horizontal Venetian blinds',
    recommendedOutfit: 'Simple ribbed turtleneck or silk camisole allowing shadows to trace the neck and chest',
    tags: ['portrait', 'shadow', 'geometric', 'noir', 'cinematic', 'art'],
    popularityScore: 99,
    featured: true,
    aspectRatio: 'square',
    instructions: {
      bodyPositioning: 'Position face directly in the stripe pattern cast by afternoon sun through blinds.',
      handPlacement: 'One hand with delicate fingers lightly parting two blind slats near face level.',
      legPositioning: 'Close tight framing (bust to forehead); body stance relaxed.',
      headDirection: 'Turn face 45 degrees so shadows create zebra diagonal bands across eyes and cheekbones.',
      facialExpression: 'Enigmatic, cinematic, deep emotional eye contact with camera.',
      bodyPosture: 'Neck gently extended, chin slightly tilted toward the light beam.'
    },
    guidance: {
      cameraAngle: 'Tight 85mm portrait at exact eye level, shallow depth of field (f/2.0).',
      lighting: 'Direct, unfiltered hard sunlight cutting through narrow slat apertures.',
      background: 'Muted shadow gradient on matte white wall behind.',
      outfitSuggestions: 'Pure black or pure white with zero prints to avoid competing with shadow lines.',
      compositionTips: 'Align one horizontal light slit directly across the subject’s irises.'
    }
  },
  {
    id: 'couple-back-to-back-editorial',
    title: 'The High-Fashion Back-to-Back Editorial Duo',
    gender: 'unisex',
    category: 'Couple',
    difficulty: 'Medium',
    coverImage: 'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Seamless studio cyclorama, brutalist concrete wall, or modern art gallery',
    recommendedOutfit: 'Complementary tailored dark suits or structured monochrome coats',
    tags: ['couple', 'editorial', 'vogue', 'duo', 'studio', 'power-couple'],
    popularityScore: 97,
    aspectRatio: 'portrait',
    instructions: {
      bodyPositioning: 'Both subjects stand back-to-back, shoulder blades lightly touching for structural support.',
      handPlacement: 'Partners let outside arms hang loose or tuck thumb into trousers waistband.',
      legPositioning: 'Firm vertical stance, feet anchored parallel with subtle asymmetrical weight shift.',
      headDirection: 'One subject looks forward to camera; partner turns head in pure profile to side.',
      facialExpression: 'High-fashion detachment, mutual respect, effortless synergy.',
      bodyPosture: 'Rigid editorial geometry with complementary silhouette heights.'
    },
    guidance: {
      cameraAngle: 'Chest height straight-on, symmetrical central framing.',
      lighting: 'Dual softboxes creating balanced rim highlights on both profiles.',
      background: 'Neutral concrete or seamless grey backdrop.',
      outfitSuggestions: 'Matching black-and-charcoal tailored suits or architectural trench coats.',
      compositionTips: 'Strict vertical symmetry dividing the frame equally between both subjects.'
    }
  },
  {
    id: 'couple-whisper-golden-hour',
    title: 'The Sunset Dune Whisper & Laughter',
    gender: 'unisex',
    category: 'Couple',
    difficulty: 'Easy',
    coverImage: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?q=80&w=1080&auto=format&fit=crop',
    recommendedSetting: 'Sandy dunes, coastal bluffs, or open meadow at final 15 minutes of sunset',
    recommendedOutfit: 'Bohemian linen shirts, cream knit sweaters, or flowy barefoot vacation attire',
    tags: ['couple', 'golden-hour', 'whisper', 'candid', 'laughter', 'romance'],
    popularityScore: 98,
    aspectRatio: 'tall',
    instructions: {
      bodyPositioning: 'Partners standing close, one whispering an inside joke into the other’s ear.',
      handPlacement: 'Whispering partner cups hand gently around partner’s jaw; listening partner holds partner’s forearm.',
      legPositioning: 'Casual barefoot stance in sand or grass, weight shifting inward together.',
      headDirection: 'Listening partner throws head back in genuine candid laughter; whispering partner smiles warmly.',
      facialExpression: 'Authentic joy, unrestrained laughter, pure warmth.',
      bodyPosture: 'Organic, loving, relaxed body contact without stiffness.'
    },
    guidance: {
      cameraAngle: 'Medium portrait framing at chest height with golden rim backlight.',
      lighting: 'Low-angle golden hour backlight producing brilliant hair halation.',
      background: 'Warm gradient sky, undulating sand dunes, or waving golden grass.',
      outfitSuggestions: 'Warm neutral tones: cream, oatmeal, khaki, or washed terracotta.',
      compositionTips: 'Capture the in-between micro-moment of spontaneous laughter.'
    }
  }
];

export const CATEGORIES_MEN = [
  'All',
  'Casual',
  'Streetwear',
  'Formal',
  'Traditional',
  'Standing',
  'Sitting',
  'Portrait',
  'Mirror Selfie',
  'Travel',
  'Gym',
  'Outdoor',
  'Couple'
];

export const CATEGORIES_WOMEN = [
  'All',
  'Casual',
  'Traditional',
  'Ethnic',
  'Western',
  'Fashion',
  'Standing',
  'Sitting',
  'Portrait',
  'Mirror Selfie',
  'Travel',
  'Outdoor',
  'Couple'
];

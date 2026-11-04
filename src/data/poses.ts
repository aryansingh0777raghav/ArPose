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

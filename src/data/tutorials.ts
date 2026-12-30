export interface Tutorial {
  title: string;
  seoTitle?: string;
  slug: string;
  description: string;

  thumbnail: string;
  badge: 'FREE' | 'PREMIUM';

  category: 'AI Filmmaking' | 'AI Characters' | 'AI Worlds' | 'AI Workflows';

  youtubeId: string;
  uploadDate: string;

  guideId: string;

  guide: {
    title: string;
    file: string;
  };

  learnIntro: string;

  whatYoullLearn: {
    title: string;
    description: string;
  }[];
}

export const tutorials: Tutorial[] = [
  {
    title: 'ONE Prompt → Character Reference Sheet → Consistent AI Characters (Free Guide)',
    seoTitle: 'AI Character Reference Sheets',

    slug: 'character-consistency-express-image-workflow',

    description:
      'Learn how to create a Character Reference Sheet from a single image and use it to maintain consistent AI character identity across images and videos.',

    thumbnail: '/images/tutorials/character-consistency-express-image-workflow.png',

    badge: 'FREE',

    category: 'AI Characters',

    youtubeId: 'wV-SNlnsONI',
    uploadDate: '2026-08-15',

    guideId: 'character-consistency-express',

    guide: {
      title: 'Character Consistency Guide — Express Workflow',
      file: '/guides/character-consistency-guide-express-workflow.pdf',
    },

    learnIntro:
      'Follow a practical workflow for building a strong character reference and maintaining consistent identity across new AI-generated images.',

    whatYoullLearn: [
      {
        title: 'Create a strong character reference',
        description: 'Build a reliable visual foundation that clearly defines your AI character.',
      },
      {
        title: 'Preserve identity across images',
        description: "Maintain the character's key facial and visual features when creating new images.",
      },
      {
        title: 'Create new poses and scenes',
        description: 'Generate new images while keeping the same character identity.',
      },
      {
        title: 'Build a repeatable workflow',
        description: 'Turn character consistency into a repeatable part of your AI filmmaking workflow.',
      },
    ],
  },

  {
    title: 'How to Make AI Videos with Consistent Characters in 2026 (Free Guide)',
    seoTitle: 'AI Videos with Consistent Characters',

    slug: 'character-consistency-express-video-workflow',

    description:
      'Learn how to create consistent AI videos using character and environment reference sheets, cinematic start frames and a reliable animation workflow.',

    thumbnail: '/images/tutorials/character-consistency-express-video-workflow.png',

    badge: 'FREE',

    category: 'AI Characters',

    youtubeId: '8HaKm1e4NM4',
    uploadDate: '2026-09-02',

    guideId: 'character-consistency-express-video',

    guide: {
      title: 'Character Consistency Guide — Express Video Workflow',
      file: '/guides/character-consistency-express-video-workflow-guide.pdf',
    },

    learnIntro:
      'Learn how to move from a Character Reference Sheet to consistent AI video using environments, cinematic Start Frames and controlled animation.',

    whatYoullLearn: [
      {
        title: 'Adapt your character for video',
        description: 'Adapt your character’s look, outfit, hairstyle and makeup while preserving their identity.',
      },
      {
        title: 'Build consistent environments',
        description: 'Create an Environment Reference Sheet to maintain location consistency across your shots.',
      },
      {
        title: 'Create cinematic Start Frames',
        description: 'Build strong visual starting points using your character and environment references.',
      },
      {
        title: 'Generate consistent AI video',
        description:
          'Turn your Start Frame image into a production-ready video while maintaining consistency across camera movement, multiple characters, dialogue and transformations.',
      },
    ],
  },
  {
    title: 'Google Flow Storyboard Studio: From Idea to AI Short Film (Free Guide)',
    seoTitle: 'Google Flow Storyboard Studio Tutorial',

    slug: 'google-flow-storyboard-studio',

    description:
      'Learn how to use Google Flow Storyboard Studio to develop a story, create characters, locations and props, build a storyboard, and turn your scenes into a complete AI short film.',

    thumbnail: '/images/tutorials/Storyboard-Studio.png',

    badge: 'FREE',

    category: 'AI Filmmaking',

    youtubeId: 'OJZC40izHdc',
    uploadDate: '2026-09-10',

    guideId: 'google-flow-storyboard-studio',

    guide: {
      title: 'Google Flow Storyboard Studio — The AI Filmmaking Guide',
      file: '/guides/google-flow-storyboard-studio-guide.pdf',
    },

    learnIntro:
      'Follow the complete Storyboard Studio workflow, from developing your story and visual assets to storyboarding, animation and the final AI short film.',

    whatYoullLearn: [
      {
        title: 'Develop your short-film story',
        description: 'Use Storyboard Studio to develop an original story and organize it into a three-act structure.',
      },
      {
        title: 'Build characters, locations and props',
        description:
          'Create and refine the visual assets needed to maintain a consistent visual foundation throughout your film.',
      },
      {
        title: 'Create and refine your storyboard',
        description:
          'Turn your story into scenes and storyboard frames, then refine them for stronger visual continuity.',
      },
      {
        title: 'Animate your scenes',
        description: 'Use Agent Mode or Standard Mode to transform storyboard frames into cinematic AI video scenes.',
      },
      {
        title: 'Build the final AI short film',
        description:
          'Combine your generated scenes into a complete short film using a structured AI filmmaking workflow.',
      },
    ],
  },
  {
    title: 'I Found Google’s Secret AI Tool for Filmmakers (Free Guide)',
    seoTitle: 'Google Flow Music for AI Filmmaking',

    slug: 'google-flow-music-ai-filmmaking',

    description:
      'Discover how to use Google Flow Music to turn an existing script into cinematic images, video scenes, dialogue, consistent character voices, and a matching soundtrack.',

    thumbnail: '/images/tutorials/google-flow-music-ai-filmmaking.png',

    badge: 'FREE',

    category: 'AI Filmmaking',

    youtubeId: '-_omF8KmqUE',
    uploadDate: '2026-09-26',

    guideId: 'google-flow-music-ai-filmmaking',

    guide: {
      title: 'Google Flow Music — AI Filmmaking Guide',
      file: '/guides/google-flow-music-ai-filmmaking-guide.pdf',
    },

    learnIntro:
      'Learn how to turn an existing script into a cinematic sequence using environments, consistent characters, AI video, dialogue, voices and music.',

    whatYoullLearn: [
      {
        title: 'Create cinematic environments',
        description:
          'Build cinematic environments from your existing script and control the model, aspect ratio and quality directly through your prompts.',
      },
      {
        title: 'Create consistent characters and scenes',
        description:
          'Use character and environment references to maintain visual continuity across your AI filmmaking workflow.',
      },
      {
        title: 'Generate cinematic video and dialogue',
        description:
          'Turn your images into video scenes, extend your sequences, and create dialogue scenes with consistent visual references.',
      },
      {
        title: 'Achieve consistent character voices',
        description:
          'Separate generated voices, replace them with consistent voices using ElevenLabs, and preserve the original sound effects.',
      },
      {
        title: 'Create a cinematic soundtrack',
        description:
          'Generate a soundtrack designed to match the scenes you created and bring the complete workflow together in your final edit.',
      },
    ],
  },

  {
    title: 'How I Turned a Horror Scene into an AI Commercial',
    seoTitle: 'How to Create an AI Commercial',
    slug: 'halloween-ai-commercial',
    description:
      'Go behind the scenes of a cinematic Halloween AI commercial. Discover how I developed the story, created consistent characters and visual references, generated and extended scenes with Seedance 2.5, and completed the final edit.',
    thumbnail: '/images/tutorials/halloween26.png',
    badge: 'FREE',
    category: 'AI Filmmaking',
    youtubeId: 'as_RdF7ftok',
    uploadDate: '2026-10-13',
    guideId: 'halloween-ai-commercial',
    guide: {
      title: 'Behind the Scenes — My Halloween AI Commercial',
      file: '',
    },
    learnIntro:
      'Follow the real creative process behind a Halloween horror-comedy commercial, from the initial concept to the finished video, including the mistakes and corrections made along the way.',
    whatYoullLearn: [
      {
        title: 'Develop a story-driven AI commercial',
        description: 'Turn a horror concept into a product commercial with a surprising comedic reveal.',
      },
      {
        title: 'Create characters and visual references',
        description: 'Prepare consistent characters, locations, clothing and props using ChatGPT.',
      },
      {
        title: 'Plan and generate cinematic scenes',
        description:
          'Use structured prompts, storyboards and Seedance 2.5 to generate the commercial in two connected sequences.',
      },
      {
        title: 'Maintain continuity across video extensions',
        description: 'Connect generated scenes while preserving character identities, voices, wardrobe and props.',
      },
      {
        title: 'Edit and polish the final commercial',
        description:
          'Correct generation mistakes, refine dialogue timing, adjust the visual atmosphere and add music in CapCut.',
      },
    ],
  },

  {
    title: 'How to Use Character & Voice References in Higgsfield API',
    seoTitle: 'Higgsfield API: Image and Voice References',
    slug: 'higgsfield-api-references-to-video',
    description:
      'Learn how to use image and audio references in Higgsfield API even without an @ tagging menu. Follow a complete cinematic workflow using Seedance 2.5, from mapping character, environment, prop and voice references to generating and extending a scene.',
    thumbnail: '/images/tutorials/higgsfield-API.png',
    badge: 'FREE',
    category: 'AI Filmmaking',
    youtubeId: 'zWaDmcfCuk0',
    uploadDate: '2026-10-19',
    guideId: 'higgsfield-api-references-to-video',
    guide: {
      title: 'Higgsfield API: From References to Video',
      file: '',
    },
    learnIntro:
      'Discover how to connect your images and voice samples to a cinematic video prompt in Higgsfield API, even when the interface does not provide a traditional @ reference tagging menu.',
    whatYoullLearn: [
      {
        title: 'Set Up Your Higgsfield API Workflow',
        description:
          'Create an API key, connect the generation interface, and understand how the separate pay-as-you-go balance works.',
      },
      {
        title: 'Map Image and Audio References',
        description:
          'Learn how @Image and @Audio tags correspond to uploaded files, and why reference order matters for characters, locations, props and voices.',
      },
      {
        title: 'Generate a Cinematic Scene with Seedance 2.5',
        description:
          'Build a structured prompt with reference maps, dialogue, camera directions and a timeline to generate a cinematic thriller scene.',
      },
      {
        title: 'Extend Videos While Maintaining Continuity',
        description:
          'Use Seedance 2.5 Extend to introduce a new character, voice and prop while preserving the original scene and its visual continuity.',
      },
      {
        title: 'Troubleshoot and Finish Your Video',
        description:
          'Review reference consistency, check generation requests after interface errors, connect the clips and add a cinematic soundtrack.',
      },
    ],
  },

  {
    title: 'The NEW Way to Create Consistent AI Characters (Realistic Skin & Outfits)',
    seoTitle: 'Create Realistic, Consistent AI Characters',

    slug: 'character-consistency-cinematic-workflow',

    description:
      'Learn how to create photorealistic AI characters with natural skin textures, consistent outfits, and detailed cinematic character reference sheets. Discover a practical workflow for preserving facial identity, clothing, accessories, and distinctive features across AI-generated cinematic scenes.',

    thumbnail: '/images/tutorials/character-consistency-cinematic-workflow.png',

    badge: 'FREE',

    category: 'AI Characters',

    youtubeId: 'qyssZCR21CE',

    uploadDate: '2026-11-11',

    guideId: 'character-consistency-cinematic',

    guide: {
      title: 'Character Consistency Guide — Cinematic Workflow',
      file: '',
    },

    learnIntro:
      'Follow the PYROS Cinematic Workflow to turn a single character image into a detailed, photorealistic character reference system designed for cinematic storytelling. Learn how to preserve facial identity, realistic skin, costumes, and distinctive visual details across different shots and scenes.',

    whatYoullLearn: [
      {
        title: 'Create Photorealistic AI Characters',
        description:
          'Create a new character from scratch or develop an existing reference image using AI image generation models, with a focus on natural facial features and believable human proportions.',
      },
      {
        title: 'Achieve Realistic Skin & Facial Details',
        description:
          'Improve skin realism with natural pores, subtle imperfections, fine facial hair, realistic eyes, and authentic photographic textures without an artificial or airbrushed appearance.',
      },
      {
        title: 'Build a Cinematic Character Reference Sheet',
        description:
          'Generate a professional five-view character sheet featuring front, side, three-quarter, back, and detailed facial close-up views.',
      },
      {
        title: 'Maintain Consistent Outfits & Accessories',
        description:
          'Preserve clothing, materials, armor, tattoos, scars, hairstyles, and distinctive accessories across different character views and cinematic scenes.',
      },
      {
        title: 'Bring Your Characters into Cinematic AI Video',
        description:
          'Use your character reference sheets to generate cinematic scenes with consistent identities, realistic skin details, and wardrobe continuity across different environments, lighting conditions, and camera angles.',
      },
    ],
  },
  {
    title: 'Location Consistency in AI Filmmaking',
    seoTitle: 'How to Create Consistent Locations in AI Filmmaking (Without 3D)',
    slug: 'location-consistency',
    description:
      'Learn how to create consistent AI environments across multiple camera angles using spatial planning, Interior and Exterior Location Reference Sheets, Claude, and Google Flow — without 3D modeling.',
    thumbnail: '/images/tutorials/location-consistency-ai-filmmaking.png',
    badge: 'FREE',
    category: 'AI Filmmaking',
    youtubeId: 'kKsJ4J4AKrc',
    uploadDate: '2026-12-30',
    guideId: 'location-consistency',
    guide: {
      title: 'Location Consistency Guide',
      file: '',
    },
    learnIntro:
      'Discover a budget-friendly workflow for improving location consistency across AI-generated cinematic shots, from spatial planning to final video generation.',
    whatYoullLearn: [
      {
        title: 'Prepare Your Screenplay',
        description: 'Structure your screenplay using a dedicated Scene Template designed for location consistency.',
      },
      {
        title: 'Spatial Planning and Character Blocking',
        description:
          'Plan your Interior and Exterior environments, architectural elements, and character movement before generating images.',
      },
      {
        title: 'Master Location Reference',
        description:
          'Transform spatial diagrams into photorealistic cinematic environments using Google Flow and Nano Banana 3.',
      },
      {
        title: 'Location Reference Sheets',
        description: 'Generate the specific camera perspectives and backgrounds required by your scene.',
      },
      {
        title: 'Cinematic Video Generation',
        description:
          'Combine location, character, prop, and spatial references to improve environmental consistency across multiple shots.',
      },
      {
        title: 'Budget-Friendly Workflow vs. 3D Previsualization',
        description:
          'Understand the limitations of image-based workflows and when to consider advanced 3D previsualization.',
      },
    ],
  },
];

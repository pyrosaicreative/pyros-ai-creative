export type GuideType = 'free' | 'premium';

export interface Guide {
  id: string;
  title: string;
  workflow: string;
  description: string;
  cover: string;
  pages: number;
  type: GuideType;
  price?: string;
  tutorialUrl?: string;
  shopUrl?: string;
  onlineUrl?: string;
}

export const guides: Guide[] = [
  {
    id: 'character-consistency-express',
    title: 'Character Consistency Guide',
    workflow: 'EXPRESS IMAGE WORKFLOW',
    description:
      'Create a professional Character Reference Sheet from a single image and use it to create consistent AI images.',
    cover: '/images/ai-guides/character-consistency-express-image-workflow-guide.png',
    pages: 24,
    type: 'free',
    tutorialUrl: '/tutorials/character-consistency-express-image-workflow/',
    onlineUrl: '/filmmaking-library/character-consistency/express-workflow',
  },

  {
    id: 'character-consistency-express-video',
    title: 'Character Consistency Guide',
    workflow: 'EXPRESS VIDEO WORKFLOW',
    description:
      'Take your Character Reference Sheet into AI video and create consistent characters across cinematic shots.',
    cover: '/images/ai-guides/character-consistency-express-video-workflow-guide.png',
    pages: 27,
    type: 'free',
    tutorialUrl: 'https://youtu.be/8HaKm1e4NM4',
    shopUrl: 'https://shop.pyrosaicreative.com/products/character-consistency-guide-express-video-workflow',
  },

  {
    id: 'google-flow-storyboard-studio',
    title: 'Storyboard Studio Guide',
    workflow: 'STORYBOARD STUDIO WORKFLOW',
    description:
      'Learn a complete AI filmmaking workflow in Google Flow, from story development and visual assets to storyboards, animation and a finished short film.',
    cover: '/images/ai-guides/google-flow-storyboard-studio-guide.png',
    pages: 15,
    type: 'free',
    tutorialUrl: 'https://youtu.be/OJZC40izHdc',
    shopUrl: 'https://shop.pyrosaicreative.com/products/google-flow-storyboard-studio-guide',
  },

  {
    id: 'google-flow-music-ai-filmmaking',
    title: 'Google Flow Music Guide',
    workflow: 'AI FILMMAKING WORKFLOW',
    description:
      'Turn an existing script into cinematic images, video scenes, dialogue, consistent character voices, and a matching soundtrack with Google Flow Music.',
    cover: '/images/ai-guides/google-flow-music-ai-filmmaking-guide.png',
    pages: 16,
    type: 'free',
    tutorialUrl: 'https://youtu.be/-_omF8KmqUE',
    shopUrl: 'https://shop.pyrosaicreative.com/products/google-flow-music-ai-filmmaking-guide',
  },

  {
    id: 'halloween-ai-commercial',
    title: 'Behind the Scenes — My Halloween AI Commercial',
    workflow: 'AI COMMERCIAL WORKFLOW & PROMPTS',
    description:
      'Explore the making of a Halloween horror-comedy commercial, from story development and visual references to Seedance 2.5 video generation, scene extensions, music and final editing. Includes the featured prompts.',
    cover: '/images/ai-guides/Behind-the-Scenes-Halloween-AI-Commercial.png',
    pages: 24,
    type: 'free',
    tutorialUrl: '/tutorials/halloween-ai-commercial/',
    shopUrl: 'https://shop.pyrosaicreative.com/products/behind-the-scenes-my-halloween-ai-commercial-workflow-prompts',
  },

  {
    id: 'higgsfield-api-references-to-video',
    title: 'Higgsfield API: From References to Video',
    workflow: 'HIGGSFIELD API REFERENCE WORKFLOW',
    description:
      'Learn how to use image and audio references in Higgsfield API without a tagging menu. Map your reference files, generate cinematic scenes with Seedance 2.5, extend videos with new characters, and maintain visual and voice consistency.',
    cover: '/images/ai-guides/Higgsfield_API_R2V.png',
    pages: 24,
    type: 'free',
    tutorialUrl: '/tutorials/higgsfield-api-references-to-video/',
    shopUrl: 'https://shop.pyrosaicreative.com/products/higgsfield-api-from-references-to-video',
  },

  {
    id: 'character-consistency-cinematic',
    title: 'Character Consistency Guide',
    workflow: 'CINEMATIC WORKFLOW',
    description:
      'Create photorealistic AI characters with realistic skin, consistent outfits and cinematic detail. Build professional Character Reference Sheets and explore 14 cinematic video prompts with 16 practical video examples.',
    cover: '/images/ai-guides/character-consistency-cinematic-workflow.png',
    pages: 37,
    type: 'free',
    tutorialUrl: '/tutorials/character-consistency-cinematic-workflow/',
    onlineUrl: '/filmmaking-library/character-consistency/cinematic-workflow',
  },

  {
    id: '9-camera-shot-sizes',
    title: '9 Camera Shot Sizes',
    workflow: 'AI FILMMAKING BASICS · LESSON 2',
    description:
      'Learn when to use all 9 essential camera shot sizes to tell better visual stories. Includes cinematic examples, ready-to-adapt AI prompts, a shot list planner, and practical worksheets for creating AI films.',
    cover: '/images/ai-guides/9CameraShotSizes.png',
    pages: 44,
    type: 'premium',
    price: '$2.99',
    shopUrl: 'https://shop.pyrosaicreative.com/products/9-camera-shot-sizes-ai-filmmaking-guide-prompts-worksheets',
  },

  {
    id: '11-camera-angles',
    title: '11 Camera Angles',
    workflow: 'AI FILMMAKING BASICS · LESSON 3',
    description:
      'Learn when and why to use 11 essential camera angles to create stronger visual stories. Includes cinematic examples, camera position diagrams, ready-to-adapt AI prompts, a camera angle cheat sheet, a decision guide, and 3 practical filmmaking worksheets.',
    cover: '/images/ai-guides/11CameraAngle.png',
    pages: 78,
    type: 'premium',
    price: '$3.99',
    shopUrl: 'https://shop.pyrosaicreative.com/products/11-camera-angles-ai-filmmaking-guide-prompts-worksheets',
  },
  {
    id: 'location-consistency',
    title: 'Location Consistency Guide',
    workflow: 'INTERIOR & EXTERIOR WORKFLOWS',
    description:
      'Learn how to plan cinematic environments, create Location Reference Sheets, and maintain location consistency across multiple camera angles. Includes spatial planning diagrams, AI prompts, and practical cinematic video examples.',
    cover: '/images/ai-guides/location-consistency.png',
    pages: 0,
    type: 'free',
    tutorialUrl: 'https://youtu.be/kKsJ4J4AKrc',
    onlineUrl: '/filmmaking-library/location-consistency',
  },
];

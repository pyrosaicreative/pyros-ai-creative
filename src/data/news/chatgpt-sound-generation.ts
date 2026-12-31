import type { NewsArticle } from '../ai-news';

export const soundGenerationArticle: NewsArticle = {
  slug: 'chatgpt-sound-generation',

  title: 'ChatGPT Got Sound Generation. Why Filmmakers Should Care',

  seoTitle: 'ChatGPT Sound Generation: Price and Limits | PYROS',

  description:
    "ChatGPT and Codex can now generate sound effects, ambience, instrumental music and speech, starting with the $8 Go plan. Combined with GPT-6.3 Astra's audiovisual understanding, the technology could introduce a new approach to sound design, film scoring and audio post-production.",

  category: 'AI Audio',

  publishedAt: '2026-12-31T00:00:00Z',

  author: 'PYROS AI Creative',

  published: true,

  tags: ['Sound Generation', 'GPT-6.3 Astra', 'AI Sound Design', 'AI Filmmaking'],

  // Add a verified cover image here when ready.
  image: '/images/news/chatgpt-sound-generation.png',
  imageAlt: 'ChatGPT sound generation with cinematic audio waveforms and film editing visuals',

  // Add an official YouTube video ID only if relevant.
  // youtubeVideoId: 'VIDEO_ID',

  content: [
    {
      blocks: [
        {
          type: 'paragraph',
          text: 'On December 23, 2026, OpenAI introduced sound generation in ChatGPT and Codex.',
        },
        {
          type: 'paragraph',
          text: 'For AI filmmakers, the significance of this update goes beyond generating individual sound effects or background music. The combination of audio generation and audiovisual understanding opens up the possibility of developing sound around an edited scene, with greater control over timing, atmosphere and narrative intention.',
        },
        {
          type: 'paragraph',
          text: 'It could also address one of the most common problems in AI filmmaking: maintaining audio and musical continuity across independently generated shots.',
        },
      ],
    },

    {
      heading: 'Sound Generation in ChatGPT and Codex',
      blocks: [
        {
          type: 'paragraph',
          text: "OpenAI's new audio model is specifically designed to generate sound from written descriptions.",
        },
        {
          type: 'paragraph',
          text: 'Its capabilities include:',
        },
        {
          type: 'list',
          items: [
            {
              label: 'Sound effects',
              text: 'Footsteps, doors, impacts, engines and environmental sounds.',
            },
            {
              label: 'Ambience',
              text: 'Weather, room tone, natural environments and urban atmospheres.',
            },
            {
              label: 'Foley',
              text: 'Sounds associated with physical movements, clothing and interactions with objects.',
            },
            {
              label: 'Instrumental music',
              text: 'Original musical cues and soundtracks for creative projects.',
            },
            {
              label: 'Speech',
              text: 'Synthetic dialogue and narration generated from written scripts.',
            },
            {
              label: 'Sound layering',
              text: 'Combining multiple audio elements within a project.',
            },
            {
              label: 'Timing control',
              text: 'Requesting when individual sounds should occur.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Users can describe the desired sound and its placement within a scene, then request adjustments to timing, intensity or volume.',
        },
        {
          type: 'paragraph',
          text: 'For example, a filmmaker could request distant traffic throughout a scene, footsteps as a character approaches a door, and a subtle musical crescendo as the tension increases.',
        },
      ],
    },

    {
      heading: 'GPT-6.3 Astra: From Sound Generation to Sound Direction',
      blocks: [
        {
          type: 'paragraph',
          text: 'Sound generation and GPT-6.3 Astra are two distinct technologies.',
        },
        {
          type: 'paragraph',
          text: 'The dedicated audio model generates sound, while Astra can analyze audiovisual material, understand its context and coordinate the generation process.',
        },
        {
          type: 'paragraph',
          text: 'Released earlier in December, GPT-6.3 Astra can directly interpret video and audio, recognizing movements, dialogue, environmental sounds and relationships between what happens on screen and what is heard.',
        },
        {
          type: 'paragraph',
          text: 'In an article published on December 29, OpenAI also demonstrated how Astra can generate instructions for individual audio clips, listen to the results and refine subsequent generations based on what it hears.',
        },
        {
          type: 'paragraph',
          text: 'For filmmakers, this creates opportunities to develop audio around the narrative and visual structure of an existing scene.',
        },
        {
          type: 'paragraph',
          text: 'Astra can potentially assist with:',
        },
        {
          type: 'list',
          items: [
            { text: 'Audiovisual scene analysis.' },
            { text: 'Musical direction and music spotting.' },
            { text: 'Original soundtrack generation.' },
            { text: 'Foley and environmental sound design.' },
            { text: 'Synchronization of sound effects with visual events.' },
            { text: 'Audio mixing and mastering through additional processing tools.' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Rather than asking an AI music generator for a generic cinematic track, filmmakers could develop a score around the pacing, performances and emotional progression of their actual footage.',
        },
      ],
    },

    {
      heading: 'ChatGPT Sound Generation: Pricing and Availability',
      blocks: [
        {
          type: 'table',

          headers: ['Feature', 'Details'],
          rows: [
            ['Sound Generation', 'From ChatGPT Go — $8/month (US)'],
            ['GPT-6.3 Astra', 'From ChatGPT Plus — $20/month (US)'],
            ['Platforms', 'ChatGPT and Codex, web and desktop'],
            ['ChatGPT Mode', 'Higher reasoning required; not available in Instant'],
            ['API & Usage Limits', 'No API access currently. Usage limits apply.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Prices are in US dollars. Regional subscription prices may vary.',
        },
        {
          type: 'paragraph',
          text: 'A subscription to ChatGPT Go provides access to sound generation. However, the more advanced audiovisual workflow involving GPT-6.3 Astra requires at least a Plus subscription.',
        },
      ],
    },

    {
      heading: 'Audio Duration and Export Formats',
      blocks: [
        {
          type: 'paragraph',
          text: 'When questioned directly by PYROS AI Creative, GPT-6.3 Astra reported a maximum audio generation duration of three minutes per request, with longer productions handled in separate sections.',
        },
        {
          type: 'paragraph',
          text: 'Astra also indicated that generated audio could be delivered in WAV and converted into other formats using additional audio-processing tools.',
        },
        {
          type: 'paragraph',
          text: 'For filmmaking, the following formats are particularly relevant:',
        },
        {
          type: 'table',
          headers: ['Audio format', 'Recommended use'],
          rows: [
            ['WAV 48 kHz / 24-bit', 'Cinematic audio post-production'],
            ['WAV 48 kHz / 16-bit', 'Editing and general compatibility'],
            ['MP3 320 kbps', 'High-quality listening and previews'],
            ['MP3 192 kbps', 'Lightweight previews'],
            ['AAC', 'Audio integration in MP4 video files'],
            ['FLAC', 'Lossless audio archiving'],
          ],
        },
        {
          type: 'paragraph',
          text: 'These are delivery formats rather than confirmed native specifications of the audio generation model.',
        },
        {
          type: 'paragraph',
          text: 'OpenAI has not yet published a complete technical specification covering maximum generation duration, native sample rate, bit depth or multitrack export. The reported capabilities still require practical verification.',
        },
      ],
    },

    {
      heading: 'Solving the Sound Continuity Problem in AI Filmmaking',
      blocks: [
        {
          type: 'paragraph',
          text: 'One of the biggest challenges when producing films with AI video generators is maintaining audio continuity across multiple clips.',
        },
        {
          type: 'paragraph',
          text: 'When individual shots are generated with their own background music, each clip may introduce different instruments, rhythms, melodies and emotional tones.',
        },
        {
          type: 'paragraph',
          text: 'Once those shots are edited together, the musical transitions can become abrupt and inconsistent.',
        },
        {
          type: 'paragraph',
          text: 'A practical production workflow is to generate video clips with diegetic sound only — sounds that belong to the world of the scene, such as dialogue, footsteps, traffic, doors and environmental noise — while excluding background music.',
        },
        {
          type: 'paragraph',
          text: 'The soundtrack can then be developed after the visual sequence has been assembled.',
        },
        {
          type: 'paragraph',
          text: 'With GPT-6.3 Astra and sound generation, an AI filmmaker could provide the edited sequence and develop an original score based on:',
        },
        {
          type: 'list',
          items: [
            { text: 'The rhythm of the editing.' },
            { text: 'Character performances.' },
            { text: 'Camera movements.' },
            { text: 'Narrative progression.' },
            { text: 'Changes in emotional intensity.' },
            { text: 'Moments of tension, revelation and silence.' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Instead of adapting an existing music track to fit the images, the music could be designed specifically around the scene.',
        },
        {
          type: 'paragraph',
          text: 'This approach could help maintain a more consistent musical identity throughout an AI-generated film.',
        },
      ],
    },

    {
      heading: 'Cinematic Sound Design and Mixing',
      blocks: [
        {
          type: 'paragraph',
          text: 'In traditional filmmaking, sound post-production involves several specialist roles, including sound designers, Foley artists, composers and re-recording mixers.',
        },
        {
          type: 'paragraph',
          text: 'Independent AI filmmakers often need to perform these tasks themselves.',
        },
        {
          type: 'paragraph',
          text: 'The combination of Astra and audio generation could simplify parts of that process by helping creators identify missing sounds, generate additional elements and organize them into a coherent soundscape.',
        },
        {
          type: 'paragraph',
          text: 'For example, a completed scene might already contain dialogue and basic environmental audio but lack subtle details such as clothing movements, room tone, distant traffic or the sound of an object being placed on a table.',
        },
        {
          type: 'paragraph',
          text: 'These elements could be generated separately and positioned within the existing sequence.',
        },
        {
          type: 'paragraph',
          text: 'Using additional audio-processing tools, Astra can also assist with operations such as:',
        },
        {
          type: 'list',
          items: [
            { text: 'Volume balancing.' },
            { text: 'Equalization.' },
            { text: 'Compression.' },
            { text: 'Stereo panning.' },
            { text: 'Reverb.' },
            { text: 'Audio ducking during dialogue.' },
            { text: 'Loudness normalization.' },
            { text: 'Synchronization and mixing of audio layers.' },
          ],
        },
        {
          type: 'paragraph',
          text: 'A potential delivery workflow could include separate tracks for ambience, Foley, sound effects, music and the final mix, ready for further editing in applications such as DaVinci Resolve, Premiere Pro or CapCut.',
        },
        {
          type: 'paragraph',
          text: 'The quality of synchronization, musical continuity and final mixing still needs to be evaluated through real production tests.',
        },
      ],
    },

    {
      heading: 'Music, Voices and Current Limitations',
      blocks: [
        {
          type: 'subheading',
          text: 'Instrumental music',
        },
        {
          type: 'paragraph',
          text: 'The model supports instrumental compositions for creative projects, but standalone songs, lyrics, singing and requests to imitate specific musical artists are not supported.',
        },
        {
          type: 'subheading',
          text: 'Dialogue and voice consistency',
        },
        {
          type: 'paragraph',
          text: 'The system includes text-to-speech capabilities for generating synthetic dialogue and narration.',
        },
        {
          type: 'paragraph',
          text: 'However, voice cloning is not supported.',
        },
        {
          type: 'paragraph',
          text: 'This is a significant limitation for cinematic productions involving recurring characters, where maintaining the same recognizable voice across multiple scenes and episodes is essential.',
        },
        {
          type: 'paragraph',
          text: 'For this reason, dedicated voice-generation and voice-consistency solutions remain more suitable for character dialogue.',
        },
        {
          type: 'subheading',
          text: 'Existing audio recordings',
        },
        {
          type: 'paragraph',
          text: 'The dedicated sound generation model cannot use an uploaded audio recording as a generation reference or directly modify existing audio.',
        },
        {
          type: 'paragraph',
          text: 'This limitation does not prevent Astra from analyzing existing recordings or using separate audio-processing tools to work on a project.',
        },
        {
          type: 'paragraph',
          text: 'The distinction is important: sound generation creates new audio, while audio analysis, editing and mixing can involve additional tools coordinated by Astra.',
        },
      ],
    },

    {
      heading: 'Commercial Use',
      blocks: [
        {
          type: 'paragraph',
          text: "Audio generated through the sound generation feature can be used in commercial creative projects, subject to OpenAI's applicable terms and policies.",
        },
        {
          type: 'paragraph',
          text: "This applies to generated project audio and should not be confused with recordings of ChatGPT's conversational Voice feature, which is governed by separate restrictions.",
        },
        {
          type: 'paragraph',
          text: 'OpenAI also uses SynthID watermarking in supported AI-generated audio to help identify its origin.',
        },
        {
          type: 'paragraph',
          text: 'The restrictions on voice cloning and musical artist imitation are designed to reduce risks associated with impersonation and unauthorized reproduction.',
        },
      ],
    },

    {
      heading: 'What This Means for AI Filmmakers',
      blocks: [
        {
          type: 'paragraph',
          text: 'The most interesting aspect of this update is not simply that ChatGPT can generate music and sound effects.',
        },
        {
          type: 'paragraph',
          text: 'It is the possibility of integrating audiovisual analysis, musical direction, sound design and audio mixing into a single assisted workflow.',
        },
        {
          type: 'paragraph',
          text: 'For independent AI filmmakers, this could reduce the complexity of sound post-production and make it easier to develop original audio that supports the narrative rather than simply accompanying the images.',
        },
        {
          type: 'paragraph',
          text: 'Whether the technology can deliver the precision, consistency and quality required for professional cinematic productions remains to be demonstrated.',
        },
        {
          type: 'paragraph',
          text: 'Nevertheless, it represents a development worth following closely, particularly for creators producing short films, AI-generated series and independent cinematic projects.',
        },
      ],
    },
  ],

  sources: [
    {
      label: 'OpenAI — Generating Sound in ChatGPT and Codex',
      url: 'https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex',
    },
    {
      label: 'OpenAI — ChatGPT Release Notes',
      url: 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes',
    },
    {
      label: 'OpenAI — Sound System Card',
      url: 'https://deploymentsafety.openai.com/sound',
    },
    {
      label: 'OpenAI — Introducing GPT-6.3 Astra',
      url: 'https://openai.com/index/introducing-gpt-6-3-astra/',
    },
    {
      label: 'OpenAI Developers — How to Make Your 3D Worlds Sound Better',
      url: 'https://developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better',
    },
    {
      label: 'OpenAI — Introducing ChatGPT Go',
      url: 'https://openai.com/index/introducing-chatgpt-go/',
    },
    {
      label: 'OpenAI — Advancing Content Provenance',
      url: 'https://openai.com/index/advancing-content-provenance/',
    },
    {
      label: 'OpenAI — Terms of Use',
      url: 'https://openai.com/policies/terms-of-use/',
    },
    {
      label: 'OpenAI — Service Terms',
      url: 'https://openai.com/policies/service-terms/',
    },
  ],
};
